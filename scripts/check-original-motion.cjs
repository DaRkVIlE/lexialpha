const fs = require('fs');

const file = 'C:/Users/Usuario/Downloads/assets/Home V2 - Syntethic - Webflow HTML Website Template.htm';
const html = fs.readFileSync(file, 'utf8');

// Find all data-wf or animation attributes
const attrs = new Set();
const re = /\s([a-zA-Z0-9_-]+(?:animation|fade-in|slide|hover|dropdown|brix-|data-wf-)[a-zA-Z0-9_-]*)(?:="([^"]*)")?/gi;
let m;
while ((m = re.exec(html)) !== null) {
  attrs.add(m[1] + (m[2] ? '="' + m[2] + '"' : ''));
}

console.log('Detected animation/interaction attributes in Synthetic:');
attrs.forEach(a => console.log(' - ' + a));
