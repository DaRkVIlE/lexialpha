const fs = require('fs');

const file = 'C:/Users/Usuario/Downloads/assets/Home V2 - Syntethic - Webflow HTML Website Template.htm';
const html = fs.readFileSync(file, 'utf8');

const headMatch = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i);
if (headMatch) {
  const styles = [...headMatch[1].matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)];
  styles.forEach((s, idx) => {
    console.log(`\n--- STYLE #${idx + 1} ---`);
    console.log(s[1]);
  });
}
