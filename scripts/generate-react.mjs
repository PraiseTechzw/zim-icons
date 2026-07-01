import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const manifestPath = path.join(root, 'icons', 'manifest.json');
const outputDir = path.join(root, 'packages', 'react', 'src');

fs.mkdirSync(outputDir, { recursive: true });
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

const imports = [];
const exports = [];

for (const icon of manifest.icons) {
  const componentName = icon.name
    .split('-')
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join('');

  imports.push(`import ${componentName} from './${icon.name}';`);
  exports.push(`export { ${componentName} } from './${icon.name}';`);

  const content = `import * as React from 'react';\n\nexport type ${componentName}Props = {\n  size?: number | string;\n  width?: number | string;\n  height?: number | string;\n  color?: string;\n  className?: string;\n};\n\nconst ${componentName} = ({ size = 24, width, height, color = 'currentColor', className }: ${componentName}Props) => {\n  const resolvedWidth = width ?? size;\n  const resolvedHeight = height ?? size;\n\n  return (\n    <svg width={resolvedWidth} height={resolvedHeight} viewBox="0 0 64 64" fill="none" className={className} aria-label="${icon.title}" role="img">\n      <rect width="64" height="64" rx="12" fill="${color}" />\n    </svg>\n  );\n};\n\nexport default ${componentName};\n`;

  fs.writeFileSync(path.join(outputDir, `${icon.name}.tsx`), content);
}

const indexContent = `${imports.join('\n')}\n\n${exports.join('\n')}\n`;
fs.writeFileSync(path.join(outputDir, 'index.ts'), indexContent);

console.log(`Generated React wrappers for ${manifest.icons.length} icons.`);
