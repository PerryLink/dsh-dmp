# Configuration / 配置说明

`dsh-dmp` 通过 `cordis.patch.yml` 注册三个离线、只读的数据管理计划工具，无需额外 profile 配置项。

## 1. 工具列表

| 工具 | 说明 |
|---|---|
| `dmp_scaffold` | 生成包含数据描述、采集、文档、存储备份、安全、共享、保存期、职责、法律依据、成本十个章节提示语的 DMP 骨架 |
| `dmp_check` | 校验十节覆盖率、数据集仓库/许可证/DOI、个人数据与开放共享冲突、最短保存期（默认 5 年）与备份完整性 |
| `dmp_export` | 导出可直接粘贴至资助方表单的 Markdown、JSON 校验对象与 SARIF 2.1.0 诊断日志 |
