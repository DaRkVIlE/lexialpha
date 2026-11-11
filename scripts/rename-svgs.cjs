/**
 * WP1 Etapa 1.4 — Renomear SVGs com sufixo "syntethic-webflow-template"
 * 
 * Para cada arquivo que contém o sufixo, extraímos o nome descritivo
 * (ex: "message-icon") e renomeamos o arquivo físico. Depois, atualizamos
 * todas as referências no index.astro.
 */

const fs = require('fs');
const path = require('path');

const SVG_DIR = path.resolve(__dirname, '../public/synthetic/files');
const ASTRO_FILE = path.resolve(__dirname, '../src/pages/index.astro');
const SUFFIX = '-syntethic-webflow-template.svg';

// 1. Listar SVGs com o sufixo
const files = fs.readdirSync(SVG_DIR).filter(f => f.endsWith(SUFFIX));

if (files.length === 0) {
  console.log('✅ Nenhum SVG com sufixo encontrado. Já renomeados ou inexistentes.');
  process.exit(0);
}

// 2. Montar mapa: nome original → nome limpo
const renameMap = {};
for (const oldName of files) {
  // Extrai a parte descritiva: "6a0f6830cb723602b7a50e94_message-icon" → "message-icon"
  const withoutSuffix = oldName.replace(SUFFIX, ''); // ex: "6a0f6830cb723602b7a50e94_message-icon"
  const parts = withoutSuffix.split('_');
  // O hash é o primeiro segmento (hex 24 chars), o nome descritivo é o resto
  const descriptiveParts = parts.slice(1); // ["message-icon"]
  const newName = descriptiveParts.join('_') + '.svg'; // "message-icon.svg"

  renameMap[oldName] = newName;
}

console.log('\n📋 Mapa de renomeação:');
for (const [old, neo] of Object.entries(renameMap)) {
  console.log(`  ${old}\n  → ${neo}\n`);
}

// 3. Renomear arquivos físicos
let renamed = 0;
for (const [oldName, newName] of Object.entries(renameMap)) {
  const oldPath = path.join(SVG_DIR, oldName);
  const newPath = path.join(SVG_DIR, newName);
  if (fs.existsSync(oldPath)) {
    fs.renameSync(oldPath, newPath);
    console.log(`✅ Renomeado: ${oldName} → ${newName}`);
    renamed++;
  } else {
    console.warn(`⚠️  Não encontrado: ${oldPath}`);
  }
}

// 4. Atualizar referências no index.astro
let astro = fs.readFileSync(ASTRO_FILE, 'utf8');
let replacements = 0;

for (const [oldName, newName] of Object.entries(renameMap)) {
  // O src no HTML usa o path sem o diretório absoluto
  const oldSrc = `/synthetic/files/${oldName}`;
  const newSrc = `/synthetic/files/${newName}`;
  const regex = new RegExp(oldSrc.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
  const count = (astro.match(regex) || []).length;
  if (count > 0) {
    astro = astro.replace(regex, newSrc);
    console.log(`  🔄 ${count}x  ${oldSrc} → ${newSrc}`);
    replacements += count;
  }
}

fs.writeFileSync(ASTRO_FILE, astro, 'utf8');
console.log(`\n✅ ${renamed} arquivos renomeados, ${replacements} referências atualizadas no index.astro`);
