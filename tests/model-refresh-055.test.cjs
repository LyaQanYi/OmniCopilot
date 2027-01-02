const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const Module = require("node:module");
const { join } = require("node:path");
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
	LanguageModelChatMessageRole: { User: 1, Assistant: 2 },
	window: { showWarningMessage: () => Promise.resolve(undefined) },
	workspace: { getConfiguration: () => ({ get: (_key, fallback) => fallback }) },
};

const load = Module._load;
Module._load = function (id, ...args) {
	if (id === "vscode") return mockVscode;
	return load.call(this, id, ...args);
};
let MultiModelChatProvider;
try {
	({ MultiModelChatProvider } = require("../out/provider.js"));
} finally {
	Module._load = load;
}
const { getVendorConfig, VENDOR_CONFIGS } = require("../out/models.js");

const token = {
	isCancellationRequested: false,
	onCancellationRequested: () => ({ dispose() {} }),
};

const TOOLS = [{
	name: "read_file",
	description: "Read a file",
	inputSchema: { type: "object", properties: { path: { type: "string" } } },
}];

function pickerInfo(vendorId, modelId) {
	const vendor = getVendorConfig(vendorId);
	assert.ok(vendor, `${vendorId} must exist`);
	const provider = new MultiModelChatProvider(vendor);
	const models = provider.provideLanguageModelChatInformation(
		{ configuration: { apiKey: "test-key" } }, token,
	);
	const model = models.find((entry) => entry.id === modelId);
	assert.ok(model, `${vendorId}/${modelId} must be in picker`);
	return model;
}

async function capture(t, vendorId, modelId, options = {}, messages = [], tools) {
	const vendor = getVendorConfig(vendorId);
	const provider = new MultiModelChatProvider(vendor);
	const models = provider.provideLanguageModelChatInformation(
		{ configuration: { apiKey: "test-key" } }, token,
	);
	const model = models.find((entry) => entry.id === modelId);
	assert.ok(model, `${vendorId}/${modelId} must be available`);
	const requests = [];
	const fetch = t.mock.method(globalThis, "fetch", async (url, init) => {
		requests.push({ url, body: JSON.parse(init.body) });
		return new Response("data: [DONE]\n\n", { headers: { "Content-Type": "text/event-stream" } });
	});
	try {
		await provider.provideLanguageModelChatResponse(
			model,
			messages,
			tools ? { ...options, tools } : options,
			{ report() {} },
			token,
		);
	} finally {
		fetch.mock.restore();
	}
	assert.equal(requests.length, 1);
	assert.equal(requests[0].url, `${vendor.defaultBaseUrl}/chat/completions`);
	assert.equal(requests[0].body.model, modelId);
	return { model, body: requests[0].body };
}

function effort(value, legacy = false) {
	return legacy
		? { modelOptions: { thinkingBudget: value } }
		: { modelConfiguration: { reasoningEffort: value } };
}

function menuOf(model) {
	assert.ok(model.configurationSchema?.properties?.reasoningEffort, `${model.id} should expose reasoningEffort`);
	return model.configurationSchema.properties.reasoningEffort;
}

function assertNoThinkingFields(body) {
	for (const key of ["thinking", "enable_thinking", "thinking_budget", "reasoning_effort"]) {
		assert.equal(key in body, false, `unexpected ${key} in ${JSON.stringify(body)}`);
	}
}

function userMessage(text = "Inspect the workspace") {
	return { role: mockVscode.LanguageModelChatMessageRole.User, content: [new MockLanguageModelTextPart(text)] };
}

function assistantToolCall(callId = "call_1", thinking) {
	const content = [];
	if (thinking !== undefined) content.push(new MockLanguageModelThinkingPart(thinking, `seg-${callId}`));
	content.push(new MockLanguageModelToolCallPart(callId, "read_file", { path: "src/models.ts" }));
	return { role: mockVscode.LanguageModelChatMessageRole.Assistant, content };
}

function toolResult(callId = "call_1") {
	return {
		role: mockVscode.LanguageModelChatMessageRole.User,
		content: [new MockLanguageModelToolResultPart(callId, "file contents")],
	};
}

const EXPECTED_LINEUPS = {
	deepseek: ["deepseek-flash", "deepseek-v4-pro"],
	"glm-coding-plan-cn": ["glm-5.4", "glm-5.3", "glm-5.3-flash"],
	"glm-coding-plan": ["glm-5.4", "glm-5.3", "glm-5.3-flash"],
	moonshot: ["k3.1-pro", "k3.1-pro-highspeed", "k3.2-flash", "k3", "k3-256k", "kimi-for-coding", "kimi-for-coding-highspeed"],
	"moonshot-open": ["kimi-k3.1-pro", "kimi-k3.1-pro-highspeed", "kimi-k3.2-flash", "kimi-k3"],
	qwen: [
		"auto", "qwen4-max", "qwen4-35b-a3b", "qwen3.8-max", "qwen3.8-flash", "qwen3.7-max",
		"qwen3.7-plus", "qwen3.6-flash", "glm-5.4", "glm-5.3", "glm-5.2", "deepseek-v4-pro",
		"deepseek-v4-pro-0813", "deepseek-v4-flash-0731", "deepseek-v4.1-flash",
		"deepseek-v4.1-flash-1017", "deepseek-v4.1-flash-1214",
	],
	minimax: ["MiniMax-M4", "MiniMax-M3.1-Flash", "MiniMax-M3", "DeepSeek-Flash"],
	volcengine: [
		"doubao-seed-2.1-pro", "doubao-seed-2.1-lite", "doubao-seed-2.0-mini", "doubao-seed-evolving",
		"doubao-seed-2.2-turbo", "coze-2.2-turbo", "kimi-k3.1-pro", "kimi-k3.2-flash", "kimi-k2.8-preview",
		"glm-5.3", "glm-5.3-flash", "glm-5.4", "deepseek-v4-flash", "deepseek-v4-pro",
		"deepseek-v4.1-flash", "deepseek-v4.1-flash-1214", "deepseek-v4.1-flash-economy",
	],
	"volcengine-agent-plan": [
		"doubao-seed-2.0-mini", "doubao-seed-2.1-lite", "doubao-seed-2.1-pro", "doubao-seed-evolving",
		"doubao-seed-2.2-turbo", "coze-2.2-turbo", "minimax-m4", "kimi-k3.1-pro", "kimi-k3.2-flash",
		"kimi-k2.8-preview", "glm-5.3", "glm-5.3-flash", "glm-5.4", "deepseek-v4-flash", "deepseek-v4-pro",
		"deepseek-v4.1-flash", "deepseek-v4.1-flash-1214", "deepseek-v4.1-flash-economy",
	],
	"mimo-token-plan-cn": ["mimo-v2.6-pro", "mimo-v2.6-flash", "mimo-v2.6-pro-ultraspeed"],
	"moonshot-intl": ["kimi-k3.1-pro", "kimi-k3.1-pro-highspeed", "kimi-k3.2-flash", "kimi-k3"],
	"kimi-code-plan-intl": ["k3.1-pro", "k3.1-pro-highspeed", "k3.2-flash", "k3", "k3-256k", "kimi-for-coding", "kimi-for-coding-highspeed"],
	siliconflow: [
		"zai-org/GLM-5.3", "zai-org/GLM-5.3-Flash", "zai-org/GLM-5.2", "moonshotai/Kimi-K3",
		"moonshotai/Kimi-K3.1-Pro", "moonshotai/Kimi-K2.7-Code", "deepseek-ai/DeepSeek-V4-Pro",
		"deepseek-ai/DeepSeek-V4-Flash", "deepseek-ai/DeepSeek-V4.1-Flash", "Qwen/Qwen3.8-2.4T-A95B",
		"MiniMaxAI/MiniMax-M3", "MiniMaxAI/MiniMax-M3.1-Flash", "meituan-longcat/LongCat-2.0", "openai/gpt-oss-120b",
	],
	"siliconflow-cn": [
		"zai-org/GLM-5.3", "zai-org/GLM-5.3-Flash", "zai-org/GLM-5.2", "Pro/moonshotai/Kimi-K2.6",
		"deepseek-ai/DeepSeek-V4-Pro", "deepseek-ai/DeepSeek-V4-Flash", "deepseek-ai/DeepSeek-V4.1-Flash",
		"moonshotai/Kimi-K2.7-Code",
	],
	"minimax-intl": ["MiniMax-M4", "MiniMax-M3.1-Flash", "MiniMax-M3", "DeepSeek-Flash"],
	"alibaba-coding-plan-cn": ["qwen3.7-plus", "qwen3.6-plus", "qwen3.5-plus", "glm-5", "kimi-k2.5", "MiniMax-M2.5"],
	"alibaba-coding-plan": ["qwen3.7-plus", "qwen3.6-plus", "qwen3.5-plus", "glm-5", "kimi-k2.5", "MiniMax-M2.5"],
	"tencent-coding-plan": ["tc-code-latest"],
	"tencent-token-plan": [
		"tc-code-latest", "hy4", "hy4-flash", "glm-5.4", "glm-5.3", "glm-5.3-flash", "glm-5.2",
		"kimi-k3.1-pro", "kimi-k3", "deepseek-v4-pro-0813", "deepseek-v4.1-flash-1214", "deepseek-v4.1-flash-1017",
	],
	"tencent-tokenhub": [
		"hy4", "hy4-flash", "hy3", "glm-5.4", "glm-5.3", "glm-5.3-flash", "glm-5.3-flashx", "glm-5.2",
		"kimi-k3", "kimi-k3.1-pro", "deepseek-v4-pro", "deepseek-v4.1-flash",
	],
	"stepfun-step-plan": ["step-5", "step-3.7-flash", "step-3.5-flash", "step-3.5-flash-2603", "deepseek-v4.1-flash"],
	"stepfun-step-plan-cn": ["step-5", "step-3.7-flash", "step-3.5-flash", "step-3.5-flash-2603", "deepseek-v4.1-flash"],
	"scnet-token-plan": [
		"DeepSeek-V4.1-Flash", "DeepSeek-V4.1-Flash-1017", "DeepSeek-V4-Pro", "DeepSeek-V4-Flash",
		"GLM-5.3", "GLM-5.3-Flash", "GLM-5.2", "Kimi-K3", "Kimi-K3.1-Pro", "Kimi-K2.7-Code",
		"MiniMax-M3", "Qwen3.8-Max", "Qwen3.8-Flash",
	],
	"mimo-token-plan-sgp": ["mimo-v2.6-pro", "mimo-v2.6-flash", "mimo-v2.6-pro-ultraspeed"],
	"mimo-token-plan-ams": ["mimo-v2.6-pro", "mimo-v2.6-flash", "mimo-v2.6-pro-ultraspeed"],
	mimo: ["mimo-v2.6-pro", "mimo-v2.6-flash", "mimo-v2.6-pro-ultraspeed"],
	"umans-ai-coding-plan": ["umans-coder", "umans-flash", "umans-deepseek-v4.1-flash", "umans-glm-5.4", "umans-kimi-k3.1-pro", "umans-ergo"],
	longcat: ["LongCat-2.5", "LongCat-2.6-Flash-Preview"],
	sensenova: ["kimi-k3", "deepseek-v4-pro", "glm-5.2", "deepseek-v4-flash", "sensenova-6.8-flash-lite", "sensenova-6.9-flash", "deepseek-flash", "glm-5.3"],
	kuae: ["GLM-4.7"],
	zhipu: ["glm-5.4", "glm-5.3", "glm-5.3-flash", "glm-5.3-flashx", "glm-5.2", "glm-5-turbo", "glm-5v-turbo"],
	zai: ["glm-5.4", "glm-5.3", "glm-5.3-flash", "glm-5.3-flashx", "glm-5.2", "glm-5-turbo", "glm-5v-turbo"],
	"volcengine-ark": [
		"doubao-seed-2-1-pro-260628", "doubao-seed-2-1-turbo-260628", "doubao-seed-2-2-turbo-261215",
		"coze-2-2-turbo-261215", "doubao-seed-2-0-pro-260215", "doubao-seed-2-0-mini-260428",
		"doubao-seed-2-0-lite-260428", "doubao-seed-evolving", "glm-5-2-260617", "glm-5-3-flash-260828",
		"glm-5-4-261123", "deepseek-v4-flash-ga-260731", "deepseek-v4-pro-ga-260813",
		"deepseek-v4-1-flash-261214", "deepseek-v4-1-flash-economy-261214", "kimi-k3-1-pro-261024",
	],
};

test("0.5.5 global catalog integrity: 33 vendors, unique IDs, 231 models, package metadata aligned", () => {
	const pkg = JSON.parse(readFileSync(join(__dirname, "..", "package.json"), "utf8"));
	assert.equal(pkg.version, "0.5.5");
	assert.equal(VENDOR_CONFIGS.length, 33);
	assert.equal(pkg.contributes.languageModelChatProviders.length, 33);
	assert.deepEqual(
		pkg.contributes.languageModelChatProviders.map((entry) => entry.vendor).sort(),
		VENDOR_CONFIGS.map((vendor) => vendor.vendorId).sort(),
	);
	let total = 0;
	for (const vendor of VENDOR_CONFIGS) {
		const ids = vendor.models.map((model) => model.id);
		assert.equal(new Set(ids).size, ids.length, `${vendor.vendorId} duplicate IDs`);
		assert.deepEqual(ids, EXPECTED_LINEUPS[vendor.vendorId], `${vendor.vendorId} lineup`);
		total += ids.length;
	}
	assert.equal(total, 231);
	assert.deepEqual(Object.keys(EXPECTED_LINEUPS).sort(), VENDOR_CONFIGS.map((v) => v.vendorId).sort());
});

test("both README provider tables list exactly the catalog model IDs, in catalog order", () => {
	for (const file of ["README.md", "README.zh-CN.md"]) {
		const lines = readFileSync(join(__dirname, "..", file), "utf8").split("\n");
		for (const vendor of VENDOR_CONFIGS) {
			const rows = lines.filter((line) => line.includes(`| \`${vendor.vendorId}\` |`));
			assert.equal(rows.length, 1, `${file} must have exactly one row for ${vendor.vendorId}`);
			// Rows are `| Provider | Vendor ID | Models |`; whole-ID comparison catches
			// stale entries and IDs that are substrings of others (k3 vs k3.1-pro).
			const cells = rows[0].split("|").map((cell) => cell.trim());
			assert.equal(cells.length, 5, `${file} ${vendor.vendorId} row shape`);
			assert.deepEqual(
				cells[3].split(",").map((id) => id.trim()),
				vendor.models.map((model) => model.id),
				`${file} ${vendor.vendorId} model list`,
			);
		}
	}
});

test("retirement tooltips carry announced cutoff dates", () => {
	for (const vendorId of ["moonshot", "kimi-code-plan-intl"]) {
		assert.match(pickerInfo(vendorId, "k3").tooltip, /retiring soon/);
		assert.match(pickerInfo(vendorId, "k3-256k").tooltip, /retiring soon/);
		assert.match(pickerInfo(vendorId, "kimi-for-coding").tooltip, /2027-01-12 20:00/);
		assert.match(pickerInfo(vendorId, "kimi-for-coding-highspeed").tooltip, /2027-01-12 20:00/);
	}
	for (const vendorId of ["volcengine", "volcengine-agent-plan"]) {
		assert.match(pickerInfo(vendorId, "glm-5.3").tooltip, /2027-01-05 14:00 \(UTC\+8\)/);
		assert.match(pickerInfo(vendorId, "kimi-k2.8-preview").tooltip, /2027-01-06 14:00 \(UTC\+8\)/);
		assert.match(pickerInfo(vendorId, "deepseek-v4-flash").tooltip, /2027-01-06 14:00 \(UTC\+8\)/);
	}
	assert.match(pickerInfo("tencent-tokenhub", "hy3").tooltip, /2026-12-30/);
	assert.match(pickerInfo("volcengine-ark", "doubao-seed-2-0-pro-260215").tooltip, /EOS 2027-01-22/);
});

// ─── GLM Coding Plan & pay-as-you-go ─────────────────────────────────────────

for (const vendorId of ["glm-coding-plan-cn", "glm-coding-plan"]) {
	test(`${vendorId}: GLM-5.4 takes reasoning_effort only; None sends nothing`, async (t) => {
		const { model, body } = await capture(t, vendorId, "glm-5.4", effort("max"));
		assert.deepEqual(menuOf(model).enum, ["low", "high", "max"]);
		assert.equal(body.reasoning_effort, "max");
		assert.equal("thinking" in body, false);
		assert.equal("enable_thinking" in body, false);

		const disabled = await capture(t, vendorId, "glm-5.4", effort("none"));
		assertNoThinkingFields(disabled.body);
	});

	test(`${vendorId}: tools stream with tool_stream enabled`, async (t) => {
		const { body } = await capture(t, vendorId, "glm-5.3-flash", {}, [], TOOLS);
		assert.equal(body.tool_stream, true);
		assert.equal(body.reasoning_effort, "high");
	});
}

for (const vendorId of ["zhipu", "zai"]) {
	test(`${vendorId}/glm-5.2: hybrid thinking object plus high|max reasoning_effort`, async (t) => {
		const { model, body } = await capture(t, vendorId, "glm-5.2", effort("max"));
		const menu = menuOf(model);
		assert.deepEqual(menu.enum, ["none", "high", "max"]);
		assert.equal(menu.default, "high");
		assert.deepEqual(body.thinking, { type: "enabled" });
		assert.equal(body.reasoning_effort, "max");
		assert.equal("tool_stream" in body, false);

		const off = await capture(t, vendorId, "glm-5.2", effort("none"));
		assert.deepEqual(off.body.thinking, { type: "disabled" });
		assert.equal("reasoning_effort" in off.body, false);
	});

	test(`${vendorId}/glm-5.4: always-on effort-only serialization`, async (t) => {
		const { body } = await capture(t, vendorId, "glm-5.4", effort("max"));
		assert.equal(body.reasoning_effort, "max");
		assert.equal("thinking" in body, false);

		const none = await capture(t, vendorId, "glm-5.4", effort("none", true));
		assertNoThinkingFields(none.body);
	});

	for (const modelId of ["glm-5-turbo", "glm-5v-turbo"]) {
		test(`${vendorId}/${modelId}: plain toggle via thinking object, no effort knob`, async (t) => {
			const { model, body } = await capture(t, vendorId, modelId, {});
			assert.deepEqual(menuOf(model).enum, ["none", "on"]);
			assert.deepEqual(body.thinking, { type: "enabled" });
			assert.equal("reasoning_effort" in body, false);

			const off = await capture(t, vendorId, modelId, effort("none"));
			assert.deepEqual(off.body.thinking, { type: "disabled" });
			assert.equal("reasoning_effort" in off.body, false);
		});
	}
}

// ─── Alibaba Token Plan (qwen) ───────────────────────────────────────────────

test("qwen/auto: enable_thinking only — never thinking_budget or reasoning_effort", async (t) => {
	const { model, body } = await capture(t, "qwen", "auto", { modelOptions: { thinkingBudget: 4096 } });
	assert.deepEqual(menuOf(model).enum, ["none", "on"]);
	assert.equal(body.enable_thinking, true);
	assert.equal("thinking_budget" in body, false);
	assert.equal("reasoning_effort" in body, false);

	const low = await capture(t, "qwen", "auto", effort("low"));
	assert.equal(low.body.enable_thinking, true);
	assert.equal("thinking_budget" in low.body, false);
	assert.equal("reasoning_effort" in low.body, false);

	const off = await capture(t, "qwen", "auto", effort("none"));
	assert.equal(off.body.enable_thinking, false);
});

test("qwen/qwen4-35b-a3b: low|high|xhigh effort menu without thinking_budget", async (t) => {
	const { model, body } = await capture(t, "qwen", "qwen4-35b-a3b", {});
	const menu = menuOf(model);
	assert.deepEqual(menu.enum, ["none", "low", "high", "xhigh"]);
	assert.equal(menu.default, "high");
	assert.equal(body.enable_thinking, true);
	assert.equal(body.reasoning_effort, "high");
	assert.equal("thinking_budget" in body, false);

	for (const tier of ["low", "high", "xhigh"]) {
		const run = await capture(t, "qwen", "qwen4-35b-a3b", effort(tier));
		assert.equal(run.body.enable_thinking, true);
		assert.equal(run.body.reasoning_effort, tier);
		assert.equal("thinking_budget" in run.body, false);
	}

	const medium = await capture(t, "qwen", "qwen4-35b-a3b", effort("medium"));
	assert.equal(medium.body.reasoning_effort, "high");

	const off = await capture(t, "qwen", "qwen4-35b-a3b", effort("none"));
	assert.equal(off.body.enable_thinking, false);
	assert.equal("reasoning_effort" in off.body, false);
});

for (const modelId of ["qwen3.8-max", "qwen3.8-flash"]) {
	test(`qwen/${modelId}: four-level effort with enable_thinking, never thinking_budget`, async (t) => {
		const { model, body } = await capture(t, "qwen", modelId, {});
		assert.deepEqual(menuOf(model).enum, ["none", "low", "medium", "high"]);
		assert.equal(menuOf(model).default, "medium");
		assert.equal(body.enable_thinking, true);
		assert.equal(body.reasoning_effort, "medium");
		assert.equal("thinking_budget" in body, false);

		const max = await capture(t, "qwen", modelId, effort("max"));
		assert.equal(max.body.reasoning_effort, "high");
		assert.equal("thinking_budget" in max.body, false);

		const off = await capture(t, "qwen", modelId, effort("none"));
		assert.equal(off.body.enable_thinking, false);
		assert.equal("reasoning_effort" in off.body, false);
	});
}

for (const modelId of ["glm-5.4", "glm-5.3"]) {
	test(`qwen/${modelId}: hosted thinking-only GLM gets reasoning_effort only`, async (t) => {
		const { model, body } = await capture(t, "qwen", modelId, effort("low"));
		assert.deepEqual(menuOf(model).enum, ["low", "high", "max"]);
		assert.equal(body.reasoning_effort, "low");
		assert.equal("enable_thinking" in body, false);
		assert.equal("thinking" in body, false);
		assert.equal("thinking_budget" in body, false);

		for (const legacy of [false, true]) {
			const off = await capture(t, "qwen", modelId, effort("none", legacy));
			assert.equal("enable_thinking" in off.body, false);
			assert.equal("reasoning_effort" in off.body, false);
			assert.equal("thinking" in off.body, false);
		}
	});
}

test("qwen/deepseek-v4.1-flash-1214: effort uses reasoning_effort; None uses enable_thinking=false", async (t) => {
	const { model, body } = await capture(t, "qwen", "deepseek-v4.1-flash-1214", effort("low"));
	assert.deepEqual(menuOf(model).enum, ["none", "low", "high", "max"]);
	assert.equal(body.reasoning_effort, "low");
	assert.equal("enable_thinking" in body, false);
	assert.equal("thinking_budget" in body, false);

	const onOnly = await capture(t, "qwen", "deepseek-v4.1-flash-1214", effort("on", true));
	assert.equal(onOnly.body.enable_thinking, true);
	assert.equal("reasoning_effort" in onOnly.body, false);

	const off = await capture(t, "qwen", "deepseek-v4.1-flash-1214", effort("none"));
	assert.equal(off.body.enable_thinking, false);
	assert.equal("reasoning_effort" in off.body, false);
});

test("qwen/auto backfills reasoning_content on tool loops without echoing stale traces on plain turns when off", async (t) => {
	const { body } = await capture(t, "qwen", "auto", {}, [
		userMessage(),
		assistantToolCall("call_1", "planning"),
		toolResult("call_1"),
		assistantToolCall("call_2"),
		toolResult("call_2"),
	], TOOLS);
	assert.equal(body.messages[1].reasoning_content, "planning");
	assert.equal(body.messages[3].reasoning_content, "");
});

// ─── Tencent plans & TokenHub ────────────────────────────────────────────────

test("Tencent endpoints and non-thinking tc-code-latest contracts", async (t) => {
	const coding = getVendorConfig("tencent-coding-plan");
	const plan = getVendorConfig("tencent-token-plan");
	const hub = getVendorConfig("tencent-tokenhub");
	assert.equal(coding.defaultBaseUrl, "https://api.lkeap.cloud.tencent.com/coding/v3");
	assert.equal(plan.defaultBaseUrl, "https://tokenhub.tencentmaas.com/plan/v3");
	assert.equal(hub.defaultBaseUrl, "https://tokenhub.tencentmaas.com/v1");

	for (const vendorId of ["tencent-coding-plan", "tencent-token-plan"]) {
		const { model, body } = await capture(t, vendorId, "tc-code-latest", effort("high"), [], TOOLS);
		assert.equal("configurationSchema" in model, false);
		assertNoThinkingFields(body);
	}

	const hubTc = await capture(t, "tencent-tokenhub", "glm-5.4", effort("high"));
	assert.equal(hubTc.body.reasoning_effort, "high");
});

for (const vendorId of ["tencent-token-plan", "tencent-tokenhub"]) {
	for (const modelId of ["hy4", "hy4-flash"]) {
		test(`${vendorId}/${modelId}: none|high menu maps disable to thinking.type (never no_think)`, async (t) => {
			const { model, body } = await capture(t, vendorId, modelId, {});
			const menu = menuOf(model);
			assert.deepEqual(menu.enum, ["none", "high"]);
			assert.equal(menu.default, "high");
			assert.equal(model.maxInputTokens, 983040);
			assert.equal(model.maxOutputTokens, 65536);
			assert.deepEqual(body.thinking, { type: "enabled" });
			assert.equal(body.reasoning_effort, "high");

			const low = await capture(t, vendorId, modelId, effort("low"));
			assert.equal(low.body.reasoning_effort, "high");

			const off = await capture(t, vendorId, modelId, effort("none"));
			assert.deepEqual(off.body.thinking, { type: "disabled" });
			assert.equal("reasoning_effort" in off.body, false);
		});
	}

	for (const modelId of ["glm-5.4", "glm-5.3", "glm-5.3-flash", "kimi-k3", "kimi-k3.1-pro"]) {
		test(`${vendorId}/${modelId}: always-on models take reasoning_effort only`, async (t) => {
			const { body } = await capture(t, vendorId, modelId, effort("max"));
			assert.equal(body.reasoning_effort, "max");
			assert.equal("thinking" in body, false);

			const off = await capture(t, vendorId, modelId, effort("none"));
			assertNoThinkingFields(off.body);
		});
	}
	test(`${vendorId}/glm-5.2: none|high|max menu sends thinking object plus effort when on`, async (t) => {
		const { model, body } = await capture(t, vendorId, "glm-5.2", effort("max"));
		assert.deepEqual(menuOf(model).enum, ["none", "high", "max"]);
		assert.deepEqual(body.thinking, { type: "enabled" });
		assert.equal(body.reasoning_effort, "max");

		const off = await capture(t, vendorId, "glm-5.2", effort("none"));
		assert.deepEqual(off.body.thinking, { type: "disabled" });
		assert.equal("reasoning_effort" in off.body, false);
	});
}

test("tencent-tokenhub/hy3: none|low|high menu retained only on TokenHub", async (t) => {
	const { model, body } = await capture(t, "tencent-tokenhub", "hy3", effort("low"));
	assert.deepEqual(menuOf(model).enum, ["none", "low", "high"]);
	assert.equal(model.maxInputTokens, 192000);
	assert.equal(model.maxOutputTokens, 128000);
	assert.deepEqual(body.thinking, { type: "enabled" });
	assert.equal(body.reasoning_effort, "low");

	const off = await capture(t, "tencent-tokenhub", "hy3", effort("none"));
	assert.deepEqual(off.body.thinking, { type: "disabled" });
	assert.equal("reasoning_effort" in off.body, false);
});

for (const [vendorId, deepseekId] of [
	["tencent-token-plan", "deepseek-v4.1-flash-1214"],
	["tencent-tokenhub", "deepseek-v4.1-flash"],
]) {
	test(`${vendorId}/${deepseekId}: thinking + reasoning_effort, echoes reasoning without fabricating missing traces`, async (t) => {
		const { model, body } = await capture(t, vendorId, deepseekId, effort("max"));
		assert.deepEqual(menuOf(model).enum, ["none", "low", "high", "max"]);
		assert.deepEqual(body.thinking, { type: "enabled" });
		assert.equal(body.reasoning_effort, "max");

		const off = await capture(t, vendorId, deepseekId, effort("none"));
		assert.deepEqual(off.body.thinking, { type: "disabled" });
		assert.equal("reasoning_effort" in off.body, false);

		const history = await capture(t, vendorId, deepseekId, {}, [
			userMessage(),
			assistantToolCall("call_1", "trace from deepseek"),
			toolResult("call_1"),
			assistantToolCall("call_2"),
			toolResult("call_2"),
		], TOOLS);
		assert.equal(history.body.messages[1].reasoning_content, "trace from deepseek");
		assert.equal("reasoning_content" in history.body.messages[3], false);
	});
}

// ─── Volcengine Coding / Agent / Ark ─────────────────────────────────────────

for (const vendorId of ["volcengine", "volcengine-agent-plan"]) {
	for (const modelId of ["glm-5.4", "glm-5.3-flash", "kimi-k3.1-pro", "kimi-k3.2-flash"]) {
		test(`${vendorId}/${modelId}: effort-only always-on serialization`, async (t) => {
			const { model, body } = await capture(t, vendorId, modelId, effort("max"));
			assert.deepEqual(menuOf(model).enum, ["low", "high", "max"]);
			assert.equal(body.reasoning_effort, "max");
			assert.equal("thinking" in body, false);

			const off = await capture(t, vendorId, modelId, effort("none"));
			assertNoThinkingFields(off.body);
		});
	}

	test(`${vendorId}/doubao-seed-2.2-turbo: thinking object + effort; no reasoning_content echo`, async (t) => {
		const { model, body } = await capture(t, vendorId, "doubao-seed-2.2-turbo", effort("low"));
		assert.deepEqual(menuOf(model).enum, ["none", "low", "high", "max"]);
		assert.deepEqual(body.thinking, { type: "enabled" });
		assert.equal(body.reasoning_effort, "low");

		const off = await capture(t, vendorId, "doubao-seed-2.2-turbo", effort("none"));
		assert.deepEqual(off.body.thinking, { type: "disabled" });
		assert.equal("reasoning_effort" in off.body, false);

		const history = await capture(t, vendorId, "doubao-seed-2.2-turbo", {}, [
			userMessage(),
			assistantToolCall("call_1", "encrypted internally"),
			toolResult("call_1"),
		], TOOLS);
		assert.equal("reasoning_content" in history.body.messages[1], false);
	});

	test(`${vendorId} DeepSeek V4.1 Flash: thinking toggle, reasoning_content echo and tool-loop backfill`, async (t) => {
		const { body } = await capture(t, vendorId, "deepseek-v4.1-flash-1214", effort("high"), [
			userMessage(),
			assistantToolCall("call_1", "inspect repo"),
			toolResult("call_1"),
			assistantToolCall("call_2"),
			toolResult("call_2"),
		], TOOLS);
		assert.deepEqual(body.thinking, { type: "enabled" });
		assert.equal(body.reasoning_effort, "high");
		assert.equal(body.messages[1].reasoning_content, "inspect repo");
		assert.equal(body.messages[3].reasoning_content, "");

		const off = await capture(t, vendorId, "deepseek-v4.1-flash-1214", effort("none"));
		assert.deepEqual(off.body.thinking, { type: "disabled" });
		assert.equal("reasoning_effort" in off.body, false);
	});
}

test("volcengine-agent-plan/minimax-m4: Agent-only toggle model, not on Coding Plan", async (t) => {
	assert.equal(getVendorConfig("volcengine").models.some((m) => m.id === "minimax-m4"), false);
	const { model, body } = await capture(t, "volcengine-agent-plan", "minimax-m4", {});
	assert.deepEqual(menuOf(model).enum, ["none", "on"]);
	assert.deepEqual(body.thinking, { type: "enabled" });
	assert.equal("reasoning_effort" in body, false);

	const off = await capture(t, "volcengine-agent-plan", "minimax-m4", effort("none"));
	assert.deepEqual(off.body.thinking, { type: "disabled" });
});

test("volcengine-ark: effort-only snapshots vs hybrid thinking-object snapshots", async (t) => {
	for (const modelId of ["glm-5-4-261123", "glm-5-3-flash-260828", "kimi-k3-1-pro-261024"]) {
		const { model, body } = await capture(t, "volcengine-ark", modelId, effort("max"));
		assert.deepEqual(menuOf(model).enum, ["low", "high", "max"]);
		assert.equal(body.reasoning_effort, "max");
		assert.equal("thinking" in body, false);

		const off = await capture(t, "volcengine-ark", modelId, effort("none"));
		assertNoThinkingFields(off.body);
	}

	const glm52 = await capture(t, "volcengine-ark", "glm-5-2-260617", effort("high"), [
		userMessage(),
		assistantToolCall("call_1", "glm reasoning"),
		toolResult("call_1"),
	]);
	assert.deepEqual(menuOf(glm52.model).enum, ["none", "high", "max"]);
	assert.deepEqual(glm52.body.thinking, { type: "enabled" });
	assert.equal(glm52.body.reasoning_effort, "high");
	assert.equal(glm52.body.messages[1].reasoning_content, "glm reasoning");

	const glm52Off = await capture(t, "volcengine-ark", "glm-5-2-260617", effort("none"));
	assert.deepEqual(glm52Off.body.thinking, { type: "disabled" });

	const ds = await capture(t, "volcengine-ark", "deepseek-v4-1-flash-261214", effort("max"), [
		userMessage(),
		assistantToolCall("call_1"),
		toolResult("call_1"),
	], TOOLS);
	assert.deepEqual(menuOf(ds.model).enum, ["none", "low", "high", "max"]);
	assert.deepEqual(ds.body.thinking, { type: "enabled" });
	assert.equal(ds.body.reasoning_effort, "max");
	assert.equal(ds.body.messages[1].reasoning_content, "");

	const dsOff = await capture(t, "volcengine-ark", "deepseek-v4-1-flash-261214", effort("none"));
	assert.deepEqual(dsOff.body.thinking, { type: "disabled" });
	assert.equal("reasoning_effort" in dsOff.body, false);
});

test("volcengine-ark: reasoning_content echo follows Ark's plaintext list by exact model ID", async (t) => {
	const toolLoop = [
		userMessage(),
		assistantToolCall("call_1", "prior reasoning"),
		toolResult("call_1"),
		assistantToolCall("call_2"),
		toolResult("call_2"),
	];

	const glm54 = await capture(t, "volcengine-ark", "glm-5-4-261123", effort("high"), toolLoop, TOOLS);
	assert.equal(glm54.body.messages[1].reasoning_content, "prior reasoning");
	assert.equal(glm54.body.messages[3].reasoning_content, "");

	// On the plaintext list, but Ark does not require the field: echo only, no "" backfill.
	const mini = await capture(t, "volcengine-ark", "doubao-seed-2-0-mini-260428", effort("high"), toolLoop, TOOLS);
	assert.equal(mini.body.messages[1].reasoning_content, "prior reasoning");
	assert.equal("reasoning_content" in mini.body.messages[3], false);

	const pro = await capture(t, "volcengine-ark", "doubao-seed-2-0-pro-260215", effort("high"), toolLoop, TOOLS);
	assert.equal(pro.body.messages[1].reasoning_content, "prior reasoning");
	assert.equal(pro.body.messages[3].reasoning_content, "");

	for (const modelId of [
		"glm-5-3-flash-260828", "kimi-k3-1-pro-261024",
		"doubao-seed-2-0-lite-260428", "doubao-seed-2-2-turbo-261215",
	]) {
		const { body } = await capture(t, "volcengine-ark", modelId, effort("high"), toolLoop, TOOLS);
		for (const index of [1, 3]) {
			assert.equal("reasoning_content" in body.messages[index], false, `${modelId} message ${index}`);
		}
	}
});

for (const vendorId of ["volcengine", "volcengine-agent-plan"]) {
	test(`${vendorId}: hosted GLM/Kimi stay off the reasoning_content echo list`, async (t) => {
		for (const modelId of ["glm-5.4", "kimi-k3.1-pro", "kimi-k3.2-flash"]) {
			const { body } = await capture(t, vendorId, modelId, effort("high"), [
				userMessage(),
				assistantToolCall("call_1", "prior reasoning"),
				toolResult("call_1"),
				assistantToolCall("call_2"),
				toolResult("call_2"),
			], TOOLS);
			for (const index of [1, 3]) {
				assert.equal("reasoning_content" in body.messages[index], false, `${modelId} message ${index}`);
			}
		}
	});
}

// ─── SCNet ───────────────────────────────────────────────────────────────────

test("scnet-token-plan/DeepSeek-V4.1-Flash-1017: enable_thinking + reasoning_effort", async (t) => {
	const { model, body } = await capture(t, "scnet-token-plan", "DeepSeek-V4.1-Flash-1017", effort("max"));
	const menu = menuOf(model);
	assert.deepEqual(menu.enum, ["none", "high", "max"]);
	assert.equal(menu.default, "high");
	assert.equal(body.enable_thinking, true);
	assert.equal(body.reasoning_effort, "max");
	assert.equal("thinking" in body, false);

	const low = await capture(t, "scnet-token-plan", "DeepSeek-V4.1-Flash-1017", effort("low"));
	assert.equal(low.body.enable_thinking, true);
	assert.equal(low.body.reasoning_effort, "high");

	const off = await capture(t, "scnet-token-plan", "DeepSeek-V4.1-Flash-1017", effort("none"));
	assert.equal(off.body.enable_thinking, false);
	assert.equal("reasoning_effort" in off.body, false);
});

test("scnet-token-plan/Kimi-K3.1-Pro: always-on effort-only serialization", async (t) => {
	const { model, body } = await capture(t, "scnet-token-plan", "Kimi-K3.1-Pro", effort("low"));
	assert.deepEqual(menuOf(model).enum, ["low", "high", "max"]);
	assert.equal(model.maxOutputTokens, 131072);
	assert.equal(body.reasoning_effort, "low");
	assert.equal("enable_thinking" in body, false);
	assert.equal("thinking" in body, false);

	const off = await capture(t, "scnet-token-plan", "Kimi-K3.1-Pro", effort("none", true));
	assertNoThinkingFields(off.body);
});

// ─── LongCat ─────────────────────────────────────────────────────────────────

for (const modelId of ["LongCat-2.5", "LongCat-2.6-Flash-Preview"]) {
	test(`longcat/${modelId}: thinking object toggle, no reasoning_content echo`, async (t) => {
		const { model, body } = await capture(t, "longcat", modelId, {});
		assert.deepEqual(menuOf(model).enum, ["none", "on"]);
		assert.equal(model.maxInputTokens, 1048576);
		assert.equal(model.maxOutputTokens, 262144);
		assert.equal(model.capabilities.imageInput, true);
		assert.deepEqual(body.thinking, { type: "enabled" });
		assert.equal("reasoning_effort" in body, false);

		const off = await capture(t, "longcat", modelId, effort("none"), [
			userMessage(),
			assistantToolCall("call_1", "internal"),
			toolResult("call_1"),
		]);
		assert.deepEqual(off.body.thinking, { type: "disabled" });
		assert.equal("reasoning_content" in off.body.messages[1], false);
	});
}

// ─── SenseNova ───────────────────────────────────────────────────────────────

test("sensenova/glm-5.3: always-on effort-only reasoning_effort", async (t) => {
	const { model, body } = await capture(t, "sensenova", "glm-5.3", effort("max"));
	assert.deepEqual(menuOf(model).enum, ["low", "high", "max"]);
	assert.equal(model.maxOutputTokens, 131072);
	assert.equal(body.reasoning_effort, "max");
	assert.equal("thinking" in body, false);
	assert.equal("enable_thinking" in body, false);

	const off = await capture(t, "sensenova", "glm-5.3", effort("none"));
	assertNoThinkingFields(off.body);
});

for (const modelId of ["sensenova-6.9-flash", "deepseek-flash"]) {
	test(`sensenova/${modelId}: literal reasoning_effort none and none-low-high-max menu`, async (t) => {
		const { model, body } = await capture(t, "sensenova", modelId, {});
		const menu = menuOf(model);
		assert.deepEqual(menu.enum, ["none", "low", "high", "max"]);
		assert.equal(menu.default, "high");
		assert.equal(model.maxOutputTokens, 393216);
		assert.equal(body.reasoning_effort, "high");
		assert.equal("thinking" in body, false);

		for (const tier of ["low", "high", "max"]) {
			const run = await capture(t, "sensenova", modelId, effort(tier));
			assert.equal(run.body.reasoning_effort, tier);
		}

		const off = await capture(t, "sensenova", modelId, effort("none"));
		assert.equal(off.body.reasoning_effort, "none");
	});
}

test("sensenova/deepseek-flash backfills tool-loop reasoning while 6.9-flash does not", async (t) => {
	const history = [userMessage(), assistantToolCall("call_1"), toolResult("call_1")];
	const ds = await capture(t, "sensenova", "deepseek-flash", {}, history, TOOLS);
	assert.equal(ds.body.messages[1].reasoning_content, "");

	const flash = await capture(t, "sensenova", "sensenova-6.9-flash", {}, history, TOOLS);
	assert.equal("reasoning_content" in flash.body.messages[1], false);
});

// ─── Umans ───────────────────────────────────────────────────────────────────

test("umans-ai-coding-plan/umans-ergo: locked model exposes no schema and sends no thinking fields", async (t) => {
	for (const options of [{}, effort("high"), effort("none")]) {
		const { model, body } = await capture(t, "umans-ai-coding-plan", "umans-ergo", options);
		assert.equal("configurationSchema" in model, false);
		assert.equal(model.capabilities.imageInput, false);
		assertNoThinkingFields(body);
	}
});

test("umans-ai-coding-plan/umans-glm-5.4: low|high|max effort-only while thinking on", async (t) => {
	const { model, body } = await capture(t, "umans-ai-coding-plan", "umans-glm-5.4", effort("max"));
	assert.deepEqual(menuOf(model).enum, ["low", "high", "max"]);
	assert.equal(body.reasoning_effort, "max");
	assert.equal("thinking" in body, false);

	const off = await capture(t, "umans-ai-coding-plan", "umans-glm-5.4", effort("none"));
	assertNoThinkingFields(off.body);
});

for (const [modelId, output] of [["umans-coder", 393215], ["umans-flash", 32768], ["umans-kimi-k3.1-pro", 131071]]) {
	test(`umans-ai-coding-plan/${modelId}: none|low|high|max menu`, async (t) => {
		const { model, body } = await capture(t, "umans-ai-coding-plan", modelId, effort("low"));
		assert.deepEqual(menuOf(model).enum, ["none", "low", "high", "max"]);
		assert.equal(model.maxOutputTokens, output);
		assert.equal(body.reasoning_effort, "low");
		assert.equal("thinking" in body, false);

		const off = await capture(t, "umans-ai-coding-plan", modelId, effort("none"));
		assert.deepEqual(off.body.thinking, { type: "disabled" });
		assert.equal("reasoning_effort" in off.body, false);
	});
}

// ─── MiMo ────────────────────────────────────────────────────────────────────

for (const vendorId of ["mimo-token-plan-cn", "mimo-token-plan-sgp", "mimo-token-plan-ams", "mimo"]) {
	test(`${vendorId}: UltraSpeed tier toggle and tool-loop-only backfill`, async (t) => {
		const { model, body } = await capture(t, vendorId, "mimo-v2.6-pro-ultraspeed", {
			modelOptions: { maxTokens: 4096 },
		}, [
			userMessage(),
			assistantToolCall("call_1", "tool thought"),
			toolResult("call_1"),
			{ role: mockVscode.LanguageModelChatMessageRole.Assistant, content: [new MockLanguageModelTextPart("plain reply")] },
			assistantToolCall("call_2"),
			toolResult("call_2"),
		], TOOLS);
		assert.deepEqual(menuOf(model).enum, ["none", "on"]);
		assert.deepEqual(body.thinking, { type: "enabled" });
		assert.equal(body.max_completion_tokens, 4096);
		assert.equal("max_tokens" in body, false);
		assert.equal(body.messages[1].reasoning_content, "tool thought");
		assert.equal("reasoning_content" in body.messages[3], false);
		assert.equal(body.messages[4].reasoning_content, "");

		const off = await capture(t, vendorId, "mimo-v2.6-pro-ultraspeed", effort("none"), [
			userMessage(),
			assistantToolCall("call_1"),
			toolResult("call_1"),
		], TOOLS);
		assert.deepEqual(off.body.thinking, { type: "disabled" });
		assert.equal("reasoning_content" in off.body.messages[1], false);
	});
}

// ─── Alibaba Coding Plan ─────────────────────────────────────────────────────

for (const vendorId of ["alibaba-coding-plan-cn", "alibaba-coding-plan"]) {
	test(`${vendorId}/qwen3.5-plus: enable_thinking toggle with 65,536 output cap`, async (t) => {
		const { model, body } = await capture(t, vendorId, "qwen3.5-plus", {});
		assert.deepEqual(menuOf(model).enum, ["none", "on"]);
		assert.equal(model.maxOutputTokens, 65536);
		assert.equal(body.enable_thinking, true);
		assert.equal("thinking_budget" in body, false);

		const off = await capture(t, vendorId, "qwen3.5-plus", effort("none"));
		assert.equal(off.body.enable_thinking, false);
	});
}

// ─── SiliconFlow ─────────────────────────────────────────────────────────────

test("siliconflow/openai/gpt-oss-120b: toolCalling disabled in catalog and picker", async (t) => {
	assert.equal(getVendorConfig("siliconflow").models.find((m) => m.id === "openai/gpt-oss-120b").capabilities.toolCalling, false);
	const { model, body } = await capture(t, "siliconflow", "openai/gpt-oss-120b", effort("high"));
	assert.equal(model.capabilities.toolCalling, false);
	assert.equal(body.enable_thinking, true);
	assert.equal(body.thinking_budget, 16384);
});

test("siliconflow/moonshotai/Kimi-K3.1-Pro: maps effort tiers to enable_thinking + thinking_budget", async (t) => {
	const { model, body } = await capture(t, "siliconflow", "moonshotai/Kimi-K3.1-Pro", effort("high"));
	assert.deepEqual(menuOf(model).enum, ["low", "high", "max"]);
	assert.equal(body.enable_thinking, true);
	assert.equal(body.thinking_budget, 16384);
	assert.equal("reasoning_effort" in body, false);

	const none = await capture(t, "siliconflow", "moonshotai/Kimi-K3.1-Pro", effort("none"));
	assert.equal(none.body.enable_thinking, true);
	assert.equal("thinking_budget" in none.body, false);
});

test("siliconflow-cn hosted GLM-5.3 / GLM-5.2: native reasoning_effort without enable_thinking", async (t) => {
	const { body } = await capture(t, "siliconflow-cn", "zai-org/GLM-5.3", effort("max"));
	assert.equal(body.reasoning_effort, "max");
	assert.equal("enable_thinking" in body, false);
	assert.equal("thinking_budget" in body, false);

	const glm52 = await capture(t, "siliconflow-cn", "zai-org/GLM-5.2", effort("high"));
	assert.deepEqual(menuOf(glm52.model).enum, ["high", "max"]);
	assert.equal(glm52.body.reasoning_effort, "high");
	assert.equal("enable_thinking" in glm52.body, false);
});

test("siliconflow-cn Kimi-K2.6 and DeepSeek-V4-Pro follow their toggle/effort contracts", async (t) => {
	const kimi = await capture(t, "siliconflow-cn", "Pro/moonshotai/Kimi-K2.6", {});
	assert.deepEqual(menuOf(kimi.model).enum, ["none", "on"]);
	assert.equal(kimi.body.enable_thinking, true);

	const kimiOff = await capture(t, "siliconflow-cn", "Pro/moonshotai/Kimi-K2.6", effort("none"));
	assert.equal(kimiOff.body.enable_thinking, false);

	const ds = await capture(t, "siliconflow-cn", "deepseek-ai/DeepSeek-V4-Pro", effort("max"));
	assert.deepEqual(menuOf(ds.model).enum, ["none", "high", "max"]);
	assert.equal(ds.body.enable_thinking, true);
	assert.equal(ds.body.thinking_budget, 32768);

	const dsOff = await capture(t, "siliconflow-cn", "deepseek-ai/DeepSeek-V4-Pro", effort("none"));
	assert.equal(dsOff.body.enable_thinking, false);
	assert.equal("thinking_budget" in dsOff.body, false);
});
