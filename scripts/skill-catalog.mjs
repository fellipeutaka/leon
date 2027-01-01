import { readFileSync, readdirSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// skills.sh uses frontmatter names; the CLI's plugin manifest uses directory paths.
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const target = join(root, '.claude-plugin/marketplace.json');

try {
  const args = process.argv.slice(2);
  if (args.length > 1 || args.some(arg => !['--check', '--stdout'].includes(arg))) {
    throw new Error('Usage: bun scripts/skill-catalog.mjs [--check | --stdout]');
  }
  const config = JSON.parse(readFileSync(join(root, 'skills.sh.json'), 'utf8'));
  const paths = new Map();
  for (const entry of readdirSync(join(root, 'skills'), { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const file = join(root, 'skills', entry.name, 'SKILL.md');
    if (entry.name === 'deprecated') {
      if (existsSync(file)) throw new Error('The retirement record must not contain a SKILL.md');
      continue;
    }
    const frontmatter = readFileSync(file, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
    const { name, description } = frontmatter ? Bun.YAML.parse(frontmatter[1]) : {};
    if (typeof name !== 'string' || !name.trim() || paths.has(name)) {
      throw new Error(`Missing or duplicate skill name: ${entry.name}`);
    }
    if (typeof description !== 'string' || !description.trim()) {
      throw new Error(`Missing description: ${entry.name}`);
    }
    paths.set(name, `./skills/${entry.name}`);
  }
  const used = new Set();
  const groupNames = new Set();
  const plugins = config.groupings.map(group => {
    const name = group.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    if (!name || groupNames.has(name)) throw new Error(`Duplicate or empty group: ${group.title}`);
    if (!group.skills.length) throw new Error(`Empty group: ${group.title}`);
    groupNames.add(name);
    const skills = group.skills.map(skill => {
      if (!paths.has(skill)) throw new Error(`Unknown skill in ${group.title}: ${skill}`);
      if (used.has(skill)) throw new Error(`Skill appears in multiple groups: ${skill}`);
      used.add(skill);
      return paths.get(skill);
    });
    return { name, description: group.description, source: './', strict: false, skills };
  });
  for (const name of paths.keys()) {
    if (!used.has(name)) throw new Error(`Ungrouped skill: ${name}`);
  }
  const output = JSON.stringify({ name: 'leon', owner: { name: 'fellipeutaka' }, plugins }, null, 2) + '\n';
  if (args.includes('--stdout')) {
    process.stdout.write(output);
  } else if (args.includes('--check')) {
    if (!existsSync(target) || readFileSync(target, 'utf8') !== output) {
      throw new Error('CLI catalog is missing or stale. Run bun run catalog:generate.');
    }
    console.log(`Catalog valid: ${plugins.length} groups, ${used.size} grouped skills.`);
  } else {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, output);
    console.log('Updated .claude-plugin/marketplace.json from skills.sh.json.');
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
