# Basqoor Skills

Six méthodes pour travailler avec les tables Basqoor. Chaque guide est autonome.

- [Qualité des données](skills/data-quality/SKILL.md) — Repérer les doublons et les valeurs manquantes
- [Analyse de données](skills/data-analysis/SKILL.md) — Comparer une mesure entre plusieurs groupes
- [Création de worker](skills/worker-builder/SKILL.md) — Tester un traitement sur quelques lignes
- [Enrichissement](skills/smart-enrichment/SKILL.md) — Estimer le coût des données à compléter
- [Retours clients](skills/customer-feedback/SKILL.md) — Identifier les thèmes récurrents
- [Profil client idéal](skills/icp-discovery/SKILL.md) — Comparer les clients gagnés aux autres prospects

## Depuis un assistant connecté

Utilisez `ezricher_list_skills` pour parcourir les guides, `ezricher_search_skills` avec un champ `query` pour chercher et `ezricher_get_skill` avec un champ `id` pour lire les instructions. Le serveur fournit une version vérifiée du dépôt.

> Charge le skill data-quality avec ezricher_get_skill et identifie les doublons de ma table. Montre les cas ambigus avant toute modification.

## Installation locale

Pour un assistant compatible avec SKILL.md, copiez le dossier de la méthode choisie dans son répertoire de skills. Les fichiers ne contiennent aucun accès à vos données. Connectez Basqoor séparément pour exécuter les actions.
