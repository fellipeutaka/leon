import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, copyFileSync, writeFileSync, rmSync, readFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

function fixture(t, names = ['rust-expert']) {
  const root = mkdtempSync(join(tmpdir(), 'leon-catalog-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(join(root, 'scripts'));
  mkdirSync(join(root, 'skills/rust'), { recursive: true });
  copyFileSync(new URL('./skill-catalog.mjs', import.meta.url), join(root, 'scripts/skill-catalog.mjs'));
  writeFileSync(join(root, 'skills/rust/SKILL.md'), '---\nname: rust-expert\ndescription: Rust\n---\n');
  const config = { groupings: [{ title: 'Backend & Systems', description: 'Systems', skills: names }] };
  writeFileSync(join(root, 'skills.sh.json'), JSON.stringify(config));
  return {
    root,
    run: (...args) => spawnSync(process.execPath, [join(root, 'scripts/skill-catalog.mjs'), ...args], { encoding: 'utf8' }),
  };
}

test('maps a frontmatter name to its different directory name', t => {
  const f = fixture(t);
  const result = f.run('--stdout');
  assert.equal(result.status, 0, result.stderr);
  const plugin = JSON.parse(result.stdout).plugins[0];
  assert.equal(plugin.name, 'backend-systems');
  assert.deepEqual(plugin.skills, ['./skills/rust']);
  assert.equal(plugin.source, './');
});

test('rejects directory names used instead of declared skill names', t => {
  const result = fixture(t, ['rust']).run('--stdout');
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Unknown skill.*rust/);
});

test('rejects a skill assigned twice', t => {
  const result = fixture(t, ['rust-expert', 'rust-expert']).run('--stdout');
  assert.equal(result.status, 1);
  assert.match(result.stderr, /multiple groups/);
});

test('check detects missing and stale manifests and accepts generated output', t => {
  const f = fixture(t);
  assert.equal(f.run('--check').status, 1);
  assert.equal(f.run().status, 0);
  assert.equal(f.run('--check').status, 0);
  writeFileSync(join(f.root, '.claude-plugin/marketplace.json'), '{}\n');
  const stale = f.run('--check');
  assert.equal(stale.status, 1);
  assert.match(stale.stderr, /stale/);
});

test('rejects a public skill missing from the groups', t => {
  const f = fixture(t);
  mkdirSync(join(f.root, 'skills/other'));
  writeFileSync(join(f.root, 'skills/other/SKILL.md'), '---\nname: other\ndescription: Other\n---\n');
  const result = f.run('--stdout');
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Ungrouped skill: other/);
});

test('rejects empty categories', t => {
  const result = fixture(t, []).run('--stdout');
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Empty group/);
});

test('reads quoted YAML names and rejects blank descriptions', t => {
  const f = fixture(t);
  const skill = join(f.root, 'skills/rust/SKILL.md');
  writeFileSync(skill, '---\nname: "rust-expert" # public name\ndescription: |\n  Rust\n---\n');
  assert.equal(f.run('--stdout').status, 0);
  writeFileSync(skill, '---\nname: rust-expert\ndescription: " "\n---\n');
  const result = f.run('--stdout');
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Missing description/);
});

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const metadata = path => Bun.YAML.parse(read(`${path}/SKILL.md`).split(/^---\r?$/m)[1]);

test('the marketplace and README expose the same public names and paths', () => {
  const { plugins } = JSON.parse(read('.claude-plugin/marketplace.json'));
  const skills = plugins.flatMap(plugin => plugin.skills).map(path => {
    const { name, metadata: flags } = metadata(path);
    assert.ok(!flags?.internal, name);
    return [name, path.slice(2)];
  });
  const files = readdirSync(new URL('../skills/', import.meta.url), { recursive: true })
    .map(path => path.replaceAll('\\', '/'))
    .filter(path => path.endsWith('/SKILL.md'));
  assert.deepEqual(files.sort(), skills.map(([, path]) => path.slice('skills/'.length) + '/SKILL.md').sort());
  const links = [...read('README.md').matchAll(/^\| \[([^\]]+)\]\((skills\/[^/]+)\/\)/gm)];
  assert.deepEqual(links.map(([, name, path]) => [name, path]).sort(), skills.sort());
});

test('agent tooling stays internal to the checkout', () => {
  for (const dir of ['.agents/skills', '.claude/skills']) {
    for (const entry of readdirSync(new URL(`../${dir}/`, import.meta.url))) {
      assert.equal(metadata(`${dir}/${entry}`).metadata?.internal, true, entry);
    }
  }
});

test('every maintained fork has a baseline and the correct public name', () => {
  const { variants } = JSON.parse(read('downstream.json'));
  const names = new Set();
  for (const { name, localPath, upstream, syncPolicy, reason } of variants) {
    assert.ok(!names.has(name), name);
    names.add(name);
    assert.equal(metadata(localPath).name, name);
    assert.match(upstream.repo, /^[^/]+\/[^/]+$/);
    assert.match(upstream.sha, /^[a-f0-9]{40}$/);
    assert.ok(upstream.remotePath && reason.trim());
    assert.equal(syncPolicy, 'manual');
  }
  for (const name of ['ask-matt', 'implement', 'implement-spec', 'setup-matt-pocock-skills',
    'to-spec', 'to-tickets', 'shadcn-dream', 'react-hook-form-zod']) {
    assert.ok(names.has(name), name);
  }
});
