const fs = require('fs');

const file = 'C:/Users/Usuario/Downloads/assets/Home V2 - Syntethic - Webflow HTML Website Template.htm';
const html = fs.readFileSync(file, 'utf8');

const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
if (bodyMatch) {
  const body = bodyMatch[1];
  const splits = body.split(/(?=<section|<footer)/g);
  console.log('Splits count:', splits.length);
  splits.forEach((s, idx) => {
    const firstTag = (s.match(/<(section|footer)[^>]*class="([^"]*)"[^>]*>/i) || [])[0];
    const heading = (s.match(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/i) || [])[1];
    console.log(`\nPart #${idx + 1}: ${firstTag || s.slice(0, 60).replace(/\s+/g, ' ')}`);
    console.log(`Heading: ${heading ? heading.replace(/<[^>]+>/g, '').trim() : 'NONE'}`);
    console.log(`Length: ${s.length} chars`);
  });
}
