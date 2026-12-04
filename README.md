# OmniCopilot

[中文](README.zh-CN.md) | English

A VS Code extension that lets you use models from multiple LLM platforms in GitHub Copilot Chat as language model providers.

## Supported Providers

| Provider | Vendor ID | Models |
|----------|-----------|--------|
| DeepSeek | `deepseek` | deepseek-flash, deepseek-v4-pro |
| GLM Coding Plan CN | `glm-coding-plan-cn` | GLM-5.4, GLM-5.3, GLM-5.3-Flash, GLM-5.3-Highspeed, GLM-4.6V |
| GLM Coding Plan | `glm-coding-plan` | GLM-5.4, GLM-5.3, GLM-5.3-Flash, GLM-5.3-Highspeed, GLM-5.2(-highspeed), GLM-5-Turbo, GLM-4.7 |
| Kimi Code Plan | `moonshot` | k3.1-pro, k3.1-pro-highspeed, k3, k3-256k, kimi-for-coding, kimi-for-coding-highspeed |
| Kimi Code Plan (kimi.ai) | `kimi-code-plan-intl` | k3.1-pro, k3.1-pro-highspeed, k3, k3-256k, kimi-for-coding, kimi-for-coding-highspeed |
| Moonshot (Open Platform) | `moonshot-open` | kimi-k3.1-pro, kimi-k3.1-pro-highspeed, kimi-k3, kimi-k2.7-code, kimi-k2.7-code-highspeed, kimi-k2.6 |
| Moonshot AI (International) | `moonshot-intl` | kimi-k3.1-pro, kimi-k3.1-pro-highspeed, kimi-k3, kimi-k2.7-code, kimi-k2.7-code-highspeed, kimi-k2.6 |
| Alibaba Token Plan | `qwen` | auto, qwen4-max, qwen3.8-max, qwen3.8-flash, qwen3.7-max, qwen3.7-plus, qwen3.6-flash, glm-5.3, glm-5.2, deepseek-v4-pro(-0813), deepseek-v4-flash-0731, deepseek-v4.1-flash(-1017) |
| Alibaba Coding Plan (China) | `alibaba-coding-plan-cn` | qwen3.7-plus, qwen3.6-plus, qwen3-coder-plus, qwen3-coder-next, qwen3-max, glm-5, kimi-k2.5, MiniMax-M2.5 |
| Alibaba Coding Plan | `alibaba-coding-plan` | the same 8-model set (international endpoint) |
| MiniMax Token Plan CN | `minimax` | MiniMax-M4, MiniMax-M3.1-Flash, MiniMax-M3 |
| MiniMax International | `minimax-intl` | MiniMax-M4, MiniMax-M3.1-Flash, MiniMax-M3 |
| Volcengine Coding Plan CN | `volcengine` | doubao-seed-2.1-pro, doubao-seed-2.1-turbo, doubao-seed-2.1-lite, doubao-seed-2.0-mini, doubao-seed-2.0-lite, doubao-seed-evolving, minimax-m3, kimi-k2.7-code, kimi-k2.8-preview, kimi-k3, glm-5.3, glm-5.3-flash, deepseek-v4-flash, deepseek-v4-pro, deepseek-v4.1-flash |
| Volcengine Agent Plan CN | `volcengine-agent-plan` | the same base 13-model set (kimi-k3 requires Medium+ plans) |
| Volcengine Ark (Pay-as-you-go) | `volcengine-ark` | dated snapshot IDs: doubao-seed-2-1-pro/turbo, 2-0-pro/mini/lite/code, seed-evolving, glm-5-2, glm-5-3-flash, deepseek-v4 ga snapshots |
| Tencent Hunyuan Coding Plan | `tencent-coding-plan` | hunyuan-2.0-thinking, hunyuan-2.0-instruct, hunyuan-t1, hunyuan-turbos, tc-code-latest, glm-5, kimi-k2.5, minimax-m2.5 |
| Tencent Hunyuan Token Plan | `tencent-token-plan` | hy4-preview, hy3 |
| Tencent TokenHub | `tencent-tokenhub` | hy4-preview, hy3 |
| StepFun Step Plan | `stepfun-step-plan-cn` | step-5, step-5-preview, step-3.7-flash, step-3.5-flash, step-3.5-flash-2603, step-router-v1 |
| StepFun Step Plan (Global) | `stepfun-step-plan` | step-5, step-5-preview, step-3.7-flash, step-3.5-flash, step-3.5-flash-2603 |
| SCNet Token Plan (China Telecom) | `scnet-token-plan` | DeepSeek-V4.1-Flash, DeepSeek-V4-Pro, DeepSeek-V4-Flash, GLM-5.3(-Flash), GLM-5.2, Kimi-K3, Kimi-K2.7-Code, MiniMax-M3, Qwen3.8-Max, Qwen3.8-Flash |
| SiliconFlow CN | `siliconflow-cn` | zai-org/GLM-5.2, Pro/Kimi-K2.6, DeepSeek-V4-Pro/Flash, Qwen3.5-397B-A17B, Step-3.5-Flash |
| SiliconFlow | `siliconflow` | zai-org/GLM-5.3(-Flash), GLM-5.2, Kimi-K3, Kimi-K2.7-Code, DeepSeek-V4-Pro/Flash, Qwen3.8-2.4T-A95B, MiniMax-M3, LongCat-2.0, Hy3, gpt-oss-120b |
| Zhipu AI (Pay-as-you-go) | `zhipu` | glm-5.3, glm-5.3-flash, glm-5.3-flashx, glm-5.2, glm-5v-turbo |
| Z.AI (Pay-as-you-go) | `zai` | glm-5.3, glm-5.3-flash, glm-5.3-flashx, glm-5.2, glm-5-turbo, glm-5v-turbo |
| MiMo Token Plan CN | `mimo-token-plan-cn` | mimo-v2.6-pro, mimo-v2.6-flash |
| MiMo Token Plan SGP | `mimo-token-plan-sgp` | mimo-v2.6-pro, mimo-v2.6-flash |
| MiMo Token Plan AMS | `mimo-token-plan-ams` | mimo-v2.6-pro, mimo-v2.6-flash |
| Xiaomi MiMo (Pay-as-you-go) | `mimo` | mimo-v2.6-pro, mimo-v2.6-flash, mimo-v2.6-pro-ultraspeed |
| Umans AI Coding Plan | `umans-ai-coding-plan` | umans-coder, umans-flash, umans-kimi-k3, umans-glm-5.3-flash, umans-deepseek-v4.1-flash, umans-qwen3.6-35b-a3b |
| LongCat (Meituan) | `longcat` | LongCat-2.0 |
| SenseNova (SenseTime) | `sensenova` | kimi-k3, glm-5.2, deepseek-v4-pro, deepseek-v4-flash, sensenova-6.8-flash-lite |
| KUAE Cloud Coding Plan | `kuae` | GLM-4.7 |

> **K3.1 Pro limits:** all four Kimi providers advertise a 1,048,576-token context window. Both Code Plan regions use a conservative 131,072-token output cap because the [Code Plan model documentation](https://www.kimi.com/code/docs/en/kimi-code/models.html) does not specify a separate output ceiling. The [open-platform API](https://platform.kimi.ai/docs/guide/kimi-k3-1-pro-quickstart) explicitly supports up to 1,048,576 completion tokens (131,072 by default), within the shared context window. The extension defaults effort to High on all four providers; the open-platform API defaults to Max.

> [!NOTE]
> The 23 providers added in 0.5.0 (SiliconFlow ×2, Tencent Hunyuan ×3, StepFun ×2, SCNet, Alibaba Coding Plan ×2, MiniMax International, Moonshot international, Kimi kimi.ai, MiMo SGP/AMS/pay-as-you-go, Umans, LongCat, SenseNova, KUAE, Zhipu/Z.AI/Ark pay-as-you-go) source their model line-ups, context/output limits and thinking domains from [models.dev](https://models.dev) (community-maintained catalog, data as of 2026-10-01). 13 of them are live-tested (see Tested & Working above); the remaining 10 — **Tencent Hunyuan Coding/Token Plan/TokenHub, StepFun Step Plan (both regions), SCNet, Umans, LongCat, KUAE, Volcengine Ark pay-as-you-go** — are models.dev-sourced and follow the same OpenAI-compatible contract, but endpoints and key regimes follow each vendor's official docs and 4xx/parameter errors are worth an issue.

> **MiniMax update (2026-12-04):** both regions now offer `MiniMax-M4` (1M context, 262,144 output tokens) alongside M3.1 Flash and M3 (524,288 output tokens). The CN endpoint follows the [official OpenAI API documentation](https://platform.minimax.cn/docs/api-reference/text-openai-api.md): `https://api.minimax.cn/v1`. `MiniMax-M3.1-Flash-Preview` is no longer in the [official model list](https://platform.minimax.io/docs/faq/models) and has been removed from the picker; this does not assert that its old API ID is rejected. Reselect M4 or M3.1 Flash if you previously selected Preview or the already-removed M2.x models; saved selections are not automatically migrated. Third-party hosted models are unchanged.

> **StepFun update (2026-12-04):** model lists follow the [CN Step Plan docs](https://platform.stepfun.com/docs/zh/step-plan/overview.md) and [international Step Plan docs](https://platform.stepfun.ai/docs/en/step-plan/overview). Both regions add Step 5 (1M context, 65,536 output tokens) and Step 3.5 Flash 2603. `step-router-v1` is listed only for CN: text-only, a conservative 256,000-token context cap based on the smaller routing target, and 65,536 output tokens. Step models expose only documented effort levels, not an unsupported None switch; reasoning is requested as `reasoning_content`. All 358 automated tests pass, and the maintainer confirmed the 0.5.3 VSIX passed live testing; this does not certify every regional endpoint or model combination.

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
- [ ] Turn the ad-hoc serialization checks into automated tests (`node --test`): MiMo tool-call history backfill (thinking On/None, including history where VS Code dropped the thinking part), THINKING_BUDGET mappings, per-model effort clamping, and the 199-model menu catalog assertion
- [ ] Verify thinking effort levels (DeepSeek None/High/Max; others None/Low/Medium/High or None/On) actually take effect across providers
- [ ] Decide whether 0.5.0 ships via the marketplace pre-release channel (11 providers still untested)
- [ ] To be continued…

## Features

- **Multiple Providers**: 30+ platforms/endpoints, 199 models in total
- **Per-Model Thinking Effort**: Hover any thinking-capable model in the Copilot picker to pick the effort level for the next turn — no need to flip a global switch
  - **DeepSeek V4** menu: None / Low / High / Max (matches the V4 API's reasoning_effort domain; thinking is on by default, None disables it explicitly)
  - **Kimi K3** (Code Plan `k3` / `k3-256k`, Open Platform & international `kimi-k3`, Volcengine-hosted `kimi-k3`): Low / High / Max — no None option, thinking is always on; effort maps to reasoning_effort
  - **Kimi for Coding** (Code Plan `kimi-for-coding`, currently K2.8 Preview): None / Low / High / Max — None sends an explicit thinking disable
  - **GLM-5.4 / GLM-5.3 family** menu: Low / High / Max — thinking always on (covers GLM-5.4 on both Coding Plans, GLM-5.3-Highspeed / FlashX, and the GLM-5.3 hosting on SiliconFlow, SCNet, Umans, SenseNova; the Coding endpoint auto-routes legacy GLM IDs like glm-5.1 / glm-4.7 to the 5.3 line)
  - **GLM-5.2 family** menu: High / Max — always-on thinking with a native high|max domain (Z.AI Coding Plan, Zhipu/Z.AI pay-as-you-go, SiliconFlow hosting)
  - **MiniMax M4 / M3.1 Flash and Step 5**: Low / Medium / High / XHigh / Max — no None option; the extension defaults to High (MiniMax's API default is Max)
  - **SiliconFlow-hosted Kimi/DeepSeek/Qwen/MiniMax/LongCat/Hy3/gpt-oss**: None / Low / High / Max — mapped to enable_thinking + thinking_budget (128–32768)
  - **SCNet / SenseNova-hosted DeepSeek V4 Pro**: None / High / Max (native high|max; low/medium clamp to high)
  - **Qwen4 Max** (`qwen`): None / Low / High / XHigh (default High) — hybrid `enable_thinking` toggle plus native `reasoning_effort`
  - 4-level menu (None / Low / Medium / High) for Qwen reasoning models, Ark/Volcengine doubao models, Ark-hosted GLM-5.2, and the Umans/SenseNova effort-capable entries
  - **StepFun Step 5 Preview / Step 3.7 Flash / Step Router V1**: Low / Medium / High; **Step 3.5 Flash / 2603**: Low / High — only documented effort levels, no thinking-off switch
  - 2-level menu (None / On) for models that only expose a thinking on/off knob (Kimi K2.6, MiniMax-M3, pre-5.3 GLM, GLM-5V-Turbo / 5-Turbo / 4.7, Tencent hy3/hy4 and hosted entries, Alibaba Coding Plan reasoning models, the whole MiMo v2.6 line) — MiniMax-M3's and MiMo's None genuinely disables thinking
  - Thinking-locked models expose no menu at all: the K2.7 Code high-speed variants (`kimi-for-coding-highspeed`, `kimi-k2.7-code`(-highspeed)), MiniMax M2.x, and some SiliconFlow CN snapshots — their "None" would silently reroute the model or keep thinking on anyway
- **Thinking UI**: Models with reasoning capabilities show collapsible thinking sections via `LanguageModelThinkingPart`
- **Context Gauge**: Streams `stream_options: { include_usage: true }` and reports the real token usage back to Copilot Chat, so the context-window indicator shows actual usage instead of 0; falls back to CJK-aware token estimation (Chinese ≈ 1 token/char) before the first real usage arrives
- **Vision Support**: Every model flagged image-capable in the catalog (deepseek-flash, the GLM-5.4/5.3-Flash/FlashX/4.6V/5V-Turbo line, Kimi K2.5+/K3, MiniMax-M4/M3.1/M3, the Qwen vision models, all doubao models, the MiMo v2.6 line, step-5/3.7, the Umans line-up, SenseNova 6.8, …) can read images attached in Copilot Chat
- **Tool Calling**: Function calling support for compatible models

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
