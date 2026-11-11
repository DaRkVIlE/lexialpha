const fs = require('fs');
const html = fs.readFileSync('src/pages/index.astro', 'utf8');

// Find all style attributes with hex
const regex = /style="([^"]*#[0-9a-fA-F]{3,8}[^"]*)"/g;
let m;
const styles = [];
const hexCounts = {};

while ((m = regex.exec(html)) !== null) {
  styles.push(m[1]);
  const found = m[1].match(/#[0-9a-fA-F]{3,8}\b/g) || [];
  found.forEach(h => {
    const l = h.toLowerCase();
    hexCounts[l] = (hexCounts[l] || 0) + 1;
  });
}

console.log('Total inline styles with hex:', styles.length);
console.log('Hex frequencies:', Object.entries(hexCounts).sort((a,b) => b[1] - a[1]));
