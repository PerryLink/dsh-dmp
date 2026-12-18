<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-dmp/main/docs/assets/dsh-dmp-tool-card-2026-12-13.png" width="100%" alt="dsh-dmp 真实工具结果卡片：DeepSeek Harness Web UI 中 dmp_export 工具调用展开后的输入参数与真实输出">

<sub>真实截图（2026-12-13，DSH <code>dsh-v0.3.0-rc.1</code>）：Web UI 对 <code>dmp_export</code> 工具结果的真实渲染——输入是编辑后的计划对象，输出是工具真实返回的 Markdown 导出，其 Issues 表把 <code>missing_sharing</code> 记为 error，把 <code>retention_below_minimum</code> / <code>storage_without_backup</code> 记为 warning（coverage 90%，complete: no，保存期 2 年）。会话由工具真实输出构造成宿主校验通过的 v4 fixture，非示意图。</sub>

# dsh-dmp

当前版本 `0.1.13`。

**一份说得清数据放在哪里、谁能动、资助结束后如何处置的数据管理计划。**

*十节脚手架，每节带提示语；提供完整性与一致性检查（个人数据 vs 开放共享、最短保存期、备份、仓库/许可证/DOI），并导出可粘贴到资助方表格里的 Markdown。*

最近一次核验：DeepSeek Harness `dsh-v0.3.0-rc.4`（2026-12-18）。

[English](README.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)]()

</div>

---

## 它做什么

- **`dmp_scaffold`** — 返回十个章节（数据描述、收集、文档、存储/备份、安全、共享、保存、角色、法律依据、费用），用**提示语**填充，而不是编造项目内容；还可附加数据集条目。
- **`dmp_check`** — 完整性（10 个章节）、数据集覆盖（仓库、许可证、DOI）、个人数据一致性（必须说明安全和法律依据；未去标识化就开放共享是错误）、保存期低于配置下限、有存储但无备份、缺少联系人。
- **`dmp_export`** — Markdown（身份信息、数据集表、章节、问题表）+ JSON 检查结果 + SARIF 2.1.0。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-dmp/main/docs/assets/dsh-dmp-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-dmp/main/docs/assets/dsh-dmp-flow-v5-light.svg" width="100%" alt="dsh-dmp 结构图：dmp_scaffold 返回十个提示语章节，dmp_check 补充完整性与一致性检查（缺章节、保存期低于下限、有存储无备份、个人数据开放共享等），dmp_export 把计划渲染为 Markdown，并给出 JSON 检查结果与 SARIF 2.1.0；图内标签就是真实的工具名与检查名">
</picture>

*结构：脚手架 → 检查 → 导出；`check` 与 SARIF 日志是两条输出，每条 issue 都是完整性与一致性发现，而不是资助方认证。图内只有工具名与检查名，五语共用同一张结构图。*

## 它不做什么

- **不提供资助方模板认证。** 资助方模板会变；这些检查是完整性与一致性检查。请核对当前申报指南的原文。
- **不提供法律意见。** “个人数据”和“开放共享”按计划中的标记判断，不做法律分析。
- **不代你提交到数据仓库。** 它只写 Markdown；提交由你完成。
- **不联网、不写文件。** 纯本地文档。

## 章节

| 键 | 必需内容 |
|---|---|
| `dataDescription` | 数据集、类型、格式、体量、个人数据标记 |
| `collection` | 收集/生成过程 |
| `documentation` | 元数据标准、codebook、README |
| `storage` | 存储位置、备份、恢复测试 |
| `security` | 访问控制、加密、设备 |
| `sharing` | 共享什么、何时共享、许可证、仓库、访问途径 |
| `retention` | 明确的年限与销毁计划 |
| `roles` | 数据管理员、职责、联系人 |
| `legal` | 伦理批准、知情同意、DPA、传输 |
| `costs` | 存储/保管成本及其覆盖 |

## 检查项

| 代码 | 严重级别 | 含义 |
|---|---|---|
| `missing_*` | warning/error | 必需章节为空或过短 |
| `no_datasets` | error | 未列出任何数据集 |
| `personal_data_without_security` / `_without_legal` | error | 标记了个人数据，但相应章节缺失 |
| `open_sharing_of_personal_data` | error | 提出开放共享但没有去标识化/限制访问 |
| `retention_below_minimum` | warning | 解析出的保存期 < 配置下限（默认 5 年——请核实） |
| `retention_unparseable` | warning | 未找到明确期限 |
| `storage_without_backup` | warning | 存储章节从未提到备份/版本管理 |
| `dataset_without_repository` / `_without_license` | warning | 数据集缺少仓库或许可证 |
| `dataset_without_persistent_id` | info | 没有 DOI |
| `no_contact` | warning | 没有数据管理员/联系人 |

## 工具

### `dmp_scaffold`

`{ title?, funder?, grantId?, institution?, contact?, datasets? }` → `{ ok, plan }`.

### `dmp_check`

`{ plan, minRetentionYears? }` → `{ ok, check: { complete, coverage, issues, retentionYears? } }`.

### `dmp_export`

`{ plan, minRetentionYears? }` → `{ ok, markdown, check, sarif }`.

## 兼容性与安装

| | |
|---|---|
| DeepSeek Harness | **`dsh-v0.2.2-rc.4`**（2026-12-18 实测）；peer `>=0.1.2-rc.1 <0.2.0 \|\| >=0.1.5-alpha.1 <0.2.0 \|\| >=0.1.6-0 <0.2.0 \|\| >=0.1.7-0 <0.2.0 \|\| >=0.2.0-0 <0.4.0-0 \|\| >=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0 \|\| >=0.3.0-0 <0.4.0-0` |
| Node | `^22.19.0 \|\| >=24.9.0`（实测 `24.22.1`），仅 ESM |
| Peer 依赖 | `@perrylink/dsh-research-core ^0.1.0`、`@deepseek-ai/cordis ^4.0.5-alpha.1 \|\| ~4.2.0-alpha.4`、`@deepseek-ai/dsh-tools`、`@deepseek-ai/schemastery ^3.18.5-alpha.1 \|\| ~3.20.0-alpha.4` |
| 运行时依赖 | **零** |

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-core dsh-dmp
dsh --profile <name> --dump-config | grep dsh-dmp
```

> **家族统一 peer 说明：** 尽管本包运行时不 import，`@perrylink/dsh-research-core` 仍作为 peer 声明，以保证整个研究插件家族使用同一套安装契约。

## 配置

| 键 | 默认值 | 含义 |
|---|---|---|
| `enabled` | `true` | `false` 时不挂载任何内容 |
| `minRetentionYears` | `5` | 保存期检查的脚手架默认值——**不是**资助方规则 |

## 安全边界

- 不联网、不访问文件：计划是内存中的 JSON 文档。
- 插件不读取也不写入任何机密或个人数据。

## 评测

![dsh-dmp 测试：计划/检查 spec 的真实运行 —— 九个用例覆盖十节脚手架、保存期解析、完整计划、缺失章节与开放共享冲突](https://raw.githubusercontent.com/PerryLink/dsh-dmp/main/docs/assets/dsh-dmp-demo.gif)

*示意渲染（Illustrative mockup）：由真实命令输出渲染的示意帧，不是真实截图。*

*动图是 `pnpm exec vitest run test/plan.spec.ts` 的 verbose 真实输出，跑在计划 fixture 上（不联网；2026-11-21 复跑）。终端字体没有对勾字形，因此省去了通过标记；用例名与汇总行均为原样。*

**15 个测试**：脚手架（10 个提示章节）、保存期解析（年、中文“年”、月、无法解析）、完整计划被接受、缺失章节/保存期/备份被标记、个人数据开放共享冲突、期刊论文不被误判为开放共享、只有提示语的脚手架不计为完整、空的数据集字段/联系人视为缺失、畸形计划与保存期覆盖参数的防护、工具 schema、scaffold→check→export 端到端、失败分支、包契约。

不宣称任何基准成绩：这些是对一份 JSON 文档的结构性检查，由 fixture 固定。

README 的 hero 已换成**真实工具结果截图** <code>docs/assets/dsh-dmp-tool-card-2026-12-13.png</code>：会话 fixture 由工具的真实输出经 <code>make-session.mjs</code> 构造并通过宿主 v4 读取器校验，再由隔离 <code>DSH_HOME</code> 中的 DSH <code>dsh-v0.3.0-rc.1</code> Web UI 渲染、Playwright 以 1440×900 截图（2026-12-13；采集管线见 <a href="https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md"><code>00-live/fleet-2026-12-13/assets/toolview-capture/README.md</code></a>）。输入构造依据记录在 <code>capture.json</code> 的 <code>input_constructed</code>/<code>input_construction</code> 字段；旧的可视素材（原 hero、结构图、演示 GIF）保留在 <code>docs/assets/</code> 供外链使用。

## 已知限制（v0.1）

- 检查信任计划自身的标记（`containsPersonalData`、共享措辞）；无法核验现实。
- 开放共享和去标识化只识别英文/中文线索词。
- 没有资助方专属模板，也不导出 DOCX/PDF。
- 保存期下限是脚手架默认值，不是资助方规则。
- 脚手架提示语是占位符：在替换为项目文本之前，`dmp_check` 把它们视为缺失。

## 许可

Apache-2.0。运行时零第三方代码。

## 家族与致谢

<details>
<summary>展开全部插件</summary>

| 插件 | 状态 |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 已退役 — 见仓库 README |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 已退役 — 见仓库 README |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 已退役 — 见仓库 README |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
