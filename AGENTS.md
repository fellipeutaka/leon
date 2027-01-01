# Leon — Agent Skills

Leon distributes original skills and manually maintained forks. Keep the wider
curation on [Fellipe’s site](https://www.fellipeutaka.com/skills). Link to
third-party skills at their source. A renamed folder, agent metadata, or an
older upstream version alone does not qualify as a fork.

## Catalog

- Each public skill lives in `skills/<kebab-case-directory>/SKILL.md` with
  YAML `name` and `description`. Keep scripts and references inside its directory.
- Use the frontmatter name in `skills.sh.json` and installation commands.
  Document the skill in `README.md`. Each skill belongs to one group.
- Run `bun run catalog:generate` after changing groups, names or paths. Include
  the generated `.claude-plugin/marketplace.json` and run `bun run test`.
  Catalog tools use Bun's built-in YAML parser and test runner.
- The native installer also scans agent directories. Keep contributor tooling
  under `.agents/skills` marked with `metadata.internal: true`.
- Record fork sources, baseline revisions, and the local changes in
  `downstream.json`. Review and port upstream changes manually.
- Keep standalone skills self-contained. The Matt-derived workflows can call
  their declared skills through the Skill tool. Keep external dependencies and
  installation steps current in `docs/implement-flow.md`.

## Maintenance

Preserve original guidance, best practices and actionable workflows, including
library-specific instructions and the shadcn-dream style variant. Review the
main file, supporting rules, references and scripts. When provenance is unclear,
preserve the skill and flag the uncertainty for review.

For documentation-only retirements, follow the ordered official-source checks
in `docs/skill-retirement-review.md`. Record evidence and migration guidance
in `skills/deprecated/README.md`, then update the catalogs. See
`docs/catalog-migration.md` for the separate review of third-party copies.
