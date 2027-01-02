# OmniCopilot

[English](README.md) | 中文

一个 VS Code 扩展，允许你在 GitHub Copilot Chat 中使用来自多个大模型平台的模型作为语言模型提供方。

## 支持的提供方

| 提供方 | Vendor ID | 模型 |
|--------|-----------|------|
| DeepSeek | `deepseek` | deepseek-flash, deepseek-v4-pro |
| GLM Coding Plan CN | `glm-coding-plan-cn` | glm-5.4, glm-5.3, glm-5.3-flash |
| GLM Coding Plan | `glm-coding-plan` | glm-5.4, glm-5.3, glm-5.3-flash |
| Kimi Code Plan | `moonshot` | k3.1-pro, k3.1-pro-highspeed, k3.2-flash, k3, k3-256k, kimi-for-coding, kimi-for-coding-highspeed |
| Kimi Code Plan (kimi.ai) | `kimi-code-plan-intl` | k3.1-pro, k3.1-pro-highspeed, k3.2-flash, k3, k3-256k, kimi-for-coding, kimi-for-coding-highspeed |
| Moonshot (Open Platform) | `moonshot-open` | kimi-k3.1-pro, kimi-k3.1-pro-highspeed, kimi-k3.2-flash, kimi-k3 |
| Moonshot (国际平台) | `moonshot-intl` | kimi-k3.1-pro, kimi-k3.1-pro-highspeed, kimi-k3.2-flash, kimi-k3 |
| Alibaba Token Plan | `qwen` | auto, qwen4-max, qwen4-35b-a3b, qwen3.8-max, qwen3.8-flash, qwen3.7-max, qwen3.7-plus, qwen3.6-flash, glm-5.4, glm-5.3, glm-5.2, deepseek-v4-pro, deepseek-v4-pro-0813, deepseek-v4-flash-0731, deepseek-v4.1-flash, deepseek-v4.1-flash-1017, deepseek-v4.1-flash-1214 |
| Alibaba Coding Plan（通义编程方案） | `alibaba-coding-plan-cn` | qwen3.7-plus, qwen3.6-plus, qwen3.5-plus, glm-5, kimi-k2.5, MiniMax-M2.5 |
| Alibaba Coding Plan（国际） | `alibaba-coding-plan` | qwen3.7-plus, qwen3.6-plus, qwen3.5-plus, glm-5, kimi-k2.5, MiniMax-M2.5 |
| MiniMax Token Plan CN | `minimax` | MiniMax-M4, MiniMax-M3.1-Flash, MiniMax-M3, DeepSeek-Flash |
| MiniMax International | `minimax-intl` | MiniMax-M4, MiniMax-M3.1-Flash, MiniMax-M3, DeepSeek-Flash |
| 火山引擎编程计划 Coding Plan | `volcengine` | doubao-seed-2.1-pro, doubao-seed-2.1-lite, doubao-seed-2.0-mini, doubao-seed-evolving, doubao-seed-2.2-turbo, coze-2.2-turbo, kimi-k3.1-pro, kimi-k3.2-flash, kimi-k2.8-preview, glm-5.3, glm-5.3-flash, glm-5.4, deepseek-v4-flash, deepseek-v4-pro, deepseek-v4.1-flash, deepseek-v4.1-flash-1214, deepseek-v4.1-flash-economy |
| 火山引擎智能体计划 Agent Plan | `volcengine-agent-plan` | doubao-seed-2.0-mini, doubao-seed-2.1-lite, doubao-seed-2.1-pro, doubao-seed-evolving, doubao-seed-2.2-turbo, coze-2.2-turbo, minimax-m4, kimi-k3.1-pro, kimi-k3.2-flash, kimi-k2.8-preview, glm-5.3, glm-5.3-flash, glm-5.4, deepseek-v4-flash, deepseek-v4-pro, deepseek-v4.1-flash, deepseek-v4.1-flash-1214, deepseek-v4.1-flash-economy |
| 火山引擎 Ark（按量） | `volcengine-ark` | doubao-seed-2-1-pro-260628, doubao-seed-2-1-turbo-260628, doubao-seed-2-2-turbo-261215, coze-2-2-turbo-261215, doubao-seed-2-0-pro-260215, doubao-seed-2-0-mini-260428, doubao-seed-2-0-lite-260428, doubao-seed-evolving, glm-5-2-260617, glm-5-3-flash-260828, glm-5-4-261123, deepseek-v4-flash-ga-260731, deepseek-v4-pro-ga-260813, deepseek-v4-1-flash-261214, deepseek-v4-1-flash-economy-261214, kimi-k3-1-pro-261024 |
| 腾讯混元编程计划 | `tencent-coding-plan` | tc-code-latest |
| 腾讯混元 Token Plan | `tencent-token-plan` | tc-code-latest, hy4, hy4-flash, glm-5.4, glm-5.3, glm-5.3-flash, glm-5.2, kimi-k3.1-pro, kimi-k3, deepseek-v4-pro-0813, deepseek-v4.1-flash-1214, deepseek-v4.1-flash-1017 |
| 腾讯 TokenHub | `tencent-tokenhub` | hy4, hy4-flash, hy3, glm-5.4, glm-5.3, glm-5.3-flash, glm-5.3-flashx, glm-5.2, kimi-k3, kimi-k3.1-pro, deepseek-v4-pro, deepseek-v4.1-flash |
| 阶跃星辰 Step Plan | `stepfun-step-plan-cn` | step-5, step-3.7-flash, step-3.5-flash, step-3.5-flash-2603, deepseek-v4.1-flash |
| 阶跃星辰 Step Plan（国际） | `stepfun-step-plan` | step-5, step-3.7-flash, step-3.5-flash, step-3.5-flash-2603, deepseek-v4.1-flash |
| 中电信 SCNet Token Plan | `scnet-token-plan` | DeepSeek-V4.1-Flash, DeepSeek-V4.1-Flash-1017, DeepSeek-V4-Pro, DeepSeek-V4-Flash, GLM-5.3, GLM-5.3-Flash, GLM-5.2, Kimi-K3, Kimi-K3.1-Pro, Kimi-K2.7-Code, MiniMax-M3, Qwen3.8-Max, Qwen3.8-Flash |
| 硅基流动 | `siliconflow-cn` | zai-org/GLM-5.3, zai-org/GLM-5.3-Flash, zai-org/GLM-5.2, Pro/moonshotai/Kimi-K2.6, deepseek-ai/DeepSeek-V4-Pro, deepseek-ai/DeepSeek-V4-Flash, deepseek-ai/DeepSeek-V4.1-Flash, moonshotai/Kimi-K2.7-Code |
| 硅基流动（国际） | `siliconflow` | zai-org/GLM-5.3, zai-org/GLM-5.3-Flash, zai-org/GLM-5.2, moonshotai/Kimi-K3, moonshotai/Kimi-K3.1-Pro, moonshotai/Kimi-K2.7-Code, deepseek-ai/DeepSeek-V4-Pro, deepseek-ai/DeepSeek-V4-Flash, deepseek-ai/DeepSeek-V4.1-Flash, Qwen/Qwen3.8-2.4T-A95B, MiniMaxAI/MiniMax-M3, MiniMaxAI/MiniMax-M3.1-Flash, meituan-longcat/LongCat-2.0, openai/gpt-oss-120b |
| 智谱开放平台（按量） | `zhipu` | glm-5.4, glm-5.3, glm-5.3-flash, glm-5.3-flashx, glm-5.2, glm-5-turbo, glm-5v-turbo |
| Z.AI（按量） | `zai` | glm-5.4, glm-5.3, glm-5.3-flash, glm-5.3-flashx, glm-5.2, glm-5-turbo, glm-5v-turbo |
| MiMo Token Plan CN | `mimo-token-plan-cn` | mimo-v2.6-pro, mimo-v2.6-flash, mimo-v2.6-pro-ultraspeed |
| MiMo Token Plan SGP | `mimo-token-plan-sgp` | mimo-v2.6-pro, mimo-v2.6-flash, mimo-v2.6-pro-ultraspeed |
| MiMo Token Plan AMS | `mimo-token-plan-ams` | mimo-v2.6-pro, mimo-v2.6-flash, mimo-v2.6-pro-ultraspeed |
| 小米 MiMo（按量） | `mimo` | mimo-v2.6-pro, mimo-v2.6-flash, mimo-v2.6-pro-ultraspeed |
| Umans AI Coding Plan | `umans-ai-coding-plan` | umans-coder, umans-flash, umans-deepseek-v4.1-flash, umans-glm-5.4, umans-kimi-k3.1-pro, umans-ergo |
| 美团 LongCat | `longcat` | LongCat-2.5, LongCat-2.6-Flash-Preview |
| 商汤 SenseNova | `sensenova` | kimi-k3, deepseek-v4-pro, glm-5.2, deepseek-v4-flash, sensenova-6.8-flash-lite, sensenova-6.9-flash, deepseek-flash, glm-5.3 |
| 夸娥 KUAE Coding Plan | `kuae` | GLM-4.7 |

> **K3.1 Pro 上限**：四个 Kimi 提供方统一声明 1,048,576 token 上下文。两地 Code Plan 均采用保守的 131,072 token 输出上限，因为 [Code Plan 模型文档](https://www.kimi.com/code/docs/en/kimi-code/models.html) 未单独公布最大输出长度。[开放平台 API](https://platform.kimi.ai/docs/guide/kimi-k3-1-pro-quickstart) 明确支持最多 1,048,576 completion token（默认 131,072），输入与输出共享上下文窗口。扩展在四个提供方上默认选择 High；开放平台 API 自身默认 Max。

> [!NOTE]
> 0.5.0 新增的 23 个提供方（硅基流动×2、腾讯混元×3、阶跃×2、SCNet、阿里 Coding Plan×2、MiniMax 国际版、Moonshot 国际版、Kimi 国际版、MiMo SGP/AMS/按量、Umans、LongCat、商汤、夸娥、智谱/Z.AI/Ark 按量）最初取自 [models.dev](https://models.dev)（数据截至 2026-10-01）；自 **0.5.5** 起，其模型阵容、上下文/输出上限与思考参数契约已重新对齐各厂商官方文档。实测状态不变：33 家提供方中有 13 家经过实测（见下方「已测试且可用」）；**腾讯混元 Coding/Token Plan/TokenHub、阶跃 Step Plan（国际+CN）、SCNet、Umans、LongCat、夸娥、火山 Ark 按量**仍未在 VS Code 中实测，遵循 OpenAI 兼容契约，若特定端点返回 4xx/参数错误欢迎提 issue。

> **MiniMax 更新（2026-12-04）**：国内及国际均新增 `MiniMax-M4`（1M 上下文、262,144 token 输出），保留 M3.1 Flash 与 M3（524,288 token 输出）。国内端点按[官方 OpenAI API 文档](https://platform.minimax.cn/docs/api-reference/text-openai-api.md)更新为 `https://api.minimax.cn/v1`。`MiniMax-M3.1-Flash-Preview` 已不在[官方当前模型列表](https://platform.minimax.io/docs/faq/models)中，因此从选择器移除，但这不代表已确认旧 API ID 拒绝调用。如此前选择了 Preview 或已移除的 M2.x，请重新选择 M4 或 M3.1 Flash；已保存的选择不会自动迁移。第三方托管模型不变。

> **阶跃更新（2026-12-04）**：模型列表对齐[国内 Step Plan 文档](https://platform.stepfun.com/docs/zh/step-plan/overview.md)与[国际 Step Plan 文档](https://platform.stepfun.ai/docs/en/step-plan/overview)，两地均新增 Step 5（1M 上下文、65,536 token 输出）及 Step 3.5 Flash 2603。`step-router-v1` 仅加入国内列表，限纯文本；按较小路由目标保守设定 256,000 token 上下文，输出上限 65,536。Step 系列只提供官方文档中的思考档位，不再提供未受支持的 None 开关；请求显式使用 `reasoning_content` 返回思考内容。358 项自动化测试全部通过，维护者已确认 0.5.3 VSIX 实测通过；这不代表所有区域端点及模型组合均已验证。

> **0.5.5 模型目录全量刷新（2026-12-30）**：全部 33 个提供方对照官方文档与套餐当前模型矩阵重新核对（不再仅依赖 models.dev），目录规模从 199 调整为 **231 个模型**。下文严格区分**官方公布的停服 / EOS / 弃用日期**与**从套餐当前模型列表移除**：不在套餐当前列表中并不等于上游 API ID 已确认关停。从选择器移除的条目不会自动迁移已保存的模型选择，若你之前保存的模型消失，请在模型选择器中重新选择。
>
> - **有官方日期的退役（仍在售的保留至到期并标注 tooltip）**：火山 Coding 与 Agent Plan 的 `glm-5.3` 于 `2027-01-05 14:00 (UTC+8)` 退役（建议改用 `glm-5.4`），`kimi-k2.8-preview` 与 `deepseek-v4-flash` 于 `2027-01-06 14:00 (UTC+8)` 退役（建议改用 `kimi-k3.1-pro` / `deepseek-v4.1-flash`）。火山 Ark 按量移除已过 EOS 日期（`2026-11-24`）的 `doubao-seed-2-0-code-preview-260215`，`doubao-seed-2-0-pro-260215` 保留并标注 `EOS 2027-01-22`。Kimi Code Plan（`moonshot` / `kimi-code-plan-intl`）新增 `k3.2-flash`，`k3` / `k3-256k` 标注「即将退役（未公布具体日期）」，`kimi-for-coding` / `kimi-for-coding-highspeed` 将于 `2027-01-12 20:00 UTC+8` 退役。
> - **官方弃用/停服（已从选择器移除）**：Kimi 开放平台（`moonshot-open` / `moonshot-intl`）按官方 2026 年 12 月底弃用公告移除 `kimi-k2.6`、`kimi-k2.7-code`、`kimi-k2.7-code-highspeed`，并新增 `kimi-k3.2-flash`。腾讯 Token Plan 移除 `2026-12-30` 停服的 `hy3`（TokenHub 仍提供并加注说明），不加入 `2027-01-07` 停服的 `kimi-k2.7-code`；`hy4-preview` 由 `hy4` / `hy4-flash` 取代。Umans 移除已退役别名 `umans-kimi-k3`、`umans-glm-5.3-flash`、`umans-qwen3.6-35b-a3b`，不加入 `2026-12-28` 停服的 `umans-glm-5.3`。MiMo `mimo-v2.5`/`v2.5-pro`（已于 `2026-10-21` 退役）不再出现。
> - **套餐当前模型矩阵对齐（不在列表 ≠ 已确认 API 关停）**：腾讯 Coding Plan 官方现仅提供 `tc-code-latest` Auto 路由（具名模型转至 Token Plan / TokenHub）。GLM Coding Plan 国内版与国际版统一为 3 款（`glm-5.4`、`glm-5.3`、`glm-5.3-flash`）。阿里 Coding Plan（国内/国际）对齐官方 6 款（`qwen3.7-plus`、`qwen3.6-plus`、`qwen3.5-plus`、`glm-5`、`kimi-k2.5`、`MiniMax-M2.5`）。LongCat 官方 vendor 由 `LongCat-2.0` 切换为 `LongCat-2.5` 与 `LongCat-2.6-Flash-Preview`（`LongCat-2.0` 仍在硅基流动国际版列表中）。阶跃 Step Plan 两地均对齐为 5 款——新增 `deepseek-v4.1-flash`，从选择器移除当前列表未列出的 `step-5-preview` 与国内 `step-router-v1`。
> - **其他阵容调整**：Qwen Token Plan 新增 `qwen4-35b-a3b`、`glm-5.4`、`deepseek-v4.1-flash-1214`；MiniMax 两区新增 `DeepSeek-Flash`；火山 Coding/Agent 新增 `doubao-seed-2.2-turbo`、`coze-2.2-turbo`、`kimi-k3.1-pro`、`kimi-k3.2-flash`、`glm-5.4` 及 DeepSeek `1214`/`economy` 快照（Agent Plan 另新增 `minimax-m4`），并移除不在当前矩阵的旧条目；Ark 按量扩展为 16 个带日期快照；SCNet 新增 `DeepSeek-V4.1-Flash-1017` 与 `Kimi-K3.1-Pro`；硅基流动国际（14 款）与国内（8 款）更新托管阵容；商汤新增 `sensenova-6.9-flash`、`deepseek-flash`、`glm-5.3`；智谱/Z.AI 按量新增 `glm-5.4`（智谱另增 `glm-5-turbo`）；MiMo Token Plan CN/SGP/AMS 新增 `mimo-v2.6-pro-ultraspeed`（**仅限 Pro/Max 套餐档位**）。
> - **腾讯通用 Token Plan 端点迁移**：`tencent-token-plan` 现使用 `https://tokenhub.tencentmaas.com/plan/v3`（原 `https://api.lkeap.cloud.tencent.com/plan/v3`）。腾讯 **Hy Token Plan** 是另一独立套餐，不在此端点上。
> - **验证说明**：463 项自动化 mock 测试全部通过（`npm test`），覆盖模型阵容、选择器菜单、参数序列化、流式输出与工具循环 `reasoning_content` 处理。本次刷新**未进行任何真实厂商 API 实测**（构建环境无 API Key）；下方「已测试且可用」列表反映此前的手动实测记录，不代表 0.5.5 新阵容已逐模型实测。

## 已测试且可用

以下提供方已经过测试并确认可用：

- **DeepSeek 开放平台** (`platform.deepseek.com`)
- **Kimi Code Plan**（`kimi.com/code`）
- **MiniMax Token Plan CN** (`platform.minimaxi.com`)
- **GLM Coding Plan CN**（智谱，`open.bigmodel.cn` Coding API）
- **火山引擎 Coding Plan / Agent Plan**（`console.volcengine.com`）
- **Alibaba Token Plan**（`platform.qianwenai.com`）
- **MiMo Token Plan CN**（`platform.xiaomimimo.com`）
- **Moonshot AI 国际平台**（`platform.moonshot.ai`）
- **Kimi Code Plan 国际版**（`kimi.ai/code`）
- **硅基流动 / 硅基流动 CN**（`siliconflow.com` / `siliconflow.cn`）
- **MiniMax 国际版**（`minimax.io`）
- **Alibaba Coding Plan / CN**（`coding-intl.dashscope.aliyuncs.com` / `coding.dashscope.aliyuncs.com`）
- **MiMo Token Plan SGP / AMS 及按量**（`token-plan-sgp/ams.xiaomimimo.com`、`api.xiaomimimo.com`）
- **商汤 SenseNova**（`token.sensenova.cn`）
- **智谱按量**（`open.bigmodel.cn`）
- **Z.AI 按量**（`api.z.ai`）

> [!NOTE]
> **GLM Coding Plan 计费说明**：根据智谱官方文档，Coding 端点（`open.bigmodel.cn/api/coding/paas/v4`）只有在官方指定工具（Claude Code、Kilo Code、OpenCode、TRAE、CodeBuddy 等）中调用才计入套餐额度。VS Code Copilot Chat 不在列表中——调用不保证成功，消耗可能按 API 按量计费而非套餐积分；且智谱《使用须知》将非指定工具中的调用视为违规，存在限流或账号受限的风险。请留意账单与账号状态。国际版 **GLM Coding Plan**（Z.AI，`api.z.ai/api/coding/paas/v4`）同样仅限官方指定工具使用，非指定工具（含 VS Code Copilot Chat）调用不保证计入套餐额度、可能按 API 按量计费；Team Plan 成员必须使用团队计划专属 Key（与其他 Z.AI API Key 不通用）。
<!---->

> [!WARNING]
> **Alibaba Token Plan 条款与端点**：本扩展指向 Token Plan 专用端点（`token-plan.cn-beijing.maas.aliyuncs.com/compatible-mode/v1`），需使用 platform.qianwenai.com 签发的订阅 Key（`sk-sp-` 开头）——Token Plan 与按量计费的 Key/端点完全隔离、不可混用（按量 Key 为 `sk-ws-` 开头，属 `dashscope.aliyuncs.com/compatible-mode/v1`）。Key 亦仅限在交互式编程/智能体工具（Claude Code、Cursor、Qwen Code、Qoder、OpenClaw 等）中使用——官方文档明确禁止通用 API 调用，违规可能导致订阅暂停或 API Key 被封禁。VS Code Copilot Chat 不在官方工具列表中，请自行斟酌使用并留意账号状态。
<!---->

> [!WARNING]
> **MiMo Token Plan CN 条款与端点**：本扩展指向 Token Plan 中国集群（`token-plan-cn.xiaomimimo.com/v1`，另有新加坡/欧洲集群 `token-plan-sgp/ams.xiaomimimo.com/v1`），需使用 platform.xiaomimimo.com 套餐专属 Key（个人版 `tp-` / 团队版 `ttp-` 开头）——与按量计费 Key（`sk-` 开头，属 `api.xiaomimimo.com/v1`）完全隔离、不可混用。套餐额度仅限在编程工具（OpenCode、OpenClaw、Claude Code 等）中使用，官方文档将非 Coding 场景的 API 调用视为违规滥用，可能导致订阅暂停或 Key 被封。VS Code Copilot Chat 不在官方工具列表中，请自行斟酌使用并留意账号状态。
<!---->

> [!WARNING]
> **新增 Coding/Token Plan 类提供方的条款风险**：Alibaba Coding Plan（`coding.dashscope.aliyuncs.com`）、腾讯混元编程/Token 计划、阶跃 Step Plan、SCNet、夸娥、Umans、Kimi 国际版（kimi.ai）等订阅套餐大多与 Qwen/GLM/MiMo Token Plan 类似——额度仅限官方指定的编程工具使用，VS Code Copilot Chat 不在列表内，非指定工具调用可能被按量计费、限流或视为违规；各套餐 Key 与按量 Key 互不通用（如智谱/Z.AI/Ark 的按量 vendor 需用对应平台的按量 Key）。接入前请阅读对应官方条款，自行斟酌使用。

## 待办事项

- [ ] 测试 Kimi 开放平台（`moonshot-open`）
- [ ] 测试 GLM Coding Plan（Z.AI 国际版，`glm-coding-plan`）
- [ ] 测试未实测的 models.dev 口径提供方：腾讯混元 Coding/Token Plan/TokenHub、阶跃 Step Plan（国际+CN）、SCNet、Umans、LongCat、夸娥、火山 Ark 按量
- [ ] 将 vendor 专属序列化开关下沉为 `VendorConfig` 标志位（`outputLimitField`、`acceptsReasoningContent`、`kimiHeaders`、`mimoReasoningContract`、`maxCompletionTokens`、`toolStream`），替代目前散落在 api.ts / provider.ts / extension.ts 的按 vendor ID 的 OR 判断链（review #24，0.5.0 延后）
- [ ] 继续扩充自动化序列化测试（`node --test`）：在 `tests/*.test.cjs` 已覆盖的 231 模型目录/菜单与工具循环回填断言基础上，补全各模型 THINKING_BUDGET 映射矩阵与剩余厂商边界用例
- [ ] 支持火山加密思考豆包快照的 `encrypted_content` 回传（目前既不解析也不回传；Ark 不会因缺少该字段而拒绝请求）
- [ ] 验证思考力度（DeepSeek None/High/Max；其他 None/Low/Medium/High 或 None/On）在各提供方上是否真实生效
- [ ] 决定 0.5.0 是否走 marketplace pre-release 通道发布（尚有 10 家提供方未实测）
- [ ] 未完待续……

## 功能

- **多平台支持**：33 个厂商端点，共 231 款模型
- **每模型独立的思考力度选择**：在 Copilot 模型选择器里 hover 任一支持思考的模型，**就地**为这一轮对话选思考等级——不再需要切全局开关。程序化调用传入不在菜单域内的值时会收敛到该模型菜单允许的档位（菜单含 `high` 时回落到 `high`，否则回落到菜单默认值）。
  - **DeepSeek**：
    - 官方 `deepseek`（`deepseek-flash`、`deepseek-v4-pro`）：None / Low / High / Max——映射到 `reasoning_effort`（`low`/`high`/`max`，默认 High），None 显式发送 `thinking: { type: "disabled" }`。
    - 第三方托管 DeepSeek 按各宿主域映射（`api.ts` 负责字段名转换）；在支持的宿主上回传真实 `reasoning_content`，仅对标记了 `needsReasoningBackfillWhenThinking` 的模型在工具循环中补空串——MiniMax 上绝不伪造思考内容。
  - **Kimi K3 / K3.1 / K3.2 家族**：
    - Code Plan 的 `k3`、`k3-256k`、`k3.1-pro`(-highspeed)、`k3.2-flash`，开放平台 `kimi-k3` / `kimi-k3.1-pro`(-highspeed)，以及火山/腾讯托管的 `k3` / `k3.1-pro`：Low / High / Max——无 None 档，思考始终开启，映射到 `reasoning_effort`（Code Plan 同时发送 `thinking: { type: "enabled" }`，开放平台不发送 `thinking` 对象）。
    - 开放平台及国际版 `kimi-k3.2-flash`（`moonshot-open` / `moonshot-intl`）：**Low / Medium / High / XHigh / Max**（默认 High，思考恒开，仅发 `reasoning_effort`，输出上限字段使用 `max_completion_tokens`）。
  - **Kimi for Coding**（Code Plan 的 `kimi-for-coding`，K2.8 Preview）：None / Low / High / Max——None 发送 `thinking: { type: "disabled" }`；将于 `2027-01-12 20:00 UTC+8` 退役。同系 `kimi-for-coding-highspeed` 为思考锁定（无菜单）。
  - **GLM-5.4 / GLM-5.3 家族**：Low / High / Max——思考始终开启且只发 `reasoning_effort`（不发 `thinking` 或 `enable_thinking`），覆盖 GLM Coding Plan、智谱/Z.AI 按量、火山/Agent/Ark 快照、腾讯 `glm-5.4`/`5.3`/`5.3-flash`/`5.3-flashx`、Qwen 托管 `glm-5.4`/`5.3`、硅基流动 `zai-org/GLM-5.3(-Flash)`、商汤 `glm-5.3`、Umans `umans-glm-5.4`。SCNet 的 `GLM-5.3`/`GLM-5.3-Flash` 为思考锁定（发 `enable_thinking: true`，无菜单）。
  - **GLM-5.2 菜单因宿主而异**：
    - 智谱/Z.AI 按量（`glm-5.2`）、Ark `glm-5-2-260617`、腾讯 `glm-5.2`：None / High / Max——`thinking` 对象（`enabled`/`disabled`）加开启时的 `reasoning_effort`（`high`/`max`）。
    - 硅基流动 `zai-org/GLM-5.2`：High / Max——仅原生 `reasoning_effort`（不发 `enable_thinking`）。
    - Qwen Token Plan `glm-5.2`：None / Low / High / Max——开启时发 `reasoning_effort`，None 发 `enable_thinking: false`。
    - 商汤 `glm-5.2`：None / High——关闭时发字面量 `reasoning_effort: "none"`。
  - **MiniMax 与 Step 5 五档菜单**：
    - MiniMax `MiniMax-M4` / `MiniMax-M3.1-Flash` 与阶跃 `step-5`：Low / Medium / High / XHigh / Max（扩展默认 High）。MiniMax M4/M3.1 Flash 思考恒开（`thinking: { type: "adaptive" }` + `reasoning_effort`）；`step-5` 思考恒开（`reasoning_effort` + `reasoning_format: "deepseek-style"`）。
    - MiniMax `DeepSeek-Flash`：**None / Low / Medium / High / XHigh / Max**（`none-low-medium-high-xhigh-max`，默认 High）——`thinking: { type: "adaptive" | "disabled" }` 加开启时的 `reasoning_effort`。MiniMax `MiniMax-M3` 为普通 None / On 开关。MiniMax M4、M3.1-Flash、DeepSeek-Flash 在工具轮间回传真实 `reasoning_content` 且不补造缺失思考。
  - **Qwen Token Plan（`qwen`）**：
    - `auto`：None / On 开关——只发 `enable_thinking`，绝不发 `thinking_budget` 或 `reasoning_effort`（因可能路由到推理模型，工具循环会回填 `reasoning_content`）。
    - `qwen4-max`、`qwen4-35b-a3b`：None / Low / High / XHigh（默认 High）——`enable_thinking` 加 `reasoning_effort`，不发 `thinking_budget`。
    - `qwen3.8-max`、`qwen3.8-flash`（及 `qwen3.7-max`/`qwen3.7-plus`/`qwen3.6-flash`）：None / Low / Medium / High（默认 Medium）——`qwen3.8-*` 发 `enable_thinking` + `reasoning_effort`；`qwen3.7-*` / `qwen3.6-flash` 使用 `enable_thinking` + `thinking_budget`。
    - 托管 `glm-5.4`/`glm-5.3` 为 Low / High / Max（仅 `reasoning_effort`）；托管 DeepSeek V4 开启时发 `reasoning_effort`（`deepseek-v4-pro` 为 `none-high-max`，其余为 `none-low-high-max`），None 发 `enable_thinking: false`。
  - **腾讯 Token Plan 与 TokenHub**：
    - `hy4` / `hy4-flash`：None / High——`thinking` 对象加开启时的 `reasoning_effort: "high"`（绝不发送混元字面量 `"no_think"`）。
    - 仅 TokenHub 的 `hy3`：None / Low / High——`thinking` 对象加 `reasoning_effort`（`low`/`high`）。
    - `tc-code-latest`（Coding Plan 与 Token Plan）：非思考 Auto 路由——选择器无菜单，请求体也不携带思考字段。
  - **火山 Coding / Agent 与 Ark 按量**：
    - 火山 `doubao-seed-evolving` / `2.2-turbo` / `coze-2.2-turbo` / `kimi-k2.8-preview` 与 Ark `doubao-seed-evolving` / `2-2-turbo-261215` / `coze-2-2-turbo-261215`：None / Low / High / Max（`thinking` 对象 + effort）；火山/Ark 较早的豆包快照为 None / Low / Medium / High。
    - 火山/Ark DeepSeek `v4-flash`/`v4-pro`（Ark 为 `-ga-*`）：None / Low / High；`deepseek-v4.1-flash*`（Ark 为 `deepseek-v4-1-flash-*`）：None / Low / High / Max——`thinking` 对象 + `reasoning_effort`。
    - `reasoning_content` 回传范围：三个端点上的托管 DeepSeek，以及 Ark 官方明文回传列表中的非 DeepSeek 模型 `glm-5-2-260617`、`glm-5-4-261123`、`doubao-seed-2-0-pro-260215`（与 DeepSeek 一样在工具循环补空串）和 `doubao-seed-2-0-mini-260428`（仅回传、不补空串）。其余豆包快照为加密思考，其余托管 GLM/Kimi 不在该列表内，均不回传 `reasoning_content`。
    - 火山 `minimax-m4`（仅 Agent Plan）为 None / On 开关。
  - **阶跃 Step Plan**：`step-5` → Low / Medium / High / XHigh / Max；`step-3.7-flash` → Low / Medium / High（默认 Medium）；`step-3.5-flash` / `2603` → Low / High（默认 High）——原生 Step 模型思考恒开、无 None 开关。托管 `deepseek-v4.1-flash` → None / Low / High / Max，关闭时发 `reasoning_effort: "none"`。
  - **SCNet**：`DeepSeek-*` → None / High / Max（`enable_thinking` + `reasoning_effort`）；`Kimi-K3.1-Pro` → Low / High / Max（仅 `reasoning_effort`）；`Qwen3.8-Max` / `Qwen3.8-Flash` → None / On 开关（`enable_thinking`）；其余锁定的 GLM/Kimi/MiniMax 条目不提供菜单。
  - **商汤 SenseNova**：`sensenova-6.9-flash` / `deepseek-flash` → None / Low / High / Max（通过 `reasoning_effort`，关闭时发字面量 `"none"`）；`glm-5.2` / `deepseek-v4-flash` → None / High；`deepseek-v4-pro` → None / High / Max（None 发 `thinking: { type: "disabled" }`）；`kimi-k3` / `glm-5.3` → Low / High / Max；`sensenova-6.8-flash-lite` → None / Low / Medium / High。
  - **Umans**：`umans-coder`、`umans-flash`、`umans-deepseek-v4.1-flash`、`umans-kimi-k3.1-pro` → None / Low / High / Max（None 发 `thinking` 对象，其余发 `reasoning_effort`）；`umans-glm-5.4` → Low / High / Max（思考恒开）。
  - **硅基流动**：`zai-org/GLM-5.3(-Flash)`（Low / High / Max）与 `zai-org/GLM-5.2`（High / Max）使用原生 `reasoning_effort`；多数托管 Kimi / DeepSeek / Qwen / MiniMax / LongCat / `gpt-oss-120b` 模型为 None / Low / High / Max，映射到 `enable_thinking` + `thinking_budget`（1024–32768，`high` = 16384，`max` = 32768），例外为 CN `deepseek-ai/DeepSeek-V4-Pro`（None / High / Max）与 CN `Pro/moonshotai/Kimi-K2.6`（None / On 开关）。
  - **2 档菜单（None / On）**：仅提供思考开关、无 effort 档位的模型：`MiniMax-M3`、按量 `glm-5-turbo`/`glm-5v-turbo` 与夸娥 `GLM-4.7`、LongCat `LongCat-2.5`/`LongCat-2.6-Flash-Preview`、MiMo v2.6 全系（含 `mimo-v2.6-pro-ultraspeed`）、阿里 Coding Plan 的 `qwen3.7-plus`/`qwen3.6-plus`/`qwen3.5-plus`/`glm-5`/`kimi-k2.5`、Qwen `auto`、SCNet `Qwen3.8-*`、火山 `minimax-m4` 与硅基流动 CN `Pro/moonshotai/Kimi-K2.6`——None 会发送各厂商显式关闭字段（`thinking` disabled 或 `enable_thinking: false`）。
  - **思考锁定的模型不提供菜单**：Code Plan 的 `kimi-for-coding-highspeed`、Umans `umans-ergo`（不发送任何思考参数）、SCNet 的 `GLM-5.3`/`GLM-5.3-Flash`/`GLM-5.2`/`Kimi-K3`/`Kimi-K2.7-Code`/`MiniMax-M3`、阿里 Coding Plan 的 `MiniMax-M2.5`——上游始终保持思考开启，选择器无法关闭。
- **思考 UI**：支持推理的模型会通过 `LanguageModelThinkingPart` 展示可折叠的思考过程
- **上下文用量显示**：请求携带 `stream_options: { include_usage: true }` 并把真实 token 用量回报给 Copilot Chat，上下文指示条显示实际用量而不是 0；首轮拿到真实用量前以 CJK 感知估算兜底（中文 ≈ 1 token/字）
- **视觉支持**：目录中标注 `imageInput` 的模型（`deepseek-flash`、各端点标注支持的 GLM-5.4 / 5.3-Flash / FlashX / 5V-Turbo、Kimi K3/K3.1/K3.2 及 K2.5 条目、MiniMax M4/M3.1-Flash/M3/`DeepSeek-Flash`、Qwen 视觉款、豆包 Seed 系、MiMo v2.6 全系、阶跃 `step-5`/`step-3.7-flash`/`deepseek-v4.1-flash`、除 `umans-ergo` 外的 Umans 模型、LongCat 2.5/2.6-Flash-Preview、商汤 6.8/6.9 等）可以读取 Copilot Chat 中附加的图片
- **工具调用**：兼容模型的函数调用支持（硅基流动的 `openai/gpt-oss-120b` 标记为 `toolCalling: false`）

## 使用方法

1. 安装扩展
2. 打开 Copilot Chat → 管理模型 → 添加模型
3. 选择提供方并输入 API 密钥
4. 开始与所选模型对话

### 添加的模型不显示在选择器里？

这些模型运行在 Copilot Chat 会话内，是否显示由 VS Code/Copilot 本体控制，与本扩展无关。不过也先自查扩展侧——提供方 API Key 缺失或为空时会返回**空模型列表**（通过 管理模型 → 提供方齿轮图标重新录入 Key）：

- **登录了 GitHub 但无 Copilot 权益**（无订阅/已过期/企业版没有席位）：这是 VS Code 的已知 bug——存在「有 GitHub 会话但无 Copilot token」时 BYOK/扩展模型会被封锁（[microsoft/vscode#324310](https://github.com/microsoft/vscode/issues/324310)、[#327078](https://github.com/microsoft/vscode/issues/327078)）。**临时解法：完全退出 GitHub 登录并重载窗口**，模型即可恢复。
- **完全未登录**：官方口径 BYOK 模型无需 GitHub 账号/订阅，但聊天视图会停在登录/BYOK 对话框，需要选择「使用自己的 Key」路径继续。
- Copilot（Agent Host）会话默认隐藏 BYOK/扩展模型——开启 `chat.agentHost.byokModels.enabled` 设置。
- **受限模式（Restricted Mode）**的工作区在选择器里只显示 `Auto`——先信任工作区。
- 刚添加的模型未出现时，重载窗口。
- 未登录状态下，标题生成、commit message 等工具性功能需把 `chat.utilityModel` / `chat.utilitySmallModel` 指向其中一个模型。

## 配置项

思考力度现已改为**每模型、每轮**通过 Copilot 模型选择器 hover 出的菜单当场选择，不再有全局思考力度设置。

| 设置 | 说明 | 默认值 |
|------|------|--------|
| `omniCopilot.contextLength` | 最大输入上下文长度（4K–1M 预设，或 `custom`） | `default` |
| `omniCopilot.customContextLength` | 自定义最大输入上下文（仅当 `contextLength` 为 `custom` 时生效） | `131072` |
| `omniCopilot.enableVision` | 启用视觉/图片输入 | `true` |

## 开发

### 前置条件

- [Node.js](https://nodejs.org/)（推荐 LTS 版本）
- [VS Code](https://code.visualstudio.com/) 1.108.0+
- 已安装 [GitHub Copilot](https://marketplace.visualstudio.com/items?itemName=GitHub.copilot) 扩展

### 初始化

```bash
git clone https://github.com/LyaQanYi/OmniCopilot.git
cd OmniCopilot
npm install
```

### 编译与运行

```bash
# 编译 TypeScript
npm run compile

# 监听模式（修改后自动重新编译）
npm run watch
```

调试扩展时，在 VS Code 中按 **F5** 即可启动扩展开发宿主（Extension Development Host），扩展会自动加载。

### 打包 .vsix

```bash
npx @vscode/vsce package --no-dependencies
```

### 项目结构

```text
src/
├── extension.ts   # 扩展入口，激活逻辑与命令注册
├── provider.ts    # 语言模型提供方实现
├── api.ts         # API 调用逻辑（流式、思考、视觉）
├── models.ts      # 各提供方的预设模型定义
└── types.ts       # 共享 TypeScript 接口
```

## 贡献

欢迎贡献！以下是参与方式：

1. **Fork** 本仓库
2. **创建**功能分支：`git checkout -b feat/my-feature`
3. **提交**更改：`git commit -m "feat: add my feature"`
4. **推送**到分支：`git push origin feat/my-feature`
5. **发起** Pull Request

### 贡献指南

- 遵循现有代码风格（TypeScript 严格模式）
- 提交前至少用一个提供方测试通过
- 保持 commit message 清晰、有描述性
- 尽量一个 PR 对应一个功能/修复

### 贡献方向

- **测试提供方** — 从待办事项中选一个未测试的平台，测试并反馈结果
- **添加新提供方** — 在 `models.ts` 中添加模型定义，在 `extension.ts` 中注册
- **修复 Bug** — 查看 Issues 中报告的问题
- **完善文档** — 帮助改进文档或翻译

## 环境要求

- VS Code 1.108.0+
- GitHub Copilot 扩展

> **运营商图标**：模型选择器中的品牌图标需要 VS Code **1.143+**（[microsoft/vscode#341578](https://github.com/microsoft/vscode/pull/341578)，[图标来自 models.dev](https://github.com/sst/models.dev)）。旧版本会忽略扩展声明的 `icon` 字段；名称匹配 VS Code 内置图标规则的运营商仍可能显示内置图标，其余运营商显示通用星形图标。

## 更新日志

> 完整历史版本日志见 [Releases](https://github.com/LyaQanYi/OmniCopilot/releases) 页面。

### 0.5.5 — 2026-12-30

- **全目录刷新（33 个厂商，199 → 231 个模型）**：截至 2026-12-29 对照官方文档与套餐模型矩阵重新核对模型 ID、上下文/输出上限、视觉与工具标志及思考参数域。中英文 README 提供方表格现逐字列出全部模型 ID，并由自动化测试校验一致性。
- **Kimi**：两个 Code Plan 区域新增 `k3.2-flash`（`low/high/max`，发送 `thinking` 对象，`max_completion_tokens` 输出上限 131,072）；两个开放平台区域新增 `kimi-k3.2-flash`（`low/medium/high/xhigh/max`，仅发 `reasoning_effort`，输出上限 1M）。开放平台按 12 月底弃用公告移除 `kimi-k2.6` / `kimi-k2.7-code`(-highspeed)。`k3`/`k3-256k` tooltip 标注「即将退役」；`kimi-for-coding`(-highspeed) tooltip 标注 `2027-01-12 20:00 UTC+8` 退役时间。
- **GLM**：GLM Coding Plan 国内与国际统一为官方 3 款阵容（`glm-5.4`、`glm-5.3`、`glm-5.3-flash`）；智谱/Z.AI 按量新增 `glm-5.4`（智谱另增 `glm-5-turbo`），`glm-5.2` 调整为混合思考（`thinking` 对象 + `high|max` effort，`none-high-max` 菜单）。GLM/智谱/Z.AI/夸娥流式工具调用继续发送 `tool_stream: true`。
- **MiniMax**：两地新增 `DeepSeek-Flash`，采用新增菜单 `none-low-medium-high-xhigh-max`（`thinking` `adaptive`/`disabled` + `reasoning_effort`，使用 `max_completion_tokens`，回传 `reasoning_content` 且不伪造缺失思考）。
- **Alibaba Token Plan（`qwen`）**：新增 `qwen4-35b-a3b`（`low/high/xhigh`）、`glm-5.4` 与 `deepseek-v4.1-flash-1214`；`auto` 现只发送 `enable_thinking`；`qwen3.8-max`/`flash` 组合 `enable_thinking` + `reasoning_effort`（不发 `thinking_budget`）；托管 `glm-5.4`/`5.3` 只发 `reasoning_effort`。
- **Alibaba Coding Plan**：国内与国际对齐官方 6 款（`qwen3.7-plus`、`qwen3.6-plus`、`qwen3.5-plus`、`glm-5`、`kimi-k2.5`、`MiniMax-M2.5`）。
- **火山 Coding / Agent / Ark**：对齐最新套餐矩阵与带日期快照；`glm-5.3`（`2027-01-05 14:00 UTC+8`）、`kimi-k2.8-preview` 与 `deepseek-v4-flash`（`2027-01-06 14:00 UTC+8`）在到期前保留并附退役 tooltip；Ark 移除已过 EOS（`2026-11-24`）的 `doubao-seed-2-0-code-preview-260215`，并在 `doubao-seed-2-0-pro-260215` 上标注 `EOS 2027-01-22`。托管 DeepSeek 回传 `reasoning_content` 并在工具循环补空串，Ark `glm-5-2-260617`、`glm-5-4-261123`、`doubao-seed-2-0-pro-260215` 同样处理；Ark `doubao-seed-2-0-mini-260428` 仅回传、不补空串；加密思考的豆包快照不回传。
- **腾讯**：Coding Plan 仅保留 `tc-code-latest`（不发送思考字段）。通用 Token Plan 基础 URL 迁移至 `https://tokenhub.tencentmaas.com/plan/v3`，与 TokenHub 同步扩展为 12 款：`hy4`/`hy4-flash`（`none-high`，`thinking` 对象——绝不发字面量 `"no_think"`）、`glm-5.2`（`none-high-max`）、`glm-5.4`/`5.3`/`5.3-flash`/`5.3-flashx` 与 `kimi-k3`/`k3.1-pro`（仅 effort）、DeepSeek（`none-low-high-max`，回传真实 `reasoning_content` 但不伪造缺失思考）。Token Plan 的 `hy3` 在 `2026-12-30` 停服前移除，TokenHub 继续保留（192K/128K，`none-low-high`）。
- **阶跃、SCNet、硅基流动、商汤、Umans、LongCat、MiMo**：阶跃两地对齐 5 款（新增支持 `reasoning_effort: "none"` 关闭思考的 `deepseek-v4.1-flash`，从选择器移除 `step-5-preview` 与国内 `step-router-v1`）；SCNet 新增 `DeepSeek-V4.1-Flash-1017` 与仅 effort 的 `Kimi-K3.1-Pro`；硅基流动国际（14 款）与国内（8 款）更新阵容（`gpt-oss-120b` 标记 `toolCalling: false`）；商汤新增 `sensenova-6.9-flash`、`deepseek-flash`、`glm-5.3`；Umans 新增 `umans-glm-5.4`、`umans-kimi-k3.1-pro` 与思考锁定的 `umans-ergo` 并移除退役别名；LongCat 切换为 `LongCat-2.5` 与 `LongCat-2.6-Flash-Preview`；MiMo Token Plan 新增 `mimo-v2.6-pro-ultraspeed`（限 Pro/Max 档位）并仅在工具调用轮回填 `reasoning_content`。
- **验证说明**：463 项自动化测试全部通过（`npm test`），其中新增 `tests/model-refresh-055.test.cjs` 80 项用例并更新了 MiniMax/Kimi/阶跃/流式测试。所有测试均 mock HTTP 响应——**未持有 API Key，未进行真实厂商 API 实测**，选择器变更也不会自动迁移已保存的模型选择。扩展与锁文件版本统一为 **0.5.5**。

### 0.5.4 — 2026-12-04

- **MiniMax M4 / M3.1 Flash 工具调用历史**：国内及国际两个提供方均完整回传工具续轮中的 `reasoning_content`，缺失时不伪造思考内容；正文中的 `<think>` 标签按普通文本处理。MiniMax M3 保持原有内联思考行为。
- **验证**：372 项自动化测试全部通过，覆盖完整的流式工具调用续轮；本修复尚未进行真实厂商 API 实测。
- **升级**：安装 0.5.4 即可获得本修复；已发布的 `v0.5.3` 标签及 VSIX 保持不变。扩展与锁文件版本统一为 **0.5.4**。

### 0.5.3 — 2026-12-04

- **MiniMax M4** 登陆国内及国际两个 MiniMax vendor —— 1M 上下文、262,144 token 输出、视觉输入、五档恒开思考（`low/medium/high/xhigh/max`，扩展默认 `high`）
- **MiniMax 模型目录与端点** 对齐官方文档：国内 API 更新为 `api.minimax.cn/v1`；保留 M3 与 M3.1 Flash；从选择器移除官方当前列表未列出的 M3.1 Flash Preview；国际 M3 上限修正为 1M 上下文 / 524,288 token 输出
- **阶跃 Step Plan** 国内及国际均新增 **Step 5**（1M 上下文、65,536 token 输出、视觉输入、五档思考）和 **Step 3.5 Flash 2603**；国内额外新增纯文本 **Step Router V1**（保守 256K 上下文、65,536 token 输出）
- **阶跃思考参数** 仅提供官方支持的档位，不再提供 None；请求显式使用 `reasoning_content` 返回流式思考内容
- **验证**：358 项自动化测试全部通过；维护者确认 0.5.3 VSIX 实测通过，未提供逐区域、逐模型的完整测试矩阵
- 目录规模：194 → **199 个模型**；扩展与锁文件版本统一为 **0.5.3**

### 0.5.2 — 2026-11-24

- **GLM-5.4** 登陆两个 GLM Coding Plan vendor（`glm-coding-plan-cn`、`glm-coding-plan`）—— 1M 上下文、视觉输入、恒开思考（`low/high/max`，扩展默认 `high`）
- **Alibaba Token Plan（`qwen`）** 更新：新增 **Qwen4 Max**（GA，1M 上下文、视觉输入、混合思考 `low/high/xhigh`，默认 `high`）和 **DeepSeek V4.1 Flash 1017**（夜间折扣快照）
- **修复：思考过程现在显示为一整个可折叠块**，不再碎成一长串每行只有几个字的「Thought for 1s」。所有运营商的所有思考模型都受影响；被工具调用隔开的思考仍会分块显示
- **移除 `qwen4-max-preview`**（2026-11-25 预览期结束，由 GA 版 Qwen4 Max 接替）
- 目录规模：190 → **194 个模型**

### 0.5.1 — 2026-10-24

- **Kimi K3.1 Pro / K3.1 Pro Highspeed** 登陆全部四个 Kimi vendor（kimi.com 与 kimi.ai 的 Kimi Code Plan、api.moonshot.cn 与 api.moonshot.ai 开放平台）—— 3T 旗舰、1M 上下文、恒开思考（effort low/high/max，扩展默认 high）
- **MiniMax M3.1 Flash（GA）** 登陆两个 MiniMax vendor —— 1M 上下文、五档 effort low..max（默认 max）；退役中的 M2.7 / M2.7-highspeed / M2.5 已从 MiniMax 选择器移除（官方自 2026-10-19 起将套餐请求路由到 M3.1 Flash，2026-11-18 全量下线；第三方托管的 M2.5 条目不受影响）
- **DeepSeek Flash** 描述更新至 V4.1-Flash-1017（2026-10-17 升级；`deepseek-flash` 始终指向最新版）
- **除 KUAE 外的运营商品牌图标**（[microsoft/vscode#341578](https://github.com/microsoft/vscode/pull/341578)，需 VS Code 1.143+；[图标来自 models.dev](https://github.com/sst/models.dev)）
- 目录规模：186 → **190 个模型**

### 0.5.0 — 2026-10-03

- **20 个新提供方，共 33 个 vendor / 186 个模型** — Moonshot AI 国际版、Kimi Code Plan (kimi.ai)、SiliconFlow 国际版 + 国内版、MiniMax 国际版、阿里巴巴 Coding Plan 国际版 + 国内版、腾讯 Coding Plan / Token Plan / Tokenhub、StepFun Step Plan 国际版 + 国内版、SCNet Token Plan、MiMo Token Plan 新加坡 + 阿姆斯特丹节点、MiMo 开放平台、Umans AI Coding Plan、LongCat、商汤 SenseNova、KUAE Cloud、智谱 AI 直连、Z.AI 直连、火山引擎 Ark 按量付费
- **架构重构：`effortMenu` 驱动的 catalog** — 每个模型直接声明 picker 菜单和 effort 域；per-turn effort 钳制从分散的 vendor 分支收敛到上游统一处理（`resolveRequestedEffort`），各 vendor 分支只负责字段名和形状
- **新增菜单类型** — `none-high`（SenseNova）、`none-low-high`（StepFun step-3.5-flash）、`high-max`（GLM-5.2 系）、`low-medium-high-xhigh-max`（MiniMax M3.1-Flash-Preview，现为 MiniMax-M3.1-Flash 的兼容别名）
- **按 models.dev 实测修正** — SenseNova `glm-5.2` / `deepseek-v4-flash` 域折叠为 `none|high`（低中高档实测无差异）；Volcengine plan / agent / ark DeepSeek 系列修正为 `minimal|low|medium|high`（无 max），移除 max→high 钳制；StepFun `step-5-preview` / `step-3.7-flash` 补 `effortMenu` 标注
- **VSIX 打包** — `.vscodeignore` 补充排除 `.claude/` 工作树目录（53 KB，此前因漏排 3.8 MB）

## License

MIT
