/**
 * WP4 Auditoria — Hero Gamificado & Componente C8 HUD Strip
 */

const fs = require('fs');
const path = require('path');

const dist = fs.readFileSync(path.resolve(__dirname, '../dist/index.html'), 'utf8');
const src = fs.readFileSync(path.resolve(__dirname, '../src/pages/index.astro'), 'utf8');

const checks = [
  {
    name: '1. Imagem do hero atualizada para portal_opening.jpg com loading eager',
    test: () => dist.includes('/synthetic/images/portal_opening.jpg') && dist.includes('loading="eager"'),
  },
  {
    name: '2. C8 HUD Strip presente no DOM compilado',
    test: () => dist.includes('class="hud_strip"') && dist.includes('hud_item') && dist.includes('hud_divider'),
  },
  {
    name: '3. As 3 metricas do hero no HUD Strip (15 vagas, 3x/sem, 30 dias) com brix-counter',
    test: () =>
      dist.includes('brix-counter="15"') &&
      dist.includes('brix-counter="3"') &&
      dist.includes('brix-counter="30"') &&
      dist.includes('Vagas Alpha') &&
      dist.includes('Garantia total'),
  },
  {
    name: '4. Overlays de gamificacao na cena de jogo presentes (PORTAL 0, ARENA ONLINE, TRIADE)',
    test: () =>
      dist.includes('PORTAL 0 · PRÓLOGO') &&
      dist.includes('ARENA ONLINE') &&
      dist.includes('TRÍADE:') &&
      dist.includes('MENTOR + IA + GAME') &&
      dist.includes('+500 XP'),
  },
  {
    name: '5. CSS da cena de jogo (.hero_game-scene) com gradiente escuro e brilho verde',
    test: () =>
      src.includes('.hero_game-scene') &&
      src.includes('box-shadow: 0 0 35px rgba(88, 242, 127') &&
      src.includes('linear-gradient(180deg'),
  },
  {
    name: '6. Responsividade do HUD Strip definida para telas pequenas (@media max-width: 767px)',
    test: () => src.includes('.hud_strip {') && src.includes('flex-direction: column !important;'),
  },
  {
    name: '7. CTAs primario e secundario mantidos com hierarquia WP2',
    test: () =>
      dist.includes('Descobrir Meu Nível no Quiz') &&
      dist.includes('Degustação: Entrar no Portal 0'),
  },
];

let passed = 0, failed = 0;
console.log('\n🔍 WP4 Auditoria\n' + '─'.repeat(50));
for (const check of checks) {
  const ok = check.test();
  console.log(`${ok ? '✅ PASS' : '❌ FAIL'}  ${check.name}`);
  if (ok) passed++; else failed++;
}
console.log('─'.repeat(50));
console.log(`\nResultado: ${passed}/${checks.length} PASS${failed > 0 ? ` | ${failed} FAIL` : ''}`);
if (failed > 0) process.exit(1);
