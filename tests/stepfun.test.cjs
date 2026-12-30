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

const sharedModels = [
	{
		id: "step-5", maxInputTokens: 1000000, maxOutputTokens: 65536, imageInput: true,
		efforts: ["low", "medium", "high", "xhigh", "max"], defaultEffort: "high",
	},
	{
		id: "step-3.7-flash", maxInputTokens: 256000, maxOutputTokens: 256000, imageInput: true,
		efforts: ["low", "medium", "high"], defaultEffort: "medium",
	},
	{
		id: "step-3.5-flash", maxInputTokens: 256000, maxOutputTokens: 256000, imageInput: false,
		efforts: ["low", "high"], defaultEffort: "high",
	},
	{
		id: "step-3.5-flash-2603", maxInputTokens: 256000, maxOutputTokens: 256000, imageInput: false,
		efforts: ["low", "high"], defaultEffort: "high",
	},
	{
		id: "deepseek-v4.1-flash", maxInputTokens: 1000000, maxOutputTokens: 384000, imageInput: true,
		efforts: ["none", "low", "high", "max"], defaultEffort: "high", toggleable: true,
	},
];
const vendors = [
	{
		id: "stepfun-step-plan",
		baseUrl: "https://api.stepfun.ai/step_plan/v1",
		models: sharedModels,
	},
	{
		id: "stepfun-step-plan-cn",
		baseUrl: "https://api.stepfun.com/step_plan/v1",
		models: [...sharedModels],
	},
];
const token = {
	isCancellationRequested: false,
	onCancellationRequested: () => ({ dispose() {} }),
};

function prepareProvider(vendorId) {
	const vendor = getVendorConfig(vendorId);
	assert.ok(vendor, `${vendorId} must be available`);
	const provider = new MultiModelChatProvider(vendor);
	const models = provider.provideLanguageModelChatInformation(
		{ configuration: { apiKey: "test-key" } }, token,
	);
	return { vendor, provider, models };
}

async function captureRequest(t, expectedVendor, modelId, options) {
	const { provider, models } = prepareProvider(expectedVendor.id);
	const model = models.find((entry) => entry.id === modelId);
	assert.ok(model, `${expectedVendor.id}/${modelId} must be available`);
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
	// Compare against literal regional endpoints, not the catalog under test.
	assert.equal(requests[0].url, `${expectedVendor.baseUrl}/chat/completions`);
	const { body } = requests[0];
	assert.equal(body.model, modelId);
	assert.equal(body.stream, true);
	assert.equal(body.reasoning_format, "deepseek-style");
	// Step's native contract has no thinking toggle, including for None/On.
	assert.equal("thinking" in body, false);
	assert.equal("enable_thinking" in body, false);
	assert.equal("thinking_budget" in body, false);
	assert.equal("max_completion_tokens" in body, false);
	if (options.modelOptions?.maxTokens !== undefined) {
		assert.equal(body.max_tokens, options.modelOptions.maxTokens);
	} else {
		assert.equal("max_tokens" in body, false);
	}
	return { model, body };
}

function effortOptions(legacy, effort) {
	return legacy
		? { modelOptions: { thinkingBudget: effort, maxTokens: 4096 } }
		: { modelConfiguration: { reasoningEffort: effort }, modelOptions: { maxTokens: 4096 } };
}

for (const expectedVendor of vendors) {
	const vendorId = expectedVendor.id;
	test(`${vendorId}: catalog and picker retain exact order without duplicate IDs`, () => {
		const { vendor, models } = prepareProvider(vendorId);
		assert.equal(vendor.defaultBaseUrl, expectedVendor.baseUrl);
		assert.equal(vendor.thinkingCapable, true);
		const expectedIds = expectedVendor.models.map((model) => model.id);
		for (const entries of [vendor.models, models]) {
			const ids = entries.map((model) => model.id);
			assert.equal(new Set(ids).size, ids.length);
			// This also guards against accidentally adding the CN-only router internationally.
			assert.deepEqual(ids, expectedIds);
		}
		for (const expected of expectedVendor.models) {
			const definition = vendor.models.find((model) => model.id === expected.id);
			assert.equal(definition.baseUrl, expectedVendor.baseUrl, expected.id);
			assert.equal(definition.thinking, true, expected.id);
			assert.equal(definition.thinkingEffortSupport, true, expected.id);
			for (const model of [definition, models.find((entry) => entry.id === expected.id)]) {
				assert.equal(model.maxInputTokens, expected.maxInputTokens, expected.id);
				assert.equal(model.maxOutputTokens, expected.maxOutputTokens, expected.id);
				assert.equal(model.capabilities.imageInput, expected.imageInput, expected.id);
				assert.equal(model.capabilities.toolCalling, true, expected.id);
			}
		}
	});

	for (const expected of expectedVendor.models) {
		const modelId = expected.id;
		test(`${vendorId}/${modelId}: exact menu and default effort reach the API`, async (t) => {
			const { model, body } = await captureRequest(t, expectedVendor, modelId, {});
			const menu = model.configurationSchema.properties.reasoningEffort;
			assert.deepEqual(menu.enum, expected.efforts);
			assert.equal(menu.enum.includes("none"), expected.toggleable === true);
			assert.equal(menu.enumItemLabels.includes("None"), expected.toggleable === true);
			assert.equal(menu.default, expected.defaultEffort);
			assert.equal(body.reasoning_effort, expected.defaultEffort);
		});

		for (const legacy of [false, true]) {
			const source = legacy ? "legacy" : "picker";
			if (expected.toggleable) {
				for (const effort of ["low", "high", "max"]) {
					test(`${vendorId}/${modelId}: ${source} effort ${effort}`, async (t) => {
						const { body } = await captureRequest(t, expectedVendor, modelId, effortOptions(legacy, effort));
						assert.equal(body.reasoning_effort, effort);
					});
				}
				test(`${vendorId}/${modelId}: ${source} none disables thinking via reasoning_effort`, async (t) => {
					const { body } = await captureRequest(t, expectedVendor, modelId, effortOptions(legacy, "none"));
					assert.equal(body.reasoning_effort, "none");
				});
				test(`${vendorId}/${modelId}: ${source} on falls back to default high effort`, async (t) => {
					const { body } = await captureRequest(t, expectedVendor, modelId, effortOptions(legacy, "on"));
					assert.equal(body.reasoning_effort, "high");
				});
			} else {
				for (const effort of expected.efforts) {
					test(`${vendorId}/${modelId}: ${source} effort ${effort}`, async (t) => {
						const { body } = await captureRequest(t, expectedVendor, modelId, effortOptions(legacy, effort));
						assert.equal(body.reasoning_effort, effort);
					});
				}
				for (const effort of ["none", "on"]) {
					test(`${vendorId}/${modelId}: ${source} ${effort} sends neither a disable nor an effort`, async (t) => {
						const { body } = await captureRequest(t, expectedVendor, modelId, effortOptions(legacy, effort));
						assert.equal("reasoning_effort" in body, false);
					});
				}
			}
			const unsupported = ["low", "medium", "high", "xhigh", "max"]
				.filter((effort) => !expected.efforts.includes(effort));
			for (const effort of unsupported) {
				test(`${vendorId}/${modelId}: unsupported ${source} ${effort} clamps to high`, async (t) => {
					const { body } = await captureRequest(t, expectedVendor, modelId, effortOptions(legacy, effort));
					assert.equal(body.reasoning_effort, "high");
					assert.ok(expected.efforts.includes(body.reasoning_effort));
				});
			}
		}

		test(`${vendorId}/${modelId}: picker effort takes precedence over legacy None`, async (t) => {
			const { body } = await captureRequest(t, expectedVendor, modelId, {
				modelConfiguration: { reasoningEffort: "low" },
				modelOptions: { thinkingBudget: "none", maxTokens: 4096 },
			});
			assert.equal(body.reasoning_effort, "low");
		});
	}
}
