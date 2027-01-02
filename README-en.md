# dsh-dmp

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Draft, audit, and export 10-section research Data Management Plans (DMPs) with consistency checks and SARIF 2.1.0 diagnostics.**

- **Compatibility**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode) · Node.js `^24.22.3 || >=26.13.1` · OS: Windows / macOS / Linux · License: Apache-2.0

![dsh-dmp real tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-dmp-tool-card-2026-12-13.png)

## Overview

`dsh-dmp` helps researchers build funder-ready Data Management Plans without fabricating project details. It scaffolds a 10-section plan populated with explicit prompts rather than invented prose, audits completeness and cross-section consistency (personal data vs. open sharing, minimum retention period, backup coverage, and dataset repository/license/DOI), and exports clean Markdown, JSON, and SARIF 2.1.0 diagnostics.

## Quick Start

Install into your DeepSeek Harness profile:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-dmp
```

Use `dmp_scaffold` to generate a 10-section DMP template, audit your filled draft with `dmp_check`, and export a paste-ready Markdown document and SARIF report with `dmp_export`.

## Core Capabilities

- **10-Section Prompt Scaffold (`dmp_scaffold`)**: Generates all ten standard DMP sections — data description, collection, documentation, storage/backup, security, sharing, retention, roles, legal basis, and costs — filled with concrete prompts rather than fabricated facts.
- **Completeness & Consistency Audit (`dmp_check`)**: Checks section coverage, dataset metadata (repository, license, DOI), personal-data conflicts (requiring security + legal basis and flagging open sharing without de-identification as an error), minimum retention years (default 5 years), backup coverage, and contact details.
- **Multi-Format Export (`dmp_export`)**: Outputs a funder-ready Markdown plan (project identity, dataset table, sections, issues table) alongside structured JSON and SARIF 2.1.0 diagnostics.

## How It Works

![dsh-dmp auditing and export flow](docs/assets/dsh-dmp-flow-v5-light.svg)

1. `dmp_scaffold` returns a structured JSON/Markdown skeleton with 10 prompted sections and optional dataset entries.
2. After the researcher fills in project facts, `dmp_check` evaluates deterministic completeness and consistency rules.
3. `dmp_export` renders the final Markdown document, JSON check payload, and SARIF 2.1.0 report, optionally recording artifacts in `dsh-research-core`.

## Commands, Tools & UI

| Tool | Purpose |
| :--- | :--- |
| `dmp_scaffold` | Generates a 10-section DMP template populated with writing prompts and dataset placeholders |
| `dmp_check` | Audits 10-section completeness, personal-data vs. sharing consistency, retention minimum, backup, and dataset DOI/license |
| `dmp_export` | Exports the audited DMP as Markdown, structured JSON, and SARIF 2.1.0 diagnostics |

## Configuration

Retention-period thresholds, required fields, and tool parameter schemas are documented in [docs/configuration.md](docs/configuration.md).

## Security Boundaries, Permissions & Known Limitations

- **Offline & read-only**: Runs entirely locally without network requests or direct file writes.
- **No invented project facts**: `dmp_scaffold` emits structured prompts so you supply accurate institutional and grant details.
- **Advisory check**: Catches structural omissions and logical contradictions, but does not replace institutional data-governance or funder-specific legal review.

## Compatibility

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode) · Node.js `^24.22.3 || >=26.13.1` · OS: Windows / macOS / Linux · License: Apache-2.0.

## Extensions & Advanced Usage

- **Pair with `dsh-dataset-card` and `dsh-grant-cn`**: Audit real PII columns with `dsh-dataset-card` before finalizing sharing and de-identification sections in your DMP.

## FAQ

- **Why does `dmp_check` flag open sharing as an error when personal data is marked true?** Publishing personal data openly without explicit de-identification violates standard funder and privacy rules; documenting de-identification or switching to controlled access resolves the error.
- **Can I change the minimum retention period from 5 years?** Yes, configure the retention threshold in tool parameters as described in [docs/configuration.md](docs/configuration.md).

## Ecosystem & Interoperability

`dsh-dmp` works alongside `dsh-research-core`, `dsh-dataset-card`, `dsh-irb`, `dsh-grant-cn`, and `dsh-academic-workbench`. See [docs/family.md](docs/family.md) for all plugins.

## Development & License

```bash
pnpm install
pnpm test
pnpm build
```

Licensed under the [Apache-2.0 License](LICENSE). Community plugin, not affiliated with DeepSeek.
