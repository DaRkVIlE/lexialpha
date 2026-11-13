const fs = require('fs');
const path = require('path');

for (let i = 1; i <= 11; i++) {
  const content = fs.readFileSync(`landing/scripts/synthetic-parts/part-${i}.html`, 'utf8');
  console.log(`\n=================== PART ${i} ===================`);
  // Print first 500 chars
  console.log(content.slice(0, 400).replace(/\s+/g, ' '));
}
