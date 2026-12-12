# Audit and migrate to TanStack Intent

An **audit** ends with a report. Change files only when the user asks to migrate or remove local copies. Limit the inventory to the consuming project. Leave global skills, upstream skill collections and files inside installed packages untouched.

## 1. Match local copies to installed skills

1. Inventory the project's skill directories (including `.agents/skills/` and `.claude/skills/`), agent instructions and skill installer records. Group aliases by real path. Identify which workspace and dependency each fixed copy serves.
2. Read each candidate's `SKILL.md`, references, rules and scripts. Record the tasks it covers and any project conventions, custom workflows or local edits.
3. Use the [TanStack Intent lookup](../SKILL.md#tanstack-intent) for each target workspace. Compare the loaded instructions and required references with the local guidance. Only skills shipped in the installed release count toward coverage.
4. For each local path, report the installed `package@version`, matching `use` IDs and one of these decisions.
   - **Replace** when the installed skills cover every task and no unique guidance would be lost.
   - **Keep** when coverage is partial, the skill adds custom guidance, or any consuming workspace still needs the copy.
   - **Unverified** when discovery, permissions, version resolution or loading prevents comparison. Keep the files and name the blocker.

For an audit, stop here. For a migration, proceed with verified replacements. If the CLI itself was unavailable, add it as described below and repeat the comparison. If there are no replacements, keep the local skills and report the gaps.

## 2. Enable discovery in the project

1. Use the project's package manager to add `@tanstack/intent` as a dev dependency if missing (e.g. `pnpm add -D @tanstack/intent`). Keep the lockfile in sync and verify the target library versions stayed pinned.
2. Check the effective `intent.skills` and `intent.exclude` in the workspace and package manifests. Preserve existing restrictions. For first-time setup, select the exact replacement IDs and any required companion skills. In a noninteractive environment, set those IDs in `package.json` under `intent.skills` before running the installer. Leave unrelated sources disabled.
3. Run the installed `intent install` to create or refresh the managed `intent-skills` block in the project's agent instructions. Check the diff for preserved custom instructions. Use the default dynamic discovery mode so updates flow through the installed dependencies.

## 3. Verify before removal

Run the generated `list` and `load` commands under the final project permissions. Verify every replacement still resolves to the expected package, version and content in each affected workspace. Keep the corresponding local copy if any check fails.

Remove only verified copies and their project-local aliases. Unlink symlinks without deleting external targets. Update stale instruction links and installer records that would restore removed copies. Review the diff for unrelated changes and broken references. Report what was enabled, removed and retained, with reasons and verification results.

[Intent consumer guide](https://tanstack.com/intent/latest/docs/getting-started/quick-start-consumers.md) · [Permissions and exclusions](https://tanstack.com/intent/latest/docs/concepts/trust-model.md)
