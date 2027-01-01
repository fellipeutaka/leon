# Leon

Original [Agent Skills](https://agentskills.io/) and forks maintained by Fellipe
Utaka and contributors. Named after Leon S. Kennedy from Resident Evil.

## Install

Run the native skills CLI in your project. Choose interactively, list the
available skills, or select specific names from the tables below.

```bash
npx skills add fellipeutaka/leon
npx skills add fellipeutaka/leon --list
npx skills add fellipeutaka/leon --skill docs-lookup system-design shadcn-dream
```

For a local checkout, replace `fellipeutaka/leon` with its absolute path.
The CLI uses frontmatter names, such as `rust-expert`.

## Migrating from the curated collection

Replace `npx github:fellipeutaka/leon add` with `npx skills add fellipeutaka/leon`.
Leon now has one installation source. The custom installer and automatic
upstream sync have been retired.

The wider [skills directory](https://www.fellipeutaka.com/skills) is in
preparation. Until it is live, the [migration record](docs/catalog-migration.md)
covers the 35 removals, links to known sources and explains why
`rust-expert` remains under review.

Existing installations stay in place. Check the source in your skills lockfile.
If it already points to the original author, keep using that installation. To
switch a Leon copy, save any edits and install the author's version in the same
scope. For example, use `npx skills add mattpocock/skills --skill tdd`. Some
upstream skills have changed names or been archived.

## Engineering workflows

Install the Leon variants and their implementation and review dependencies
separately. Selecting individual names avoids replacing Leon variants with
same-named upstream skills.

```bash
npx skills add fellipeutaka/leon --skill setup-matt-pocock-skills ask-matt to-spec to-tickets implement implement-spec
npx skills add mattpocock/skills --skill tdd code-review codebase-design
```

Run `/setup-matt-pocock-skills` before the first tracked task. See the
[implementation guide](docs/implement-flow.md) for optional interview skills,
stacked PRs with `gh-stack`, tracker setup, and delivery modes.

## Skills

### Frontend

| Skill | Description | Origin |
| --- | --- | --- |
| [denji](skills/denji/) | Manage SVG icons as framework components | [fellipeutaka/denji](https://github.com/fellipeutaka/denji) |
| [figma-raw-geometry](skills/figma-raw-geometry/) | Fetch raw Figma node geometry for pixel-accurate Figma-to-code work and Smart Animate reconstruction | Leon |
| [kanpeki](skills/kanpeki/) | Accessible UI components with Kanpeki library | [fellipeutaka/kanpeki](https://github.com/fellipeutaka/kanpeki) |
| [nuqs](skills/nuqs/) | Type-safe URL query state management with nuqs 2.x | Leon |
| [paraglide-js](skills/paraglide-js/) | Compiler-based i18n library — compiled message functions, locale strategies, i18n routing, SSR/SSG | Leon |
| [react-hook-form-zod](skills/react-hook-form-zod/) | React Hook Form v7 and Zod v4 with full form objects | Fork of [jezweb/claude-skills](https://github.com/jezweb/claude-skills) |
| [shadcn-dream](skills/shadcn-dream/) | shadcn/ui skill that migrates projects to [shadcn-dream](https://github.com/fellipeutaka/shadcn-dream) style and keeps every CLI-added component in it | Fork of [shadcn-ui/ui](https://github.com/shadcn-ui/ui) |
| [tanstack-ai](skills/tanstack-ai/) | Build AI-powered chat applications with TanStack AI and React | Leon |
| [tanstack-db](skills/tanstack-db/) | TanStack DB local-first database with live queries and optimistic mutations | Leon |
| [tanstack-form](skills/tanstack-form/) | TanStack Form type-safe form management, validation, and composition | Leon |
| [tanstack-pacer](skills/tanstack-pacer/) | TanStack Pacer execution control — debouncing, throttling, rate limiting, queuing, batching | Leon |
| [tanstack-query](skills/tanstack-query/) | TanStack Query v5 data fetching, caching, and mutations | Leon |
| [tanstack-react-store](skills/tanstack-react-store/) | Global state management in React apps using TanStack Store | Leon |
| [tanstack-router](skills/tanstack-router/) | TanStack Router type-safe routing, search params, and data loading | Leon |
| [tanstack-table](skills/tanstack-table/) | TanStack Table headless data grid with sorting, filtering, and pagination | Leon |
| [tanstack-virtual](skills/tanstack-virtual/) | TanStack Virtual headless virtualization for large lists and grids | Leon |
| [zustand](skills/zustand/) | Global state management for React/TypeScript applications | Leon |

### Backend & Systems

| Skill | Description | Origin |
| --- | --- | --- |
| [better-auth](skills/better-auth/) | Framework-agnostic TypeScript auth & authorization — email/password, OAuth, passkeys, 2FA, orgs, plugins | Leon |
| [drizzle-orm](skills/drizzle-orm/) | Drizzle ORM type-safe lightweight TypeScript ORM for SQL databases | Leon |
| [nestjs](skills/nestjs/) | NestJS best practices for production-ready REST APIs, GraphQL APIs, and microservices | Leon |
| [password-storage](skills/password-storage/) | Password hashing that resists offline cracking — Argon2id/scrypt/bcrypt/PBKDF2 parameters, pepper, rehash and legacy migration | Leon |
| [prisma](skills/prisma/) | Prisma ORM type-safe database toolkit with schema-first approach | Leon |
| [rust-expert](skills/rust/) | Memory-safe, high-performance Rust — ownership, async/Tokio, traits, error handling | [Under review](docs/catalog-migration.md#open-questions) |

### Full-Stack Frameworks

| Skill | Description | Origin |
| --- | --- | --- |
| [tanstack-start](skills/tanstack-start/) | TanStack Start full-stack React framework with SSR, server functions, and streaming | Leon |

### Software Design

| Skill | Description | Origin |
| --- | --- | --- |
| [clean-code](skills/clean-code/) | Clean Code principles — naming, functions, formatting, error handling, code smells, Object Calisthenics | Leon |
| [design-patterns](skills/design-patterns/) | All 22 Gang of Four design patterns with TypeScript implementations | Leon |
| [solid](skills/solid/) | SOLID principles — SRP, OCP, LSP, ISP, DIP with detection heuristics and examples | Leon |
| [system-design](skills/system-design/) | System design from requirements to scaled, fault-tolerant architecture — estimation, databases, caching, sharding, CQRS, event sourcing, outbox, event-driven, resilience, real-time | Leon |

### DevOps

| Skill | Description | Origin |
| --- | --- | --- |
| [docker](skills/docker/) | Docker containerization, security, and Compose orchestration | Leon |
| [nginx](skills/nginx/) | Nginx web server and reverse proxy — configuration, load balancing, SSL/TLS, caching, and security hardening | Leon contributor yKriguer |

### Validation & Type Safety

| Skill | Description | Origin |
| --- | --- | --- |
| [zod](skills/zod/) | Zod 4 TypeScript-first schema validation with static type inference | Leon |

### Engineering Workflows

| Skill | Description | Origin |
| --- | --- | --- |
| [ask-matt](skills/ask-matt/) | Choose an engineering flow and delivery topology | Fork of [mattpocock/skills](https://github.com/mattpocock/skills) |
| [implement](skills/implement/) | Implement tracked work with isolated builders and independent review | Fork of [mattpocock/skills](https://github.com/mattpocock/skills) |
| [implement-spec](skills/implement-spec/) | Coordinate a spec and deliver a verified PR with Project progress | Fork of [mattpocock/skills](https://github.com/mattpocock/skills) |
| [setup-matt-pocock-skills](skills/setup-matt-pocock-skills/) | Configure tracker ownership, an existing Project, Status mapping, final PR policy, and domain docs | Fork of [mattpocock/skills](https://github.com/mattpocock/skills) |
| [to-spec](skills/to-spec/) | Publish and assign a PRD with verified Project tracking | Fork of [mattpocock/skills](https://github.com/mattpocock/skills) |
| [to-tickets](skills/to-tickets/) | Publish vertical child tickets with inherited ownership and Project tracking | Fork of [mattpocock/skills](https://github.com/mattpocock/skills) |

### Tooling

| Skill | Description | Origin |
| --- | --- | --- |
| [ai-repo-setup](skills/ai-repo-setup/) | Set up repositories for AI agents — AGENTS.md, CLAUDE.md, docs/REQUIREMENTS.md, docs/BUSINESS-RULES.md, feedback loops, deterministic enforcement | Leon |
| [bun](skills/bun/) | Bun runtime, package manager, bundler, and test runner | Leon |
| [creating-a-changeset](skills/creating-a-changeset/) | Create and validate Changeset files for user-facing package changes | Leon |
| [docs-lookup](skills/docs-lookup/) | Look up version-specific docs and skills, audit local dependency skills, and migrate covered copies to TanStack Intent | Leon |
| [tauri](skills/tauri/) | Cross-platform desktop/mobile apps with Rust backends and web frontends | Leon |

## Maintaining the catalog

Use Bun 1.3 or newer. The catalog tools have no package dependencies.
Edit [skills.sh.json](skills.sh.json) using frontmatter names. Regenerate
[the native marketplace](.claude-plugin/marketplace.json) to map them to
directory paths, then check the result.

```bash
bun run catalog:generate
bun run test
```

Keep each skill in exactly one category. Review the
[retirement policy](docs/skill-retirement-review.md) and
[retirement record](skills/deprecated/README.md) before retiring a
documentation-only skill.

## Local variants

[downstream.json](downstream.json) records each fork's upstream baseline and
local changes. Port upstream changes manually. The engineering variants
build on [Matt Pocock's skills](https://github.com/mattpocock/skills).

The setup variant records ownership, the selected existing GitHub Project,
its Status mapping, and the final PR policy in the consuming repository's
`docs/agents/issue-tracker.md`. Publishing assigns new PRDs to the driving
developer and child tickets to the parent's assignees. Implementation tracks
active work and review without treating issue publication or intermediate
integration as completion. Project Status represents progress. Labels retain
triage and scope. Existing assignees, issue URLs, and Project items survive
retries.

Project updates require GitHub authorization beyond installing the CLI. To enable them, run

```bash
gh auth refresh --hostname github.com --scopes project
```

Follow the authorization prompt, then verify access to the selected Project.
Native Project workflows can add issues and reflect issue closure as Done
without a GitHub Actions runner. The setup preserves issue-only tracking when
chosen, and other tracker types remain supported. See the
[GitHub tracker seed](skills/setup-matt-pocock-skills/issue-tracker-github.md)
for the generated policy and CLI operations.

`implement-spec` preserves Matt's parallel spec implementation and requires a
verified integration PR ready for review, with its URL in the final report.
It creates a draft after the first integrated ticket and verifies publication
after the final review fixes. Failed publication is reported as incomplete.
The spec/PRD and sub-issues stay open and outside terminal tracker states until
the final PR merges. Pushes and merges into the integration branch only record
implementation progress.

[shadcn-dream](skills/shadcn-dream/) adds a migration path and applies
[Fellipe's style](https://github.com/fellipeutaka/shadcn-dream) to components
written by the shadcn CLI. Its [audit script](skills/shadcn-dream/scripts/dream-audit.mjs)
checks both workflows. Choose either this variant or the upstream `shadcn`
skill because they trigger on the same projects.

## License

[MIT](LICENSE). See the original sources for third-party terms.
