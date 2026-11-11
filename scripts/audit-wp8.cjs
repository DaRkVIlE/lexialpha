/**
 * WP8 Auditoria — Redução de Densidade da Página, Ciência e Layout Compacto
 * Baseado no Briefing de Refinamento do Design System LexiQuest
 */

const fs = require('fs');
const path = require('path');

const distPath = path.resolve(__dirname, '../dist/index.html');
const srcPath = path.resolve(__dirname, '../src/pages/index.astro');
const tokensPath = path.resolve(__dirname, '../src/styles/tokens.css');

if (!fs.existsSync(distPath)) {
  console.error('❌ dist/index.html não encontrado. Execute npm run build primeiro.');
  process.exit(1);
}

const dist = fs.readFileSync(distPath, 'utf8');
const src = fs.readFileSync(srcPath, 'utf8');
const tokens = fs.readFileSync(tokensPath, 'utf8');

const checks = [
  {
    name: '1. Bloco de pesquisa reduzido a 3 cards essenciais em grid sem marquee',
    test: () =>
      dist.includes('class="science_grid"') &&
      dist.includes('Dra. Merrill Swain') &&
      dist.includes('Dr. Stephen Krashen') &&
      dist.includes('Dr. Michael Long') &&
      !dist.includes('class="stories_marquee"'),
  },
  {
    name: '2. Acordeão de aprofundamento acadêmico com ZPD, BICS vs CALP, Ellis e SRS',
    test: () =>
      dist.includes('class="science_accordion"') &&
      dist.includes('NICK ELLIS') &&
      dist.includes('HERMANN EBBINGHAUS') &&
      dist.includes('LEV VYGOTSKY') &&
      dist.includes('ZPD') &&
      dist.includes('JIM CUMMINS') &&
      dist.includes('BICS VS CALP'),
  },
  {
    name: '3. Redução de jargão SLA no texto principal e link "Ver fundamentação científica"',
    test: () =>
      !dist.includes('córtex pré-frontal') &&
      dist.includes('Sobrecarga mental, hesitação e travamento') &&
      dist.includes('href="#pesquisa"') &&
      dist.includes('Ver fundamentação científica'),
  },
  {
    name: '4. Bloco de pesquisa (#pesquisa) posicionado após o preço e a oferta (#oferta)',
    test: () => {
      const idxOferta = dist.indexOf('id="oferta"');
      const idxPesquisa = dist.indexOf('id="pesquisa"');
      return idxOferta !== -1 && idxPesquisa !== -1 && idxOferta < idxPesquisa;
    },
  },
  {
    name: '5. Agrupamento de Ecossistema e Rotina Semanal (#sistema) sem duplicação na oferta',
    test: () =>
      dist.includes('PEÇA 1 · DE SEGUNDA A SEXTA · 15 MIN') &&
      dist.includes('PEÇA 2 · 3X POR SEMANA · 60 MIN') &&
      dist.includes('PEÇA 3 · CONTÍNUO & FIM DE SEMANA') &&
      dist.includes('O Ecossistema & Rotina Semanal') &&
      !dist.includes('Como funciona sua semana na Turma Alpha'),
  },
  {
    name: '6. Tokens de espaçamento vertical compactados (-30% densidade)',
    test: () =>
      tokens.includes('--section-spacing--spacing-padding-large: 3.5rem;') &&
      tokens.includes('--spacings--spacing-2xlarge: 2.25rem;') &&
      src.includes('padding-top: 52px !important') &&
      src.includes('padding-bottom: 52px !important'),
  },
  {
    name: '7. Preservação estrita dos parâmetros da Turma Alpha e termos proibidos zerados',
    test: () => {
      const hasPreco = dist.includes('R$ 197') && dist.includes('R$ 591 no total');
      const hasVagas = dist.includes('15 vagas') || dist.includes('15 Vagas') || dist.includes('15 VAGAS');
      const hasData = dist.includes('01/12/2026') || dist.includes('01 de Dezembro de 2026');
      const hasGarantia = dist.includes('30 dias') || dist.includes('30 Dias');
      const noForbidden =
        !/\bMANA\b/.test(dist) &&
        !dist.includes("Gabe's English") &&
        !dist.includes('R$ 497');
      return hasPreco && hasVagas && hasData && hasGarantia && noForbidden;
    },
  },
];

console.log('\n🔍 LexiQuest Design System — Auditoria WP8 (Densidade da Página & Ciência)\n');
let passed = 0;

checks.forEach((c, idx) => {
  try {
    const ok = c.test();
    if (ok) {
      console.log(`  ✅ [PASS] ${c.name}`);
      passed++;
    } else {
      console.log(`  ❌ [FAIL] ${c.name}`);
    }
  } catch (err) {
    console.log(`  💥 [ERROR] ${c.name}: ${err.message}`);
  }
});

console.log(`\nResultado: ${passed}/${checks.length} verificações passaram.`);
if (passed === checks.length) {
  console.log('🎉 Auditoria WP8 APROVADA com sucesso!\n');
  process.exit(0);
} else {
  console.log('⚠️  Algumas verificações falharam. Corrija antes de commitar.\n');
  process.exit(1);
}
