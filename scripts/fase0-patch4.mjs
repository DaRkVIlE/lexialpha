/**
 * Fase 0 Patch 4 — Telemetry card fixes para os 2 portais restantes
 */
import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const filePath = path.join(__dirname, '..', 'src', 'pages', 'index.astro');

let src = readFileSync(filePath, 'utf8');

// Find exact context of remaining instances
const retMatches = [...src.matchAll(/Reten[^\n<]+?<\/span>[\s\S]{1,200}/g)];
retMatches.forEach((m, i) => {
  if (m[0].includes('Ativa')) {
    console.log(`Match ${i}:`, JSON.stringify(m[0].slice(0, 180)));
  }
});

const latMatches = [...src.matchAll(/Lat[^\n<]+?<\/span>[\s\S]{1,200}/g)];
latMatches.forEach((m, i) => {
  if (m[0].includes('Média')) {
    console.log(`Lat Match ${i}:`, JSON.stringify(m[0].slice(0, 180)));
  }
});

// Replace remaining Retenção Ativa with any color and value
src = src.replace(
  /<span>Retenção Ativa:<\/span>(\s*)<span style="color: (#[0-9a-f]+);">[^<]+<\/span>/g,
  (match, ws, color) => {
    console.log('Replacing Retenção:', JSON.stringify(match.slice(0, 80)));
    // Map colors to portal labels
    const labels = {
      '#58f27f': 'A1 · Iniciante',
      '#38bdf8': 'A2 · Básico',
      '#fbbf24': 'B1 · Intermediário',
      '#818cf8': 'B1 · Intermediário',
      '#c084fc': 'B2 · Avançado',
    };
    const label = labels[color] || 'Intermediário';
    return `<span>Nível:</span>${ws}<span style="color: ${color};">${label}</span>`;
  }
);

// Replace remaining Latência Média with any color and value
src = src.replace(
  /<span>Latência Média:<\/span>(\s*)<span style="color: (#[0-9a-f]+);">[^<]+<\/span>/g,
  (match, ws, color) => {
    console.log('Replacing Latência:', JSON.stringify(match.slice(0, 80)));
    const labels = {
      '#58f27f': 'Desbloqueio Oral',
      '#38bdf8': 'Conversação Cotidiana',
      '#fbbf24': 'Argumentação Espontânea',
      '#818cf8': 'Argumentação Espontânea',
      '#c084fc': 'Precisão Executiva',
    };
    const label = labels[color] || 'Fala Ativa';
    return `<span>Foco:</span>${ws}<span style="color: ${color};">${label}</span>`;
  }
);

const remaining_ret = (src.match(/Retenção Ativa:/g) || []).length;
const remaining_lat = (src.match(/Latência Média:/g) || []).length;
console.log(`\nRemaining — Retenção Ativa: ${remaining_ret}, Latência Média: ${remaining_lat}`);

writeFileSync(filePath, src, 'utf8');
console.log('Done.');
