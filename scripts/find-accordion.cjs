const fs = require('fs');
const file = 'C:/Users/Usuario/Downloads/assets/Home V2 - Syntethic - Webflow HTML Website Template.htm';
const html = fs.readFileSync(file, 'utf8');

const matches = html.match(/accordion[a-zA-Z0-9_-]*/gi) || [];
console.log('Accordion matches:', [...new Set(matches)]);
