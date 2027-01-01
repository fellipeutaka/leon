# Leon's custom implementation flow

Leon contains downstream variants of Matt Pocock's engineering-flow skills.
The original idea-to-ship flow remains intact:

```text
grill-with-docs → to-spec → to-tickets → implement → code-review → merge
```

The local variants add an explicit delivery layer for GitHub repositories. The
product specification and issue dependency graph stay separate from branch
topology.

## Installation and dependencies

Install the Leon variants and the upstream skills they use in the same scope.
Use the names below to avoid overwriting the variants with upstream versions.

```bash
npx skills add fellipeutaka/leon --skill setup-matt-pocock-skills ask-matt to-spec to-tickets implement implement-spec
npx skills add mattpocock/skills --skill tdd code-review codebase-design
```

Both implementation flows call `tdd` and `code-review`. The TDD skill consults
`codebase-design` for interface and module decisions. Verify that the
implementer and reviewer can see these skills in their worktrees.

For interviews, `grill-me` calls `grilling`. The stateful `grill-with-docs`
also calls `domain-modeling`. These optional skills come from Matt Pocock.

```bash
npx skills add mattpocock/skills --skill grill-me grill-with-docs grilling domain-modeling
```

Stacked delivery also needs the GitHub skill and the `gh stack` extension.
With an authenticated GitHub CLI, install missing components using

```bash
npx skills add github/gh-stack --skill gh-stack
gh extension install github/gh-stack
```

Standalone and integration delivery can run without `gh-stack`. For other
optional routes in `ask-matt`, check `npx skills add mattpocock/skills --list`
and install just the desired skills.

## What differs from Matt's upstream flow

The upstream flow is the source of the product and engineering disciplines:

- `/to-spec` turns the conversation into a product specification.
- `/to-tickets` creates vertical tickets with real `Blocked by` edges.
- `/implement` delegates non-trivial tickets to an isolated implementer, uses
  TDD, regular typechecks, a full test run, and an independent `/code-review`.

Leon's downstream `/implement` adds three delivery modes:

| Mode | Use when | Pull request base | Final merge |
| --- | --- | --- | --- |
| `standalone` | An independent ticket or a project without a shared integration branch | Trunk or the explicitly requested parent | The ticket PR goes to trunk |
| `stacked` | Changes form one strictly linear dependency chain | The previous stack branch | `gh stack merge --yes` |
| `integration` | A PRD has parallel tickets, joins, and one final merge into trunk | A shared PRD integration branch | The integration PR goes to trunk |

Do not choose `stacked` just because a feature has several tickets. GitHub
stacks are linear: one branch has one parent and at most one child. A ticket
graph with forks and joins needs integration delivery or ordinary dependent
PRs.

## Ownership and Project progress

Run `/setup-matt-pocock-skills` to record the repository's existing Project,
Status mapping, assignment policy, and final PR base in
`docs/agents/issue-tracker.md`. The generated policy is authoritative for each
publishing and implementation flow; a Project is optional, and its coordinates
are repository configuration rather than hard-coded skill settings.

`/to-spec` assigns a new PRD to the driving developer. `/to-tickets` inherits
the parent's assignees for new children, unless ownership is explicitly divided.
Both verify configured Project membership and initialize new work as Todo.
Retries preserve existing assignments, progress, and issue identity.

The implementation orchestrator marks started work In progress and final
ready-for-review delivery Waiting validation. Integrated child commits remain
non-terminal and can release dependents inside the integration run. A developer
pauses work explicitly, records a checkpoint, and keeps ownership; returning
work to the pool also removes their assignment and restores Todo.

Project Status holds progress; labels retain readiness and scope. Native Project
workflows can reflect issue closure as Done without Actions jobs. Closing
references belong in final PR bodies targeting the actual default branch.
When the integration branch (for example `staging`) is the default, GitHub
can close the delivered issues on that merge while production remains on
`main`. A different final base requires verified post-merge reconciliation.

## Implementation delegation

`/implement` is the orchestrator. For each non-trivial ticket, it passes the
ticket, acceptance criteria, pre-agreed seams, fixed point, and relevant code
references to one implementer subagent in its own context and worktree. The
subagent drives the red → green loop, typechecks, runs focused tests, runs the
full suite once, and commits its branch.

Independent frontier tickets may use parallel implementer subagents, one
worktree per ticket. Dependent tickets wait until their blockers are merged into
the target parent. No two agents edit the same branch or worktree concurrently.

After the implementation commit, the orchestrator inspects the diff before
reading the subagent report and calls `code-review` against the recorded fixed
point. A report describes attempted work; it is not acceptance. The orchestrator
resolves blocking findings and owns the final branch, PR, merge, and delivery
operations. If isolated subagents are unavailable, the same brief runs locally
and the fallback is recorded.

## PRD integration delivery

Use this mode when the goal is parallel worktrees plus one final PRD merge.
Create a durable integration branch from the updated trunk and open a draft
PR for it:

```text
main
 └── integration/prd-177-adaptador
      ├── feat/implement-adaptador-docx  → PR #179
      ├── feat/implement-adaptador-pdf   → PR #180
      └── feat/implement-adaptador-layouts → PR #181
```

Each child PR targets `integration/prd-177-adaptador`, not `main`. After a
child is merged, dependent branches are created or rebased from the updated
integration branch. For a fork, multiple worktrees can proceed in parallel.

For a join, wait until every real blocker is merged into the integration
branch before starting the ticket:

```text
#181 merged into integration
 ├── #182 → integration
 └── #183 → integration

#179, #180, #182, and #183 merged into integration
 └── #184 → integration
```

Here `main` is an example of the repository's configured final PR base; use
`staging` when that is the configured integration base. The final integration
PR is the only PR that targets that base. When it is also the actual default
branch, include a separate `Closes #<number>` for each fully delivered issue,
including the PRD only when its whole scope is accepted. Child PRs use
`Refs #<ticket-number>` and remain open in the tracker until final delivery.

This gives one final merge into trunk, although child PRs still merge into the
integration branch as they are reviewed. That intermediate merging is what
keeps the parallel branches buildable and lets later blockers see earlier
work.

## Invoking `/implement`

Use an explicit delivery mode when the repository has not declared a default:

```text
/$implement #42 --standalone
/$implement #43 --stack
/$implement #44 --integration integration/prd-177-adaptador
```

The skill still starts each ticket in a fresh context. The context must read
the ticket, verify its blockers, inspect the branch state, and then implement
only that ticket.

For parallel integration work, use one worktree per ticket. Every worktree
must start from the current integration branch, and no child PR may target
the trunk directly:

```bash
git worktree add ../project-42 -b feat/implement-ticket-42 integration/prd-example
git worktree add ../project-43 -b feat/implement-ticket-43 integration/prd-example
```

The exact branch names are project policy; the important invariant is that
parallel child branches share the integration branch as their PR base.

## How `/ask-matt` routes the flow

After `/to-tickets` approves the issue graph:

- linear chain → `implement --stack`;
- fork/join plus one final PRD merge → `implement --integration`;
- independent work without a final integration branch → `implement --standalone`.

The issue graph remains authoritative. A delivery choice must not add fake
blockers merely to make a linear stack possible.

## Whole-spec implementation with a required PR

Use Leon's `/implement-spec` after `/to-spec` and `/to-tickets` when the agent
should coordinate the whole spec:

```text
/$implement-spec #100
```

This fork preserves Matt's task graph, fresh subagents, parallel worktrees,
merges into one integration branch, and final code review. It adds mandatory
PR delivery regardless of the issue tracker:

- Create a draft after the first ticket is integrated; reuse an existing PR
  for the integration head and intended base when resuming.
- Push the final result and review fixes, create the PR if it is still missing,
  and mark it ready for review.
- Verify the remote PR is open, is not a draft, targets the intended base,
  contains the final integration commit, and links the spec and every ticket.
- Return the verified PR URL. If publication fails, preserve the branch and
  worktrees and report the concrete blocker as incomplete delivery.

The fork leaves the PR open for human review. The spec/PRD and its sub-issues
remain open and outside terminal tracker or project-board states until the
final integration PR merges. Subagents report commits; the orchestrator uses
commits integrated into the feature branch to release dependent tickets without
closing their issues. Pushes and merges into integration are progress only.

Implementation commits and intermediate PRs use references, while closing
references belong only in the final integration PR body when the tracker and
base support closure on merge. Other trackers require verified merge evidence
before closure. After each push and before delivery, the agent checks issue and
configured project-board states. Premature completion is reported as a blocker,
with the branch and worktrees preserved for correction.

The final report says **implemented and awaiting PR merge**. A closed but
unmerged PR does not count as delivery for closing the PRD or its sub-issues.

Unlike `/implement --integration`, this flow integrates ticket branches
directly and requires one final integration PR; it does not add a PR per ticket.

## How to keep the downstream skill current

The local variants are tracked in [`downstream.json`](../downstream.json).
Compare new upstream changes with the recorded revision, port the relevant
improvements manually, and update the baseline after reviewing the local
delivery and tracker policies.
