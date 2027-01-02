# OmniCopilot

[中文](README.zh-CN.md) | English

A VS Code extension that lets you use models from multiple LLM platforms in GitHub Copilot Chat as language model providers.

## Supported Providers

| Provider | Vendor ID | Models |
|----------|-----------|--------|
| DeepSeek | `deepseek` | deepseek-flash, deepseek-v4-pro |
| GLM Coding Plan CN | `glm-coding-plan-cn` | glm-5.4, glm-5.3, glm-5.3-flash |
| GLM Coding Plan | `glm-coding-plan` | glm-5.4, glm-5.3, glm-5.3-flash |
| Kimi Code Plan | `moonshot` | k3.1-pro, k3.1-pro-highspeed, k3.2-flash, k3, k3-256k, kimi-for-coding, kimi-for-coding-highspeed |
| Kimi Code Plan (kimi.ai) | `kimi-code-plan-intl` | k3.1-pro, k3.1-pro-highspeed, k3.2-flash, k3, k3-256k, kimi-for-coding, kimi-for-coding-highspeed |
| Moonshot (Open Platform) | `moonshot-open` | kimi-k3.1-pro, kimi-k3.1-pro-highspeed, kimi-k3.2-flash, kimi-k3 |
| Moonshot AI (International) | `moonshot-intl` | kimi-k3.1-pro, kimi-k3.1-pro-highspeed, kimi-k3.2-flash, kimi-k3 |
| Alibaba Token Plan | `qwen` | auto, qwen4-max, qwen4-35b-a3b, qwen3.8-max, qwen3.8-flash, qwen3.7-max, qwen3.7-plus, qwen3.6-flash, glm-5.4, glm-5.3, glm-5.2, deepseek-v4-pro, deepseek-v4-pro-0813, deepseek-v4-flash-0731, deepseek-v4.1-flash, deepseek-v4.1-flash-1017, deepseek-v4.1-flash-1214 |
| Alibaba Coding Plan (China) | `alibaba-coding-plan-cn` | qwen3.7-plus, qwen3.6-plus, qwen3.5-plus, glm-5, kimi-k2.5, MiniMax-M2.5 |
| Alibaba Coding Plan | `alibaba-coding-plan` | qwen3.7-plus, qwen3.6-plus, qwen3.5-plus, glm-5, kimi-k2.5, MiniMax-M2.5 |
| MiniMax Token Plan CN | `minimax` | MiniMax-M4, MiniMax-M3.1-Flash, MiniMax-M3, DeepSeek-Flash |
| MiniMax International | `minimax-intl` | MiniMax-M4, MiniMax-M3.1-Flash, MiniMax-M3, DeepSeek-Flash |
| Volcengine Coding Plan CN | `volcengine` | doubao-seed-2.1-pro, doubao-seed-2.1-lite, doubao-seed-2.0-mini, doubao-seed-evolving, doubao-seed-2.2-turbo, coze-2.2-turbo, kimi-k3.1-pro, kimi-k3.2-flash, kimi-k2.8-preview, glm-5.3, glm-5.3-flash, glm-5.4, deepseek-v4-flash, deepseek-v4-pro, deepseek-v4.1-flash, deepseek-v4.1-flash-1214, deepseek-v4.1-flash-economy |
| Volcengine Agent Plan CN | `volcengine-agent-plan` | doubao-seed-2.0-mini, doubao-seed-2.1-lite, doubao-seed-2.1-pro, doubao-seed-evolving, doubao-seed-2.2-turbo, coze-2.2-turbo, minimax-m4, kimi-k3.1-pro, kimi-k3.2-flash, kimi-k2.8-preview, glm-5.3, glm-5.3-flash, glm-5.4, deepseek-v4-flash, deepseek-v4-pro, deepseek-v4.1-flash, deepseek-v4.1-flash-1214, deepseek-v4.1-flash-economy |
| Volcengine Ark (Pay-as-you-go) | `volcengine-ark` | doubao-seed-2-1-pro-260628, doubao-seed-2-1-turbo-260628, doubao-seed-2-2-turbo-261215, coze-2-2-turbo-261215, doubao-seed-2-0-pro-260215, doubao-seed-2-0-mini-260428, doubao-seed-2-0-lite-260428, doubao-seed-evolving, glm-5-2-260617, glm-5-3-flash-260828, glm-5-4-261123, deepseek-v4-flash-ga-260731, deepseek-v4-pro-ga-260813, deepseek-v4-1-flash-261214, deepseek-v4-1-flash-economy-261214, kimi-k3-1-pro-261024 |
| Tencent Hunyuan Coding Plan | `tencent-coding-plan` | tc-code-latest |
| Tencent Hunyuan Token Plan | `tencent-token-plan` | tc-code-latest, hy4, hy4-flash, glm-5.4, glm-5.3, glm-5.3-flash, glm-5.2, kimi-k3.1-pro, kimi-k3, deepseek-v4-pro-0813, deepseek-v4.1-flash-1214, deepseek-v4.1-flash-1017 |
| Tencent TokenHub | `tencent-tokenhub` | hy4, hy4-flash, hy3, glm-5.4, glm-5.3, glm-5.3-flash, glm-5.3-flashx, glm-5.2, kimi-k3, kimi-k3.1-pro, deepseek-v4-pro, deepseek-v4.1-flash |
| StepFun Step Plan | `stepfun-step-plan-cn` | step-5, step-3.7-flash, step-3.5-flash, step-3.5-flash-2603, deepseek-v4.1-flash |
| StepFun Step Plan (Global) | `stepfun-step-plan` | step-5, step-3.7-flash, step-3.5-flash, step-3.5-flash-2603, deepseek-v4.1-flash |
| SCNet Token Plan (China Telecom) | `scnet-token-plan` | DeepSeek-V4.1-Flash, DeepSeek-V4.1-Flash-1017, DeepSeek-V4-Pro, DeepSeek-V4-Flash, GLM-5.3, GLM-5.3-Flash, GLM-5.2, Kimi-K3, Kimi-K3.1-Pro, Kimi-K2.7-Code, MiniMax-M3, Qwen3.8-Max, Qwen3.8-Flash |
| SiliconFlow CN | `siliconflow-cn` | zai-org/GLM-5.3, zai-org/GLM-5.3-Flash, zai-org/GLM-5.2, Pro/moonshotai/Kimi-K2.6, deepseek-ai/DeepSeek-V4-Pro, deepseek-ai/DeepSeek-V4-Flash, deepseek-ai/DeepSeek-V4.1-Flash, moonshotai/Kimi-K2.7-Code |
| SiliconFlow | `siliconflow` | zai-org/GLM-5.3, zai-org/GLM-5.3-Flash, zai-org/GLM-5.2, moonshotai/Kimi-K3, moonshotai/Kimi-K3.1-Pro, moonshotai/Kimi-K2.7-Code, deepseek-ai/DeepSeek-V4-Pro, deepseek-ai/DeepSeek-V4-Flash, deepseek-ai/DeepSeek-V4.1-Flash, Qwen/Qwen3.8-2.4T-A95B, MiniMaxAI/MiniMax-M3, MiniMaxAI/MiniMax-M3.1-Flash, meituan-longcat/LongCat-2.0, openai/gpt-oss-120b |
| Zhipu AI (Pay-as-you-go) | `zhipu` | glm-5.4, glm-5.3, glm-5.3-flash, glm-5.3-flashx, glm-5.2, glm-5-turbo, glm-5v-turbo |
| Z.AI (Pay-as-you-go) | `zai` | glm-5.4, glm-5.3, glm-5.3-flash, glm-5.3-flashx, glm-5.2, glm-5-turbo, glm-5v-turbo |
| MiMo Token Plan CN | `mimo-token-plan-cn` | mimo-v2.6-pro, mimo-v2.6-flash, mimo-v2.6-pro-ultraspeed |
| MiMo Token Plan SGP | `mimo-token-plan-sgp` | mimo-v2.6-pro, mimo-v2.6-flash, mimo-v2.6-pro-ultraspeed |
| MiMo Token Plan AMS | `mimo-token-plan-ams` | mimo-v2.6-pro, mimo-v2.6-flash, mimo-v2.6-pro-ultraspeed |
| Xiaomi MiMo (Pay-as-you-go) | `mimo` | mimo-v2.6-pro, mimo-v2.6-flash, mimo-v2.6-pro-ultraspeed |
| Umans AI Coding Plan | `umans-ai-coding-plan` | umans-coder, umans-flash, umans-deepseek-v4.1-flash, umans-glm-5.4, umans-kimi-k3.1-pro, umans-ergo |
| LongCat (Meituan) | `longcat` | LongCat-2.5, LongCat-2.6-Flash-Preview |
| SenseNova (SenseTime) | `sensenova` | kimi-k3, deepseek-v4-pro, glm-5.2, deepseek-v4-flash, sensenova-6.8-flash-lite, sensenova-6.9-flash, deepseek-flash, glm-5.3 |
| KUAE Cloud Coding Plan | `kuae` | GLM-4.7 |

> **K3.1 Pro limits:** all four Kimi providers advertise a 1,048,576-token context window. Both Code Plan regions use a conservative 131,072-token output cap because the [Code Plan model documentation](https://www.kimi.com/code/docs/en/kimi-code/models.html) does not specify a separate output ceiling. The [open-platform API](https://platform.kimi.ai/docs/guide/kimi-k3-1-pro-quickstart) explicitly supports up to 1,048,576 completion tokens (131,072 by default), within the shared context window. The extension defaults effort to High on all four providers; the open-platform API defaults to Max.

> [!NOTE]
> The 23 providers added in 0.5.0 (SiliconFlow ×2, Tencent Hunyuan ×3, StepFun ×2, SCNet, Alibaba Coding Plan ×2, MiniMax International, Moonshot international, Kimi kimi.ai, MiMo SGP/AMS/pay-as-you-go, Umans, LongCat, SenseNova, KUAE, Zhipu/Z.AI/Ark pay-as-you-go) originally took their line-ups from [models.dev](https://models.dev) (data as of 2026-10-01); as of **0.5.5** their model line-ups, limits and thinking contracts have been re-aligned with official vendor documentation. Live-testing status is unchanged: 13 of the 33 providers are live-tested (see Tested & Working below); **Tencent Hunyuan Coding/Token Plan/TokenHub, StepFun Step Plan (both regions), SCNet, Umans, LongCat, KUAE, Volcengine Ark pay-as-you-go** still have not been live-tested from VS Code and follow the OpenAI-compatible contract, so 4xx/parameter errors from a specific endpoint are worth an issue.

> **MiniMax update (2026-12-04):** both regions now offer `MiniMax-M4` (1M context, 262,144 output tokens) alongside M3.1 Flash and M3 (524,288 output tokens). The CN endpoint follows the [official OpenAI API documentation](https://platform.minimax.cn/docs/api-reference/text-openai-api.md): `https://api.minimax.cn/v1`. `MiniMax-M3.1-Flash-Preview` is no longer in the [official model list](https://platform.minimax.io/docs/faq/models) and has been removed from the picker; this does not assert that its old API ID is rejected. Reselect M4 or M3.1 Flash if you previously selected Preview or the already-removed M2.x models; saved selections are not automatically migrated. Third-party hosted models are unchanged.

> **StepFun update (2026-12-04):** model lists follow the [CN Step Plan docs](https://platform.stepfun.com/docs/zh/step-plan/overview.md) and [international Step Plan docs](https://platform.stepfun.ai/docs/en/step-plan/overview). Both regions add Step 5 (1M context, 65,536 output tokens) and Step 3.5 Flash 2603. `step-router-v1` is listed only for CN: text-only, a conservative 256,000-token context cap based on the smaller routing target, and 65,536 output tokens. Step models expose only documented effort levels, not an unsupported None switch; reasoning is requested as `reasoning_content`. All 358 automated tests pass, and the maintainer confirmed the 0.5.3 VSIX passed live testing; this does not certify every regional endpoint or model combination.

> **0.5.5 catalog refresh (2026-12-30):** all 33 providers are re-checked against official vendor docs and plan model matrices (not just models.dev), bringing the catalog from 199 to **231 models**. Throughout, **official shutdown / EOS / deprecation dates** are distinguished from **removal from a plan's current model list**: being absent from a subscription's current matrix is not proof that the upstream API ID is shut down. Removed picker entries and saved model selections are never migrated automatically — reselect a current model if your saved one disappeared.
>
> - **Officially dated retirements (kept with tooltip dates where still offered):** on Volcengine Coding & Agent Plans, `glm-5.3` retires `2027-01-05 14:00 (UTC+8)` (replaced by `glm-5.4`), and `kimi-k2.8-preview` and `deepseek-v4-flash` retire `2027-01-06 14:00 (UTC+8)` (use `kimi-k3.1-pro` / `deepseek-v4.1-flash`). On Volcengine Ark pay-as-you-go, `doubao-seed-2-0-code-preview-260215` (EOS `2026-11-24`, already passed) is removed while `doubao-seed-2-0-pro-260215` carries an `EOS 2027-01-22` tooltip. On Kimi Code Plan (`moonshot` / `kimi-code-plan-intl`), `k3.2-flash` is added, `k3` / `k3-256k` are marked "retiring soon" (no date announced), and `kimi-for-coding` / `kimi-for-coding-highspeed` retire `2027-01-12 20:00 UTC+8`.
> - **Official deprecations & shutdowns (removed from picker):** Kimi Open Platform (`moonshot-open` / `moonshot-intl`) removes `kimi-k2.6`, `kimi-k2.7-code` and `kimi-k2.7-code-highspeed` per Kimi's end-of-December 2026 deprecation notice and adds `kimi-k3.2-flash`. Tencent Token Plan drops `hy3` (shuts down `2026-12-30`; still offered on TokenHub with a note) and does not add `kimi-k2.7-code` (Token Plan shutdown `2027-01-07`); `hy4-preview` is replaced by `hy4` / `hy4-flash`. Umans drops retired aliases `umans-kimi-k3`, `umans-glm-5.3-flash` and `umans-qwen3.6-35b-a3b` and does not add `umans-glm-5.3` (sunset `2026-12-28`). MiMo `mimo-v2.5`/`v2.5-pro` (retired `2026-10-21`) stay out.
> - **Current plan matrices (off-list ≠ API shutdown):** Tencent Coding Plan now serves only the `tc-code-latest` Auto router (named models moved to Token Plan / TokenHub). GLM Coding Plan CN and international both list 3 models (`glm-5.4`, `glm-5.3`, `glm-5.3-flash`). Alibaba Coding Plan (CN & intl) lists 6 models (`qwen3.7-plus`, `qwen3.6-plus`, `qwen3.5-plus`, `glm-5`, `kimi-k2.5`, `MiniMax-M2.5`). LongCat's native vendor switches from `LongCat-2.0` to `LongCat-2.5` and `LongCat-2.6-Flash-Preview` (`LongCat-2.0` remains on SiliconFlow international). StepFun both regions align to 5 models — adding `deepseek-v4.1-flash` and dropping off-list `step-5-preview` and CN `step-router-v1` from the picker.
> - **Other lineup additions:** Qwen Token Plan adds `qwen4-35b-a3b`, `glm-5.4`, `deepseek-v4.1-flash-1214`; MiniMax (both regions) adds `DeepSeek-Flash`; Volcengine Coding/Agent add `doubao-seed-2.2-turbo`, `coze-2.2-turbo`, `kimi-k3.1-pro`, `kimi-k3.2-flash`, `glm-5.4` and DeepSeek `1214`/`economy` snapshots (Agent Plan adds `minimax-m4`); Ark pay-as-you-go expands to 16 dated snapshots; SCNet adds `DeepSeek-V4.1-Flash-1017` and `Kimi-K3.1-Pro`; SiliconFlow international and CN refresh hosted line-ups; SenseNova adds `sensenova-6.9-flash`, `deepseek-flash` and `glm-5.3`; Zhipu/Z.AI pay-as-you-go add `glm-5.4` (plus `glm-5-turbo` on Zhipu); MiMo Token Plan CN/SGP/AMS add `mimo-v2.6-pro-ultraspeed` (**Pro/Max subscription tiers only**).
> - **Tencent General Token Plan endpoint moved:** `tencent-token-plan` now uses `https://tokenhub.tencentmaas.com/plan/v3` (previously `https://api.lkeap.cloud.tencent.com/plan/v3`). Tencent's **Hy Token Plan** is a separate subscription and is not this endpoint.
> - **Validation:** all **463** automated mocked tests pass (`npm test`), covering lineups, picker menus, parameter serialization, streaming and tool-loop `reasoning_content` handling. No live vendor API calls were run for 0.5.5 (no API keys in the build environment); the live-tested list below reflects earlier manual sessions, not a fresh per-model pass.

## Tested & Working

The following providers have been tested and confirmed working:

- **DeepSeek Open Platform** (`platform.deepseek.com`)
- **Kimi Code Plan** (`kimi.com/code`)
- **MiniMax Token Plan CN** (`platform.minimaxi.com`)
- **GLM Coding Plan CN** (`open.bigmodel.cn` Coding API)
- **Volcengine Coding Plan / Agent Plan** (`console.volcengine.com`)
- **Alibaba Token Plan** (`platform.qianwenai.com`)
- **MiMo Token Plan CN** (`platform.xiaomimimo.com`)
- **Moonshot AI (International)** (`platform.moonshot.ai`)
- **Kimi Code Plan (kimi.ai)** (`kimi.ai/code`)
- **SiliconFlow / SiliconFlow CN** (`siliconflow.com` / `siliconflow.cn`)
- **MiniMax International** (`minimax.io`)
- **Alibaba Coding Plan / CN** (`coding-intl.dashscope.aliyuncs.com` / `coding.dashscope.aliyuncs.com`)
- **MiMo Token Plan SGP / AMS, pay-as-you-go** (`token-plan-sgp/ams.xiaomimimo.com`, `api.xiaomimimo.com`)
- **SenseNova** (`token.sensenova.cn`)
- **Zhipu AI pay-as-you-go** (`open.bigmodel.cn`)
- **Z.AI pay-as-you-go** (`api.z.ai`)

> [!NOTE]
> **GLM Coding Plan billing**: per Zhipu's docs, the Coding endpoint (`open.bigmodel.cn/api/coding/paas/v4`) only counts toward the Coding Plan quota when called from officially supported tools (Claude Code, Kilo Code, OpenCode, TRAE, CodeBuddy, etc.). VS Code Copilot Chat is not on that list — success is not guaranteed, usage may be billed at pay-as-you-go API rates instead of your plan's credits, and Zhipu's usage notes treat non-listed-tool calls as a violation that may lead to throttling or account restrictions. Keep an eye on your billing and account status. The same caveat applies to the international **GLM Coding Plan** on Z.AI (`api.z.ai/api/coding/paas/v4`): it is strictly limited to officially supported tools, and team plan members must use the team plan key (not interchangeable with other Z.AI API keys).
<!---->

> [!WARNING]
> **Alibaba Token Plan terms and endpoint**: the extension points at the Token Plan endpoint (`token-plan.cn-beijing.maas.aliyuncs.com/compatible-mode/v1`) and expects the subscription key (`sk-sp-…`) from platform.qianwenai.com — Token Plan and pay-as-you-go credentials/endpoints are fully isolated and must not be mixed (pay-as-you-go keys (`sk-ws-…`) belong to `dashscope.aliyuncs.com/compatible-mode/v1`). The key is also restricted to interactive coding/agent tools (Claude Code, Cursor, Qwen Code, Qoder, OpenClaw, etc.) — the docs explicitly forbid generic API usage and state that violations may suspend the subscription or ban the API key. VS Code Copilot Chat is not on the official tool list, so use at your own discretion and watch your account status.
<!---->

> [!WARNING]
> **MiMo Token Plan CN terms and endpoint**: the extension points at the Token Plan CN cluster (`token-plan-cn.xiaomimimo.com/v1`; Singapore/Europe clusters exist at `token-plan-sgp/ams.xiaomimimo.com/v1`) and expects the plan's dedicated key (`tp-…` personal / `ttp-…` team) from platform.xiaomimimo.com — plan keys and pay-as-you-go keys (`sk-…` on `api.xiaomimimo.com/v1`) are fully isolated and must not be mixed. The plan's quota may only be used inside coding tools (OpenCode, OpenClaw, Claude Code, etc.); the docs classify non-coding API usage as abuse that may suspend the subscription or ban the key. VS Code Copilot Chat is not on the official tool list, so use at your own discretion and watch your account status.
<!---->

> [!WARNING]
> **Terms risk on the newly added plan providers**: the new Coding/Token Plan subscriptions (Alibaba Coding Plan on `coding.dashscope.aliyuncs.com`, Tencent Hunyuan plans, StepFun Step Plan, SCNet, KUAE, Umans, Kimi international on kimi.ai, …) generally mirror the Qwen/GLM/MiMo Token Plans — quota is restricted to officially listed coding tools, VS Code Copilot Chat is not on those lists, and calls from unlisted tools may be billed pay-as-you-go, throttled, or treated as a violation. Plan keys and pay-as-you-go keys are not interchangeable (the Zhipu/Z.AI/Ark pay-as-you-go vendors need each platform's pay-as-you-go key). Read each vendor's terms before use.
<!---->

## TODO

- [ ] Test Kimi Open Platform (`moonshot-open`)
- [ ] Test GLM Coding Plan, Z.AI international (`glm-coding-plan`)
- [ ] Test the untested models.dev-sourced providers: Tencent Hunyuan Coding/Token Plan/TokenHub, StepFun Step Plan (both regions), SCNet, Umans, LongCat, KUAE, Volcengine Ark pay-as-you-go
- [ ] Sink vendor-specific serialization knobs into `VendorConfig` flags (`outputLimitField`, `acceptsReasoningContent`, `kimiHeaders`, `mimoReasoningContract`, `maxCompletionTokens`, `toolStream`), replacing the vendor-ID OR chains currently spread across api.ts / provider.ts / extension.ts (review #24, deferred from 0.5.0)
- [ ] Expand automated serialization tests (`node --test`) beyond the 231-model catalog/menu and tool-loop backfill assertions already in `tests/*.test.cjs`: complete THINKING_BUDGET mapping matrices and remaining vendor edge cases
- [ ] Round-trip Volcengine `encrypted_content` for encrypted-thinking Doubao snapshots (currently neither parsed nor echoed; Ark does not reject requests without it)
- [ ] Verify thinking effort levels (DeepSeek None/High/Max; others None/Low/Medium/High or None/On) actually take effect across providers
- [ ] Decide whether 0.5.0 ships via the marketplace pre-release channel (11 providers still untested)
- [ ] To be continued…

## Features

- **Multiple Providers**: 33 vendor endpoints, 231 models in total
- **Per-Model Thinking Effort**: Hover any thinking-capable model in the Copilot picker to pick the effort level for the next turn — no need to flip a global switch. Unsupported values from programmatic callers are clamped to the model's menu domain (falling back to `high` when offered, otherwise the menu default).
  - **DeepSeek**:
    - Native `deepseek` (`deepseek-flash`, `deepseek-v4-pro`): None / Low / High / Max — maps to `reasoning_effort` (`low`/`high`/`max`, default High) and sends `thinking: { type: "disabled" }` for None.
    - Hosted DeepSeek follows each host's domain (`api.ts` maps field names; `reasoning_content` is echoed on assistant tool turns where supported and backfilled with `""` only for flagged models in tool loops — never fabricated on MiniMax).
  - **Kimi K3 / K3.1 / K3.2 family**:
    - Code Plan `k3`, `k3-256k`, `k3.1-pro`(-highspeed), `k3.2-flash`, Open Platform `kimi-k3` / `kimi-k3.1-pro`(-highspeed), and Volcengine/Tencent hosted `k3` / `k3.1-pro`: Low / High / Max — no None option, thinking is always on; maps to `reasoning_effort` (Code Plan also sends `thinking: { type: "enabled" }`; Open Platform omits the `thinking` object).
    - Open Platform & international `kimi-k3.2-flash` (`moonshot-open` / `moonshot-intl`): **Low / Medium / High / XHigh / Max** (default High, always on, `reasoning_effort` only, uses `max_completion_tokens`).
  - **Kimi for Coding** (Code Plan `kimi-for-coding`, K2.8 Preview): None / Low / High / Max — None sends `thinking: { type: "disabled" }`. Retiring `2027-01-12 20:00 UTC+8`. `kimi-for-coding-highspeed` is thinking-locked (no menu).
  - **GLM-5.4 / GLM-5.3 family**: Low / High / Max — thinking always on and `reasoning_effort` only (no `thinking` or `enable_thinking` field) on GLM Coding Plans, Zhipu/Z.AI pay-as-you-go, Volcengine/Agent/Ark snapshots, Tencent `glm-5.4`/`5.3`/`5.3-flash`/`5.3-flashx`, Qwen-hosted `glm-5.4`/`5.3`, SiliconFlow `zai-org/GLM-5.3(-Flash)`, SenseNova `glm-5.3`, and Umans `umans-glm-5.4`. SCNet `GLM-5.3`/`GLM-5.3-Flash` are thinking-locked (`enable_thinking: true`, no menu).
  - **GLM-5.2 menus vary by host**:
    - Zhipu/Z.AI pay-as-you-go (`glm-5.2`), Ark `glm-5-2-260617`, Tencent `glm-5.2`: None / High / Max — `thinking` object (`enabled`/`disabled`) plus `reasoning_effort` (`high`/`max`) when on.
    - SiliconFlow `zai-org/GLM-5.2`: High / Max — native `reasoning_effort` only (no `enable_thinking`).
    - Qwen Token Plan `glm-5.2`: None / Low / High / Max — `reasoning_effort` when on, `enable_thinking: false` on None.
    - SenseNova `glm-5.2`: None / High — literal `reasoning_effort: "none"` when off.
  - **MiniMax & Step 5 five-level menus**:
    - MiniMax `MiniMax-M4` / `MiniMax-M3.1-Flash` and StepFun `step-5`: Low / Medium / High / XHigh / Max (default High). MiniMax M4/M3.1 Flash are always-on (`thinking: { type: "adaptive" }` + `reasoning_effort`); `step-5` is always-on (`reasoning_effort` + `reasoning_format: "deepseek-style"`).
    - MiniMax `DeepSeek-Flash`: **None / Low / Medium / High / XHigh / Max** (`none-low-medium-high-xhigh-max`, default High) — `thinking: { type: "adaptive" | "disabled" }` plus `reasoning_effort` when on. MiniMax `MiniMax-M3` is a plain None / On toggle. MiniMax M4, M3.1-Flash and DeepSeek-Flash echo real `reasoning_content` across tool turns and never backfill missing reasoning.
  - **Qwen Token Plan (`qwen`)**:
    - `auto`: None / On toggle — sends `enable_thinking` only, never `thinking_budget` or `reasoning_effort` (tool-loop `reasoning_content` backfill is on since `auto` can route to reasoning models).
    - `qwen4-max`, `qwen4-35b-a3b`: None / Low / High / XHigh (default High) — `enable_thinking` plus `reasoning_effort`, no `thinking_budget`.
    - `qwen3.8-max`, `qwen3.8-flash` (and `qwen3.7-max`/`qwen3.7-plus`/`qwen3.6-flash`): None / Low / Medium / High (default Medium) — `qwen3.8-*` sends `enable_thinking` + `reasoning_effort`; `qwen3.7-*` / `qwen3.6-flash` use `enable_thinking` + `thinking_budget`.
    - Hosted `glm-5.4`/`glm-5.3` are Low / High / Max (`reasoning_effort` only); hosted DeepSeek V4 entries take `reasoning_effort` when on (`none-high-max` on `deepseek-v4-pro`, `none-low-high-max` on the rest) and `enable_thinking: false` on None.
  - **Tencent Token Plan & TokenHub**:
    - `hy4` / `hy4-flash`: None / High — `thinking` object plus `reasoning_effort: "high"` when on (never sends Hunyuan's literal `"no_think"`).
    - TokenHub-only `hy3`: None / Low / High — `thinking` object plus `reasoning_effort` (`low`/`high`).
    - `tc-code-latest` (Coding Plan & Token Plan): non-thinking Auto router — no picker menu and no thinking fields in the request body.
  - **Volcengine Coding / Agent & Ark pay-as-you-go**:
    - Volcengine `doubao-seed-evolving` / `2.2-turbo` / `coze-2.2-turbo` / `kimi-k2.8-preview` and Ark `doubao-seed-evolving` / `2-2-turbo-261215` / `coze-2-2-turbo-261215`: None / Low / High / Max (`thinking` object + effort); older dated Doubao on Volcengine/Ark use None / Low / Medium / High.
    - Volcengine/Ark DeepSeek `v4-flash`/`v4-pro` (`-ga-*` on Ark): None / Low / High; `deepseek-v4.1-flash*` (`deepseek-v4-1-flash-*` on Ark): None / Low / High / Max — `thinking` object + `reasoning_effort`.
    - `reasoning_content` is echoed for hosted DeepSeek on all three endpoints and, on Ark, for the non-DeepSeek models on its documented plaintext list: `glm-5-2-260617`, `glm-5-4-261123`, `doubao-seed-2-0-pro-260215` (all with tool-loop `""` backfill, like DeepSeek) and `doubao-seed-2-0-mini-260428` (echo only). Every other Doubao snapshot returns encrypted thinking, and the remaining hosted GLM/Kimi models are not on that list — neither gets a `reasoning_content` echo.
    - Volcengine `minimax-m4` (Agent Plan only) is a None / On toggle.
  - **StepFun**: `step-5` → Low / Medium / High / XHigh / Max; `step-3.7-flash` → Low / Medium / High (default Medium); `step-3.5-flash` / `2603` → Low / High (default High) — native Step models are always-on with no None switch. Hosted `deepseek-v4.1-flash` → None / Low / High / Max and disables via `reasoning_effort: "none"`.
  - **SCNet**: `DeepSeek-*` → None / High / Max via `enable_thinking` + `reasoning_effort`; `Kimi-K3.1-Pro` → Low / High / Max via `reasoning_effort` only; `Qwen3.8-Max` / `Qwen3.8-Flash` → None / On toggle (`enable_thinking`); the locked GLM/Kimi/MiniMax entries expose no menu.
  - **SenseNova**: `sensenova-6.9-flash` / `deepseek-flash` → None / Low / High / Max via `reasoning_effort` (literal `"none"` when off); `glm-5.2` / `deepseek-v4-flash` → None / High; `deepseek-v4-pro` → None / High / Max (`thinking: { type: "disabled" }` on None); `kimi-k3` / `glm-5.3` → Low / High / Max; `sensenova-6.8-flash-lite` → None / Low / Medium / High.
  - **Umans**: `umans-coder`, `umans-flash`, `umans-deepseek-v4.1-flash`, `umans-kimi-k3.1-pro` → None / Low / High / Max (`thinking` object on None, `reasoning_effort` otherwise); `umans-glm-5.4` → Low / High / Max (always on).
  - **SiliconFlow**: `zai-org/GLM-5.3(-Flash)` (Low / High / Max) and `zai-org/GLM-5.2` (High / Max) use native `reasoning_effort`. Most hosted Kimi / DeepSeek / Qwen / MiniMax / LongCat / `gpt-oss-120b` models use None / Low / High / Max mapped to `enable_thinking` + `thinking_budget` (1024–32768; `high` = 16384, `max` = 32768), except CN `deepseek-ai/DeepSeek-V4-Pro` (None / High / Max) and CN `Pro/moonshotai/Kimi-K2.6` (None / On toggle).
  - **2-level menu (None / On)** for models that only expose a thinking on/off knob: `MiniMax-M3`, pay-as-you-go `glm-5-turbo`/`glm-5v-turbo` and KUAE `GLM-4.7`, LongCat `LongCat-2.5`/`LongCat-2.6-Flash-Preview`, the whole MiMo v2.6 line (including `mimo-v2.6-pro-ultraspeed`), Alibaba Coding Plan `qwen3.7-plus`/`qwen3.6-plus`/`qwen3.5-plus`/`glm-5`/`kimi-k2.5`, Qwen `auto`, SCNet `Qwen3.8-*`, Volcengine `minimax-m4` and SiliconFlow CN `Pro/moonshotai/Kimi-K2.6` — None sends each vendor's explicit disable field (`thinking` disabled or `enable_thinking: false`).
  - **Thinking-locked models expose no menu at all**: Code Plan `kimi-for-coding-highspeed`, Umans `umans-ergo` (sends no thinking parameters), SCNet `GLM-5.3`/`GLM-5.3-Flash`/`GLM-5.2`/`Kimi-K3`/`Kimi-K2.7-Code`/`MiniMax-M3`, and Alibaba Coding Plan `MiniMax-M2.5` — upstream keeps thinking on regardless of picker choice.
- **Thinking UI**: Models with reasoning capabilities show collapsible thinking sections via `LanguageModelThinkingPart`
- **Context Gauge**: Streams `stream_options: { include_usage: true }` and reports the real token usage back to Copilot Chat, so the context-window indicator shows actual usage instead of 0; falls back to CJK-aware token estimation (Chinese ≈ 1 token/char) before the first real usage arrives
- **Vision Support**: Every model flagged `imageInput` in the catalog (`deepseek-flash`, the GLM-5.4 / 5.3-Flash / FlashX / 5V-Turbo entries where flagged, Kimi K3/K3.1/K3.2 and K2.5 entries, MiniMax M4/M3.1-Flash/M3/`DeepSeek-Flash`, Qwen vision models, doubao Seed entries, the MiMo v2.6 line, StepFun `step-5`/`step-3.7-flash`/`deepseek-v4.1-flash`, Umans models other than `umans-ergo`, LongCat 2.5/2.6-Flash-Preview, SenseNova 6.8/6.9, …) can read images attached in Copilot Chat
- **Tool Calling**: Function calling support for compatible models (SiliconFlow's `openai/gpt-oss-120b` is marked `toolCalling: false`)

## Usage

1. Install the extension
2. Open Copilot Chat → Manage Models → Add Model
3. Select a provider and enter your API key
4. Start chatting with the selected model

### Models added but not showing in the picker?

These models live inside the Copilot Chat session, so whether they show up is gated by VS Code/Copilot itself, not this extension. Also check the extension side first — a provider with a missing or empty API key returns **no models at all** (re-enter the key via Manage Models → the provider's gear icon):

- **Signed in to GitHub without a Copilot entitlement** (no subscription, lapsed, or org plan without a seat): this is a known VS Code bug — BYOK/extension models are blocked while a GitHub session without a Copilot token exists ([microsoft/vscode#324310](https://github.com/microsoft/vscode/issues/324310), [#327078](https://github.com/microsoft/vscode/issues/327078)). **Workaround: sign out of GitHub entirely and reload the window** — the models come back.
- **Not signed in at all**: BYOK models are supposed to work without a GitHub account or Copilot plan, but the Chat view stays on the sign-in/BYOK dialog until you pick the "use your own key" path.
- Copilot (Agent Host) sessions hide BYOK/extension models by default — enable the `chat.agentHost.byokModels.enabled` setting.
- Workspaces in **Restricted Mode** only show `Auto` in the picker — trust the workspace first.
- If a freshly added model doesn't appear, reload the window.
- Without sign-in, utility features (title generation, commit messages, …) need `chat.utilityModel` / `chat.utilitySmallModel` pointed at one of these models.

## Configuration

Thinking effort is now selected **per model, per turn** via the Copilot model picker's hover menu — there is no global thinking-effort setting.

| Setting | Description | Default |
|---------|-------------|---------|
| `omniCopilot.contextLength` | Max input context length (4K–1M presets, or `custom`) | `default` |
| `omniCopilot.customContextLength` | Custom max input context (used when `contextLength` is `custom`) | `131072` |
| `omniCopilot.enableVision` | Enable vision for supported models | `true` |

## Development

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- [VS Code](https://code.visualstudio.com/) 1.108.0+
- [GitHub Copilot](https://marketplace.visualstudio.com/items?itemName=GitHub.copilot) extension installed

### Setup

```bash
git clone https://github.com/LyaQanYi/OmniCopilot.git
cd OmniCopilot
npm install
```

### Build & Run

```bash
# Compile TypeScript
npm run compile

# Watch mode (auto-recompile on changes)
npm run watch
```

To debug the extension, press **F5** in VS Code to launch an Extension Development Host with the extension loaded.

### Package .vsix

```bash
npx @vscode/vsce package --no-dependencies
```

### Project Structure

```text
src/
├── extension.ts   # Extension entry point, activation & commands
├── provider.ts    # Language model provider implementation
├── api.ts         # API call logic (streaming, thinking, vision)
├── models.ts      # Preset model definitions per vendor
└── types.ts       # Shared TypeScript interfaces
```

## Contributing

Contributions are welcome! Here's how you can help:

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feat/my-feature`
3. **Commit** your changes: `git commit -m "feat: add my feature"`
4. **Push** to the branch: `git push origin feat/my-feature`
5. **Open** a Pull Request

### Guidelines

- Follow existing code style (TypeScript strict mode)
- Test with at least one provider before submitting
- Keep commit messages clear and descriptive
- One feature/fix per PR when possible

### Ways to Contribute

- **Test a provider** — Pick an untested platform from the TODO list, test it, and report results
- **Add a new provider** — Add model definitions in `models.ts` and register in `extension.ts`
- **Fix bugs** — Check Issues for reported problems
- **Improve docs** — Help with documentation or translations

## Requirements

- VS Code 1.108.0+
- GitHub Copilot extension

> **Provider icons:** brand icons in the model picker require VS Code **1.143+** ([microsoft/vscode#341578](https://github.com/microsoft/vscode/pull/341578), [icons from models.dev](https://github.com/sst/models.dev)). On older versions the contributed `icon` field is ignored; providers whose names match a built-in icon rule may still show that built-in icon, and the rest keep the generic sparkle.

## Changelog

> Full release history lives on the [Releases](https://github.com/LyaQanYi/OmniCopilot/releases) page.

### 0.5.5 — 2026-12-30

- **Catalog-wide refresh (33 vendors, 199 → 231 models):** line-ups, context/output limits, vision/tool flags and thinking domains re-aligned with official vendor docs and plan matrices as of 2026-12-29. Both README provider tables now list every model ID verbatim and are covered by tests.
- **Kimi**: adds `k3.2-flash` on both Code Plan regions (`low/high/max`, `thinking` object, `max_completion_tokens` 131,072 cap) and `kimi-k3.2-flash` on both Open Platform regions (`low/medium/high/xhigh/max`, `reasoning_effort` only, 1M output cap). Open Platform removes `kimi-k2.6` / `kimi-k2.7-code`(-highspeed) per the end-of-Dec 2026 deprecation notice. `k3`/`k3-256k` tooltips note "retiring soon"; `kimi-for-coding`(-highspeed) tooltips carry `2027-01-12 20:00 UTC+8`.
- **GLM**: GLM Coding Plan CN & Z.AI now share the official 3-model lineup (`glm-5.4`, `glm-5.3`, `glm-5.3-flash`); Zhipu/Z.AI pay-as-you-go add `glm-5.4` (and `glm-5-turbo` on Zhipu) and treat `glm-5.2` as hybrid (`thinking` object + `high|max` effort, `none-high-max` menu). `tool_stream` remains enabled for streaming tool calls on GLM/Zhipu/Z.AI/KUAE.
- **MiniMax**: adds `DeepSeek-Flash` on both regions with the new `none-low-medium-high-xhigh-max` menu (`thinking` `adaptive`/`disabled` + `reasoning_effort`, `max_completion_tokens`, `reasoning_content` passthrough without fabricated backfill).
- **Alibaba Token Plan (`qwen`)**: adds `qwen4-35b-a3b` (`low/high/xhigh`), `glm-5.4` and `deepseek-v4.1-flash-1214`; `auto` now sends `enable_thinking` only; `qwen3.8-max`/`flash` pair `enable_thinking` with `reasoning_effort` (no `thinking_budget`); hosted `glm-5.4`/`5.3` send `reasoning_effort` only.
- **Alibaba Coding Plan**: CN & international aligned to the official 6 models (`qwen3.7-plus`, `qwen3.6-plus`, `qwen3.5-plus`, `glm-5`, `kimi-k2.5`, `MiniMax-M2.5`).
- **Volcengine Coding / Agent / Ark**: refreshed plan matrices and dated snapshots; `glm-5.3` (`2027-01-05 14:00 UTC+8`), `kimi-k2.8-preview` and `deepseek-v4-flash` (`2027-01-06 14:00 UTC+8`) kept with retirement tooltips until cutoff; Ark removes `doubao-seed-2-0-code-preview-260215` (EOS `2026-11-24` passed) and notes `EOS 2027-01-22` on `doubao-seed-2-0-pro-260215`. Hosted DeepSeek echoes `reasoning_content` and backfills tool loops, as do Ark `glm-5-2-260617`, `glm-5-4-261123` and `doubao-seed-2-0-pro-260215`; Ark `doubao-seed-2-0-mini-260428` echoes without backfill; encrypted-thinking Doubao snapshots are not echoed.
- **Tencent**: Coding Plan serves only `tc-code-latest` (sends no thinking fields). General Token Plan base URL moves to `https://tokenhub.tencentmaas.com/plan/v3` and expands to 12 models alongside TokenHub (12 models): `hy4`/`hy4-flash` (`none-high`, `thinking` object — never literal `"no_think"`), `glm-5.2` (`none-high-max`), `glm-5.4`/`5.3`/`5.3-flash`/`5.3-flashx` and `kimi-k3`/`k3.1-pro` (effort-only), DeepSeek (`none-low-high-max`, echoes `reasoning_content` without fabricating missing traces). Token Plan `hy3` removed ahead of its `2026-12-30` shutdown and kept on TokenHub (192K/128K, `none-low-high`).
- **StepFun, SCNet, SiliconFlow, SenseNova, Umans, LongCat, MiMo**: StepFun aligns to 5 models in both regions (adds `deepseek-v4.1-flash` with `reasoning_effort` `none` support; drops `step-5-preview` and CN `step-router-v1` from picker); SCNet adds `DeepSeek-V4.1-Flash-1017` and `Kimi-K3.1-Pro` (effort-only); SiliconFlow Intl (14) & CN (8) refresh line-ups (`gpt-oss-120b` marked `toolCalling: false`); SenseNova adds `sensenova-6.9-flash`, `deepseek-flash`, `glm-5.3`; Umans adds `umans-glm-5.4`, `umans-kimi-k3.1-pro` and locked `umans-ergo` and drops retired aliases; LongCat switches to `LongCat-2.5` and `LongCat-2.6-Flash-Preview`; MiMo Token Plans add `mimo-v2.6-pro-ultraspeed` (Pro/Max tiers) with tool-loop-only `reasoning_content` backfill.
- **Validation**: **463** automated tests pass (`npm test`), including 80 new cases in `tests/model-refresh-055.test.cjs` plus updated MiniMax/Kimi/StepFun/streaming suites. All tests mock HTTP responses — **no live vendor API calls were run without keys**, and picker changes do not auto-migrate saved selections. Package and lockfile versions synchronized to **0.5.5**.

### 0.5.4 — 2026-12-04

- **MiniMax M4 / M3.1 Flash tool history**: preserve returned `reasoning_content` across tool-call continuations on both MiniMax providers, without fabricating missing reasoning; treat literal `<think>` tags in answer text as text. MiniMax M3 retains its existing inline-thinking behavior.
- **Validation**: all 372 automated tests pass, including complete streamed tool-call round trips. The fix has not been live-tested against vendor APIs.
- **Upgrade**: install 0.5.4 to receive this fix; the published `v0.5.3` tag and VSIX remain unchanged. Package and lockfile versions are synchronized to **0.5.4**.

### 0.5.3 — 2026-12-04

- **MiniMax M4** on both MiniMax vendors — 1M context, 262,144-token output, vision input, and five always-on thinking effort levels (`low/medium/high/xhigh/max`, extension default `high`)
- **MiniMax catalog and endpoint** aligned with official docs: CN API moves to `api.minimax.cn/v1`; M3 and M3.1 Flash remain available; the unlisted M3.1 Flash Preview entry is removed from the picker; international M3 limits are corrected to 1M context / 524,288 output tokens
- **StepFun Step Plan** adds **Step 5** (1M context, 65,536 output tokens, vision input, five effort levels) and **Step 3.5 Flash 2603** in both regions, plus text-only **Step Router V1** in CN (conservative 256K context, 65,536 output tokens)
- **StepFun reasoning** uses only documented effort levels without a None option and explicitly requests `reasoning_content` for streaming thinking output
- **Validation**: all 358 automated tests pass; the maintainer confirmed the 0.5.3 VSIX passed live testing, without an exhaustive per-region/model test matrix
- Catalog: 194 → **199 models**; package and lockfile versions synchronized to **0.5.3**

### 0.5.2 — 2026-11-24

- **GLM-5.4** on both GLM Coding Plans (`glm-coding-plan-cn` and `glm-coding-plan`) — 1M context, vision input, thinking always on (`low/high/max`, extension default `high`)
- **Alibaba Token Plan (`qwen`)** refresh: added **Qwen4 Max** (GA, 1M context, vision input, hybrid thinking `low/high/xhigh`, default `high`) and **DeepSeek V4.1 Flash 1017** (night-discount snapshot)
- **Fix: thinking now streams as one collapsible block** instead of a long list of "Thought for 1s" rows holding a few characters each. Affected every thinking model on every vendor; thinking separated by a tool call still shows as separate blocks
- **Removed `qwen4-max-preview`** ahead of its 2026-11-25 sunset (the GA Qwen4 Max replaces it)
- Catalog: 190 → **194 models**

### 0.5.1 — 2026-10-24

- **Kimi K3.1 Pro / K3.1 Pro Highspeed** on all four Kimi vendors (Kimi Code Plan on kimi.com & kimi.ai, Moonshot open platforms api.moonshot.cn & api.moonshot.ai) — 3T flagship, 1M context, thinking always on (effort low/high/max, extension default high)
- **MiniMax M3.1 Flash (GA)** on both MiniMax vendors — 1M context, five effort levels low..max (default max); the retiring M2.7 / M2.7-highspeed / M2.5 were removed from the MiniMax pickers (routed to M3.1 Flash upstream since 2026-10-19, retiring 2026-11-18; hosted M2.5 entries unaffected)
- **DeepSeek Flash** tooltip updated for the V4.1-Flash-1017 upgrade (2026-10-17; `deepseek-flash` always serves the latest)
- **Brand icons for supported vendors (except KUAE)** in the model picker ([microsoft/vscode#341578](https://github.com/microsoft/vscode/pull/341578), needs VS Code 1.143+; [icons from models.dev](https://github.com/sst/models.dev))
- Catalog: 186 → **190 models**

### 0.5.0 — 2026-10-03

- **20 new vendors, 186 models total** — Moonshot AI International, Kimi Code Plan (kimi.ai), SiliconFlow (intl + CN), MiniMax International, Alibaba Coding Plan (intl + CN), Tencent Coding Plan / Token Plan / Tokenhub, StepFun Step Plan (intl + CN), SCNet Token Plan, MiMo Token Plan (SGP + AMS), MiMo Open Platform, Umans AI Coding Plan, LongCat, SenseNova, KUAE Cloud, Zhipu AI (pay-as-you-go), Z.AI (pay-as-you-go), Volcengine Ark
- **Architecture: `effortMenu`-driven catalog** — each model now declares its picker menu and effort domain directly; the per-turn effort clamping that was scattered across vendor branches is now handled in a single upstream pass (`resolveRequestedEffort`), so vendor branches only translate field names and shapes
- **New picker menus** — `none-high` (SenseNova), `none-low-high` (StepFun step-3.5-flash), `high-max` (GLM-5.2 family), `low-medium-high-xhigh-max` (MiniMax M3.1-Flash-Preview, now the compatibility alias for MiniMax-M3.1-Flash)
- **Calibrated against models.dev** — SenseNova `glm-5.2` / `deepseek-v4-flash` domain collapsed to `none|high` (low/medium/high indistinguishable server-side); Volcengine plan/agent/ark DeepSeek models corrected to `minimal|low|medium|high` (no max); StepFun `step-5-preview` / `step-3.7-flash` annotated with `four-level` menus
- **VSIX packaging** — `.claude/` worktree directories excluded from the bundle (53 KB → was 3.8 MB due to a missing `.vscodeignore` entry)

## License

MIT
