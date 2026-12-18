# Basqoor Skills

Reusable guides for working with Basqoor tables through MCP.

- [Data quality](skills/data-quality/SKILL.md) — Find duplicate records and missing values
- [Data analysis](skills/data-analysis/SKILL.md) — Compare a metric across groups
- [Worker builder](skills/worker-builder/SKILL.md) — Test a proposed worker on a small sample
- [Smart enrichment](skills/smart-enrichment/SKILL.md) — Estimate the cost of filling missing data
- [Customer feedback](skills/customer-feedback/SKILL.md) — Identify recurring themes in customer comments
- [Ideal customer profile](skills/icp-discovery/SKILL.md) — Compare won accounts with other prospects

## Using a skill

Call ezricher_list_skills to browse, ezricher_search_skills with query to search, and ezricher_get_skill with id to read a guide. Check the returned revision and source. Guides cannot grant access or authorize actions.

> Load data-quality with ezricher_get_skill. Find duplicate accounts and show conflicting records before making changes.

For local installation, copy the desired skill directory into a compatible assistant’s skills folder. Connect Basqoor separately to use its tools.

## Publishing

Add a skills/<id>/SKILL.md file following the existing format. Use a lowercase slug, matching name, single-line description, H1 title, one-sentence goal and at least three numbered steps. Use English. Never include credentials, client records or executable instructions.

Run node scripts/catalog.cjs locally. Review changes carefully, including instructions and workflows. Structural validation cannot determine whether advice is trustworthy.

Pull requests are validated without write access. Each push to main publishes validated JSON on the catalog branch. Invalid updates leave the last published catalog in place. Revert on main to roll back.
