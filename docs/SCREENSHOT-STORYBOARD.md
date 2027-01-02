# dsh-dmp Screenshot Storyboard

Purpose: Guide real-environment UI captures for the DSH Plugin Market listing (`docs/MARKET-zh.md`, `docs/MARKET-en.md`) without fabricating tool outputs.

## Existing Verified Assets (Retained)

- `docs/assets/dsh-dmp-tool-card-2026-12-13.png` — Real DSH Web UI `dmp_export` tool-result card (90% coverage, `missing_sharing` error, `retention_below_minimum` / `storage_without_backup` warnings)
- `docs/assets/dsh-dmp-flow-v5-light.svg` — DMP scaffolding, checking, and export flow diagram
- `docs/social-preview.png` — Repository social preview banner

## Planned Real-Environment Shots (1440×900, Sanitized)

1. **Shot 1 — 10-Section Prompt Scaffold (`dmp_scaffold`)**
   - **Scene**: Invoke `dmp_scaffold` for a synthetic study, showing structured prompts rather than fabricated project prose.
2. **Shot 2 — Consistency Audit (`dmp_check`)**
   - **Scene**: Run `dmp_check` on a draft with personal data + open sharing + 2-year retention, highlighting clear `error` and `warning` diagnostics.
3. **Shot 3 — Funder-Ready Export (`dmp_export`)**
   - **Scene**: Display rendered Markdown plan with dataset table and Issues table alongside SARIF 2.1.0 output.
   - **Sanitization checklist**: Synthetic project names and contacts only; no real grant IDs, personal emails, or tokens visible.
