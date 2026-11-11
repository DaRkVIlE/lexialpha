/**
 * WP3 Etapa 3.1 — Elevar font-size 10px/11px → 12px nos style="" inline
 * Exceções: elementos de SVG (font-size em SVG não impacta acessibilidade de texto)
 */

const fs = require('fs');
const path = require('path');

const ASTRO_FILE = path.resolve(__dirname, '../src/pages/index.astro');
let src = fs.readFileSync(ASTRO_FILE, 'utf8');

// Substituir font-size: 10px e font-size: 11px dentro de style="..."
// Preserva SVG: <text>, <tspan> — não tocamos atributos dentro de tags SVG
let count10 = 0, count11 = 0;

// Substitui apenas dentro de style="..." (não em <style> global)
// Estratégia: processar linha a linha, ignorar linhas de SVG text/tspan/svg
const lines = src.split('\n');
const result = lines.map(line => {
  // Pular linhas com elementos SVG de texto
  if (/<(text|tspan|svg)\b/.test(line)) return line;

  const before = line;
  line = line.replace(/font-size:\s*10px/g, () => { count10++; return 'font-size: 12px'; });
  line = line.replace(/font-size:\s*11px/g, () => { count11++; return 'font-size: 12px'; });
  return line;
});

src = result.join('\n');
fs.writeFileSync(ASTRO_FILE, src, 'utf8');

console.log(`✅ font-size: 10px → 12px: ${count10} substituições`);
console.log(`✅ font-size: 11px → 12px: ${count11} substituições`);
console.log(`📊 Total: ${count10 + count11} elevações de tamanho`);

// Verificação residual
const remaining = (src.match(/font-size:\s*(10|11)px/g) || []).length;
console.log(`🔍 Residual (10px/11px) fora de SVG: ${remaining}`);
