const fs = require('fs');

const file = 'C:/Users/Usuario/Downloads/assets/Home V2 - Syntethic - Webflow HTML Website Template.htm';
const html = fs.readFileSync(file, 'utf8');

// Extract head
const headMatch = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i);
if (headMatch) {
  console.log('--- HEAD SUMMARY ---');
  const links = [...headMatch[1].matchAll(/<link[^>]+>/gi)].map(m => m[0]);
  console.log('Links:', links);
  const styles = [...headMatch[1].matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map(m => m[0].length);
  console.log('Style tags lengths:', styles);
}

// Extract HTML attributes
const htmlTag = (html.match(/<html[^>]*>/i) || [])[0];
console.log('html tag:', htmlTag);

// Extract Body tag
const bodyTag = (html.match(/<body[^>]*>/i) || [])[0];
console.log('body tag:', bodyTag);
