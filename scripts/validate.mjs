#!/usr/bin/env node
// Validate every skill folder under skills/. Zero dependencies, Node >= 20.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();
const SKILLS_DIR = join(ROOT, 'skills');
const SEMVER = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;

let errors = 0;
const fail = (skill, msg) => {
  errors += 1;
  console.error(`  ✗ ${skill}: ${msg}`);
};

function parseFrontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return null;
  const fm = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (kv) fm[kv[1]] = kv[2].replace(/^["']|["']$/g, '').trim();
  }
  return fm;
}

if (!existsSync(SKILLS_DIR) || !statSync(SKILLS_DIR).isDirectory()) {
  console.error('skills/ directory not found');
  process.exit(1);
}

const names = readdirSync(SKILLS_DIR).filter((n) => statSync(join(SKILLS_DIR, n)).isDirectory());
console.log(`Validating ${names.length} skill(s) under skills/`);

for (const name of names) {
  const dir = join(SKILLS_DIR, name);
  console.log(`- ${name}`);

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name)) {
    fail(name, 'folder name must be lowercase kebab-case ASCII');
  }

  // SKILL.md
  const skillMd = join(dir, 'SKILL.md');
  if (!existsSync(skillMd)) {
    fail(name, 'missing SKILL.md');
  } else {
    const fm = parseFrontmatter(readFileSync(skillMd, 'utf8'));
    if (!fm) fail(name, 'SKILL.md has no YAML front matter');
    else {
      if (!fm.name) fail(name, 'SKILL.md front matter missing "name"');
      else if (fm.name !== name) fail(name, `SKILL.md name "${fm.name}" != folder name`);
      if (!fm.description) fail(name, 'SKILL.md front matter missing "description"');
    }
  }

  // manifest.json (optional)
  const manifestPath = join(dir, 'manifest.json');
  if (existsSync(manifestPath)) {
    try {
      const m = JSON.parse(readFileSync(manifestPath, 'utf8'));
      if (m.name !== name) fail(name, `manifest.json name "${m.name}" != folder name`);
      if (!m.version || !SEMVER.test(m.version)) fail(name, `manifest.json version "${m.version}" is not semver`);
      if (!m.description) fail(name, 'manifest.json missing "description"');
      if (m.compat !== undefined && !Array.isArray(m.compat)) fail(name, 'manifest.json "compat" must be an array');
    } catch (e) {
      fail(name, `manifest.json is not valid JSON: ${e.message}`);
    }
  }

  // hygiene
  for (const bad of ['.env', 'node_modules']) {
    if (existsSync(join(dir, bad))) fail(name, `must not contain ${bad}`);
  }
}

if (errors > 0) {
  console.error(`\n✗ validation failed with ${errors} error(s)`);
  process.exit(1);
}
console.log('\n✓ all skills valid');