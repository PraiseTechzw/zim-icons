import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const manifestPath = path.join(root, 'icons', 'manifest.json');
const svgDir = path.join(root, 'icons', 'svg');

if (!fs.existsSync(manifestPath)) {
  console.error('Missing icons/manifest.json');
  process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const files = fs.readdirSync(svgDir).filter((file) => file.endsWith('.svg'));

for (const icon of manifest.icons) {
  const iconFile = icon.file ?? `${icon.name}.svg`;
  const filePath = path.join(svgDir, iconFile);
  if (!files.includes(iconFile)) {
    console.error(`Missing SVG: ${iconFile}`);
    process.exit(1);
  }
  const content = fs.readFileSync(filePath, 'utf8');
  if (!content.includes('<svg')) {
    console.error(`Invalid SVG content: ${iconFile}`);
    process.exit(1);
  }
}

console.log(`Validated ${manifest.icons.length} icons successfully.`);
