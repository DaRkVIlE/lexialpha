/**
 * WP1 Auditoria — Verifica critérios de aceite no dist/index.html
 */

const fs = require('fs');
const path = require('path');

const dist = fs.readFileSync(path.resolve(__dirname, '../dist/index.html'), 'utf8');

const checks = [
  {
    name: '1. tokens.css importado antes do Webflow CSS',
    test: () => {
      const tokensIdx = dist.indexOf('/synthetic/files/tokens.css');
      const webflowIdx = dist.indexOf('syntethictemplate.webflow.shared');
      return tokensIdx !== -1 && webflowIdx !== -1 && tokensIdx < webflowIdx;
    },
  },
  {
    name: '2. Zero referências a #7c3aed no dist',
    test: () => !dist.toLowerCase().includes('#7c3aed'),
  },
  {
    name: '3. Zero hex inline com cor de marca antiga (#58f27f bruto)',
    test: () => {
      // Aceita var(--lq-brand) mas não #58f27f nu em style=""
      const matches = dist.match(/style="[^"]*#58f27f[^"]*"/gi) || [];
      return matches.length === 0;
    },
  },
  {
    name: '4. Zero referências a sufixo "syntethic-webflow-template" no dist',
    test: () => !dist.includes('syntethic-webflow-template'),
  },
  {
    name: '5. --lq-brand definido no CSS (tokens presentes)',
    test: () => dist.includes('--lq-brand'),
  },
  {
    name: '6. --lq-portal-1, --lq-portal-2, --lq-portal-3 definidos',
    test: () =>
      dist.includes('--lq-portal-1') &&
      dist.includes('--lq-portal-2') &&
      dist.includes('--lq-portal-3'),
  },
  {
    name: '7. var(--lq-brand) presente nos inline styles (migração aplicada)',
    test: () => dist.includes('var(--lq-brand)'),
  },
];

let passed = 0;
let failed = 0;

console.log('\n🔍 WP1 Auditoria do dist/index.html\n' + '─'.repeat(50));

for (const check of checks) {
  const ok = check.test();
  const icon = ok ? '✅ PASS' : '❌ FAIL';
  console.log(`${icon}  ${check.name}`);
  if (ok) passed++; else failed++;
}

console.log('─'.repeat(50));
console.log(`\nResultado: ${passed}/${checks.length} PASS${failed > 0 ? ` | ${failed} FAIL` : ''}`);

if (failed > 0) process.exit(1);
