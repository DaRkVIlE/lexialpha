/**
 * WP3 Auditoria — Tipografia Global
 */

const fs = require('fs');
const path = require('path');

const dist = fs.readFileSync(path.resolve(__dirname, '../dist/index.html'), 'utf8');
const src = fs.readFileSync(path.resolve(__dirname, '../src/pages/index.astro'), 'utf8');

const checks = [
  {
    name: '1. font-family: var(--lq-font-sans) definido para corpo/paragrafos',
    test: () => src.includes('font-family: var(--lq-font-sans) !important;'),
  },
  {
    name: '2. Zero font-size 10px ou 11px em style="" fora de SVG',
    test: () => {
      const lines = src.split('\n');
      const bad = lines.filter(l => !/<(text|tspan|svg)\b/.test(l) && /font-size:\s*(10|11)px/.test(l));
      return bad.length === 0;
    },
  },
  {
    name: '3. max-width: 65ch definido para leitura confortavel',
    test: () => src.includes('max-width: 65ch;'),
  },
  {
    name: '4. font-family: var(--lq-font-mono) mantido para HUD/labels tecnicos',
    test: () => src.includes('font-family: var(--lq-font-mono) !important;'),
  },
  {
    name: '5. Aliases de cor text-3 presentes para tons cinza antigos',
    test: () => src.includes('color: var(--lq-text-3) !important;'),
  },
  {
    name: '6. dist/index.html contem as regras tipograficas do WP3',
    test: () => dist.includes('--lq-font-sans') && dist.includes('65ch'),
  },
];

let passed = 0, failed = 0;
console.log('\n🔍 WP3 Auditoria\n' + '─'.repeat(50));
for (const check of checks) {
  const ok = check.test();
  console.log(`${ok ? '✅ PASS' : '❌ FAIL'}  ${check.name}`);
  if (ok) passed++; else failed++;
}
console.log('─'.repeat(50));
console.log(`\nResultado: ${passed}/${checks.length} PASS${failed > 0 ? ` | ${failed} FAIL` : ''}`);
if (failed > 0) process.exit(1);
