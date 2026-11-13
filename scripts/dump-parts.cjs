const fs = require('fs');
const path = require('path');

const file = 'C:/Users/Usuario/Downloads/assets/Home V2 - Syntethic - Webflow HTML Website Template.htm';
const html = fs.readFileSync(file, 'utf8');

const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
const body = bodyMatch[1];
const splits = body.split(/(?=<section|<footer)/g);

const outDir = 'landing/scripts/synthetic-parts';
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

splits.forEach((s, idx) => {
  fs.writeFileSync(path.join(outDir, `part-${idx}.html`), s, 'utf8');
});

console.log('Saved', splits.length, 'parts to', outDir);
