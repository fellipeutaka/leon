# Catalog migration

The [previous catalog](https://github.com/fellipeutaka/leon/tree/d204deb1fa3461d864d845a093c5abf5df728107)
had 77 frontmatter names. Leon keeps 41 skills, including 32 original
contributions, eight maintained forks and one entry pending attribution.
The migration removed 32 external copies and four additional skills by
maintainer request. Existing installations remain untouched.

The review compared each skill and its supporting files with its Git history,
the former sync manifest, CLI catalog and source overrides, and the
[downstream baselines](../downstream.json). A local install source could also
mean the upstream had moved or disappeared. Metadata added in `d2c7caa`,
name changes and version differences alone did not establish a fork.

## Original contributions

The [current catalog](../README.md#skills) links to each skill. These groups
record the evidence for the original contributions at migration time.

| Names | Evidence |
| --- | --- |
| `denji`, `kanpeki` | Fellipe's own [Denji](https://github.com/fellipeutaka/denji) and [Kanpeki](https://github.com/fellipeutaka/kanpeki) projects supplied these skills. Their presence in the old sync manifest did not imply third-party authorship. |
| `nginx` | yKriguer contributed this guide and its references directly in `f41776c`. |
| `clean-code`, `docker` | Leon's examples and rules differ from the [reference collection](https://github.com/sickn33/antigravity-awesome-skills). Commit `22c54b0` distinguishes references from imports. |
| `tanstack-query`, `tanstack-router`, `tanstack-start` | Local rule sets with [deckardger](https://github.com/deckardger/tanstack-agent-skills) and [jezweb](https://github.com/jezweb/claude-skills) listed as inspiration in `22c54b0`. |
| `tanstack-form`, `tanstack-pacer`, `tanstack-table`, `tanstack-virtual`, `tanstack-db` | Dedicated rules and implementation references introduced in `b6783d0`, `c271190`, `7549130`, `77d44a9` and `b83dd42`. |
| `tanstack-ai`, `tanstack-react-store`, `zustand` | Local React guides and supporting references in `4cde9d6`, alongside separately identified imports. |
| `nuqs`, `paraglide-js`, `zod` | URL state, locale and validation guidance developed in `849a325`, `d5cc03e`, `dcfe0c1` and `5744320`. |
| `drizzle-orm`, `prisma`, `nestjs` | Integration rules and topic guides added in `5701dc3` and `82aa451`. |
| `design-patterns`, `solid`, `system-design`, `password-storage` | Worked examples and selection guidance in `b46af8a`, `df4840e`, `81ddbde` and `2f69527`. |
| `ai-repo-setup`, `docs-lookup`, `creating-a-changeset`, `figma-raw-geometry` | Repository setup, dependency discovery, release and geometry workflows in `d3af8f1`, `0e6577a`, `d204deb`, `3a8f711` and `ca0fa4c`. |
| `bun`, `tauri` | Runtime and IPC guides with supporting examples in `e0adc7d` and `251a702`. |

## Maintained forks

- `ask-matt`, `implement`, `implement-spec`, `setup-matt-pocock-skills`,
  `to-spec` and `to-tickets` add [delivery and tracker policies](implement-flow.md).
- `shadcn-dream` adds style migration and an audit script (`5dc63d0`).
- `react-hook-form-zod` applies the full form object pattern across examples
  and templates (`897ea6f`).

## Open questions

`rust-expert` arrived in `a068572` with specialist metadata and no source
attribution. A later correction to an async runtime trigger (`22d308d`)
provides insufficient evidence of a fork. It remains available pending attribution.

## Removed by maintainer request

- `better-auth` was a local guide added in `99f40dc`. For version-specific
  documentation, use `docs-lookup`. To install the general guide from the
  [official Better Auth skills](https://github.com/better-auth/skills), run
  `npx skills add better-auth/skills --skill better-auth-best-practices`.
- `elysiajs` adapted [Elysia's skill](https://github.com/elysiajs/skills/tree/8fd8031b83bce42e903ed0e38e6170213876c20e/elysia)
  to prioritize Standard Schema (`b978895`).
- `hono` expanded [the original CLI guide](https://github.com/yusukebe/hono-skill/tree/ac9de57ed69cde502f666bc76e39a78eb550118e/skills/hono)
  into an API and testing reference (`2f500ca`).
- `playwright` arrived in `4cde9d6` as “curated”. Its workflow and eight
  reference files have no verified external source or explicit author.

## External sources

Use `npx skills add OWNER/REPO --list` to check current upstream names and
select a skill with `--skill NAME`. The left column uses the old Leon names.

| Removed names | Source and migration notes |
| --- | --- |
| `agent-browser` | [vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser) |
| `ai-sdk` | [vercel/ai](https://github.com/vercel/ai) moved the skill from `skills/use-ai-sdk` to `skills/ai-sdk`. |
| `baseline-ui`, `fixing-accessibility`, `fixing-metadata`, `fixing-motion-performance` | [ibelick/ui-skills](https://github.com/ibelick/ui-skills) now directs installs to [ibelick/skills](https://github.com/ibelick/skills). |
| `canvas-design`, `frontend-design` | [anthropics/skills](https://github.com/anthropics/skills). The latter was synced from the Claude Code plugin. |
| `commit-work` | [softaworks/agent-toolkit](https://github.com/softaworks/agent-toolkit) |
| `design-lab` | [0xdesign/design-plugin](https://github.com/0xdesign/design-plugin), under `design-and-refine`. |
| `fastify-best-practices` | [mcollina/skills](https://github.com/mcollina/skills), under `skills/fastify`. |
| `gh-stack` | [github/gh-stack](https://github.com/github/gh-stack). The copied skill matched v0.1.0. |
| `interaction-design`, `wcag-audit-patterns` | Both matched [wshobson/agents at 47a5dbc](https://github.com/wshobson/agents/tree/47a5dbc3f9c2661c6afb13638f80d4a4d4449040). |
| `interface-design` | [Dammyjay93/interface-design](https://github.com/Dammyjay93/interface-design) |
| `motion` | [Historical jezweb source](https://github.com/jezweb/claude-skills/tree/10a1f16679a5aab8e0c2f4d04e8560402f34d04b/skills/motion). The archived import matched the original guide. |
| `next-best-practices`, `next-upgrade` | [Vercel's migration notes](https://github.com/vercel-labs/next-skills) point to bundled Next.js documentation and upgrade guides. |
| `next-cache-components-adoption`, `next-cache-components-optimizer` | [vercel/next.js](https://github.com/vercel/next.js/tree/canary/skills) |
| `pnpm` | [antfu/skills](https://github.com/antfu/skills) |
| `react-best-practices`, `react-native-skills`, `vercel-composition-patterns`, `web-design-guidelines` | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills). Use `vercel-react-best-practices` and `vercel-react-native-skills` for the first two. The local rule files matched the recorded upstream trees. |
| `react-email` | [resend/react-email](https://github.com/resend/react-email) |
| `seo-audit` | [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) |
| `shadcn` | [shadcn-ui/ui](https://github.com/shadcn-ui/ui). Leon keeps the dream variant. |
| `swiftui-ui-patterns` | [Dimillian/Skills](https://github.com/Dimillian/Skills) |
| `tdd` | [mattpocock/skills](https://github.com/mattpocock/skills) |
| `turborepo` | [vercel/turborepo](https://github.com/vercel/turborepo). The whole skill tree matched the sync record apart from agent metadata. |
| `ui-ux-pro-max` | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill). The guide matched revision `87c6c3e`. |

## Contributor tooling

The contributor-only
`skill-creator` is outside the 77. It adapts [Anthropic's skill](https://github.com/anthropics/skills)
with local guidance from `c0df52c` and is marked internal. The duplicate
`commit-work` under the agent directories was removed too.
