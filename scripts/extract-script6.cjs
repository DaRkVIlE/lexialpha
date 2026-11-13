const fs = require('fs');

const file = 'C:/Users/Usuario/Downloads/assets/Home V2 - Syntethic - Webflow HTML Website Template.htm';
const html = fs.readFileSync(file, 'utf8');

const scriptMatches = [...html.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/gi)];
const script6 = scriptMatches[5][1];

fs.writeFileSync('landing/scripts/original-script6.js', script6, 'utf8');
console.log('Saved original script6 (', script6.length, 'bytes)');
