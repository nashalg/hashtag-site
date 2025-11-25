const fs = require('fs');
const path = require('path');

// Create a simple PNG header image using SVG embedded as data URL
// This will be a gradient banner with text saying "Activism"
const svgContent = `
<svg width="300" height="300" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#0077b6;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#ff9f1c;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="300" height="300" fill="url(#grad1)"/>
  <circle cx="150" cy="80" r="40" fill="white" opacity="0.9"/>
  <text x="150" y="95" font-family="Arial" font-size="32" font-weight="bold" text-anchor="middle" fill="white" opacity="0.8">#</text>
  <text x="150" y="200" font-family="Arial" font-size="24" font-weight="bold" text-anchor="middle" fill="white">Activism</text>
  <text x="150" y="230" font-family="Arial" font-size="14" text-anchor="middle" fill="white" opacity="0.9">Research</text>
</svg>
`;

// Write as SVG (simplest approach that will always display)
const outputPath = path.join(__dirname, 'header-image.svg');
fs.writeFileSync(outputPath, svgContent);
console.log('✓ Created: header-image.svg');

// Also create as PNG by converting SVG to base64 PNG
// For a working solution, save the SVG directly and reference it
console.log('Header image ready. The site will reference header-image.svg');
