<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-dmp/main/docs/assets/dsh-dmp-tool-card-2026-12-13.png" width="100%" alt="Cartão real do resultado de dsh-dmp: a chamada dmp_export expandida na interface web do DeepSeek Harness, com os argumentos de entrada e a saída real">

<sub>Captura real (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): a interface web renderiza o resultado da ferramenta <code>dmp_export</code> — o plano editado como entrada e a exportação Markdown real como saída, cuja tabela Issues marca <code>missing_sharing</code> como erro e <code>retention_below_minimum</code> / <code>storage_without_backup</code> como avisos (cobertura 90%, complete: no, retenção: 2 anos). A sessão é um fixture v4 validado pelo host e construído com a saída real, não um mockup.</sub>

# dsh-dmp

Versão atual `0.1.18`.

**Um plano de gestão de dados que diz onde os dados vivem, quem pode mexer neles e o que acontece quando o financiamento termina.**

*Estrutura de dez seções com prompts, verificações de completude e consistência (dados pessoais versus compartilhamento aberto, retenção mínima, backup, repositório/licença/DOI) e uma exportação Markdown que você pode colar no formulário do financiador.*

Última verificação: DeepSeek Harness `dsh-v0.4.0-rc.1` (2026-12-24).

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)]()

</div>

---

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **3,132** (2026-11-08 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-dmp); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

## O que faz

- **`dmp_scaffold`** — devolve as dez seções (descrição dos dados, coleta, documentação, armazenamento/backup, segurança, compartilhamento, retenção, papéis, base legal, custos) preenchidas com **prompts**, não com conteúdo inventado do projeto, além de entradas opcionais de conjuntos de dados.
- **`dmp_check`** — completude (10 seções), cobertura de conjuntos de dados (repositório, licença, DOI), consistência de dados pessoais (segurança e base legal obrigatórias; compartilhar em aberto sem desidentificação é erro), retenção abaixo do mínimo configurado, armazenamento sem backup, contato ausente.
- **`dmp_export`** — Markdown (identidade, tabela de conjuntos de dados, seções, tabela de problemas) + verificação JSON + SARIF 2.1.0.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-dmp/main/docs/assets/dsh-dmp-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-dmp/main/docs/assets/dsh-dmp-flow-v5-light.svg" width="100%" alt="dsh-dmp estrutura: dmp_scaffold devolve dez seções com prompts, dmp_check acrescenta problemas de completude e consistência como seções ausentes, retenção abaixo do mínimo, armazenamento sem backup e compartilhamento aberto de dados pessoais, e dmp_export renderiza o plano como Markdown com uma verificação JSON e SARIF 2.1.0; os rótulos do diagrama são os nomes reais de ferramentas e verificações">
</picture>

*Estrutura: estrutura → verificação → exportação; `check` e o log SARIF são as duas saídas, e cada problema é uma verificação de completude/consistência, não uma certificação do financiador. Os rótulos de token dentro do diagrama são os nomes reais de ferramentas e verificações, então a mesma imagem serve aos cinco idiomas.*

## O que não faz

- **Sem certificação do modelo do financiador.** Os modelos mudam; as verificações são de completude e consistência. Confira o texto da chamada vigente.
- **Sem consultoria jurídica.** “Dados pessoais” e “compartilhamento aberto” são julgados por sinalizações do plano, não por uma análise jurídica.
- **Sem envio ao repositório.** Ele escreve Markdown; você envia.
- **Sem rede, sem escrita de arquivos.** Documentos puramente locais.

## Seções

| Chave | Conteúdo obrigatório |
|---|---|
| `dataDescription` | conjuntos de dados, tipos, formatos, volumes, sinalização de dados pessoais |
| `collection` | processo de coleta/geração |
| `documentation` | padrão de metadados, livro de códigos, README |
| `storage` | local de armazenamento, backup, testes de restauração |
| `security` | controle de acesso, criptografia, dispositivos |
| `sharing` | o que é compartilhado, quando, licença, repositório, via de acesso |
| `retention` | anos explícitos e plano de destruição |
| `roles` | gestor de dados, responsabilidades, contato |
| `legal` | aprovação ética, consentimento, acordo de tratamento de dados, transferências |
| `costs` | custos de armazenamento/curadoria e sua cobertura |

## Verificações

| Código | Gravidade | Significado |
|---|---|---|
| `missing_*` | warning/error | uma seção obrigatória está vazia ou curta demais |
| `no_datasets` | error | nenhum conjunto de dados listado |
| `personal_data_without_security` / `_without_legal` | error | dados pessoais sinalizados e a seção correspondente ausente |
| `open_sharing_of_personal_data` | error | compartilhamento aberto proposto sem desidentificação/acesso restrito |
| `retention_below_minimum` | warning | retenção analisada < mínimo configurado (5 anos padrão — verifique) |
| `retention_unparseable` | warning | nenhum período explícito encontrado |
| `storage_without_backup` | warning | a seção de armazenamento nunca menciona backup/versionamento |
| `dataset_without_repository` / `_without_license` | warning | o conjunto de dados não tem repositório ou licença |
| `dataset_without_persistent_id` | info | sem DOI |
| `no_contact` | warning | sem gestor de dados/contato |

## Ferramentas

### `dmp_scaffold`

`{ title?, funder?, grantId?, institution?, contact?, datasets? }` → `{ ok, plan }`.

### `dmp_check`

`{ plan, minRetentionYears? }` → `{ ok, check: { complete, coverage, issues, retentionYears? } }`.

### `dmp_export`

`{ plan, minRetentionYears? }` → `{ ok, markdown, check, sarif }`.

## Compatibilidade e instalação

| | |
|---|---|
| DeepSeek Harness | **`dsh-v0.4.0-rc.1`** (verificado em 2026-12-18); peer `>=0.4.0-rc.1 <0.2.0 \|\| >=0.4.0-rc.1 <0.2.0 \|\| >=0.4.0-rc.1 <0.2.0 \|\| >=0.4.0-rc.1 <0.2.0 \|\| >=0.4.0-rc.1 <0.5.0-0 \|\| >=0.4.0-rc.1 <0.5.0-0 \|\| >=0.4.0-rc.1 <0.5.0-0 \|\| >=0.4.0-rc.1 <0.5.0-0 \|\| >=0.4.0-rc.1 <0.5.0-0` |
| Node | `^22.19.0 \|\| >=24.9.0` (testado em `24.22.1`), somente ESM |
| Peers | `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis ^4.0.5-alpha.1 \|\| ~4.2.0-alpha.4`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 \|\| ~3.20.0-alpha.4` |
| Dependências em tempo de execução | **zero** |

```sh
dsh plugin --profile <name> add dsh-research-core dsh-dmp
dsh --profile <name> --dump-config | grep dsh-dmp
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String dsh-dmp
```

> **Nota de peer para toda a família:** `dsh-research-core` é declarado como peer para um contrato de instalação único e uniforme em toda a família de pesquisa, mesmo que este pacote não o importe em tempo de execução.

## Configuração

Os limites do período de retenção, os campos obrigatórios e os esquemas de parâmetros das ferramentas estão documentados em [docs/configuration.md](docs/configuration.md).

## Limites de segurança

- Sem rede, sem acesso a arquivos: o plano é um documento JSON em memória.
- O plugin não lê nem grava segredos ou dados pessoais.

## Avaliação

![dsh-dmp testes: uma mockup ilustrativo (saída real renderizada) da spec de plano/verificação — nove casos cobrindo a estrutura de dez seções, a análise de retenção, um plano completo, seções ausentes e o conflito de compartilhamento aberto](https://raw.githubusercontent.com/PerryLink/dsh-dmp/main/docs/assets/dsh-dmp-demo.gif)

*Animado: a saída verbose real de `pnpm exec vitest run test/plan.spec.ts` sobre os fixtures do plano (sem rede; reexecutado em 2026-11-21). As marcas de aprovação foram omitidas porque a fonte do terminal não tem o glifo de check; os nomes dos casos e as linhas de resumo são literais.*

**15 testes**: estrutura (10 seções com prompts), análise de retenção (anos, 年 chinês, meses, não analisável), plano completo aceito, seções/retenção/backup ausentes sinalizados, conflito de compartilhamento aberto de dados pessoais, publicação em periódico que não é confundida com compartilhamento aberto, estruturas só com prompts não contadas como completas, campos de conjunto de dados/contato vazios tratados como ausentes, proteções contra planos malformados e substituição de retenção, esquemas de ferramentas, scaffold→check→export de ponta a ponta, ramos de falha e contrato do pacote.

Nenhum benchmark é reivindicado: são verificações estruturais sobre um documento JSON, fixadas por fixtures.

O hero do README é agora uma **captura real do cartão de resultado da ferramenta**, <code>docs/assets/dsh-dmp-tool-card-2026-12-13.png</code>: a sessão fixture é construída a partir da saída real da ferramenta com <code>make-session.mjs</code>, validada pelo leitor v4 do host, renderizada pela interface web do DSH <code>dsh-v0.3.0-rc.1</code> num <code>DSH_HOME</code> isolado e capturada com Playwright a 1440×900 (2026-12-13; pipeline de captura: <a href="https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md"><code>00-live/fleet-2026-12-13/assets/toolview-capture/README.md</code></a>). A base da entrada construída fica registada em <code>capture.json</code> em <code>input_constructed</code>/<code>input_construction</code>; os banners hero antigos gerados, o diagrama de fluxo e as imagens de demonstração permanecem em <code>docs/assets/</code> para ligações externas.

## Limitações conhecidas (v0.1)

- As verificações confiam nas sinalizações do próprio plano (`containsPersonalData`, redação sobre compartilhamento); não podem verificar a realidade.
- Apenas palavras-chave em inglês/chinês para compartilhamento aberto e desidentificação.
- Sem modelos específicos de financiadores, sem exportação para DOCX/PDF.
- O mínimo de retenção é um padrão da estrutura, não uma regra do financiador.
- Os prompts da estrutura são marcadores: `dmp_check` os trata como ausentes até serem substituídos por texto do projeto.

## Licença

Apache-2.0. Nenhum código de terceiros em tempo de execução.

## Família e agradecimentos

<details>
<summary>Expandir todos os plugins</summary>

| Plugin | Estado |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 CONGELADO — ver o README do repositório |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 CONGELADO — ver o README do repo |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
