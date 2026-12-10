// Imports the chosen photos from the bar's photo shoot (FOTOS folders) and applies
// the site's warm grade. usage: node scripts/import-photos.mjs <downloadsDir> [outDir]

import sharp from 'sharp';
import path from 'node:path';
import fs from 'node:fs/promises';
const [src, out = new URL('../src/assets/photos', import.meta.url).pathname] = process.argv.slice(2);
if (!src) throw new Error('usage: node scripts/import-photos.mjs <downloadsDir> [outDir]');
// Only re-import these names (all when empty): node scripts/import-photos.mjs <dir> [outDir] [name,...]
const only = (process.argv[4] ?? '').split(',').filter(Boolean);
const MAP = {
  'juntada-mesa': 'FOTOS 2/Fotos 1/BSH_0755.jpg',
  'hero-brindis': 'FOTOS 2/Fotos 1/BSH_0329.jpg',
  'amigos-noche': 'FOTOS 3/Fotos 1/BSH_0637.jpg',
  'jarras': 'FOTOS 2/Fotos 2/BSH_4269.jpg',
  'brindis-flash': 'FOTOS/Fotos 2/BSH_4195-Editar.jpg',
  'fiesta': 'FOTOS/Fotos 2/BSH_4135.jpg',
  'patio-luces': 'FOTOS 2/Fotos 1/BSH_0718.jpg',
  'patio-mesas': 'FOTOS 3/Fotos 1/Usadas/BSH_0768-Mejorado-NR.jpg',
  'casona-noche': 'FOTOS/Fotos 1/BSH_0709.jpg',
  'interior-bar': 'FOTOS 2/Fotos 2/BSH_4312.jpg',
  'lampara': 'FOTOS 2/Fotos 4/ph Laura.artigues (34 de 98).JPG',
  'burger': 'FOTOS 3/Fotos 1/BSH_0026.jpg',
  'pizza': 'FOTOS 3/Fotos 1/BSH_0180.jpg',
  'mesa-comida': 'FOTOS 3/Fotos 1/BSH_0313.jpg',
  'flight': 'FOTOS 3/Fotos 1/BSH_0109.jpg',
  'tirada': 'FOTOS 3/Fotos 1/BSH_0602.jpg',
  'trago': 'FOTOS 3/Fotos 1/BSH_0248.jpg',
};
for (const [name, rel] of Object.entries(MAP)) {
  if (only.length && !only.includes(name)) continue;
  await sharp(path.join(src, rel))
    .rotate()
    .resize({ width: 2200, height: 2200, fit: 'inside', withoutEnlargement: true })
    .modulate({ saturation: 0.93 })
    .recomb([[1.04, 0.03, 0], [0.01, 1, 0], [0, 0.03, 0.9]])
    .linear(0.95, 9)
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(path.join(out, `${name}.jpg`));
  console.log('ok', name);
}

// Tiny blurred placeholders (~300 B each) shown while the real photo loads.
const placeholders = {};
for (const name of Object.keys(MAP).sort()) {
  const buf = await sharp(path.join(out, `${name}.jpg`)).resize(20).blur(0.6).webp({ quality: 40 }).toBuffer();
  placeholders[name] = `data:image/webp;base64,${buf.toString('base64')}`;
}
const dataFile = new URL('../src/data/placeholders.json', import.meta.url).pathname;
await fs.writeFile(dataFile, JSON.stringify(placeholders, null, 2) + '\n');
console.log('placeholders', Object.keys(placeholders).length);
