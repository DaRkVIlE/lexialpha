/**
 * Fase 0 Patch 3 — Telemetry card fixes (Portal 1-4)
 * Remove métricas fabricadas dos cards de telemetria de cada portal.
 */
import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const filePath = path.join(__dirname, '..', 'src', 'pages', 'index.astro');

let src = readFileSync(filePath, 'utf8');

// Inspect actual whitespace
const idx = src.indexOf('Retenção Ativa:');
if (idx === -1) {
  console.error('Retenção Ativa not found!');
  process.exit(1);
}

// Get the surrounding 300 chars to see exact whitespace
const ctx = src.slice(idx - 30, idx + 300);
console.log('=== Context (JSON) ===');
console.log(JSON.stringify(ctx));
console.log('======================\n');

// Use regex with \s+ to match any whitespace between tags
// Match all 4 portals at once
let changed = 0;

// Replace "Retenção Ativa:" + value with "Nível:" + label
src = src.replace(/<span>Retenção Ativa:<\/span>(\s*)<span style="color: (#58f27f);">45% &rarr; 60%<\/span>/g, 
  '<span>Nível:</span>$1<span style="color: $2;">A1 · Iniciante</span>');

src = src.replace(/<span>Retenção Ativa:<\/span>(\s*)<span style="color: (#38bdf8);">60% &rarr; 75%<\/span>/g,
  '<span>Nível:</span>$1<span style="color: $2;">A2 · Básico</span>');

src = src.replace(/<span>Retenção Ativa:<\/span>(\s*)<span style="color: (#fbbf24);">75% &rarr; 88%<\/span>/g,
  '<span>Nível:</span>$1<span style="color: $2;">B1 · Intermediário</span>');

src = src.replace(/<span>Retenção Ativa:<\/span>(\s*)<span style="color: (#c084fc);">92% &rarr; 98%<\/span>/g,
  '<span>Nível:</span>$1<span style="color: $2;">B2 · Avançado</span>');

// Replace Latência Média with Foco
src = src.replace(/<span>Latência Média:<\/span>(\s*)<span style="color: (#58f27f);">2\.2s<\/span>/g,
  '<span>Foco:</span>$1<span style="color: $2;">Desbloqueio Oral</span>');

src = src.replace(/<span>Latência Média:<\/span>(\s*)<span style="color: (#38bdf8);">1\.8s<\/span>/g,
  '<span>Foco:</span>$1<span style="color: $2;">Conversação Cotidiana</span>');

src = src.replace(/<span>Latência Média:<\/span>(\s*)<span style="color: (#fbbf24);">1\.1s<\/span>/g,
  '<span>Foco:</span>$1<span style="color: $2;">Argumentação Espontânea</span>');

// Portal 4 latency had different format in original: <0.8s (Fluente)
src = src.replace(/<span>Latência Média:<\/span>(\s*)<span style="color: (#c084fc);">&lt;0\.8s \(Fluente\)<\/span>/g,
  '<span>Foco:</span>$1<span style="color: $2;">Precisão Executiva</span>');

// Also try without HTML entity
src = src.replace(/<span>Latência Média:<\/span>(\s*)<span style="color: (#c084fc);">(<|&lt;)0\.8s \(Fluente\)<\/span>/g,
  '<span>Foco:</span>$1<span style="color: $2;">Precisão Executiva</span>');

// Verify remaining occurrences
const remaining = (src.match(/Retenção Ativa:|Latência Média:/g) || []).length;
console.log(`Remaining telemetry metrics: ${remaining}`);

writeFileSync(filePath, src, 'utf8');
console.log('Done. File saved.');
