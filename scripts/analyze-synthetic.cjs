const fs = require('fs');

const file = 'C:/Users/Usuario/Downloads/assets/Home V2 - Syntethic - Webflow HTML Website Template.htm';
const html = fs.readFileSync(file, 'utf8');

// Match all sections
const secMatches = [...html.matchAll(/<(section|footer|header)[^>]*class="([^"]*)"[^>]*>([\s\S]*?)<\/\1>/gi)];

console.log('Total major tags:', secMatches.length);
secMatches.forEach((m, idx) => {
  const tag = m[1];
  const cls = m[2];
  const inner = m[3];
  
  // Extract headings inside
  const headings = [...inner.matchAll(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/gi)].map(h => h[1].replace(/<[^>]+>/g, '').trim().replace(/\s+/g, ' '));
  console.log(`\n=== SECTION #${idx + 1}: <${tag} class="${cls}"> ===`);
  console.log('Headings:', headings);
});
