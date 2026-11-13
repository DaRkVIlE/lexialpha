const fs = require('fs');
const css = fs.readFileSync('landing/public/synthetic/files/syntethictemplate.webflow.shared.fe2de660f.css', 'utf8');

const matches = [...css.matchAll(/\.accordion[^{]*\{[^}]*\}/gi)].map(m => m[0]);
console.log('Accordion CSS rules:');
matches.forEach(m => console.log(m));
