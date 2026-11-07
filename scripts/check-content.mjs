/**
 * LexiQuest — Build Content Verification Script
 * 
 * Falha em CI/produção se encontrar strings proibidas no HTML final.
 * Em modo preview (NODE_ENV != 'production'), apenas avisa.
 * 
 * Uso:
 *   node scripts/check-content.mjs              → modo preview (warn)
 *   NODE_ENV=production node scripts/check-content.mjs → modo produção (fail)
 * 
 * Integração no package.json:
 *   "check:content": "node scripts/check-content.mjs",
 *   "build:prod": "npm run build && NODE_ENV=production node scripts/check-content.mjs"
 */

import { readFileSync, readdirSync, statSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const IS_PROD = process.env.NODE_ENV === 'production';
const DIST_DIR = path.join(__dirname, '..', 'dist');
const SRC_DIR  = path.join(__dirname, '..', 'src');

// ─────────────────────────────────────────────────────────────────────────────
// Padrões PROIBIDOS em produção (causar build failure)
// ─────────────────────────────────────────────────────────────────────────────
const FORBIDDEN = [
  {
    pattern: /\[CONFIRMAR/g,
    description: 'Marcador [CONFIRMAR] encontrado — dados pendentes de confirmação',
    example: '[CONFIRMAR: razão social]',
  },
  {
    pattern: /Pergunta aqui\.\.\./g,
    description: 'Placeholder "Pergunta aqui..." encontrado',
    example: 'Pergunta aqui...',
  },
  {
    pattern: /Plano personalizado aqui\.\.\./g,
    description: 'Placeholder "Plano personalizado aqui..." encontrado',
    example: 'Plano personalizado aqui...',
  },
  {
    // href="#" em elementos <a> que são CTAs (não âncoras de navegação interna sem destino)
    // Detecta href="#" que NÃO é seguido por uma âncora de seção (como #quiz, #faq, etc.)
    pattern: /href="#"(?!\w)/g,
    description: 'href="#" encontrado em CTA — deve ser corrigido para destino real',
    example: '<a href="#">',
  },
  {
    pattern: /placeholder="Ex: Gabriel Henrique"/g,
    description: 'Placeholder com nome real do Gabe encontrado',
    example: 'placeholder="Ex: Gabriel Henrique"',
  },
  {
    pattern: /placeholder="Ex: gabriel@email\.com"/g,
    description: 'Placeholder com e-mail de exemplo do Gabe encontrado',
    example: 'placeholder="Ex: gabriel@email.com"',
  },
  {
    pattern: /placeholder="gabriel@email\.com"/g,
    description: 'Placeholder com e-mail do Gabe encontrado',
    example: 'placeholder="gabriel@email.com"',
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Padrões de ALERTA (avisar, não falhar)
// ─────────────────────────────────────────────────────────────────────────────
const WARNINGS = [
  {
    pattern: /De R\$\s*397/g,
    description: 'Preço riscado "De R$ 397" encontrado — verificar se foi removido',
  },
  {
    pattern: /Garantia Blindada/gi,
    description: '"Garantia Blindada" — deve ser "Garantia Incondicional"',
  },
  {
    pattern: /voz ultrarrealista/gi,
    description: 'Claim "voz ultrarrealista" não verificável encontrado',
  },
  {
    pattern: /Oxford.*Cambridge.*MIT|Cambridge.*MIT.*Oxford/gi,
    description: 'Referência a Oxford/Cambridge/MIT no Moodle sem contexto adequado',
  },
  {
    pattern: /landing-pi-jade-44\.vercel\.app/g,
    description: 'URL do Vercel antigo encontrado — atualizar para lexilanding.vercel.app',
  },
  {
    pattern: /Acesso Imediato/gi,
    description: '"Acesso Imediato" contradiz o fluxo de aprovação manual',
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Coleta arquivos para verificar
// ─────────────────────────────────────────────────────────────────────────────
function collectFiles(dir, ext = ['.html', '.astro', '.js', '.jsx', '.ts', '.tsx']) {
  const results = [];
  if (!statSync(dir, { throwIfNoEntry: false })) return results;
  
  function walk(d) {
    for (const entry of readdirSync(d, { withFileTypes: true })) {
      if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
      const full = path.join(d, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (ext.some(e => entry.name.endsWith(e))) results.push(full);
    }
  }
  walk(dir);
  return results;
}

// ─────────────────────────────────────────────────────────────────────────────
// Main
// ─────────────────────────────────────────────────────────────────────────────
const mode = IS_PROD ? '🚨 PRODUÇÃO' : '⚠️  PREVIEW';
console.log(`\nLexiQuest Content Check — Modo: ${mode}\n${'─'.repeat(60)}`);

// In production, check dist/. In preview, check src/
const checkDir = IS_PROD && statSync(DIST_DIR, { throwIfNoEntry: false }) ? DIST_DIR : SRC_DIR;
console.log(`Verificando: ${checkDir}\n`);

const files = collectFiles(checkDir);
let errors = [];
let warns  = [];

for (const file of files) {
  let content;
  try { content = readFileSync(file, 'utf8'); }
  catch { continue; }
  
  const relPath = path.relative(path.join(__dirname, '..'), file);
  
  for (const { pattern, description, example } of FORBIDDEN) {
    const matches = content.match(pattern) || [];
    if (matches.length > 0) {
      errors.push({ file: relPath, description, count: matches.length });
    }
  }
  
  for (const { pattern, description } of WARNINGS) {
    const matches = content.match(pattern) || [];
    if (matches.length > 0) {
      warns.push({ file: relPath, description, count: matches.length });
    }
  }
}

// Report warnings
if (warns.length > 0) {
  console.log(`⚠️  ALERTAS (${warns.length}):`);
  for (const w of warns) {
    console.log(`   ${w.count}x — ${w.description}`);
    console.log(`          em: ${w.file}`);
  }
  console.log('');
}

// Report errors
if (errors.length > 0) {
  console.log(`❌ ERROS (${errors.length}):`);
  for (const e of errors) {
    console.log(`   ${e.count}x — ${e.description}`);
    console.log(`          em: ${e.file}`);
  }
  console.log('');
  
  if (IS_PROD) {
    console.error(`\n🛑 Build BLOQUEADO: ${errors.length} erro(s) crítico(s) encontrado(s).`);
    console.error('   Resolva todos os [CONFIRMAR] e placeholders antes de publicar em produção.\n');
    process.exit(1);
  } else {
    console.warn(`\n⚠️  ${errors.length} erro(s) seriam bloqueados em produção (NODE_ENV=production).`);
    console.warn('   Em preview, a verificação apenas alerta.\n');
  }
} else {
  console.log(`✅ Nenhum erro crítico encontrado.\n`);
}

console.log(`Resumo: ${files.length} arquivo(s) verificado(s) | ${errors.length} erro(s) | ${warns.length} alerta(s)\n`);
