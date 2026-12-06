#!/usr/bin/env node
/**
 * 0-Token Pre-Flight Gate — BAALPHEMOR GAMING (baalphemor-gaming.de & auritan.de)
 * Prüft 4-Pfeiler-Governance-Dateien + führt den vollständigen Portal-, Link-,
 * Markenkanon- und 2-Zonen-Fan-Quarantäne-Linter (portal_lint.mjs) aus.
 */

import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const requiredDocs = ['AGENTS.md', 'SPEC.md', 'SPEC_SCHMIEDE_UND_PORTAL.md', 'index.html'];
for (const rel of requiredDocs) {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    console.error(`[FAIL] Pflichtdatei fehlt in baalphemor-gaming: ${rel}`);
    process.exit(1);
  }
}

const specText = fs.readFileSync(path.join(ROOT, 'SPEC.md'), 'utf8');
if (!specText.includes('## Handoff')) {
  console.error('[FAIL] SPEC.md enthält keinen "## Handoff"-Abschnitt.');
  process.exit(1);
}

const res = spawnSync(process.execPath, [path.join(__dirname, 'portal_lint.mjs')], {
  cwd: ROOT,
  stdio: 'inherit',
});

process.exit(res.status ?? 1);
