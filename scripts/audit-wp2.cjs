/**
 * WP2 Auditoria — Botões, Links e Foco
 */

const fs = require('fs');
const path = require('path');

const dist = fs.readFileSync(path.resolve(__dirname, '../dist/index.html'), 'utf8');
const src  = fs.readFileSync(path.resolve(__dirname, '../src/pages/index.astro'), 'utf8');

const checks = [
  {
    name: '1. min-height: 48px definido para .button',
    test: () => src.includes('min-height: 48px'),
  },
  {
    name: '2. border-radius: var(--lq-radius-md) nos botões',
    test: () => src.includes('border-radius: var(--lq-radius-md)'),
  },
  {
    name: '3. .button.is-primary usa var(--lq-brand) como background',
    test: () => src.includes('background-color: var(--lq-brand) !important'),
  },
  {
    name: '4. .button.is-secondary com border var(--lq-border)',
    test: () => src.includes('border: 1px solid var(--lq-border)'),
  },
  {
    name: '5. :focus-visible com outline var(--lq-brand) presente',
    test: () => src.includes('outline: 2px solid var(--lq-brand)'),
  },
  {
    name: '6. #0b0d0e removido do CSS de botões (apenas SVG inline OK)',
    test: () => {
      // Aceitável em SVG inline, mas não em style="" de botões
      const buttonColorMatch = src.match(/\.button[^{]*{[^}]*color:\s*#0b0d0e/g) || [];
      return buttonColorMatch.length === 0;
    },
  },
  {
    name: '7. Build verde — dist/index.html existe e tem conteúdo',
    test: () => dist.length > 50000,
  },
];

let passed = 0, failed = 0;
console.log('\n🔍 WP2 Auditoria\n' + '─'.repeat(50));
for (const check of checks) {
  const ok = check.test();
  console.log(`${ok ? '✅ PASS' : '❌ FAIL'}  ${check.name}`);
  if (ok) passed++; else failed++;
}
console.log('─'.repeat(50));
console.log(`\nResultado: ${passed}/${checks.length} PASS${failed > 0 ? ` | ${failed} FAIL` : ''}`);
if (failed > 0) process.exit(1);
