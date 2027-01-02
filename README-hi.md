<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-dmp/main/docs/assets/dsh-dmp-tool-card-2026-12-13.png" width="100%" alt="dsh-dmp का वास्तविक टूल-परिणाम कार्ड: DeepSeek Harness Web UI में dmp_export कॉल खुला हुआ, उसके इनपुट आर्ग्युमेंट और टूल का वास्तविक आउटपुट">

<sub>वास्तविक स्क्रीनशॉट (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): Web UI <code>dmp_export</code> टूल-परिणाम को रेंडर करता है — इनपुट में संपादित plan ऑब्जेक्ट और आउटपुट में टूल का वास्तविक Markdown निर्यात, जिसकी Issues तालिका <code>missing_sharing</code> को error तथा <code>retention_below_minimum</code> / <code>storage_without_backup</code> को warning बताती है (coverage 90%, complete: no, अवधारण 2 वर्ष)। सत्र टूल के वास्तविक आउटपुट से बना होस्ट-सत्यापित v4 fixture है, कोई mockup नहीं।</sub>

# dsh-dmp

वर्तमान संस्करण `0.1.18`।

**एक डेटा-प्रबंधन योजना जो बताती है कि डेटा कहाँ रहता है, उसे कौन छू सकता है, और अनुदान समाप्त होने के बाद क्या होता है।**

*दस खंडों वाला scaffold जिसमें prompts हैं, पूर्णता और संगति की जाँचें (व्यक्तिगत डेटा बनाम खुला साझाकरण, न्यूनतम retention, backup, repository/licence/DOI), और एक Markdown निर्यात जिसे आप funder के फ़ॉर्म में चिपका सकते हैं।*

अंतिम सत्यापन: DeepSeek Harness `dsh-v0.4.0-rc.1` (2026-12-24).

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)]()

</div>

---

<!-- automd:npm-downloads -->
> npm कुल डाउनलोड: **3,132** (2026-11-08 से 2026-12-21, [आधिकारिक API](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-dmp); npm आधिकारिक गणना, CI/मिरर/बॉट सहित)
<!-- /automd:npm-downloads -->

## यह क्या करता है

- **`dmp_scaffold`** — दस खंड (डेटा विवरण, संग्रह, प्रलेखन, भंडारण/backup, सुरक्षा, साझाकरण, retention, भूमिकाएँ, कानूनी आधार, लागत) **prompts** से भरे हुए लौटाता है, परियोजना की गढ़ी हुई सामग्री से नहीं, साथ में वैकल्पिक dataset प्रविष्टियाँ।
- **`dmp_check`** — पूर्णता (10 खंड), dataset कवरेज (repository, licence, DOI), व्यक्तिगत-डेटा संगति (सुरक्षा और कानूनी आधार आवश्यक; de-identification के बिना खुला साझाकरण error है), कॉन्फ़िगर किए गए न्यूनतम से नीचे retention, backup के बिना भंडारण, अनुपस्थित संपर्क।
- **`dmp_export`** — Markdown (पहचान, dataset तालिका, खंड, समस्या तालिका) + JSON जाँच + SARIF 2.1.0।

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-dmp/main/docs/assets/dsh-dmp-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-dmp/main/docs/assets/dsh-dmp-flow-v5-light.svg" width="100%" alt="dsh-dmp संरचना: dmp_scaffold दस prompt-भरे खंड लौटाता है, dmp_check पूर्णता और संगति की समस्याएँ जोड़ता है जैसे अनुपस्थित खंड, न्यूनतम से नीचे retention, backup के बिना भंडारण और व्यक्तिगत डेटा का खुला साझाकरण, और dmp_export योजना को Markdown के रूप में JSON जाँच और SARIF 2.1.0 के साथ प्रस्तुत करता है; आरेख के लेबल असली टूल और जाँच नाम हैं">
</picture>

*संरचना: scaffold → जाँच → निर्यात; `check` और SARIF लॉग दो आउटपुट हैं, और हर समस्या पूर्णता/संगति की जाँच है, funder का प्रमाणन नहीं। आरेख के टोकन लेबल असली टूल और जाँच नाम हैं, इसलिए वही चित्र पाँचों भाषाओं के लिए काम करता है।*

## यह क्या नहीं करता

- **funder-टेम्पलेट का प्रमाणन नहीं।** funder के टेम्पलेट बदलते रहते हैं; ये जाँचें पूर्णता/संगति की जाँचें हैं। वर्तमान कॉल का पाठ सत्यापित करें।
- **कानूनी सलाह नहीं।** “व्यक्तिगत डेटा” और “खुला साझाकरण” योजना के संकेतों से आँके जाते हैं, कानूनी विश्लेषण से नहीं।
- **repository में जमा करना नहीं।** यह Markdown लिखता है; जमा आप करते हैं।
- **कोई नेटवर्क नहीं, कोई फ़ाइल लेखन नहीं।** पूरी तरह स्थानीय दस्तावेज़।

## खंड

| कुंजी | आवश्यक सामग्री |
|---|---|
| `dataDescription` | datasets, प्रकार, प्रारूप, मात्रा, व्यक्तिगत-डेटा संकेत |
| `collection` | संग्रह/निर्माण प्रक्रिया |
| `documentation` | मेटाडेटा मानक, codebook, README |
| `storage` | भंडारण स्थान, backup, पुनर्स्थापन परीक्षण |
| `security` | पहुँच नियंत्रण, एन्क्रिप्शन, उपकरण |
| `sharing` | क्या साझा होगा, कब, licence, repository, पहुँच मार्ग |
| `retention` | स्पष्ट वर्ष और विनाश योजना |
| `roles` | डेटा स्टीवर्ड, ज़िम्मेदारियाँ, संपर्क |
| `legal` | नैतिक स्वीकृति, सहमति, DPA, स्थानांतरण |
| `costs` | भंडारण/क्यूरेशन लागत और उसकी कवरेज |

## जाँचें

| कोड | गंभीरता | अर्थ |
|---|---|---|
| `missing_*` | warning/error | कोई आवश्यक खंड खाली या बहुत छोटा है |
| `no_datasets` | error | कोई dataset सूचीबद्ध नहीं |
| `personal_data_without_security` / `_without_legal` | error | व्यक्तिगत डेटा चिह्नित, संबंधित खंड अनुपस्थित |
| `open_sharing_of_personal_data` | error | de-identification/प्रतिबंधित पहुँच के बिना खुला साझाकरण प्रस्तावित |
| `retention_below_minimum` | warning | पढ़ी गई retention < कॉन्फ़िगर किया गया न्यूनतम (डिफ़ॉल्ट 5 वर्ष — सत्यापित करें) |
| `retention_unparseable` | warning | कोई स्पष्ट अवधि नहीं मिली |
| `storage_without_backup` | warning | भंडारण खंड में backup/versioning का कभी उल्लेख नहीं |
| `dataset_without_repository` / `_without_license` | warning | dataset में repository या licence नहीं |
| `dataset_without_persistent_id` | info | कोई DOI नहीं |
| `no_contact` | warning | कोई डेटा स्टीवर्ड/संपर्क नहीं |

## टूल

### `dmp_scaffold`

`{ title?, funder?, grantId?, institution?, contact?, datasets? }` → `{ ok, plan }`.

### `dmp_check`

`{ plan, minRetentionYears? }` → `{ ok, check: { complete, coverage, issues, retentionYears? } }`.

### `dmp_export`

`{ plan, minRetentionYears? }` → `{ ok, markdown, check, sarif }`.

## संगतता और इंस्टॉल

| | |
|---|---|
| DeepSeek Harness | **`dsh-v0.4.0-rc.1`** (2026-12-18 को सत्यापित); peer `>=0.4.0-rc.1 <0.2.0 \|\| >=0.4.0-rc.1 <0.2.0 \|\| >=0.4.0-rc.1 <0.2.0 \|\| >=0.4.0-rc.1 <0.2.0 \|\| >=0.4.0-rc.1 <0.5.0-0 \|\| >=0.4.0-rc.1 <0.5.0-0 \|\| >=0.4.0-rc.1 <0.5.0-0 \|\| >=0.4.0-rc.1 <0.5.0-0 \|\| >=0.4.0-rc.1 <0.5.0-0` |
| Node | `^22.19.0 \|\| >=24.9.0` (`24.22.1` पर परखा गया), केवल ESM |
| Peers | `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis ^4.0.5-alpha.1 \|\| ~4.2.0-alpha.4`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 \|\| ~3.20.0-alpha.4` |
| रनटाइम निर्भरताएँ | **शून्य** |

```sh
dsh plugin --profile <name> add dsh-research-core dsh-dmp
dsh --profile <name> --dump-config | grep dsh-dmp
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String dsh-dmp
```

> **पूरी family के लिए peer नोट:** `dsh-research-core` को पूरी शोध-परिवार में एक ही, एकरूप इंस्टॉल अनुबंध के लिए peer घोषित किया गया है, भले ही यह पैकेज रनटाइम पर उसे import नहीं करता।

## कॉन्फ़िगरेशन

रिटेंशन-अवधि की सीमाएँ, आवश्यक फ़ील्ड और टूल पैरामीटर स्कीमा [docs/configuration.md](docs/configuration.md) में दस्तावेज़ित हैं।

## सुरक्षा सीमाएँ

- कोई नेटवर्क नहीं, कोई फ़ाइल पहुँच नहीं: योजना मेमोरी में एक JSON दस्तावेज़ है।
- प्लगइन कोई रहस्य या व्यक्तिगत डेटा न पढ़ता है न लिखता है।

## मूल्यांकन

![dsh-dmp परीक्षण: plan/check spec का इलस्ट्रेटिव मॉकअप — नौ मामले जो दस-खंड scaffold, retention पार्सिंग, पूर्ण योजना, अनुपस्थित खंड और खुले साझाकरण के टकराव को कवर करते हैं](https://raw.githubusercontent.com/PerryLink/dsh-dmp/main/docs/assets/dsh-dmp-demo.gif)

*एनिमेटेड: plan fixtures पर `pnpm exec vitest run test/plan.spec.ts` का असली verbose आउटपुट (कोई नेटवर्क नहीं; 2026-11-21 को दोबारा चलाया गया)। टर्मिनल फ़ॉन्ट में चेक-मार्क ग्लिफ़ न होने के कारण pass चिह्न हटाए गए हैं; केस नाम और सारांश पंक्तियाँ ज्यों की त्यों हैं।*

**15 परीक्षण**: scaffold (10 prompt खंड), retention पार्सिंग (वर्ष, चीनी 年, महीने, अपार्सेबल), पूर्ण योजना स्वीकृत, अनुपस्थित खंड/retention/backup चिह्नित, व्यक्तिगत डेटा के खुले साझाकरण का टकराव, पत्रिका प्रकाशन को खुला साझाकरण न समझना, केवल-prompt scaffold को अपूर्ण गिनना, खाली dataset फ़ील्ड/संपर्क को अनुपस्थित मानना, विकृत योजना और retention-override गार्ड, टूल स्कीमा, scaffold→check→export end to end, विफलता शाखाएँ, पैकेज अनुबंध।

कोई benchmark का दावा नहीं: ये JSON दस्तावेज़ पर संरचनात्मक जाँचें हैं, fixtures से स्थिर की गईं।

README का hero अब **वास्तविक टूल-परिणाम स्क्रीनशॉट** है, <code>docs/assets/dsh-dmp-tool-card-2026-12-13.png</code>: सत्र fixture टूल के वास्तविक आउटपुट से <code>make-session.mjs</code> द्वारा बनाया गया, होस्ट के v4 रीडर से सत्यापित, अलग <code>DSH_HOME</code> में DSH <code>dsh-v0.3.0-rc.1</code> Web UI द्वारा रेंडर और Playwright से 1440×900 पर कैप्चर किया गया (2026-12-13; कैप्चर पाइपलाइन: <a href="https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md"><code>00-live/fleet-2026-12-13/assets/toolview-capture/README.md</code></a>)। निर्मित इनपुट का आधार <code>capture.json</code> के <code>input_constructed</code>/<code>input_construction</code> फ़ील्ड में दर्ज है; पुराने प्रोग्रामेटिक hero, फ़्लो डायग्राम और डेमो चित्र बाहरी लिंक के लिए <code>docs/assets/</code> में बने रहते हैं।

## ज्ञात सीमाएँ (v0.1)

- जाँचें योजना के अपने संकेतों (`containsPersonalData`, साझाकरण की शब्दावली) पर भरोसा करती हैं; वास्तविकता सत्यापित नहीं कर सकतीं।
- खुले साझाकरण और de-identification के लिए केवल अंग्रेज़ी/चीनी संकेत-शब्द।
- funder-विशिष्ट टेम्पलेट नहीं, DOCX/PDF निर्यात नहीं।
- retention न्यूनतम scaffold डिफ़ॉल्ट है, funder का नियम नहीं।
- scaffold prompts प्लेसहोल्डर हैं: परियोजना पाठ से बदले जाने तक `dmp_check` उन्हें अनुपस्थित मानता है।

## लाइसेंस

Apache-2.0. रनटाइम में कोई तृतीय-पक्ष कोड नहीं।

## परिवार और आभार

<details>
<summary>सभी प्लगइन खोलें</summary>

| प्लगइन | स्थिति |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 फ़्रोज़न — रेपो README देखें |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
