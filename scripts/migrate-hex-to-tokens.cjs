const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'src', 'pages', 'index.astro');
let src = fs.readFileSync(filePath, 'utf8');

const mapping = [
  // Brand
  { from: /#58f27f/gi, to: 'var(--lq-brand)' },
  // Text 2
  { from: /#a4b3bf/gi, to: 'var(--lq-text-2)' },
  // Text 3
  { from: /#7f8a93/gi, to: 'var(--lq-text-3)' },
  // Text 1
  { from: /#e5e9ec/gi, to: 'var(--lq-text-1)' },
  // Portals
  { from: /#38bdf8/gi, to: 'var(--lq-portal-1)' },
  { from: /#818cf8/gi, to: 'var(--lq-portal-2)' },
  { from: /#c084fc/gi, to: 'var(--lq-portal-3)' },
  { from: /#f472b6/gi, to: 'var(--lq-portal-4)' },
  // XP
  { from: /#ffc400/gi, to: 'var(--lq-xp)' },
  { from: /#f5b955/gi, to: 'var(--lq-xp)' },
  // Danger
  { from: /#f87171/gi, to: 'var(--lq-danger)' },
  { from: /#ef4444/gi, to: 'var(--lq-danger)' },
  { from: /#fca5a5/gi, to: 'var(--lq-danger)' },
  // Surfaces
  { from: /#0f1315/gi, to: 'var(--lq-surface-1)' },
  { from: /#0b0d0e/gi, to: 'var(--lq-bg)' },
];

let replacedCount = 0;
// We only replace inside style="..." attributes
src = src.replace(/style="([^"]*)"/g, (match, styleContent) => {
  let updated = styleContent;
  mapping.forEach(({ from, to }) => {
    if (from.test(updated)) {
      updated = updated.replace(from, to);
      replacedCount++;
    }
  });
  // Also clean up redundant #ffffff in text colors
  updated = updated.replace(/color:\s*#ffffff/gi, 'color: var(--lq-text-1)');
  updated = updated.replace(/color:\s*#fff\b/gi, 'color: var(--lq-text-1)');
  return `style="${updated}"`;
});

fs.writeFileSync(filePath, src, 'utf8');
console.log('Migration completed. Replacements performed:', replacedCount);

// Re-audit remaining hex in style attributes
const remaining = src.match(/style="[^"]*#[0-9a-fA-F]{3,8}[^"]*"/g) || [];
console.log('Remaining style attributes with hex:', remaining.length);
if (remaining.length > 0) {
  console.log('Sample remaining:', remaining.slice(0, 5));
}
