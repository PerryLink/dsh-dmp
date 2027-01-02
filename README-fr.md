# dsh-dmp

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Rédigez, auditez et exportez des plans de gestion des données (DMP) en 10 sections avec contrôles de cohérence et diagnostics SARIF 2.1.0.**

- **Compatibilité** : DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapté au mode par défaut PTC de `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · Windows / macOS / Linux · Apache-2.0

![Carte outil dsh-dmp](docs/assets/dsh-dmp-tool-card-2026-12-13.png)

## Vue d'ensemble

`dsh-dmp` aide les chercheurs à construire des plans de gestion des données prêts pour les financeurs sans inventer d'informations projet. Il génère une trame en 10 sections guidée par des invites, vérifie la complétude et la cohérence inter-sections (données personnelles face au partage ouvert, durée minimale de conservation, sauvegarde, dépôt/licence/DOI) et exporte en Markdown, JSON et SARIF 2.1.0.

## Démarrage rapide

Installez le plugin dans votre profil DeepSeek Harness :

```bash
dsh plugin --profile <name> add dsh-research-core dsh-dmp
```

Utilisez `dmp_scaffold` pour générer le modèle en 10 sections, `dmp_check` pour auditer votre brouillon et `dmp_export` pour exporter le Markdown et le rapport SARIF.

## Capacités principales

- **Trame guidée en 10 sections (`dmp_scaffold`)** : Génère description, collecte, documentation, stockage/sauvegarde, sécurité, partage, conservation, rôles, base légale et coûts avec des invites précises sans inventer de faits.
- **Audit de complétude et cohérence (`dmp_check`)** : Contrôle couverture des sections, métadonnées des jeux de données (dépôt, licence, DOI), conflits de données personnelles (partage ouvert sans dé-identification signalé en erreur), conservation minimale (5 ans par défaut), sauvegarde et contacts.
- **Export multi-formats (`dmp_export`)** : Produit un document Markdown prêt à coller, un JSON structuré et un rapport SARIF 2.1.0.

## Fonctionnement

![Flux d'audit et d'export dsh-dmp](docs/assets/dsh-dmp-flow-v5-light.svg)

1. `dmp_scaffold` renvoie un squelette JSON/Markdown guidé en 10 sections.
2. Une fois le brouillon complété, `dmp_check` applique les règles déterministes de complétude et cohérence.
3. `dmp_export` génère Markdown, JSON et SARIF 2.1.0, avec enregistrement optionnel dans `dsh-research-core`.

## Commandes, outils et interface

| Outil | Rôle |
| :--- | :--- |
| `dmp_scaffold` | Génère un modèle DMP en 10 sections avec invites de rédaction et emplacements de jeux de données |
| `dmp_check` | Audite complétude, cohérence données personnelles/partage, durée de conservation, sauvegarde et DOI/licence |
| `dmp_export` | Exporte le DMP audité en Markdown, JSON structuré et SARIF 2.1.0 |

## Configuration

Seuils de conservation, champs requis et schémas de paramètres sont documentés dans [docs/configuration.md](docs/configuration.md).

## Limites de sécurité, permissions et limitations connues

- **Hors ligne et lecture seule** : Aucune requête réseau ni écriture directe sur disque.
- **Aucune invention de faits** : `dmp_scaffold` fournit uniquement des invites structurées.
- **Contrôle consultatif** : Détecte omissions et contradictions internes, sans remplacer la gouvernance des données ou la revue juridique du financeur.

## Compatibilité

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapté au mode par défaut PTC de `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · Windows / macOS / Linux · Apache-2.0.

## Extensions et utilisation avancée

- **Avec `dsh-dataset-card` et `dsh-grant-cn`** : Auditez d'abord les colonnes PII réelles via `dsh-dataset-card` avant de finaliser les sections partage et dé-identification.

## FAQ

- **Pourquoi le partage ouvert déclenche-t-il une erreur en présence de données personnelles ?** Publier des données personnelles en accès ouvert sans dé-identification explicite enfreint les règles standards de confidentialité.
- **Puis-je modifier la durée minimale de conservation de 5 ans ?** Oui, via les paramètres documentés dans [docs/configuration.md](docs/configuration.md).

## Écosystème et interopérabilité

Fonctionne avec `dsh-research-core`, `dsh-dataset-card`, `dsh-irb`, `dsh-grant-cn` et `dsh-academic-workbench`. Voir [docs/family.md](docs/family.md).

## Développement et licence

```bash
pnpm install
pnpm test
pnpm build
```

Licence [Apache-2.0](LICENSE). Plugin communautaire, non affilié à DeepSeek.
