const fs = require('fs');

const file = 'C:/Users/Usuario/Downloads/assets/Home V2 - Syntethic - Webflow HTML Website Template.htm';
const html = fs.readFileSync(file, 'utf8');

// Print all inline scripts
const scriptMatches = [...html.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/gi)];
scriptMatches.forEach((m, i) => {
  console.log(`\n--- INLINE SCRIPT #${i+1} ---`);
  console.log(m[1].slice(0, 500));
});
