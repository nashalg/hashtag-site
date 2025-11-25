// create_svg_images.js - Create SVG images (always work, no browser issues)
const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, 'hashtag_images');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

// SVG images that always display correctly in browsers
const images = [
  { name: '000.svg', color: '#0077b6', label: 'Activism' },
  { name: '001.svg', color: '#0077b6', label: 'Engagement' },
  { name: '002.svg', color: '#ff9f1c', label: 'Awareness' },
  { name: '003.svg', color: '#417505', label: 'Impact' },
  { name: '004.svg', color: '#D64550', label: 'Change' },
  { name: '005.svg', color: '#00B4D8', label: 'Voice' }
];

images.forEach((img) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
  <defs>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="${img.color}" stroke-width="0.5" opacity="0.1"/>
    </pattern>
  </defs>
  <rect width="800" height="600" fill="${img.color}"/>
  <rect width="800" height="600" fill="url(#grid)"/>
  <text x="400" y="300" font-size="48" font-weight="bold" fill="white" text-anchor="middle" dominant-baseline="middle">${img.label}</text>
</svg>`;
  
  const fpath = path.join(outDir, img.name);
  fs.writeFileSync(fpath, svg, 'utf8');
  console.log('✓ Created:', img.name);
});

console.log('Done! SVG images created.');
