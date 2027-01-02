# dsh-dmp

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**10 セクション構成の研究データ管理計画（DMP）の雛形作成・整合性チェック・SARIF 2.1.0 出力をオフラインで実行します。**

- **互換性**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` PTC デフォルトモード対応）· Node.js `^24.22.3 || >=26.13.1` · Windows / macOS / Linux · Apache-2.0

![dsh-dmp ツールカード](docs/assets/dsh-dmp-tool-card-2026-12-13.png)

## 概要

`dsh-dmp` はプロジェクト事実を捏造せず、助成機関へ提出できるデータ管理計画（DMP）を作成・点検するためのプラグインです。記述ガイド付きの 10 セクション雛形を生成し、個人情報と公開共有の矛盾、最短保存期間、バックアップ、リポジトリ／ライセンス／DOI などの整合性を検査して Markdown・JSON・SARIF 2.1.0 で出力します。

## クイックスタート

DeepSeek Harness プロファイルにインストールします：

```bash
dsh plugin --profile <name> add dsh-research-core dsh-dmp
```

`dmp_scaffold` で 10 セクション雛形を生成し、実情報を記入後に `dmp_check` で監査、`dmp_export` で Markdown・JSON・SARIF を出力します。

## 主な機能

- **10 セクション雛形（`dmp_scaffold`）**: データ説明・収集・文書化・保管/バックアップ・セキュリティ・共有・保存期間・役割・法的根拠・費用の 10 項目を記述プロンプト付きで生成します。
- **完全性・整合性監査（`dmp_check`）**: セクション網羅率、データセットメタデータ（リポジトリ・ライセンス・DOI）、個人情報と匿名化なし公開共有の矛盾、最短保存年数（既定 5 年）、バックアップ、連絡先を検査します。
- **多形式エクスポート（`dmp_export`）**: 提出用 Markdown（プロジェクト概要・データセット表・各節・指摘一覧）、構造化 JSON、SARIF 2.1.0 診断を出力します。

## 動作の仕組み

![dsh-dmp 監査・出力フロー](docs/assets/dsh-dmp-flow-v5-light.svg)

1. `dmp_scaffold` が 10 セクションのガイド付き JSON/Markdown 骨格を返します。
2. 研究者が事実を記入後、`dmp_check` が決定論的ルールで完全性と整合性を検証します。
3. `dmp_export` が Markdown・JSON・SARIF 2.1.0 を出力し、必要に応じて `dsh-research-core` へ記録します。

## コマンド・ツール・UI

| ツール | 用途 |
| :--- | :--- |
| `dmp_scaffold` | 記述プロンプトとデータセット欄付きの 10 セクション DMP 雛形を生成 |
| `dmp_check` | 10 セクション網羅率・個人情報と共有の整合性・最短保存期・バックアップ・DOI/ライセンスを監査 |
| `dmp_export` | 監査済み DMP を Markdown・JSON・SARIF 2.1.0 形式で出力 |

## 設定

保存年数閾値、必須項目、パラメータスキーマは [docs/configuration.md](docs/configuration.md) を参照してください。

## セキュリティ境界・権限・既知の制限

- **完全オフライン・読み取り専用**: ネットワーク通信も直接のファイル書き込みも行いません。
- **事実を創作しない設計**: `dmp_scaffold` は意図的にプロンプトのみを生成します。
- **助言的チェック**: 構成漏れや論理矛盾を検出しますが、所属機関や助成元の法務審査の代替ではありません。

## 互換性

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` PTC デフォルトモード対応）· Node.js `^24.22.3 || >=26.13.1` · Windows / macOS / Linux · Apache-2.0。

## 拡張と高度な使い方

- **`dsh-dataset-card`・`dsh-grant-cn` との併用**: `dsh-dataset-card` で実データセットの PII 列を確認した上で DMP の共有・匿名化セクションを確定できます。

## よくある質問

- **個人情報ありでオープン共有を指定するとエラーになるのはなぜですか？** 匿名化を明示せずに個人情報を公開共有すると標準的な助成・プライバシー規約に反するためです。
- **最短保存期間（既定 5 年）は変更できますか？** はい、[docs/configuration.md](docs/configuration.md) に従いパラメータで変更できます。

## エコシステムと相互運用性

`dsh-research-core`・`dsh-dataset-card`・`dsh-irb`・`dsh-grant-cn`・`dsh-academic-workbench` と連携します。一覧は [docs/family.md](docs/family.md) を参照してください。

## 開発とライセンス

```bash
pnpm install
pnpm test
pnpm build
```

[Apache-2.0 ライセンス](LICENSE)で提供されます。コミュニティプラグインであり DeepSeek 公式ではありません。
