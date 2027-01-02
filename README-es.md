<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-dmp/main/docs/assets/dsh-dmp-tool-card-2026-12-13.png" width="100%" alt="Tarjeta real del resultado de dsh-dmp: la llamada dmp_export expandida en la interfaz web de DeepSeek Harness, con sus argumentos de entrada y la salida real">

<sub>Captura real (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): la interfaz web renderiza el resultado de la herramienta <code>dmp_export</code> — el plan editado como entrada y la exportación Markdown real como salida, cuya tabla Issues marca <code>missing_sharing</code> como error y <code>retention_below_minimum</code> / <code>storage_without_backup</code> como avisos (cobertura 90%, complete: no, retención: 2 años). La sesión es un fixture v4 validado por el host y construido con la salida real, no un mockup.</sub>

# dsh-dmp

Versión actual `0.1.18`.

**Un plan de gestión de datos que dice dónde viven los datos, quién puede tocarlos y qué pasa cuando termina la subvención.**

*Andamiaje de diez secciones con indicaciones, comprobaciones de completitud y coherencia (datos personales frente a compartir en abierto, retención mínima, copia de seguridad, repositorio/licencia/DOI), y una exportación Markdown que puedes pegar en el formulario del financiador.*

Última verificación: DeepSeek Harness `dsh-v0.4.0-rc.1` (2026-12-24).

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)]()

</div>

---

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **3,132** (2026-11-08 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-dmp); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

## Qué hace

- **`dmp_scaffold`** — devuelve las diez secciones (descripción de los datos, recogida, documentación, almacenamiento/copia de seguridad, seguridad, compartición, retención, roles, base legal, costes) rellenas con **indicaciones**, no con contenido inventado del proyecto, más entradas opcionales de conjuntos de datos.
- **`dmp_check`** — completitud (10 secciones), cobertura de conjuntos de datos (repositorio, licencia, DOI), coherencia de datos personales (se exigen seguridad y base legal; compartir en abierto sin desidentificación es un error), retención por debajo del mínimo configurado, almacenamiento sin copia de seguridad, contacto ausente.
- **`dmp_export`** — Markdown (identidad, tabla de conjuntos de datos, secciones, tabla de problemas) + comprobación JSON + SARIF 2.1.0.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-dmp/main/docs/assets/dsh-dmp-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-dmp/main/docs/assets/dsh-dmp-flow-v5-light.svg" width="100%" alt="dsh-dmp estructura: dmp_scaffold devuelve diez secciones con indicaciones, dmp_check añade problemas de completitud y coherencia como secciones ausentes, retención por debajo del mínimo, almacenamiento sin copia de seguridad y compartir en abierto datos personales, y dmp_export renderiza el plan como Markdown con una comprobación JSON y SARIF 2.1.0; las etiquetas del diagrama son los nombres reales de herramientas y comprobaciones">
</picture>

*Estructura: andamiaje → comprobación → exportación; `check` y el registro SARIF son las dos salidas, y cada problema es una comprobación de completitud/coherencia, no una certificación del financiador. Las etiquetas de token dentro del diagrama son los nombres reales de herramientas y comprobaciones, así que la misma imagen sirve para los cinco idiomas.*

## Qué no hace

- **Sin certificación de la plantilla del financiador.** Las plantillas cambian; las comprobaciones son de completitud y coherencia. Verifica el texto de la convocatoria vigente.
- **Sin asesoramiento jurídico.** «Datos personales» y «compartir en abierto» se juzgan por marcas del plan, no mediante un análisis jurídico.
- **Sin envío al repositorio.** Escribe Markdown; lo envías tú.
- **Sin red, sin escritura de archivos.** Documentos puramente locales.

## Secciones

| Clave | Contenido requerido |
|---|---|
| `dataDescription` | conjuntos de datos, tipos, formatos, volúmenes, marca de datos personales |
| `collection` | proceso de recogida/generación |
| `documentation` | estándar de metadatos, libro de códigos, README |
| `storage` | ubicación del almacenamiento, copia de seguridad, pruebas de restauración |
| `security` | control de acceso, cifrado, dispositivos |
| `sharing` | qué se comparte, cuándo, licencia, repositorio, vía de acceso |
| `retention` | años explícitos y plan de destrucción |
| `roles` | administrador de datos, responsabilidades, contacto |
| `legal` | aprobación ética, consentimiento, acuerdo de tratamiento de datos, transferencias |
| `costs` | costes de almacenamiento/curación y su cobertura |

## Comprobaciones

| Código | Gravedad | Significado |
|---|---|---|
| `missing_*` | warning/error | una sección requerida está vacía o es demasiado corta |
| `no_datasets` | error | no se ha listado ningún conjunto de datos |
| `personal_data_without_security` / `_without_legal` | error | datos personales marcados y la sección correspondiente falta |
| `open_sharing_of_personal_data` | error | se propone compartir en abierto sin desidentificación/acceso restringido |
| `retention_below_minimum` | warning | retención analizada < mínimo configurado (5 años por defecto — verificar) |
| `retention_unparseable` | warning | no se encuentra un periodo explícito |
| `storage_without_backup` | warning | la sección de almacenamiento nunca menciona copia de seguridad/versionado |
| `dataset_without_repository` / `_without_license` | warning | al conjunto de datos le falta repositorio o licencia |
| `dataset_without_persistent_id` | info | sin DOI |
| `no_contact` | warning | sin administrador de datos/contacto |

## Herramientas

### `dmp_scaffold`

`{ title?, funder?, grantId?, institution?, contact?, datasets? }` → `{ ok, plan }`.

### `dmp_check`

`{ plan, minRetentionYears? }` → `{ ok, check: { complete, coverage, issues, retentionYears? } }`.

### `dmp_export`

`{ plan, minRetentionYears? }` → `{ ok, markdown, check, sarif }`.

## Compatibilidad e instalación

| | |
|---|---|
| DeepSeek Harness | **`dsh-v0.4.0-rc.1`** (verificado 2026-12-18); peer `>=0.4.0-rc.1 <0.2.0 \|\| >=0.4.0-rc.1 <0.2.0 \|\| >=0.4.0-rc.1 <0.2.0 \|\| >=0.4.0-rc.1 <0.2.0 \|\| >=0.4.0-rc.1 <0.5.0-0 \|\| >=0.4.0-rc.1 <0.5.0-0 \|\| >=0.4.0-rc.1 <0.5.0-0 \|\| >=0.4.0-rc.1 <0.5.0-0 \|\| >=0.4.0-rc.1 <0.5.0-0` |
| Node | `^22.19.0 \|\| >=24.9.0` (probado en `24.22.1`), solo ESM |
| Peers | `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis ^4.0.5-alpha.1 \|\| ~4.2.0-alpha.4`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 \|\| ~3.20.0-alpha.4` |
| Dependencias en tiempo de ejecución | **cero** |

```sh
dsh plugin --profile <name> add dsh-research-core dsh-dmp
dsh --profile <name> --dump-config | grep dsh-dmp
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String dsh-dmp
```

> **Nota de peer para toda la familia:** `dsh-research-core` se declara como peer para un contrato de instalación único y uniforme en toda la familia de investigación, aunque este paquete no lo importe en tiempo de ejecución.

## Configuración

Los umbrales del período de retención, los campos obligatorios y los esquemas de parámetros de herramientas están documentados en [docs/configuration.md](docs/configuration.md).

## Límites de seguridad

- Sin red, sin acceso a archivos: el plan es un documento JSON en memoria.
- El plugin no lee ni escribe secretos ni datos personales.

## Evaluación

![dsh-dmp pruebas: una mockup ilustrativo (salida real renderizada) de la spec de plan/comprobación — nueve casos que cubren el andamiaje de diez secciones, el análisis de retención, un plan completo, secciones ausentes y el conflicto de compartir en abierto](https://raw.githubusercontent.com/PerryLink/dsh-dmp/main/docs/assets/dsh-dmp-demo.gif)

*Animado: la salida verbose real de `pnpm exec vitest run test/plan.spec.ts` sobre los fixtures del plan (sin red; reejecutado el 2026-11-21). Se omiten las marcas de aprobado porque la fuente del terminal no tiene el glifo de la marca de verificación; los nombres de los casos y las líneas de resumen son literales.*

**15 pruebas**: andamiaje (10 secciones con indicaciones), análisis de retención (años, 年 chino, meses, no analizable), plan completo aceptado, secciones/retención/copia de seguridad ausentes marcadas, conflicto de compartir en abierto datos personales, una publicación en revista que no se confunde con compartir en abierto, andamiajes solo con indicaciones que no cuentan como completos, campos de conjunto de datos/contacto vacíos tratados como ausentes, protecciones ante planes malformados y anulación de retención, esquemas de herramientas, scaffold→check→export de extremo a extremo, ramas de fallo y contrato del paquete.

No se declara ningún benchmark: son comprobaciones estructurales sobre un documento JSON, fijadas por fixtures.

El hero del README es ahora una **captura real de la tarjeta de resultado de la herramienta**, <code>docs/assets/dsh-dmp-tool-card-2026-12-13.png</code>: la sesión fixture se construye a partir de la salida real de la herramienta con <code>make-session.mjs</code>, se valida con el lector v4 del host, la renderiza la interfaz web de DSH <code>dsh-v0.3.0-rc.1</code> en un <code>DSH_HOME</code> aislado y se captura con Playwright a 1440×900 (2026-12-13; tubería de captura: <a href="https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md"><code>00-live/fleet-2026-12-13/assets/toolview-capture/README.md</code></a>). La base de la entrada construida queda registrada en <code>capture.json</code> en <code>input_constructed</code>/<code>input_construction</code>; los banners hero antiguos generados, el diagrama de flujo y las imágenes de demostración permanecen en <code>docs/assets/</code> para enlaces externos.

## Limitaciones conocidas (v0.1)

- Las comprobaciones confían en las marcas del propio plan (`containsPersonalData`, redacción sobre compartir); no pueden verificar la realidad.
- Solo palabras clave en inglés/chino para compartir en abierto y desidentificación.
- Sin plantillas específicas de financiadores, sin exportación a DOCX/PDF.
- El mínimo de retención es un valor predeterminado del andamiaje, no una regla del financiador.
- Las indicaciones del andamiaje son marcadores: `dmp_check` las trata como ausentes hasta que se sustituyen por texto del proyecto.

## Licencia

Apache-2.0. Ningún código de terceros en tiempo de ejecución.

## Familia y agradecimientos

<details>
<summary>Desplegar todos los plugins</summary>

| Plugin | Estado |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 CONGELADO — ver el README del repositorio |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 CONGELADO — ver el README del repo |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
