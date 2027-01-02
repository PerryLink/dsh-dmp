# dsh-dmp (Research Data Management Plan)

Offline, read-only Data Management Plan tooling for DeepSeek Harness: a 10-section prompt scaffold (never inventing project facts), deterministic completeness and consistency checks (personal data vs. open sharing, minimum retention, backup, repository/license/DOI), and Markdown / JSON / SARIF 2.1.0 export.

![dsh-dmp tool card](assets/dsh-dmp-tool-card-2026-12-13.png)

## Who It Is For

- **Grant & funder applications**: Build structured 10-section DMPs with explicit writing prompts rather than hallucinated project details.
- **Pre-submission compliance checks**: Flag personal-data vs. open-sharing conflicts, retention periods below 5 years, missing backup coverage, and absent dataset DOI/license metadata.
- **Integrated research workflows**: Pair with `dsh-dataset-card`, `dsh-irb`, and `dsh-grant-cn` to align DMP commitments with real dataset profiles.

## Key Tools

- **`dmp_scaffold`**: Generates all 10 standard DMP sections with writing prompts and dataset placeholders.
- **`dmp_check`**: Runs deterministic completeness and cross-section policy consistency checks.
- **`dmp_export`**: Exports funder-ready Markdown, structured JSON, and SARIF 2.1.0 diagnostics.

## Workflow

![dsh-dmp auditing and export flow](assets/dsh-dmp-flow-v5-light.svg)

## Installation & Configuration

```bash
dsh plugin --profile <name> add dsh-research-core dsh-dmp
```

See `docs/configuration.md` for retention thresholds and full tool parameter schemas.

## Security Boundary & Compatibility

- **Offline & read-only**: Zero network requests, zero direct file writes, and zero fabricated project details.
- **Compatibility**: DSH `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode) · Node `^24.22.3 || >=26.13.1` · Apache-2.0.
