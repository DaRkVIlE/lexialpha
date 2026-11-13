const fs = require('fs');

const file = 'C:/Users/Usuario/Downloads/assets/Home V2 - Syntethic - Webflow HTML Website Template.htm';
const html = fs.readFileSync(file, 'utf8');

const scriptMatches = [...html.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/gi)];
const script6 = scriptMatches[5][1];

console.log('Script 6 full content:\n', script6);
