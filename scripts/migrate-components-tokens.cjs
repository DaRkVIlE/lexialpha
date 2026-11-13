const fs = require('fs');
const path = require('path');

const componentsDir = path.resolve(__dirname, '../src/components');
const files = fs.readdirSync(componentsDir).filter(f => f.endsWith('.astro'));

const map = [
  { from: /#c2ef4e/gi, to: '#58f27f' },
  { from: /#b0dc41/gi, to: '#10b981' },
  { from: /#271d40/gi, to: '#0f1315' },
  { from: /#1f1633/gi, to: '#1a1a1e' },
  { from: /#2e224d/gi, to: '#363640' },
  { from: /#3b2c60/gi, to: '#363640' },
  { from: /#4a2432/gi, to: '#7f1d1d' },
  { from: /#281a28/gi, to: '#1c1418' },
  { from: /#ffb287/gi, to: '#f87171' },
  { from: /#cfcfdb/gi, to: '#a4b3bf' },
  { from: /#79628c/gi, to: '#7f8a93' },
  { from: /#6a5fc1/gi, to: '#818cf8' },
  { from: /#fa7faa/gi, to: '#f472b6' },
];

let totalReplaced = 0;
files.forEach(file => {
  const fp = path.join(componentsDir, file);
  let content = fs.readFileSync(fp, 'utf8');
  let fileReplaced = 0;
  map.forEach(({ from, to }) => {
    const matches = content.match(from);
    if (matches) {
      fileReplaced += matches.length;
      content = content.replace(from, to);
    }
  });
  if (fileReplaced > 0) {
    fs.writeFileSync(fp, content, 'utf8');
    console.log(`${file}: replaced ${fileReplaced} occurrences`);
    totalReplaced += fileReplaced;
  }
});

console.log(`\n🎉 Total replaced across components: ${totalReplaced}`);
