const assert = require("node:assert/strict");
const Module = require("node:module");
const { test } = require("node:test");

class MockLanguageModelThinkingPart {
	constructor(value, id) {
		this.value = value;
		this.id = id;
	}
}

class MockLanguageModelTextPart {
	constructor(value) {
		this.value = value;
	}
}

class MockLanguageModelToolCallPart {
	constructor(callId, name, input) {
		this.callId = callId;
		this.name = name;
		this.input = input;
	}
}

class MockLanguageModelToolResultPart {
	constructor(callId, content) {
		this.callId = callId;
		this.content = content;
	}
}

class MockLanguageModelDataPart {
	constructor(data, mimeType) {
		this.data = data;
		this.mimeType = mimeType;
	}
}

const mockVscode = {
	LanguageModelThinkingPart: MockLanguageModelThinkingPart,
	LanguageModelTextPart: MockLanguageModelTextPart,
	LanguageModelToolCallPart: MockLanguageModelToolCallPart,
	LanguageModelToolResultPart: MockLanguageModelToolResultPart,
	LanguageModelDataPart: MockLanguageModelDataPart,
	LanguageModelChatMessageRole: {
		User: 1,
		Assistant: 2,
	},
	window: {
		showWarningMessage: () => Promise.resolve(undefined),
	},
	workspace: {
		getConfiguration: () => ({ get: (_key, fallback) => fallback }),
	},
};

// provider.ts captures LanguageModelThinkingPart at module load time, so the
// mock must be installed before requiring ../out/provider.js.
const load = Module._load;
Module._load = function (id, ...args) {
	if (id === "vscode") {
		return mockVscode;
	}
	return load.call(this, id, ...args);
};
let MultiModelChatProvider;
try {
	({ MultiModelChatProvider } = require("../out/provider.js"));
} finally {
	Module._load = load;
}
const { getVendorConfig } = require("../out/models.js");

const token = {
	isCancellationRequested: false,
	onCancellationRequested: () => ({ dispose() {} }),
};

function makeSSEStream(chunks) {
	const encoder = new TextEncoder();
	return new ReadableStream({
		start(controller) {
			for (const chunk of chunks) {
				controller.enqueue(encoder.encode(`data: ${JSON.stringify(chunk)}\n\n`));
			}
			controller.enqueue(encoder.encode("data: [DONE]\n\n"));
			controller.close();
		},
	});
}

function makeDeltaChunk(delta, finishReason = null) {
	return {
		id: "chunk-1",
		created: 0,
		model: "test",
		choices: [{ index: 0, delta, finish_reason: finishReason }],
	};
}

async function runStream(t, vendorId, modelId, chunks, options = {}, messages = []) {
	const vendor = getVendorConfig(vendorId);
	const provider = new MultiModelChatProvider(vendor);
	const models = provider.provideLanguageModelChatInformation(
		{ configuration: { apiKey: "test-key" } }, token,
	);
	const model = models.find((entry) => entry.id === modelId);
	assert.ok(model, `${vendorId}/${modelId} must be available`);

	const requests = [];
	const parts = [];
	const fetch = t.mock.method(globalThis, "fetch", async (url, init) => {
		requests.push({ url, body: JSON.parse(init.body) });
		return new Response(makeSSEStream(chunks), {
			status: 200,
			headers: { "Content-Type": "text/event-stream" },
		});
	});
	try {
		await provider.provideLanguageModelChatResponse(
			model,
			messages,
			options,
			{ report: (part) => parts.push(part) },
			token,
		);
	} finally {
		fetch.mock.restore();
	}
	return { requests, parts };
}

test("consecutive reasoning_content deltas (including empty content) share one non-empty id", async (t) => {
	const chunks = [
		makeDeltaChunk({ reasoning_content: "first ", content: "" }),
		makeDeltaChunk({ reasoning_content: "second ", content: "" }),
		makeDeltaChunk({ reasoning_content: "third" }),
	];
	const { parts } = await runStream(t, "qwen", "qwen4-max", chunks);
	assert.equal(parts.length, 3);
	for (const part of parts) {
		assert.ok(part instanceof MockLanguageModelThinkingPart);
	}
	assert.equal(typeof parts[0].id, "string");
	assert.ok(parts[0].id.length > 0);
	assert.equal(parts[1].id, parts[0].id);
	assert.equal(parts[2].id, parts[0].id);
	assert.deepEqual(parts.map((p) => p.value), ["first ", "second ", "third"]);
});

test("answer text ends thinking segment and separate requests use distinct ids", async (t) => {
	const chunks = [
		makeDeltaChunk({ reasoning_content: "thought A1 " }),
		makeDeltaChunk({ reasoning_content: "thought A2" }),
		makeDeltaChunk({ content: "answer text" }),
		makeDeltaChunk({ reasoning_content: "thought B1" }),
	];
	const firstRun = await runStream(t, "qwen", "qwen4-max", chunks);
	const thinking1 = firstRun.parts.filter((p) => p instanceof MockLanguageModelThinkingPart);
	const texts1 = firstRun.parts.filter((p) => p instanceof MockLanguageModelTextPart);

	assert.equal(thinking1.length, 3);
	assert.equal(texts1.length, 1);
	assert.equal(texts1[0].value, "answer text");
	assert.equal(thinking1[0].id, thinking1[1].id);
	assert.notEqual(thinking1[2].id, thinking1[0].id);

	const secondRun = await runStream(t, "qwen", "qwen4-max", [
		makeDeltaChunk({ reasoning_content: "next request thought" }),
	]);
	const thinking2 = secondRun.parts.filter((p) => p instanceof MockLanguageModelThinkingPart);
	assert.equal(thinking2.length, 1);
	assert.notEqual(thinking2[0].id, thinking1[0].id);
	assert.notEqual(thinking2[0].id, thinking1[2].id);
});

test("tool_calls finish_reason ends thinking segment and starts a new id afterward", async (t) => {
	const chunks = [
		makeDeltaChunk({ reasoning_content: "plan step 1 " }),
		makeDeltaChunk({ reasoning_content: "plan step 2" }),
		makeDeltaChunk({
			tool_calls: [{ index: 0, id: "call_1", type: "function", function: { name: "read", arguments: "{\"a\":" } }],
		}),
		makeDeltaChunk({
			tool_calls: [{ index: 0, function: { arguments: "1}" } }],
		}, "tool_calls"),
		makeDeltaChunk({ reasoning_content: "after tool thought" }),
	];
	const { parts } = await runStream(t, "qwen", "qwen4-max", chunks);
	const thinking = parts.filter((p) => p instanceof MockLanguageModelThinkingPart);
	const tools = parts.filter((p) => p instanceof MockLanguageModelToolCallPart);

	assert.equal(thinking.length, 3);
	assert.equal(tools.length, 1);
	assert.equal(tools[0].callId, "call_1");
	assert.equal(tools[0].name, "read");
	assert.deepEqual(tools[0].input, { a: 1 });
	assert.equal(thinking[0].id, thinking[1].id);
	assert.notEqual(thinking[2].id, thinking[0].id);
});

for (const vendorId of ["minimax", "minimax-intl"]) {
	for (const modelId of ["MiniMax-M3"]) {
		test(`${vendorId}/${modelId}: split inline thinking tags preserve segment IDs`, async (t) => {
			const chunks = [
				makeDeltaChunk({ content: "<thi" }),
				makeDeltaChunk({ content: "nk>first " }),
				makeDeltaChunk({ content: "thought</th" }),
				makeDeltaChunk({ content: "ink>answer<think>second</think>" }),
			];
			const { parts } = await runStream(t, vendorId, modelId, chunks);
			const thinking = parts.filter((p) => p instanceof MockLanguageModelThinkingPart);
			const texts = parts.filter((p) => p instanceof MockLanguageModelTextPart);

			assert.deepEqual(thinking.map((p) => p.value), ["first ", "thought", "second"]);
			assert.deepEqual(texts.map((p) => p.value), ["answer"]);
			assert.ok(thinking[0].id.length > 0);
			assert.equal(thinking[1].id, thinking[0].id);
			assert.notEqual(thinking[2].id, thinking[0].id);
		});
	}
}

for (const vendorId of ["minimax", "minimax-intl"]) {
	for (const modelId of ["MiniMax-M4", "MiniMax-M3.1-Flash"]) {
		for (const legacyNone of [false, true]) {
			test(`${vendorId}/${modelId}: split reasoning survives a tool round trip${legacyNone ? " with legacy None" : ""}`, async (t) => {
				const options = legacyNone ? { modelOptions: { thinkingBudget: "none" } } : {};
				const user = {
					role: mockVscode.LanguageModelChatMessageRole.User,
					content: [new MockLanguageModelTextPart("Inspect the model catalog")],
				};
				const first = await runStream(t, vendorId, modelId, [
					makeDeltaChunk({ reasoning_content: "inspect ", content: "" }),
					makeDeltaChunk({ reasoning_content: "the catalog" }),
					makeDeltaChunk({ content: "Reading the model definitions." }),
					makeDeltaChunk({ tool_calls: [{
						index: 0, id: "call_1", type: "function",
						function: { name: "read", arguments: '{"path":"src/models.ts"}' },
					}] }, "tool_calls"),
				], options, [user]);
				const second = await runStream(t, vendorId, modelId, [
					makeDeltaChunk({ content: "The catalog is correct." }, "stop"),
				], options, [
					user,
					{ role: mockVscode.LanguageModelChatMessageRole.Assistant, content: first.parts },
					{
						role: mockVscode.LanguageModelChatMessageRole.User,
						content: [new MockLanguageModelToolResultPart("call_1", "model definitions")],
					},
				]);
				assert.equal(second.requests.length, 1);
				assert.deepEqual(second.requests[0].body.messages, [
					{ role: "user", content: "Inspect the model catalog" },
					{
						role: "assistant", content: "Reading the model definitions.",
						reasoning_content: "inspect the catalog",
						tool_calls: [{ id: "call_1", type: "function",
							function: { name: "read", arguments: '{"path":"src/models.ts"}' } }],
					},
					{ role: "tool", content: "model definitions", tool_call_id: "call_1" },
				]);
				assert.deepEqual(second.parts.map((part) => part.value), ["The catalog is correct."]);
			});
		}

		test(`${vendorId}/${modelId}: split reasoning leaves literal thinking tags in answer text`, async (t) => {
			const { parts } = await runStream(t, vendorId, modelId, [
				makeDeltaChunk({ reasoning_content: "explain the syntax" }),
				makeDeltaChunk({ content: "Use <thi" }),
				makeDeltaChunk({ content: "nk>literal</think> tags." }),
			]);
			assert.deepEqual(parts.filter((part) => part instanceof MockLanguageModelThinkingPart)
				.map((part) => part.value), ["explain the syntax"]);
			assert.equal(parts.filter((part) => part instanceof MockLanguageModelTextPart)
				.map((part) => part.value).join(""), "Use <think>literal</think> tags.");
		});

		test(`${vendorId}/${modelId}: array thinking is joined and absent thinking is not backfilled`, async (t) => {
			const history = [
				{
					role: mockVscode.LanguageModelChatMessageRole.Assistant,
					content: [
						new MockLanguageModelThinkingPart(["first ", "second"], "seg-1"),
						new MockLanguageModelToolCallPart("call_1", "read", { path: "src/models.ts" }),
					],
				},
				{
					role: mockVscode.LanguageModelChatMessageRole.User,
					content: [new MockLanguageModelToolResultPart("call_1", "definitions")],
				},
				{
					role: mockVscode.LanguageModelChatMessageRole.Assistant,
					content: [new MockLanguageModelToolCallPart("call_2", "read", { path: "package.json" })],
				},
				{
					role: mockVscode.LanguageModelChatMessageRole.User,
					content: [new MockLanguageModelToolResultPart("call_2", "manifest")],
				},
				{
					role: mockVscode.LanguageModelChatMessageRole.Assistant,
					content: [new MockLanguageModelThinkingPart("done thinking", "seg-2"),
						new MockLanguageModelTextPart("done")],
				},
			];
			const { requests } = await runStream(t, vendorId, modelId, [], {}, history);
			const sent = requests[0].body.messages;
			assert.equal(sent[0].reasoning_content, "first second");
			assert.equal(sent[0].content, "");
			assert.equal("reasoning_content" in sent[1], false);
			assert.equal("reasoning_content" in sent[2], false);
			assert.equal("reasoning_content" in sent[3], false);
			assert.equal(sent[4].reasoning_content, "done thinking");
			assert.equal(sent[4].content, "done");
		});
	}

	test(`${vendorId}/MiniMax-M3: split-reasoning passthrough remains model-specific`, async (t) => {
		const { requests } = await runStream(t, vendorId, "MiniMax-M3", [], {}, [{
			role: mockVscode.LanguageModelChatMessageRole.Assistant,
			content: [new MockLanguageModelThinkingPart("prior reasoning", "seg-1"),
				new MockLanguageModelToolCallPart("call_1", "read", {})],
		}]);
		assert.equal("reasoning_content" in requests[0].body.messages[0], false);
	});

	test(`${vendorId}/DeepSeek-Flash: split reasoning_content passthrough and literal tags kept in text`, async (t) => {
		const chunks = [
			makeDeltaChunk({ reasoning_content: "step one " }),
			makeDeltaChunk({ reasoning_content: "step two" }),
			makeDeltaChunk({ content: "Use <think>literal</think> tags." }),
		];
		const { parts, requests } = await runStream(t, vendorId, "DeepSeek-Flash", chunks);
		assert.deepEqual(requests[0].body.thinking, { type: "adaptive" });
		assert.equal(requests[0].body.reasoning_effort, "high");
		assert.deepEqual(parts.filter((p) => p instanceof MockLanguageModelThinkingPart)
			.map((p) => p.value), ["step one ", "step two"]);
		assert.equal(parts.filter((p) => p instanceof MockLanguageModelTextPart)
			.map((p) => p.value).join(""), "Use <think>literal</think> tags.");
	});

	test(`${vendorId}/DeepSeek-Flash: tool round-trip echoes split reasoning without backfilling`, async (t) => {
		const user = {
			role: mockVscode.LanguageModelChatMessageRole.User,
			content: [new MockLanguageModelTextPart("Inspect")],
		};
		const first = await runStream(t, vendorId, "DeepSeek-Flash", [
			makeDeltaChunk({ reasoning_content: "inspect " }),
			makeDeltaChunk({ reasoning_content: "catalog" }),
			makeDeltaChunk({ content: "Reading." }),
			makeDeltaChunk({ tool_calls: [{
				index: 0, id: "call_1", type: "function",
				function: { name: "read", arguments: '{"path":"src/models.ts"}' },
			}] }, "tool_calls"),
		]);
		const history = [
			user,
			{ role: mockVscode.LanguageModelChatMessageRole.Assistant, content: first.parts },
			{ role: mockVscode.LanguageModelChatMessageRole.User,
				content: [new MockLanguageModelToolResultPart("call_1", "definitions")] },
			{ role: mockVscode.LanguageModelChatMessageRole.Assistant,
				content: [new MockLanguageModelToolCallPart("call_2", "read", { path: "package.json" })] },
			{ role: mockVscode.LanguageModelChatMessageRole.User,
				content: [new MockLanguageModelToolResultPart("call_2", "manifest")] },
		];
		const { requests } = await runStream(t, vendorId, "DeepSeek-Flash", [], {}, history);
		const sent = requests[0].body.messages;
		assert.equal(sent[1].reasoning_content, "inspect catalog");
		assert.equal("reasoning_content" in sent[3], false);

		const disabled = await runStream(t, vendorId, "DeepSeek-Flash", [
			makeDeltaChunk({ reasoning_content: "hidden" }),
			makeDeltaChunk({ content: "visible" }, "stop"),
		], { modelConfiguration: { reasoningEffort: "none" } });
		assert.deepEqual(disabled.requests[0].body.thinking, { type: "disabled" });
		assert.equal(disabled.parts.filter((p) => p instanceof MockLanguageModelThinkingPart).length, 0);
	});
}

for (const vendorId of ["stepfun-step-plan", "stepfun-step-plan-cn"]) {
	for (const model of getVendorConfig(vendorId).models) {
		if (model.id === "deepseek-v4.1-flash") continue;
		test(`${vendorId}/${model.id}: legacy None still streams reasoning and tool calls`, async (t) => {
			const { parts, requests } = await runStream(t, vendorId, model.id, [
				makeDeltaChunk({ reasoning_content: "plan ", content: "" }),
				makeDeltaChunk({ reasoning_content: "first" }),
				makeDeltaChunk({ content: "answer" }),
				makeDeltaChunk({ tool_calls: [{
					index: 0, id: "call_1", type: "function",
					function: { name: "read", arguments: '{"path":"src/models.ts"}' },
				}] }, "tool_calls"),
			], { modelOptions: { thinkingBudget: "none" } });
			assert.equal(requests[0].body.reasoning_format, "deepseek-style");
			assert.equal("thinking" in requests[0].body, false);
			const thinking = parts.filter((p) => p instanceof MockLanguageModelThinkingPart);
			assert.deepEqual(thinking.map((p) => p.value), ["plan ", "first"]);
			assert.ok(thinking[0].id.length > 0);
			assert.equal(thinking[0].id, thinking[1].id);
			assert.deepEqual(parts.filter((p) => p instanceof MockLanguageModelTextPart)
				.map((p) => p.value), ["answer"]);
			const tools = parts.filter((p) => p instanceof MockLanguageModelToolCallPart);
			assert.equal(tools.length, 1);
			assert.equal(tools[0].name, "read");
			assert.deepEqual(tools[0].input, { path: "src/models.ts" });
		});
	}

	test(`${vendorId}/deepseek-v4.1-flash: legacy None sends reasoning_effort none and suppresses thinking parts`, async (t) => {
		const { parts, requests } = await runStream(t, vendorId, "deepseek-v4.1-flash", [
			makeDeltaChunk({ reasoning_content: "hidden " }),
			makeDeltaChunk({ reasoning_content: "plan" }),
			makeDeltaChunk({ content: "answer" }),
			makeDeltaChunk({ tool_calls: [{
				index: 0, id: "call_1", type: "function",
				function: { name: "read", arguments: '{"path":"src/models.ts"}' },
			}] }, "tool_calls"),
		], { modelOptions: { thinkingBudget: "none" } });
		assert.equal(requests[0].body.reasoning_format, "deepseek-style");
		assert.equal(requests[0].body.reasoning_effort, "none");
		assert.equal("thinking" in requests[0].body, false);
		assert.equal(parts.filter((p) => p instanceof MockLanguageModelThinkingPart).length, 0);
		assert.deepEqual(parts.filter((p) => p instanceof MockLanguageModelTextPart)
			.map((p) => p.value), ["answer"]);
		assert.equal(parts.filter((p) => p instanceof MockLanguageModelToolCallPart).length, 1);
	});

	test(`${vendorId}/deepseek-v4.1-flash: effort low streams reasoning parts`, async (t) => {
		const { parts, requests } = await runStream(t, vendorId, "deepseek-v4.1-flash", [
			makeDeltaChunk({ reasoning_content: "light thought" }),
			makeDeltaChunk({ content: "done" }, "stop"),
		], { modelConfiguration: { reasoningEffort: "low" } });
		assert.equal(requests[0].body.reasoning_effort, "low");
		assert.deepEqual(parts.filter((p) => p instanceof MockLanguageModelThinkingPart)
			.map((p) => p.value), ["light thought"]);
	});
}

test("reasoningEffort none suppresses thinking output for reasoning_content and inline <think> tags", async (t) => {
	const qwenRun = await runStream(
		t,
		"qwen",
		"qwen4-max",
		[
			makeDeltaChunk({ reasoning_content: "hidden reasoning" }),
			makeDeltaChunk({ content: "visible answer" }),
		],
		{ modelConfiguration: { reasoningEffort: "none" } },
	);
	assert.equal(qwenRun.parts.filter((p) => p instanceof MockLanguageModelThinkingPart).length, 0);
	assert.deepEqual(
		qwenRun.parts.filter((p) => p instanceof MockLanguageModelTextPart).map((p) => p.value),
		["visible answer"],
	);

	const minimaxRun = await runStream(
		t,
		"minimax",
		"MiniMax-M3",
		[
			makeDeltaChunk({ content: "<think>hidden</think>visible" }),
		],
		{ modelConfiguration: { reasoningEffort: "none" } },
	);
	assert.equal(minimaxRun.parts.filter((p) => p instanceof MockLanguageModelThinkingPart).length, 0);
	assert.deepEqual(
		minimaxRun.parts.filter((p) => p instanceof MockLanguageModelTextPart).map((p) => p.value),
		["visible"],
	);
});

test("history replay joins LanguageModelThinkingPart string[] without commas and preserves string", async (t) => {
	const history = [
		{
			role: mockVscode.LanguageModelChatMessageRole.Assistant,
			content: [
				new MockLanguageModelThinkingPart(["step 1 ", "step 2"], "seg-1"),
				new MockLanguageModelTextPart("done 1"),
			],
		},
		{
			role: mockVscode.LanguageModelChatMessageRole.User,
			content: [new MockLanguageModelTextPart("next?")],
		},
		{
			role: mockVscode.LanguageModelChatMessageRole.Assistant,
			content: [
				new MockLanguageModelThinkingPart("plain thinking", "seg-2"),
				new MockLanguageModelTextPart("done 2"),
			],
		},
	];

	const { requests } = await runStream(t, "qwen", "qwen4-max", [], {}, history);
	assert.equal(requests.length, 1);
	const sent = requests[0].body.messages;
	assert.equal(sent[0].role, "assistant");
	assert.equal(sent[0].reasoning_content, "step 1 step 2");
	assert.equal(sent[0].content, "done 1");
	assert.equal(sent[2].role, "assistant");
	assert.equal(sent[2].reasoning_content, "plain thinking");
	assert.equal(sent[2].content, "done 2");
});
