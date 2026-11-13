const fs = require('fs');

const file = 'C:/Users/Usuario/Downloads/assets/Home V2 - Syntethic - Webflow HTML Website Template.htm';
const html = fs.readFileSync(file, 'utf8');

const scriptMatches = [...html.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/gi)];
scriptMatches.forEach((m, idx) => {
  console.log(`\n================ SCRIPT #${idx + 1} (${m[1].length} chars) ================`);
  // print first 400 chars and any gsap mentions
  console.log(m[1].slice(0, 300).replace(/\s+/g, ' '));
  const gsapMentions = m[1].match(/gsap\.[a-zA-Z0-9_]+|[A-Z][a-zA-Z0-9]+Animation/g);
  if (gsapMentions) {
    console.log('GSAP calls:', [...new Set(gsapMentions)]);
  }
});
