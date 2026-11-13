/**
 * LexiQuest Fase 0 — Patch 2: Telemetry cards dos Portais
 * Remove métricas fabricadas (Retenção Ativa %, Latência Média em segundos)
 * dos 4 cards de portal, substituindo por labels descritivos sem números inventados.
 */

import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const filePath = path.join(__dirname, '..', 'src', 'pages', 'index.astro');

let src = readFileSync(filePath, 'utf8');

// Padrão regex para o bloco de telemetria de cada portal
// Captura os 2 rows do div e substitui os valores
// Padrão: Retenção Ativa: XX% → ZZ% e Latência Média: X.Xs

const telemetryPattern = /(<span>Retenção Ativa:<\/span>\s*<\/div>\s*<div style="display: flex; justify-content: space-between; color: #7f8a93;">\s*<span>Retenção Ativa:<\/span>\s*<\/div>)/;

// Mais simples — substituir cada valor de Retenção Ativa e Latência nos portais
// Portal 1: 45% → 60% / 2.2s
// Portal 2: 60% → 75% / 1.8s
// Portal 3: 75% → 88% / 1.1s  
// Portal 4: 92% → 98% / <0.8s (já estava no C11 mas whitespace diferente)

const replacements = [
  // Portal 1 metrics
  {
    from: '<span>Retenção Ativa:</span>\n                   <span style="color: #58f27f;">45% &rarr; 60%</span>',
    to: '<span>Nível:</span>\n                   <span style="color: #58f27f;">A1 · Iniciante</span>',
    desc: 'Portal 1 Retenção → Nível'
  },
  {
    from: '<span>Latência Média:</span>\n                   <span style="color: #58f27f;">2.2s</span>',
    to: '<span>Foco:</span>\n                   <span style="color: #58f27f;">Desbloqueio Oral</span>',
    desc: 'Portal 1 Latência → Foco'
  },
  // Portal 2 metrics
  {
    from: '<span>Retenção Ativa:</span>\n                   <span style="color: #38bdf8;">60% &rarr; 75%</span>',
    to: '<span>Nível:</span>\n                   <span style="color: #38bdf8;">A2 · Básico</span>',
    desc: 'Portal 2 Retenção → Nível'
  },
  {
    from: '<span>Latência Média:</span>\n                   <span style="color: #38bdf8;">1.8s</span>',
    to: '<span>Foco:</span>\n                   <span style="color: #38bdf8;">Conversação Cotidiana</span>',
    desc: 'Portal 2 Latência → Foco'
  },
  // Portal 3 metrics
  {
    from: '<span>Retenção Ativa:</span>\n                   <span style="color: #fbbf24;">75% &rarr; 88%</span>',
    to: '<span>Nível:</span>\n                   <span style="color: #fbbf24;">B1 · Intermediário</span>',
    desc: 'Portal 3 Retenção → Nível'
  },
  {
    from: '<span>Latência Média:</span>\n                   <span style="color: #fbbf24;">1.1s</span>',
    to: '<span>Foco:</span>\n                   <span style="color: #fbbf24;">Argumentação Espontânea</span>',
    desc: 'Portal 3 Latência → Foco'
  },
  // Portal 4 metrics — whitespace com espaços (não tabs)
  {
    from: '<span>Retenção Ativa:</span>\n                   <span style="color: #c084fc;">92% &rarr; 98%</span>',
    to: '<span>Nível:</span>\n                   <span style="color: #c084fc;">B2 · Avançado</span>',
    desc: 'Portal 4 Retenção → Nível'
  },
  {
    from: '<span>Latência Média:</span>\n                   <span style="color: #c084fc;"><0.8s (Fluente)</span>',
    to: '<span>Foco:</span>\n                   <span style="color: #c084fc;">Precisão Executiva</span>',
    desc: 'Portal 4 Latência → Foco'
  },
];

let applied = 0;
let notFound = 0;

for (const r of replacements) {
  if (src.includes(r.from)) {
    src = src.replaceAll(r.from, r.to);
    console.log(`✅ ${r.desc}`);
    applied++;
  } else {
    // Try with \r\n
    const fromCRLF = r.from.replace(/\n/g, '\r\n');
    if (src.includes(fromCRLF)) {
      src = src.replaceAll(fromCRLF, r.to);
      console.log(`✅ ${r.desc} (CRLF)`);
      applied++;
    } else {
      console.log(`⚠️  NOT_FOUND: ${r.desc}`);
      notFound++;
    }
  }
}

writeFileSync(filePath, src, 'utf8');
console.log(`\nTotal: ${applied} aplicados, ${notFound} não encontrados`);
