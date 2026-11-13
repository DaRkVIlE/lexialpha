const fs = require('fs');
const html = fs.readFileSync('landing/scripts/turma-alpha-clean.html', 'utf8');

// Print sections by finding <section...
const sections = html.split('<section');
sections.forEach((sec, idx) => {
  if (idx === 0) return;
  const headingMatch = sec.match(/<h[1-4][^>]*>([\s\S]*?)<\/h[1-4]>/i);
  const heading = headingMatch ? headingMatch[1].replace(/<[^>]+>/g, '').trim() : 'No heading';
  console.log(`\n--- Section #${idx}: ${heading} ---`);
  // print first 250 characters of text
  const textOnly = sec.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  console.log(textOnly.slice(0, 300));
});
