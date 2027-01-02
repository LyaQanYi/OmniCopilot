const assert = require("node:assert/strict");
const Module = require("node:module");
const { test } = require("node:test");

// Run the real provider and HTTP serializer outside the VS Code host.
const load = Module._load;
Module._load = function (id, ...args) {
	if (id === "vscode") {
		return { workspace: { getConfiguration: () => ({ get: (_key, fallback) => fallback }) } };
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

async function captureRequest(t, vendorId, modelId, options) {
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
		await provider.provideLanguageModelChatResponse(model, [], options, { report() {} }, token);
	} finally {
		fetch.mock.restore();
	}
	assert.equal(requests.length, 1);
	assert.equal(requests[0].url, `${vendor.defaultBaseUrl}/chat/completions`);
	assert.equal(requests[0].body.model, modelId);
	return { model, body: requests[0].body };
}

for (const vendorId of ["minimax", "minimax-intl"]) {
	test(`${vendorId}: current model catalog and official endpoint`, () => {
		const vendor = getVendorConfig(vendorId);
		assert.deepEqual(vendor.models.map((model) => model.id), [
			"MiniMax-M4", "MiniMax-M3.1-Flash", "MiniMax-M3", "DeepSeek-Flash",
		]);
		assert.equal(vendor.defaultBaseUrl, vendorId === "minimax"
			? "https://api.minimax.cn/v1" : "https://api.minimax.io/v1");
		for (const model of vendor.models) {
			assert.equal(model.baseUrl, vendor.defaultBaseUrl);
			assert.equal(model.maxInputTokens, 1000000);
			const expectedOutput = model.id === "MiniMax-M4" ? 262144
				: model.id === "DeepSeek-Flash" ? 393216 : 524288;
			assert.equal(model.maxOutputTokens, expectedOutput);
			assert.deepEqual(model.capabilities, { imageInput: true, toolCalling: true });
		}
	});
	for (const modelId of ["MiniMax-M4", "MiniMax-M3.1-Flash"]) {
		test(`${vendorId}/${modelId}: default picker effort reaches the API`, async (t) => {
			const { model, body } = await captureRequest(t, vendorId, modelId, {
				modelOptions: { maxTokens: modelId === "MiniMax-M4" ? 262144 : 524288 },
			});
			const menu = model.configurationSchema.properties.reasoningEffort;
			assert.deepEqual(menu.enum, ["low", "medium", "high", "xhigh", "max"]);
			assert.equal(menu.default, "high");
			assert.equal(body.reasoning_effort, menu.default);
			assert.equal(body.max_completion_tokens, modelId === "MiniMax-M4" ? 262144 : 524288);
			assert.equal("max_tokens" in body, false);
			assert.equal("reasoning_format" in body, false);
			assert.deepEqual(body.thinking, { type: "adaptive" });
		});
		for (const effort of ["low", "medium", "high", "xhigh", "max"]) {
			test(`${vendorId}/${modelId}: picker effort ${effort}`, async (t) => {
				const { body } = await captureRequest(t, vendorId, modelId, {
					modelConfiguration: { reasoningEffort: effort },
				});
				assert.equal(body.reasoning_effort, effort);
				assert.deepEqual(body.thinking, { type: "adaptive" });
			});
		}
		for (const legacy of [false, true]) {
			test(`${vendorId}/${modelId}: ${legacy ? "legacy" : "picker"} None cannot disable thinking`, async (t) => {
				const { body } = await captureRequest(t, vendorId, modelId, legacy
					? { modelOptions: { thinkingBudget: "none" } }
					: { modelConfiguration: { reasoningEffort: "none" } });
				assert.deepEqual(body.thinking, { type: "adaptive" });
				assert.equal("reasoning_effort" in body, false);
			});
		}
	}
	test(`${vendorId}/MiniMax-M3: None still disables thinking`, async (t) => {
		const { body } = await captureRequest(t, vendorId, "MiniMax-M3", {
			modelConfiguration: { reasoningEffort: "none" },
		});
		assert.deepEqual(body.thinking, { type: "disabled" });
		assert.equal("reasoning_effort" in body, false);
	});
	test(`${vendorId}/DeepSeek-Flash: default menu, adaptive thinking and completion tokens`, async (t) => {
		const { model, body } = await captureRequest(t, vendorId, "DeepSeek-Flash", {
			modelOptions: { maxTokens: 4096 },
		});
		const menu = model.configurationSchema.properties.reasoningEffort;
		assert.deepEqual(menu.enum, ["none", "low", "medium", "high", "xhigh", "max"]);
		assert.equal(menu.default, "high");
		assert.equal(body.reasoning_effort, "high");
		assert.deepEqual(body.thinking, { type: "adaptive" });
		assert.equal(body.max_completion_tokens, 4096);
		assert.equal("max_tokens" in body, false);
		assert.equal("reasoning_format" in body, false);
	});
	for (const effort of ["low", "medium", "high", "xhigh", "max"]) {
		test(`${vendorId}/DeepSeek-Flash: picker effort ${effort}`, async (t) => {
			const { body } = await captureRequest(t, vendorId, "DeepSeek-Flash", {
				modelConfiguration: { reasoningEffort: effort },
			});
			assert.equal(body.reasoning_effort, effort);
			assert.deepEqual(body.thinking, { type: "adaptive" });
		});
	}
	for (const legacy of [false, true]) {
		test(`${vendorId}/DeepSeek-Flash: ${legacy ? "legacy" : "picker"} None disables thinking`, async (t) => {
			const { body } = await captureRequest(t, vendorId, "DeepSeek-Flash", legacy
				? { modelOptions: { thinkingBudget: "none" } }
				: { modelConfiguration: { reasoningEffort: "none" } });
			assert.deepEqual(body.thinking, { type: "disabled" });
			assert.equal("reasoning_effort" in body, false);
		});
	}
}
