// Padroniza e amplia as fotos: originals/ (fontes, intocadas) -> src/assets/images/ (usadas no site).
// Uso: node tools/enhance-photos.mjs   — idempotente, sempre parte dos originais.
import sharp from 'sharp';
import { readdirSync, statSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';

const SRC = 'originals', OUT = 'src/assets/images';
const TARGET_LUM = 124;      // luminosidade média alvo (0–255)
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : f.endsWith('.jpg') ? [join(d, f)] : []));

for (const file of walk(SRC)) {
  const out = join(OUT, file.slice(SRC.length + 1));
  mkdirSync(dirname(out), { recursive: true });
  const img = sharp(file).rotate();
  const { channels } = await img.clone().stats();
  const [r, g, b] = channels.map((c) => c.mean);
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  // balanço de branco parcial (metade do desvio "gray world") + leve calor comum a todas
  const wb = [r, g, b].map((m) => clamp(Math.pow(lum / m, 0.5), 0.88, 1.12));
  const warm = [1.02, 1.0, 0.975];
  // exposição: aproxima a média do alvo sem estourar
  const ex = clamp(Math.pow(TARGET_LUM / lum, 0.6), 0.85, 1.22);
  const gains = wb.map((w, i) => w * warm[i] * ex);
  const meta = await img.metadata();
  const w = Math.min(Math.round(meta.width * 2.2), 2000);
  await img
    .linear(gains, [0, 0, 0])
    .modulate({ saturation: 1.07 })
    .resize({ width: w, kernel: 'lanczos3' })
    .sharpen({ sigma: 1.1, m1: 0.7, m2: 1.4 })
    .jpeg({ quality: 90, mozjpeg: true, chromaSubsampling: '4:4:4' })
    .toFile(out);
  console.log(file.slice(SRC.length + 1).padEnd(48), `lum ${lum.toFixed(0)}→ex ${ex.toFixed(2)}  wb ${wb.map((x) => x.toFixed(2)).join('/')}  ${meta.width}→${w}`);
}
