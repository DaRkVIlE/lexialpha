/**
 * WP1 Etapa 1.4b — Corrigir referências quebradas de SVGs
 * 
 * Os 6 SVGs abaixo existem no HTML mas não em disco.
 * Mapeamos cada um para o ícone existente semanticamente mais próximo,
 * ou para um ícone genérico se não houver equivalente.
 */

const fs = require('fs');
const path = require('path');

const ASTRO_FILE = path.resolve(__dirname, '../src/pages/index.astro');

// Mapeamento: src original (quebrado) → src correto (existente)
const fixMap = {
  // terminal → code (conceito próximo: linha de comando / programação)
  '/synthetic/files/6a14798f498c36fe9f60f6db_terminal-icon-syntethic-webflow-template.svg':
    '/synthetic/files/code-icon.svg',
  // search (hash diferente) → search já existente
  '/synthetic/files/6a14798f0962354c4146e5ca_search-icon-syntethic-webflow-template.svg':
    '/synthetic/files/search-icon.svg',
  // settings → branch (configuração de rotas/trilha)
  '/synthetic/files/6a14798fb12f458e390cbf17_settings-icon-syntethic-webflow-template.svg':
    '/synthetic/files/branch-icon.svg',
  // bell → message (notificações → mensagens)
  '/synthetic/files/6a14798fcf9d3e8e19c0b115_bell-icon-syntethic-webflow-template.svg':
    '/synthetic/files/message-icon.svg',
  // layers → brackets (camadas / estrutura)
  '/synthetic/files/6a1479901416bfb42ef0ce2a_layers-icon-syntethic-webflow-template.svg':
    '/synthetic/files/brackets-icon.svg',
  // user → users (singular → plural, mesmo conceito)
  '/synthetic/files/6a147990d0b04bc5f2ba7c65_user-icon-syntethic-webflow-template.svg':
    '/synthetic/files/users-icon.svg',
};

let astro = fs.readFileSync(ASTRO_FILE, 'utf8');
let total = 0;

for (const [oldSrc, newSrc] of Object.entries(fixMap)) {
  const escaped = oldSrc.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(escaped, 'g');
  const count = (astro.match(regex) || []).length;
  if (count > 0) {
    astro = astro.replace(regex, newSrc);
    console.log(`  🔄 ${count}x  ${oldSrc}\n       → ${newSrc}`);
    total += count;
  } else {
    console.log(`  ⚠️  Não encontrado: ${oldSrc}`);
  }
}

fs.writeFileSync(ASTRO_FILE, astro, 'utf8');
console.log(`\n✅ ${total} referências quebradas corrigidas.`);

// Verificação final
const remaining = (astro.match(/syntethic-webflow-template/g) || []).length;
console.log(`🔍 Referências restantes com 'syntethic-webflow-template': ${remaining}`);
