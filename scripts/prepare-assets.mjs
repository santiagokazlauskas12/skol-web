// One-off asset pipeline: traces the original SKÅL logo to SVG and
// downloads + colour-grades placeholder photography (Unsplash License).
// Run: npm run assets
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import potrace from 'potrace';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const photosDir = path.join(root, 'src/assets/photos');

// name -> Unsplash photo id. Replace with the bar's own photos when available.
const PHOTOS = {
  'hero-brindis': 'photo-1513309914637-65c20a5962e1',
  'juntada-mesa': 'photo-1575037614876-c38a4d44f5b8',
  'mesa-comida': 'photo-1532634922-8fe0b757fb13',
  'jarras': 'photo-1441985969846-3e7c90531139',
  'brindis-flash': 'photo-1652931690357-786f4d6cb5ac',
  'amigos-noche': 'photo-1670525990631-0ceee7098a08',
  'patio-luces': 'photo-1654383837815-603a6f5ac956',
  'patio-mesas': 'photo-1765729004287-53165130f38d',
  'casona-noche': 'photo-1647071012620-1f30c06e32a0',
  'interior-bar': 'photo-1675419092955-3dfff1351e01',
  'lampara': 'photo-1703621297687-e9a6c1c7426d',
  'burger': 'photo-1561758033-d89a9ad46330',
  'pizza': 'photo-1542834369-f10ebf06d3e0',
  'papas': 'photo-1541592106381-b31e9677c0e5',
  'flight': 'photo-1687771454203-97d0b08bbeb2',
  'tirada': 'photo-1615332579037-3c44b3660b53',
  'trago': 'photo-1770164491578-09f08156db2d',
  'fiesta': 'photo-1713450606043-4bc520be8ba8',
};

async function grade(buf) {
  // Warm analog grade: lifted blacks, warm mids, slightly crushed saturation.
  return sharp(buf)
    .rotate()
    .resize({ width: 2000, withoutEnlargement: true })
    .modulate({ saturation: 0.88, brightness: 1.02 })
    .recomb([
      [1.06, 0.04, 0.0],
      [0.02, 1.0, 0.0],
      [0.0, 0.04, 0.86],
    ])
    .linear(0.92, 14)
    .jpeg({ quality: 86, mozjpeg: true })
    .toBuffer();
}

async function photos() {
  await fs.mkdir(photosDir, { recursive: true });
  for (const [name, id] of Object.entries(PHOTOS)) {
    const out = path.join(photosDir, `${name}.jpg`);
    try { await fs.access(out); continue; } catch {}
    const url = `https://images.unsplash.com/${id}?w=2000&q=90&fm=jpg`;
    const res = await fetch(url, { headers: { 'user-agent': 'skol-web-assets' } });
    if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`);
    await fs.writeFile(out, await grade(Buffer.from(await res.arrayBuffer())));
    console.log('photo', name);
  }
}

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
await photos();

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
