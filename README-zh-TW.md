# dsh-dmp

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**起草、稽核並匯出十節式研究資料管理計畫（DMP），內建跨節一致性檢核與 SARIF 2.1.0 診斷。**

- **相容性**：DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已適配 `0.4.1-alpha.1` PTC 預設模式）· Node.js `^24.22.3 || >=26.13.1` · Windows / macOS / Linux · Apache-2.0

![dsh-dmp 工具卡片](docs/assets/dsh-dmp-tool-card-2026-12-13.png)

## 概覽

`dsh-dmp` 協助研究人員在不臆造專案事實的前提下建立符合資助機構要求的資料管理計畫（DMP）。工具產生含撰寫提示語的十節骨架，確定性稽核完整性與跨節一致性（個人資料與開放共享衝突、最短保存年限、備份與資料集儲存庫／授權／DOI），並匯出 Markdown、JSON 與 SARIF 2.1.0 報告。

## 快速開始

安裝至 DeepSeek Harness 設定檔：

```bash
dsh plugin --profile <name> add dsh-research-core dsh-dmp
```

以 `dmp_scaffold` 建立十節 DMP 範本，填入專案事實後用 `dmp_check` 執行完整性與一致性檢查，最後以 `dmp_export` 匯出可直接貼入申請表的 Markdown 與 SARIF。

## 核心能力

- **十節提示語骨架（`dmp_scaffold`）**：涵蓋資料描述、蒐集、文件化、儲存與備份、安全、共享、保存、角色、法律依據與成本十節，以明確提示語取代臆造內文。
- **完整性與一致性稽核（`dmp_check`）**：檢查章節覆蓋度、資料集中繼資料（儲存庫、授權、DOI）、個人資料衝突（未去識別化即開放共享標為錯誤）、最短保存年數（預設 5 年）、備份與聯絡資訊。
- **多格式匯出（`dmp_export`）**：產出資助表可用之 Markdown（含專案資訊、資料集表、十節內文與問題表）、結構化 JSON 與 SARIF 2.1.0。

## 工作原理

![dsh-dmp 稽核與匯出流程圖](docs/assets/dsh-dmp-flow-v5-light.svg)

1. `dmp_scaffold` 回傳含十節提示語與資料集預留欄位的 JSON/Markdown 骨架。
2. 研究人員補全專案事實後，`dmp_check` 執行確定性規則檢查。
3. `dmp_export` 渲染 Markdown、JSON 與 SARIF 2.1.0 診斷，並可選寫入 `dsh-research-core`。

## 命令、工具與介面

| 工具 | 用途 |
| :--- | :--- |
| `dmp_scaffold` | 產生含撰寫提示語與資料集佔位欄的十節 DMP 範本 |
| `dmp_check` | 稽核十節完整性、個人資料與共享一致性、最短保存期、備份與資料集 DOI／授權 |
| `dmp_export` | 將稽核後的 DMP 匯出為 Markdown、結構化 JSON 與 SARIF 2.1.0 |

## 設定

保存年限門檻、必填欄位與工具參數結構詳見 [docs/configuration.md](docs/configuration.md)。

## 安全邊界、權限與已知限制

- **純離線唯讀**：完全在本機運作，無網路請求亦不直接寫入磁碟。
- **不臆造專案事實**：`dmp_scaffold` 僅提供結構化提示語，確保由研究者填寫真實資訊。
- **內部一致性檢核**：可發現結構缺漏與邏輯矛盾，但不取代機構資料治理或資助方正式法務審查。

## 相容性

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已適配 `0.4.1-alpha.1` PTC 預設模式）· Node.js `^24.22.3 || >=26.13.1` · Windows / macOS / Linux · Apache-2.0。

## 擴充與進階用法

- **搭配 `dsh-dataset-card` 與 `dsh-grant-cn`**：先以 `dsh-dataset-card` 檢查資料集真實 PII 欄位，再定稿 DMP 的共享與去識別化章節。

## 常見問題

- **為何標記含個人資料時開放共享會報錯？** 未明確說明去識別化即開放共享個人資料違反常見隱私與資助規範；補齊去識別化說明或改為受控存取即可消除錯誤。
- **能否調整 5 年最短保存期？** 可以，詳見 [docs/configuration.md](docs/configuration.md) 的參數設定。

## 生態與互通

可與 `dsh-research-core`、`dsh-dataset-card`、`dsh-irb`、`dsh-grant-cn` 與 `dsh-academic-workbench` 協作。完整家族見 [docs/family.md](docs/family.md)。

## 開發與授權

```bash
pnpm install
pnpm test
pnpm build
```

採用 [Apache-2.0 授權條款](LICENSE)。社群外掛，與 DeepSeek 無官方隸屬關係。
