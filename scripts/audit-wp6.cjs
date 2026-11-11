/**
 * WP6 Auditoria — Portal 0, Simulador e SPARK (C1, C2, C6, C7)
 */

const fs = require('fs');
const path = require('path');

const dist = fs.readFileSync(path.resolve(__dirname, '../dist/index.html'), 'utf8');
const src = fs.readFileSync(path.resolve(__dirname, '../src/pages/index.astro'), 'utf8');

const checks = [
  {
    name: '1. As cinco missões do Portal 0 convertidas em Quest Cards (C6) com recompensa em XP',
    test: () =>
      dist.includes('class="quest_card"') &&
      dist.includes('0.1') &&
      dist.includes('0.2') &&
      dist.includes('0.3') &&
      dist.includes('0.4') &&
      dist.includes('0.5') &&
      dist.includes('+25 XP'),
  },
  {
    name: '2. Simulador de voz AIDA inclui Streak Chip (C7) com "Dia 3"',
    test: () => dist.includes('streak_chip') && dist.includes('Dia 3'),
  },
  {
    name: '3. Simulador de voz AIDA inclui Level Chip (C2) com "LV 0 · PRÓLOGO"',
    test: () => dist.includes('level_chip') && dist.includes('LV 0 · PRÓLOGO'),
  },
  {
    name: '4. Simulador de voz AIDA inclui XP Bar (C1) com preenchimento e valor em mono',
    test: () =>
      dist.includes('xp_bar-container') &&
      dist.includes('xp_bar-fill') &&
      dist.includes('XP 250 / 500'),
  },
  {
    name: '5. Rótulos técnicos do SPARK atualizados ("Ciclo SPARK", "MOTOR" expurgado)',
    test: () =>
      dist.includes('Ciclo SPARK') &&
      !dist.includes('SPARK // KINETIC FEEDBACK LOOP') &&
      !src.includes('>MOTOR</text>'),
  },
  {
    name: '6. Rótulo amigável de latência presente ("Resposta em menos de 1,2s")',
    test: () => dist.includes('Resposta em menos de 1,2s'),
  },
  {
    name: '7. CSS dos componentes C1, C2, C6, C7 presentes no código fonte',
    test: () =>
      src.includes('.xp_bar-container') &&
      src.includes('.level_chip') &&
      src.includes('.quest_card') &&
      src.includes('.streak_chip'),
  },
];

let passed = 0, failed = 0;
console.log('\n🔍 WP6 Auditoria\n' + '─'.repeat(50));
for (const check of checks) {
  const ok = check.test();
  console.log(`${ok ? '✅ PASS' : '❌ FAIL'}  ${check.name}`);
  if (ok) passed++; else failed++;
}
console.log('─'.repeat(50));
console.log(`\nResultado: ${passed}/${checks.length} PASS${failed > 0 ? ` | ${failed} FAIL` : ''}`);
if (failed > 0) process.exit(1);
