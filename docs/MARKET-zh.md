# dsh-dmp（研究数据管理计划 DMP）

面向 DeepSeek Harness 的纯本地只读数据管理计划插件：提供十节提示语脚手架、完整性与跨节一致性稽核（个人数据与开放共享冲突、最短保存期、备份、仓库/许可证/DOI）以及 Markdown / JSON / SARIF 2.1.0 导出。

![dsh-dmp 工具卡片](assets/dsh-dmp-tool-card-2026-12-13.png)

## 适用场景

- **基金与项目申报**：不编造项目事实，快速搭建符合资助方要求的十节 DMP 框架。
- **提交前一致性体检**：自动捕获「含个人数据却声明开放共享且未去标识化」、保存期低于默认 5 年、缺少备份或缺失 DOI/许可证等问题。
- **跨插件协同**：配合 `dsh-dataset-card`、`dsh-irb` 与 `dsh-grant-cn`，确保数据管理计划与真实数据集隐私状态一致。

## 核心工具

- **`dmp_scaffold`**：生成包含数据描述、采集、文档、存储备份、安全、共享、保存、角色、法律依据、成本的十节提示语模板。
- **`dmp_check`**：确定性检查十节覆盖度、个人数据与共享策略冲突、最短保存年限、备份覆盖与数据集元数据。
- **`dmp_export`**：导出可直接粘贴至申报表的 Markdown 文档、结构化 JSON 与 SARIF 2.1.0 诊断报告。

## 工作流程

![dsh-dmp 稽核与导出流程图](assets/dsh-dmp-flow-v5-light.svg)

## 安装与配置

```bash
dsh plugin --profile <name> add dsh-research-core dsh-dmp
```

保存期阈值与参数 schema 详见 `docs/configuration.md`。

## 安全边界与兼容性

- **纯离线只读**：零网络请求、不直接写入本地文件、绝不臆造项目细节。
- **兼容环境**：DSH `>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式）· Node `^24.22.3 || >=26.13.1` · Apache-2.0。
