# dsh-dmp

**面向科研课题的十段式数据管理计划（DMP）脚手架、完整性与合规一致性核查及 Markdown / SARIF 2.1.0 导出工具。**

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]()

[English](README-en.md)

![dsh-dmp 在 DeepSeek Harness Web UI 中的真实工具结果卡片](docs/assets/dsh-dmp-tool-card-2026-12-13.png)

<!-- automd:npm-downloads -->
> npm 累计下载量：**3,132**（2026-11-08 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-dmp)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

## 简介

`dsh-dmp` 帮助研究者快速编写并核查符合资助机构要求的数据管理计划（Data Management Plan）。它以引导式提示词（而非凭空编造的项目文本）生成十段式框架，自动检查章节完整性与跨章节逻辑冲突（如“含个人数据却声明完全开放共享”、保存年限不足、缺少备份或数据集缺少仓储/许可证/DOI），并导出可直接粘贴提交的 Markdown、JSON 与 SARIF 2.1.0 报告。

## 快速上手

在 DeepSeek Harness 配置中安装该插件：

```bash
dsh plugin --profile <name> add dsh-research-core dsh-dmp
```

安装后在对话中直接试一句：`用 dmp_scaffold 为我的临床影像研究生成十段式 DMP 撰写模板`，填入真实课题信息后运行 `dmp_check` 排查遗漏与政策冲突，最后用 `dmp_export` 导出规范 Markdown 文档。

## 核心能力

- **十段式提示脚手架（`dmp_scaffold`）**：覆盖数据描述、采集、文档规范、存储与备份、安全控制、共享策略、保存期限、职责分工、法律依据与成本预算十个标准章节，仅填充撰写提示，绝不杜撰课题事实。
- **完整性与逻辑一致性核查（`dmp_check`）**：核查 10 个章节覆盖率、数据集仓储/许可证/DOI、个人数据冲突（含个人数据时必须填写安全措施与法律依据，未脱敏即开放共享直接报 error）、最低保存年限（默认 5 年）、备份方案及联系人信息。
- **多格式导出（`dmp_export`）**：输出包含项目信息、数据集表、正文与问题汇总表的 Markdown 文档，并同步提供结构化 JSON 与 SARIF 2.1.0 诊断报告。

## 工作原理

![dsh-dmp 核查与导出流程图](docs/assets/dsh-dmp-flow-v5-light.svg)

1. `dmp_scaffold` 生成包含十个提示章节与可选数据集条目的结构化框架。
2. 研究者补充真实项目内容后，`dmp_check` 按确定性规则执行完整性与合规冲突检查。
3. `dmp_export` 渲染最终 Markdown、JSON 核查结果与 SARIF 2.1.0 诊断，并在挂载 `dsh-research-core` 时同步留痕。

## 命令、工具与界面

| 工具名 | 用途 |
| --- | --- |
| `dmp_scaffold` | 生成十段式 DMP 提示模板与数据集占位结构 |
| `dmp_check` | 核查十段完整性、个人数据与开放共享冲突、最低保存年限、备份及 DOI/许可证覆盖 |
| `dmp_export` | 导出含问题汇总表的 Markdown、结构化 JSON 与 SARIF 2.1.0 诊断报告 |

## 配置

最低保存年限阈值、必填项及完整工具参数说明请参阅 [docs/configuration.md](docs/configuration.md)。

## 安全边界、权限与已知限制

- **纯离线只读**：完全在本地运行，不发起网络请求，不直接改写本地文件。
- **不虚构课题事实**：脚手架仅输出撰写引导，确保所有机构、伦理与经费信息均来自研究者本人。
- **辅助审查边界**：用于提前发现结构遗漏与逻辑矛盾，不替代资助机构或单位数据合规部门的正式法律审查。

## 兼容性

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1` · Node.js `^24.22.3 || >=26.13.1` · 系统：Windows / macOS / Linux · 许可证：Apache-2.0
<!-- automd:compat -->

## 扩展与进阶

- **联动 `dsh-dataset-card` 与 `dsh-grant-cn`**：先用 `dsh-dataset-card` 扫描真实数据集中的 PII 字段，再将脱敏策略与共享级别同步写入 DMP。

## FAQ

**为什么标记含个人数据时“开放共享”会直接报错？**
未完成脱敏即声明开放共享违背主流资助机构与隐私合规要求；补充脱敏方案或改为受控访问即可消除该错误。

**最低保存年限可以从 5 年调整为其他数值吗？**
可以，可在工具参数中按资助机构要求调整最低保存年限，详见 [docs/configuration.md](docs/configuration.md)。

## 生态与互操作

`dsh-dmp` 与 `dsh-research-core`、`dsh-dataset-card`、`dsh-irb`、`dsh-grant-cn` 及 `dsh-academic-workbench` 协同使用。完整 99 个插件目录请参阅 [docs/family.md](docs/family.md)。

## 开发与许可证

```bash
pnpm install
pnpm test
pnpm build
```

基于 [Apache-2.0 许可证](LICENSE) 开源。社区插件，与 DeepSeek 官方无关。

<!-- automd:footer -->
