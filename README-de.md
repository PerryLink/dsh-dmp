# dsh-dmp

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**10-teilige Forschungs-Datenmanagementpläne (DMPs) offline entwerfen, auf Konsistenz prüfen und als Markdown/JSON/SARIF 2.1.0 exportieren.**

- **Kompatibilität**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (angepasst an den PTC-Standardmodus von `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · Windows / macOS / Linux · Apache-2.0

![dsh-dmp Tool-Karte](docs/assets/dsh-dmp-tool-card-2026-12-13.png)

## Überblick

`dsh-dmp` unterstützt Forschende bei förderfähigen Datenmanagementplänen, ohne Projektdaten zu erfinden. Es erstellt ein 10-teiliges Gerüst mit gezielten Leitfragen, prüft Vollständigkeit und interne Konsistenz (personenbezogene Daten vs. offene Freigabe, Mindestaufbewahrung, Backup, Repositorium/Lizenz/DOI) und exportiert Markdown, JSON sowie SARIF 2.1.0.

## Schnellstart

In dein DeepSeek-Harness-Profil installieren:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-dmp
```

Erstelle mit `dmp_scaffold` ein 10-teiliges Gerüst, prüfe deinen Entwurf mit `dmp_check` und exportiere Markdown sowie SARIF mit `dmp_export`.

## Kernfunktionen

- **10-teiliges Leitfragen-Gerüst (`dmp_scaffold`)**: Deckt Datenbeschreibung, Erhebung, Dokumentation, Speicherung/Backup, Sicherheit, Teilen, Aufbewahrung, Rollen, Rechtsgrundlage und Kosten ohne erfundene Fakten ab.
- **Vollständigkeits- & Konsistenzprüfung (`dmp_check`)**: Prüft Abschnittsvollständigkeit, Datensatz-Metadaten (Repositorium, Lizenz, DOI), Konflikte bei personenbezogenen Daten (offene Freigabe ohne De-Identifikation als Fehler), Mindestaufbewahrung (Standard 5 Jahre), Backup und Kontakte.
- **Multi-Format-Export (`dmp_export`)**: Liefert antragsfähiges Markdown, strukturiertes JSON und SARIF-2.1.0-Diagnosen.

## Funktionsweise

![dsh-dmp Prüf- und Exportablauf](docs/assets/dsh-dmp-flow-v5-light.svg)

1. `dmp_scaffold` erzeugt ein JSON/Markdown-Skelett mit 10 geleiteten Abschnitten.
2. Nach dem Ausfüllen prüft `dmp_check` deterministische Vollständigkeits- und Konsistenzregeln.
3. `dmp_export` rendert Markdown, JSON und SARIF 2.1.0 (optional mit Ablage in `dsh-research-core`).

## Befehle, Tools & UI

| Tool | Zweck |
| :--- | :--- |
| `dmp_scaffold` | Erstellt eine 10-teilige DMP-Vorlage mit Schreibhinweisen und Datensatz-Platzhaltern |
| `dmp_check` | Prüft 10-Abschnitte-Vollständigkeit, Datenschutz- vs. Freigabekonsistenz, Aufbewahrung, Backup und DOI/Lizenz |
| `dmp_export` | Exportiert den geprüften DMP als Markdown, JSON und SARIF 2.1.0 |

## Konfiguration

Aufbewahrungsschwellen, Pflichtfelder und Parameter-Schemas stehen in [docs/configuration.md](docs/configuration.md).

## Sicherheitsgrenzen, Berechtigungen & bekannte Einschränkungen

- **Offline & nur lesend**: Läuft lokal ohne Netzwerkanfragen und ohne direkte Dateischreibvorgänge.
- **Keine erfundenen Projektdaten**: `dmp_scaffold` liefert bewusst nur strukturierte Leitfragen.
- **Hinweischarakter**: Erkennt Lücken und Widersprüche, ersetzt aber keine institutionelle Rechts- oder Datenschutzprüfung.

## Kompatibilität

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (angepasst an den PTC-Standardmodus von `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · Windows / macOS / Linux · Apache-2.0.

## Erweiterungen & fortgeschrittene Nutzung

- **Mit `dsh-dataset-card` und `dsh-grant-cn` koppeln**: Prüfe reale PII-Spalten zuerst mit `dsh-dataset-card`, bevor du Freigabe- und Anonymisierungsabschnitte im DMP festlegst.

## Häufige Fragen (FAQ)

- **Warum meldet `dmp_check` einen Fehler bei offener Freigabe personenbezogener Daten?** Eine offene Veröffentlichung ohne explizite De-Identifikation verstößt gegen gängige Förder- und Datenschutzregeln.
- **Kann ich die Mindestaufbewahrung von 5 Jahren ändern?** Ja, über die in [docs/configuration.md](docs/configuration.md) beschriebenen Parameter.

## Ökosystem & Interoperabilität

Arbeitet mit `dsh-research-core`, `dsh-dataset-card`, `dsh-irb`, `dsh-grant-cn` und `dsh-academic-workbench` zusammen. Siehe [docs/family.md](docs/family.md).

## Entwicklung & Lizenz

```bash
pnpm install
pnpm test
pnpm build
```

Lizenziert unter [Apache-2.0](LICENSE). Community-Plugin, nicht mit DeepSeek verbunden.
