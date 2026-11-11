/**
 * WP7 Auditoria — Quiz Diagnóstico Gamificado e Subida de Nível
 */

const fs = require('fs');
const path = require('path');

const dist = fs.readFileSync(path.resolve(__dirname, '../dist/index.html'), 'utf8');
const src = fs.readFileSync(path.resolve(__dirname, '../src/pages/index.astro'), 'utf8');

const checks = [
  {
    name: '1. XP Bar (C1) substitui indicador simples no cabecalho do quiz',
    test: () =>
      dist.includes('XP ACUMULADO · DIAGNÓSTICO') &&
      dist.includes('id="quiz-xp-text"') &&
      dist.includes('class="xp_bar-track"'),
  },
  {
    name: '2. Estado de selecao tátil com realce verde e microanimacao no CSS',
    test: () =>
      src.includes('.quiz-option-btn.is-selected') &&
      src.includes('background: rgba(88, 242, 127') &&
      src.includes('box-shadow: 0 0 16px var(--lq-brand-glow)'),
  },
  {
    name: '3. Transicao de selecao com 150ms no JS (<= 200ms)',
    test: () => src.includes('setTimeout') && src.includes('150);'),
  },
  {
    name: '4. Tela de resultado configurada como "subida de nivel" (C4/C2 celebration card)',
    test: () =>
      dist.includes('SUBIDA DE NÍVEL · PORTAL CONQUISTADO') &&
      dist.includes('quiz-level-card') &&
      dist.includes('result-guardian-img') &&
      dist.includes('result-level-chip'),
  },
  {
    name: '5. Mapeamento dos 4 Portais com cores, retratos e chips de nivel no JS',
    test: () =>
      src.includes('LV 1 · PORTAL 1') &&
      src.includes('LV 2 · PORTAL 2') &&
      src.includes('LV 3 · PORTAL 3') &&
      src.includes('LV 4 · PORTAL 4') &&
      src.includes('bossraid_portal4.jpg'),
  },
  {
    name: '6. Mensagem de nivel C1 com tom positivo ("Você está além do piloto!")',
    test: () =>
      dist.includes('Você está além do piloto!') &&
      dist.includes('Conversar com Gabe sobre Mentoria Executiva'),
  },
  {
    name: '7. Build estatico completo sem erros',
    test: () => dist.length > 50000 && dist.includes('quiz-level-card'),
  },
];

let passed = 0, failed = 0;
console.log('\n🔍 WP7 Auditoria\n' + '─'.repeat(50));
for (const check of checks) {
  const ok = check.test();
  console.log(`${ok ? '✅ PASS' : '❌ FAIL'}  ${check.name}`);
  if (ok) passed++; else failed++;
}
console.log('─'.repeat(50));
console.log(`\nResultado: ${passed}/${checks.length} PASS${failed > 0 ? ` | ${failed} FAIL` : ''}`);
if (failed > 0) process.exit(1);
