const fs = require("fs");

// SVG canvas size
const width = 500;
const height = 300;
const numRects = Math.floor(Math.random() * 5) + 3; // Between 3 and 7 rectangles

// Function to generate a random muted blue-gray color
function randomColor() {
    const r = Math.floor(30 + Math.random() * 50); // 30-80 range for a deep tone
    const g = Math.floor(35 + Math.random() * 60); // 35-95 range
    const b = Math.floor(50 + Math.random() * 70); // 50-120 range
    return `rgb(${r},${g},${b})`;
}

// Generate gradient definitions
let gradients = "";
for (let i = 1; i <= numRects; i++) {
    const color = randomColor();
    gradients += `
    <linearGradient id="grad${i}" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:${color}; stop-opacity:1" />
      <stop offset="100%" style="stop-color:${color}; stop-opacity:0" />
    </linearGradient>`;
}

// Generate rectangles with randomized positioning
let rects = "";
for (let i = 1; i <= numRects; i++) {
    const x = Math.floor(Math.random() * (width - 120));
    const y = Math.floor(Math.random() * (height - 200));
    const w = Math.floor(60 + Math.random() * 120); // Width range: 60-180
    const h = Math.floor(120 + Math.random() * 180); // Height range: 120-300
    rects += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#grad${i})" />\n`;
}

// Complete SVG structure
const svgContent = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    ${gradients}
  </defs>
  ${rects}
</svg>`;

// Write to an SVG file
fs.writeFileSync("square-backgrounds.svg", svgContent);
console.log("Generated SVG saved as output.svg");
