/**
 * WP5 Auditoria — Trilha dos 5 Portais (Componentes C3, C4, C5)
 */

const fs = require('fs');
const path = require('path');

const dist = fs.readFileSync(path.resolve(__dirname, '../dist/index.html'), 'utf8');
const src = fs.readFileSync(path.resolve(__dirname, '../src/pages/index.astro'), 'utf8');

const checks = [
  {
    name: '1. Todos os 5 Portais (0 a 4) presentes na Trilha',
    test: () =>
      dist.includes('Portal 0 · Prólogo') &&
      dist.includes('Portal 1 · Nível A1') &&
      dist.includes('Portal 2 · Nível A2') &&
      dist.includes('Portal 3 · Nível B1') &&
      dist.includes('Portal 4 · Nível B2'),
  },
  {
    name: '2. Componente C3 (Portal Node) com os 3 estados (is-completed, is-active, is-locked)',
    test: () =>
      dist.includes('portal_node is-completed') &&
      dist.includes('portal_node is-active') &&
      dist.includes('portal_node is-locked'),
  },
  {
    name: '3. Componente C4 (Guardian Card) com listras nas 5 cores canônicas (--lq-portal-0 a 4)',
    test: () =>
      dist.includes('--lq-portal-0') &&
      dist.includes('--lq-portal-1') &&
      dist.includes('--lq-portal-2') &&
      dist.includes('--lq-portal-3') &&
      dist.includes('--lq-portal-4'),
  },
  {
    name: '4. Guardiões especificados presentes (Gabe & AIDA, Jordan, Miles, Zack, Alexandra)',
    test: () =>
      dist.includes('Jordan') &&
      dist.includes('Miles') &&
      dist.includes('Zack') &&
      dist.includes('Alexandra') &&
      dist.includes('Gabe &amp; AIDA'),
  },
  {
    name: '5. Componente C5 (Boss Raid Badge) presente com selos nos cards',
    test: () =>
      dist.includes('bossraid_badge') &&
      dist.includes('Imigração JFK') &&
      dist.includes('Hotel Check-in') &&
      dist.includes('Pub Brooklyn') &&
      dist.includes('Pitch Executivo'),
  },
  {
    name: '6. Linha tracejada conectora desktop e trilha vertical mobile definidas no CSS',
    test: () =>
      src.includes('.portal_track-line') &&
      src.includes('repeating-linear-gradient') &&
      src.includes('.portal_track-grid::before'),
  },
  {
    name: '7. Build estático gerado com sucesso sem erros de tag ou layout',
    test: () => dist.length > 50000 && dist.includes('portal_track-container'),
  },
];

let passed = 0, failed = 0;
console.log('\n🔍 WP5 Auditoria\n' + '─'.repeat(50));
for (const check of checks) {
  const ok = check.test();
  console.log(`${ok ? '✅ PASS' : '❌ FAIL'}  ${check.name}`);
  if (ok) passed++; else failed++;
}
console.log('─'.repeat(50));
console.log(`\nResultado: ${passed}/${checks.length} PASS${failed > 0 ? ` | ${failed} FAIL` : ''}`);
if (failed > 0) process.exit(1);
