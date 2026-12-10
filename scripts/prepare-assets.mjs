// One-off asset pipeline: traces the original SKÅL logo to SVG and builds
// the favicon, apple-touch icon and social image. Photos: scripts/import-photos.mjs.
// Run: npm run assets
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import potrace from 'potrace';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const photosDir = path.join(root, 'src/assets/photos');

async function logo() {
  const src = path.join(root, 'brand/logo-original.png');
  const bw = await sharp(src).flatten({ background: '#fff' }).trim({ threshold: 20 })
    .extend({ top: 4, bottom: 4, left: 4, right: 4, background: '#fff' })
    .greyscale().png().toBuffer();
  const meta = await sharp(bw).metadata();
  const d = await new Promise((resolve, reject) =>
    potrace.trace(bw, { threshold: 200, turdSize: 4, optTolerance: 0.3 }, (err, svg) => {
      if (err) return reject(err);
      resolve(svg.match(/ d="([^"]+)"/)[1]);
    }));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${meta.width} ${meta.height}" role="img" aria-label="SKÅL"><path fill="currentColor" fill-rule="evenodd" d="${d}"/></svg>\n`;
  await fs.writeFile(path.join(root, 'src/assets/logo-skal.svg'), svg);
  await fs.writeFile(path.join(root, 'public/favicon.svg'),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-40 -40 ${meta.width + 80} ${meta.width + 80}"><rect x="-40" y="-40" width="${meta.width + 80}" height="${meta.width + 80}" rx="120" fill="#16110c"/><g transform="translate(0 ${(meta.width - meta.height) / 2})"><path fill="#c9a96a" fill-rule="evenodd" d="${d}"/></g></svg>\n`);
  console.log('logo', meta.width, meta.height);
}

await logo();

async function social() {
  const logoSvg = (await fs.readFile(path.join(root, 'src/assets/logo-skal.svg'), 'utf8')).replace('currentColor', '#c6a66b');
  const logoPng = await sharp(Buffer.from(logoSvg)).resize({ width: 560 }).png().toBuffer();
  const shade = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#15100b" stop-opacity=".25"/><stop offset="1" stop-color="#15100b" stop-opacity=".9"/></linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/><text x="64" y="560" font-family="Georgia" font-style="italic" font-size="44" fill="#f1e5cb">Nos vemos en la Casona · Italia 460, Las Lomitas</text></svg>');
  await sharp(path.join(photosDir, 'juntada-mesa.jpg'))
    .resize(1200, 630, { fit: 'cover', position: 'attention' })
    .composite([{ input: shade }, { input: logoPng, left: 64, top: 200 }])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(root, 'public/og.jpg'));
  await sharp(Buffer.from((await fs.readFile(path.join(root, 'public/favicon.svg'), 'utf8'))))
    .resize(180, 180).png().toFile(path.join(root, 'public/apple-touch-icon.png'));
  console.log('social ok');
}
await social();
