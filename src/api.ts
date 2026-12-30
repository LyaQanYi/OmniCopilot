import type * as vscode from "vscode";
import { randomUUID } from "node:crypto";
import type {
	OpenAIMessage,
	OpenAITool,
	StreamChunk,
	ChatResponse,
	ChatOptions,
	ThinkingEffort,
} from "./types.js";

const CHAT_ENDPOINT = "/chat/completions";
const LIB_VERSION = "0.1.0";
const DEVICE_ID = randomUUID().replace(/-/g, "");

// DashScope-style thinking_budget ladder (range 1-32768, console default
// 4000). Shared by every vendor that maps effort tiers to a token budget:
// qwen / alibaba-coding-plan(-cn) natively, siliconflow(-cn) per models.dev's
// budget_tokens contract (128-32768). "max" spends the whole budget.
const THINKING_BUDGET: Record<ThinkingEffort, number> = {
	low: 1024,
	medium: 4096,
	high: 16384,
	xhigh: 24576,
	max: 32768,
};

export function getKimiExtraHeaders(): Record<string, string> {
	return {
		"User-Agent": `KimiCLI/${LIB_VERSION}`,
		"X-Msh-Platform": "kimi_cli",
		"X-Msh-Version": LIB_VERSION,
		"X-Msh-Device-Name": "anonymous",
		"X-Msh-Device-Id": DEVICE_ID,
	};
}

export class ApiError extends Error {
	constructor(
		message: string,
		public readonly statusCode: number,
		public readonly response?: unknown,
	) {
		super(message);
		this.name = "ApiError";
	}
}

function* parseSSELines(lines: string[]): Generator<StreamChunk> {
	for (const line of lines) {
		const trimmed = line.trim();
		if (!trimmed || !trimmed.startsWith("data:")) continue;

		const data = trimmed.slice(5).trim();
		if (data === "[DONE]") return;

		try {
			yield JSON.parse(data) as StreamChunk;
		} catch {
			// Malformed SSE chunks are non-fatal; skip and continue
		}
	}
}

export class OpenAICompatibleClient {
	private readonly apiKey: string;

	constructor(apiKey: string) {
		this.apiKey = apiKey;
	}

	async *streamChat(
		model: string,
		messages: OpenAIMessage[],
		baseUrl: string,
		options?: ChatOptions,
		cancellationToken?: vscode.CancellationToken,
	): AsyncGenerator<StreamChunk> {
		const abortController = new AbortController();
		const onCancel = cancellationToken?.onCancellationRequested(() => {
			abortController.abort();
		});

		try {
			const response = await this.sendRequest(
				model, messages, baseUrl, true, options, abortController.signal,
			);

			if (!response.body) {
				throw new ApiError("No response body", 0);
			}

			const reader = response.body.getReader();
			const decoder = new TextDecoder();
			let buffer = "";

			try {
				while (true) {
					if (cancellationToken?.isCancellationRequested) {
						reader.cancel();
						break;
					}

					const { done, value } = await reader.read();
					if (done) {
						// Flush remaining buffer
						buffer += decoder.decode();
						break;
					}

					buffer += decoder.decode(value, { stream: true });
					const lines = buffer.split("\n");
					buffer = lines.pop() || "";
					yield* parseSSELines(lines);
				}

				// Flush any remaining data after the stream ends
				if (buffer.trim()) {
					yield* parseSSELines(buffer.split("\n"));
				}
			} finally {
				reader.releaseLock();
			}
		} finally {
			onCancel?.dispose();
		}
	}

	async chat(
		model: string,
		messages: OpenAIMessage[],
		baseUrl: string,
		options?: ChatOptions,
	): Promise<ChatResponse> {
		// Note: chat() has no AbortSignal — it's used only for short connection tests
		const response = await this.sendRequest(model, messages, baseUrl, false, options);
		return response.json() as Promise<ChatResponse>;
	}

	private buildRequestBody(
		model: string,
		messages: OpenAIMessage[],
		stream: boolean,
		options?: ChatOptions,
		includeUsage = true,
	): string {
		const body: Record<string, unknown> = {
			model,
			messages,
			stream,
		};

		if (stream && includeUsage) {
			// Ask for a final usage chunk so the chat UI's context gauge can
			// show real token counts; a 400/422 from an endpoint that rejects
			// it triggers one retry without it (usage reporting is
			// best-effort, never worth failing on).
			body.stream_options = { include_usage: true };
		}

		if (options?.maxTokens !== undefined) {
			// MiniMax deprecates max_tokens in favor of max_completion_tokens
			// (per the MiniMax API reference; the China-facing guides still
			// only mention max_tokens, but the platform tolerates unknown
			// fields). K3 / K3.1 document max_completion_tokens as their
			// output-limit field on the Kimi endpoints (Code Plan and
			// Open Platform); Volcengine-hosted kimi-k3 stays on
			// the Ark max_tokens convention. MiMo's docs and examples use
			// max_completion_tokens exclusively — it caps thinking + answer
			// combined (deep-thinking doc), like the MiniMax field.
			if (
				options.vendorId === "minimax" ||
				options.vendorId === "minimax-intl" ||
				options.vendorId === "mimo-token-plan-cn" ||
				options.vendorId === "mimo-token-plan-sgp" ||
				options.vendorId === "mimo-token-plan-ams" ||
				options.vendorId === "mimo" ||
				((options.vendorId === "moonshot" ||
					options.vendorId === "moonshot-open" ||
					options.vendorId === "moonshot-intl" ||
					options.vendorId === "kimi-code-plan-intl") &&
					(model === "k3" || model === "k3-256k" || model === "kimi-k3" ||
						model === "k3.1-pro" || model === "k3.1-pro-highspeed" ||
						model === "k3.2-flash" ||
						model === "kimi-k3.1-pro" || model === "kimi-k3.1-pro-highspeed" ||
						model === "kimi-k3.2-flash"))
			) {
				body.max_completion_tokens = options.maxTokens;
			} else {
				body.max_tokens = options.maxTokens;
			}
		}
		if (options?.tools !== undefined) {
			body.tools = options.tools;
		}

		// Zhipu/Z.AI only stream tool-call deltas when tool_stream is
		// enabled alongside stream:true (see the GLM-5.3 migration guide).
		if (
			(options?.vendorId === "glm-coding-plan-cn" ||
				options?.vendorId === "glm-coding-plan" ||
				options?.vendorId === "zhipu" ||
				options?.vendorId === "zai" ||
				options?.vendorId === "kuae") &&
			stream &&
			options.tools?.length
		) {
			body.tool_stream = true;
		}

		// Thinking / reasoning support — vendor-specific parameters.
		// Always called: applyThinkingParams handles both enable and disable cases.
		this.applyThinkingParams(
			body,
			options?.vendorId,
			model,
			options?.thinking ?? false,
			options?.thinkingEffort,
		);

		return JSON.stringify(body);
	}

	/**
	 * Map (thinking, effort) to vendor-specific request body fields.
	 *
	 * - `thinking=false` → user picked "None" (or model has no thinking support).
	 *   Most vendors omit thinking fields entirely; deepseek/moonshot send an
	 *   explicit disable signal where the API expects one.
	 * - `thinking=true, effort=undefined` → "On" (vendor has no effort knob).
	 * - `thinking=true, effort=<tier>` → fine-grained reasoning. The provider
	 *   has already clamped effort into the model's menu domain, so branches
	 *   only translate field names and shapes.
	 */
	private applyThinkingParams(
		body: Record<string, unknown>,
		vendorId: string | undefined,
		model: string,
		thinking: boolean,
		effort: ThinkingEffort | undefined,
	): void {
		switch (vendorId) {
			case "deepseek":
				// V4 defaults thinking ON with effort=high, so picking None
				// MUST send an explicit disable — merely omitting
				// reasoning_effort still spends (and bills) reasoning tokens
				// for output we then strip client-side.
				// Effort domain: low|medium|high|xhigh|max where medium/xhigh
				// alias "high"; the menu offers low|high|max, and "On" with
				// no effort sends the API default high explicitly. Retired
				// names (deepseek-v4-flash, deepseek-v4-flash-vision-exp)
				// are served by deepseek-flash and share this behavior.
				if (thinking) {
					body.reasoning_effort = effort ?? "high";
				} else {
					body.thinking = { type: "disabled" };
				}
				break;

			case "qwen":
				// Native Qwen models use enable_thinking; thinking_budget is
				// only for the budget-based Qwen line (3.6/3.7-flash etc.).
				// `auto` routes server-side and must never receive a
				// thinking_budget or reasoning_effort hint.
				if (model === "auto") {
					body.enable_thinking = thinking;
					break;
				}
				// Hybrid Qwen4 and Qwen3.8 models pair enable_thinking with a
				// native reasoning_effort knob (mutually exclusive with
				// thinking_budget). qwen4-max / qwen4-35b-a3b take low|high|xhigh;
				// qwen3.8-max / qwen3.8-flash take low|medium|high (high is
				// promoted to xhigh server-side).
				if (
					model === "qwen4-max" ||
					model === "qwen4-35b-a3b" ||
					model === "qwen3.8-max" ||
					model === "qwen3.8-flash"
				) {
					body.enable_thinking = thinking;
					if (thinking && effort) {
						body.reasoning_effort = effort;
					}
					break;
				}
				// Hosted GLM-5.3 / GLM-5.4 run in thinking-only mode on DashScope:
				// never send enable_thinking (even false), only reasoning_effort.
				if (model === "glm-5.3" || model === "glm-5.4") {
					if (thinking && effort) {
						body.reasoning_effort = effort;
					}
					break;
				}
				// Other DashScope-hosted GLM/DeepSeek models take vendor-native
				// reasoning_effort when thinking; None falls through to
				// enable_thinking=false on toggleable IDs.
				if (
					thinking &&
					effort &&
					(model === "glm-5.2" ||
						model === "deepseek-v4-pro" ||
						model === "deepseek-v4-pro-0813" ||
						model === "deepseek-v4-flash-0731" ||
						model === "deepseek-v4.1-flash" ||
						model === "deepseek-v4.1-flash-1017" ||
						model === "deepseek-v4.1-flash-1214")
				) {
					body.reasoning_effort = effort;
					break;
				}
				if (thinking) {
					body.enable_thinking = true;
					if (effort) {
						body.thinking_budget = THINKING_BUDGET[effort];
					}
				} else {
					body.enable_thinking = false;
				}
				break;

			case "moonshot":
			case "kimi-code-plan-intl":
				// Kimi requires thinking object on every request, enabled or disabled.
				body.thinking = { type: thinking ? "enabled" : "disabled" };
				// K3 / K3.1 / K3.2 Flash / kimi-for-coding take top-level
				// reasoning_effort (low | high | max on Code Plan, default high;
				// kimi-for-coding — K2.8 Preview — additionally offers None via
				// the thinking object).
				if (
					(model === "k3" || model === "k3-256k" || model === "kimi-for-coding" ||
						model === "k3.1-pro" || model === "k3.1-pro-highspeed" ||
						model === "k3.2-flash") &&
					thinking &&
					effort
				) {
					body.reasoning_effort = effort;
				}
				break;

			case "moonshot-intl":
			case "moonshot-open":
				// Kimi Open Platform (CN api.moonshot.cn / intl api.moonshot.ai):
				// K3 / K3.1 / K3.2 Flash always think and take top-level
				// reasoning_effort only (K3 / K3.1 low|high|max; K3.2 Flash
				// low|medium|high|xhigh|max, API default max); the thinking
				// object must NOT be sent. Legacy toggle models are retired.
				if (
					model === "kimi-k3" ||
					model === "kimi-k3.1-pro" ||
					model === "kimi-k3.1-pro-highspeed" ||
					model === "kimi-k3.2-flash"
				) {
					if (thinking && effort) {
						body.reasoning_effort = effort;
					}
				}
				break;

			case "volcengine":
			case "volcengine-agent-plan":
				// Volcengine plan deep-thinking contract: always-on GLM-5.3 /
				// 5.3-Flash / 5.4 and Kimi K3.1 Pro / K3.2 Flash accept only
				// reasoning_effort (no thinking object; thinking disable is
				// enforced upstream via ALWAYS_THINKING_MODEL_IDS). All other
				// plan models accept thinking.type enabled|disabled plus
				// reasoning_effort within their catalog menu domain.
				if (
					model === "glm-5.3" ||
					model === "glm-5.3-flash" ||
					model === "glm-5.4" ||
					model === "kimi-k3.1-pro" ||
					model === "kimi-k3.2-flash"
				) {
					if (thinking && effort) {
						body.reasoning_effort = effort;
					}
					break;
				}
				body.thinking = { type: thinking ? "enabled" : "disabled" };
				if (thinking && effort) {
					body.reasoning_effort = effort;
				}
				break;

			case "glm-coding-plan":
			case "glm-coding-plan-cn":
				// GLM-5.3 / 5.3-Flash always think — sending
				// thinking.type:"disabled" errors, so nothing is sent to turn
				// thinking off ("None" just strips output client-side).
				// reasoning_effort is low|high|max (API default max; GLM-5.2
				// high|max) and the menu default high is sent explicitly, so
				// the request never silently falls back to the API's max.
				// clear_thinking (preserved thinking) is enabled by default on
				// the Coding endpoint, so no thinking object is needed at all.
				// The Z.AI international Coding endpoint behaves identically.
				if (thinking && effort) {
					body.reasoning_effort = effort;
				}
				break;

			case "minimax":
			case "minimax-intl":
				const supportsMiniMaxEffort = model === "MiniMax-M4" || model === "MiniMax-M3.1-Flash";
				const isMiniMaxDeepSeek = model === "DeepSeek-Flash";
				// MiniMax-hosted DeepSeek-Flash returns reasoning_content in a
				// separate field and accepts low|medium|high|xhigh|max (or disabled).
				if (model === "MiniMax-M3" || supportsMiniMaxEffort || isMiniMaxDeepSeek) {
					body.thinking = {
						type: thinking ? "adaptive" : "disabled",
					};
				}
				if ((supportsMiniMaxEffort || isMiniMaxDeepSeek) && thinking && effort) {
					body.reasoning_effort = effort;
				}
				break;

			case "mimo-token-plan-cn":
			case "mimo-token-plan-sgp":
			case "mimo-token-plan-ams":
			case "mimo":
				// Xiaomi MiMo (Token Plan / open platform, OpenAI-compatible)
				// per the deep-thinking doc: thinking {"type": "enabled" |
				// "disabled"}, thinking default ON, no effort knob, and
				// temperature/top_p are ignored while thinking. Reasoning
				// streams via reasoning_content and counts into
				// completion tokens. "None" must send an explicit disable
				// — omitting the field keeps thinking (and its billing) on.
				body.thinking = { type: thinking ? "enabled" : "disabled" };
				break;

			case "alibaba-coding-plan":
			case "alibaba-coding-plan-cn":
				// Alibaba Coding Plan (coding.*.dashscope) — same DashScope
				// contract as the Token Plan for the native Qwen IDs
				// (enable_thinking + thinking_budget); the hosted GLM-5 /
				// Kimi-K2.5 toggles ride the same field.
				if (thinking) {
					body.enable_thinking = true;
					if (effort) {
						body.thinking_budget = THINKING_BUDGET[effort];
					}
				} else {
					body.enable_thinking = false;
				}
				break;

			case "tencent-coding-plan":
				// Coding Plan serves only the non-thinking tc-code-latest Auto
				// router — never attach a thinking field.
				break;

			case "tencent-token-plan":
			case "tencent-tokenhub":
				// TokenHub / Token Plan (131208 deep-thinking doc): hybrid models
				// take thinking.type enabled|disabled plus native reasoning_effort
				// (hy4/hy4-flash high; hy3 low|high; DeepSeek low|high|max;
				// glm-5.2 high|max — never send hy4's literal "no_think", disabled
				// goes through thinking.type). Always-on GLM-5.3+/Kimi K3 models
				// take reasoning_effort only.
				if (model === "tc-code-latest") {
					break;
				}
				if (
					model === "glm-5.4" ||
					model === "glm-5.3" ||
					model === "glm-5.3-flash" ||
					model === "glm-5.3-flashx" ||
					model === "kimi-k3" ||
					model === "kimi-k3.1-pro"
				) {
					if (thinking && effort) {
						body.reasoning_effort = effort;
					}
					break;
				}
				body.thinking = { type: thinking ? "enabled" : "disabled" };
				if (thinking && effort) {
					body.reasoning_effort = effort;
				}
				break;

			case "stepfun-step-plan":
			case "stepfun-step-plan-cn":
				// Step Plan requests deepseek-style reasoning_content. Native Step
				// models are always-on; hosted deepseek-v4.1-flash supports
				// disabling via reasoning_effort: "none".
				body.reasoning_format = "deepseek-style";
				if (model === "deepseek-v4.1-flash") {
					body.reasoning_effort = thinking ? (effort ?? "high") : "none";
				} else if (thinking && effort) {
					body.reasoning_effort = effort;
				}
				break;

			case "scnet-token-plan":
				// SCNet official chat doc: DeepSeek toggles via enable_thinking
				// and takes reasoning_effort when thinking; Kimi-K3.1-Pro is
				// always-on (reasoning_effort only); the remaining models take
				// enable_thinking.
				if (model === "Kimi-K3.1-Pro") {
					if (thinking && effort) {
						body.reasoning_effort = effort;
					}
				} else if (model.startsWith("DeepSeek")) {
					body.enable_thinking = thinking;
					if (thinking && effort) {
						body.reasoning_effort = effort;
					}
				} else {
					body.enable_thinking = thinking;
				}
				break;

			case "umans-ai-coding-plan":
				// Umans re-serves GLM/Kimi/DeepSeek/Qwen with a native
				// reasoning_effort domain (low|high|max). Toggle-capable
				// models get an explicit disable.
				if (!thinking) {
					body.thinking = { type: "disabled" };
				} else if (effort) {
					body.reasoning_effort = effort;
				}
				break;

			case "longcat":
				// LongCat-2.5 / 2.6-Flash-Preview: OpenAI-style thinking object.
				body.thinking = { type: thinking ? "enabled" : "disabled" };
				break;

			case "sensenova":
				// SenseNova expresses off as a literal reasoning_effort
				// "none" value on the glm-5.2 / deepseek-v4-flash /
				// 6.8/6.9 flash / deepseek-flash models; deepseek-v4-pro disables
				// via the thinking object and always-on kimi-k3 / glm-5.3 mirror
				// their native reasoning_effort-only contract.
				if (model === "kimi-k3" || model === "glm-5.3") {
					if (thinking && effort) {
						body.reasoning_effort = effort;
					}
				} else if (model === "deepseek-v4-pro") {
					if (!thinking) {
						body.thinking = { type: "disabled" };
					} else if (effort) {
						body.reasoning_effort = effort;
					}
				} else if (model === "glm-5.2" || model === "deepseek-v4-flash") {
					// models.dev: both have effort domain none|high (low/medium/high
					// produce indistinguishable output server-side). Catalog marks
					// effortMenu: "none-high" so the picker only sends none or high.
					body.reasoning_effort = thinking ? (effort ?? "high") : "none";
				} else {
					// sensenova-6.8-flash-lite / 6.9-flash / deepseek-flash:
					// reasoning_effort domain includes literal "none".
					body.reasoning_effort = thinking ? (effort ?? "high") : "none";
				}
				break;

			case "zhipu":
			case "zai":
			case "kuae":
				// Zhipu/Z.AI pay-as-you-go and the KUAE coding host. The
				// always-thinking GLM-5.3 / 5.4 family takes reasoning_effort
				// only (enforced upstream via ALWAYS_THINKING_MODEL_IDS);
				// GLM-5.2 on pay-as-you-go is hybrid (thinking object plus
				// high|max reasoning_effort when enabled), like the other
				// toggle models (4.7 / 5-turbo / 5v-turbo).
				if (
					model === "glm-5.4" ||
					model === "glm-5.3" ||
					model === "glm-5.3-flash" ||
					model === "glm-5.3-flashx" ||
					model === "glm-5.3-highspeed"
				) {
					if (thinking && effort) {
						body.reasoning_effort = effort;
					}
				} else {
					body.thinking = { type: thinking ? "enabled" : "disabled" };
					if (thinking && effort) {
						body.reasoning_effort = effort;
					}
				}
				break;

			case "volcengine-ark":
				// Ark pay-as-you-go mirrors the plan endpoints: thinking
				// object + native reasoning_effort. The dated GLM-5.3-Flash,
				// GLM-5.4 and Kimi K3.1 Pro snapshots are always-on (effort
				// only, no thinking object).
				if (
					model === "glm-5-3-flash-260828" ||
					model === "kimi-k3-1-pro-261024" ||
					model === "glm-5-4-261123"
				) {
					if (thinking && effort) {
						body.reasoning_effort = effort;
					}
				} else {
					body.thinking = { type: thinking ? "enabled" : "disabled" };
					if (thinking && effort) {
						body.reasoning_effort = effort;
					}
				}
				break;

			case "siliconflow":
			case "siliconflow-cn":
				// SiliconFlow hosts GLM behind its native reasoning_effort
				// (5.3 family always-on; 5.2 high|max) and everything else
				// behind enable_thinking + thinking_budget (128–32768 per
				// models.dev). Qwen3.5-397B on CN is a plain toggle.
				if (
					model === "zai-org/GLM-5.3" ||
					model === "zai-org/GLM-5.3-Flash" ||
					model === "zai-org/GLM-5.2"
				) {
					if (thinking && effort) {
						body.reasoning_effort = effort;
					}
				} else {
					body.enable_thinking = thinking;
					if (thinking && effort) {
						body.thinking_budget = THINKING_BUDGET[effort];
					}
				}
				break;

			default:
				// Generic OpenAI-compatible: only send thinking when enabled.
				if (thinking) {
					body.thinking = { type: "enabled" };
				}
				break;
		}
	}

	private getHeaders(): Record<string, string> {
		return {
			"Content-Type": "application/json",
			Authorization: `Bearer ${this.apiKey}`,
		};
	}

	private async sendRequest(
		model: string,
		messages: OpenAIMessage[],
		baseUrl: string,
		stream: boolean,
		options?: ChatOptions,
		signal?: AbortSignal,
		includeUsage = true,
	): Promise<Response> {
		const url = `${baseUrl}${CHAT_ENDPOINT}`;
		const headers = { ...this.getHeaders(), ...options?.extraHeaders };
		let response = await fetch(url, {
			method: "POST",
			headers,
			body: this.buildRequestBody(model, messages, stream, options, includeUsage),
			signal,
		});

		// Some endpoints may reject stream_options with 400/422 — retry once
		// without it (usage reporting is best-effort, never worth failing on).
		if (!response.ok && includeUsage && stream && (response.status === 400 || response.status === 422)) {
			response = await fetch(url, {
				method: "POST",
				headers,
				body: this.buildRequestBody(model, messages, stream, options, false),
				signal,
			});
		}

		if (response.ok) {
			return response;
		}

		const errorBody = await this.parseErrorBody(response);
		throw new ApiError(
			`API error: ${response.status} ${response.statusText}`,
			response.status,
			errorBody,
		);
	}

	private async parseErrorBody(response: Response): Promise<unknown> {
		const errorText = await response.text();
		try {
			return JSON.parse(errorText);
		} catch {
			return errorText;
		}
	}
}

export function mapApiError(error: ApiError, vendorName: string): Error {
	const detail = error.response
		? ` Response: ${JSON.stringify(error.response)}`
		: "";

	switch (error.statusCode) {
		case 401:
			return new Error(
				`Authentication failed (401). Check your ${vendorName} API key.${detail}`,
			);
		case 403:
			return new Error(
				`Forbidden (403). The ${vendorName} API rejected the request.${detail}`,
			);
		case 429:
			return new Error(
				`Rate limit exceeded (429). Please wait and try again.${detail}`,
			);
		default:
			return new Error(
				`${vendorName} API error ${error.statusCode}: ${error.message}${detail}`,
			);
	}
}
