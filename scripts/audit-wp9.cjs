/**
 * WP9 Auditoria — Acessibilidade, Movimento e Performance (Pacote Final)
 * Baseado no Briefing de Refinamento do Design System LexiQuest
 */

const fs = require('fs');
const path = require('path');

const distPath = path.resolve(__dirname, '../dist/index.html');
const srcPath = path.resolve(__dirname, '../src/pages/index.astro');

if (!fs.existsSync(distPath)) {
  console.error('❌ dist/index.html não encontrado. Execute npm run build primeiro.');
  process.exit(1);
}

const dist = fs.readFileSync(distPath, 'utf8');
const src = fs.readFileSync(srcPath, 'utf8');

const checks = [
  {
    name: '1. @media (prefers-reduced-motion: reduce) desligando animacoes e transicoes',
    test: () =>
      src.includes('@media (prefers-reduced-motion: reduce)') &&
      src.includes('animation: none !important') &&
      src.includes('.pulse-ring') &&
      src.includes('.pulse-dot') &&
      src.includes('.dash-pulse'),
  },
  {
    name: '2. Conteudo visivel por padrao (sem dependencia estrita de script de scroll)',
    test: () =>
      src.includes('[fade-in-200ms]') &&
      src.includes('opacity: 1 !important') &&
      src.includes('visibility: visible !important'),
  },
  {
    name: '3. 100% das imagens possuem alt descritivo e dimensoes explicitas (width e height)',
    test: () => {
      const imgRegex = /<img\s+([^>]+)>/g;
      let match;
      let total = 0;
      let valid = 0;
      while ((match = imgRegex.exec(dist)) !== null) {
        total++;
        const tag = match[0];
        const hasAlt = /alt=/.test(tag);
        const hasWidth = /width=/.test(tag);
        const hasHeight = /height=/.test(tag);
        if (hasAlt && hasWidth && hasHeight) {
          valid++;
        }
      }
      return total >= 25 && valid === total;
    },
  },
  {
    name: '4. Icones decorativos com alt="" e aria-hidden="true" (WCAG 1.1.1)',
    test: () =>
      dist.includes('modalities_card-icon') &&
      dist.includes('alt="" aria-hidden="true" class="modalities_card-icon"'),
  },
  {
    name: '5. Landmarks semanticos WCAG completos (header, main, nav, footer, skip-to-content)',
    test: () =>
      dist.includes('class="skip-to-content"') &&
      dist.includes('href="#main-content"') &&
      dist.includes('<header class="header_section" role="banner"') &&
      dist.includes('<main id="main-content"') &&
      dist.includes('<nav role="navigation" id="header-nav-menu" aria-label="Navegação principal"') &&
      dist.includes('<footer class="footer_section" role="contentinfo"'),
  },
  {
    name: '6. Hierarquia de titulos correta (1 unico H1; H2 por secao)',
    test: () => {
      const h1Matches = dist.match(/<h1[^>]*>/g) || [];
      const h2Matches = dist.match(/<h2[^>]*>/g) || [];
      return h1Matches.length === 1 && h2Matches.length >= 10;
    },
  },
  {
    name: '7. Acessibilidade por teclado no menu mobile (fechamento por tecla Escape)',
    test: () =>
      src.includes("e.key === 'Escape'") &&
      src.includes("navMenu.classList.contains('is-active')") &&
      dist.includes('aria-controls="header-nav-menu"'),
  },
  {
    name: '8. Foco visivel (WCAG 2.4.7) nos acordeões de FAQ e ciencia',
    test: () =>
      src.includes('.faq-accordion-summary:focus-visible') &&
      src.includes('.science_accordion-summary:focus-visible') &&
      src.includes('outline: 2px solid var(--lq-brand) !important'),
  },
  {
    name: '9. Preservacao estrita dos parametros da Turma Alpha e termos proibidos zerados',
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

console.log('\n🔍 LexiQuest Design System — Auditoria WP9 (Acessibilidade, Movimento e Performance)\n');
let passed = 0;

checks.forEach((c) => {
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
  console.log('🎉 Auditoria WP9 APROVADA com sucesso!\n');
  process.exit(0);
} else {
  console.log('⚠️  Algumas verificações falharam. Corrija antes de commitar.\n');
  process.exit(1);
}
