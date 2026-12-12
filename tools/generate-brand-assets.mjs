// Gera a imagem de compartilhamento (Open Graph) e os ícones do site com as fontes reais do projeto.
// Uso: node tools/generate-brand-assets.mjs   (saída em public/)
import { chromium } from '@playwright/test';
import sharp from 'sharp';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const fonts = resolve('src/assets/fonts');
const f = (n) => pathToFileURL(`${fonts}/${n}`).href;
const faces = `
@font-face{font-family:'CG';src:url(${f('cormorant-garamond-latin-wght-normal.woff2')});font-weight:300 700;font-style:normal}
@font-face{font-family:'CG';src:url(${f('cormorant-garamond-latin-wght-italic.woff2')});font-weight:300 700;font-style:italic}
@font-face{font-family:'DM';src:url(${f('dm-sans-latin-wght-normal.woff2')});font-weight:100 1000}`;
const C = { black: '#101012', charcoal: '#242225', ivory: '#F7F3ED', gold: '#B99A63', soft: '#D7C49C', ink: '#85662F' };

const og = `<!doctype html><meta charset="utf-8"><style>${faces}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;display:flex;background:${C.ivory};font-family:'DM';overflow:hidden}
.l{width:730px;height:630px;padding:64px 0 56px 72px;display:flex;flex-direction:column;justify-content:space-between}
.k{display:flex;align-items:center;gap:14px;font-size:24px;font-weight:500;color:${C.charcoal}}
.k i{width:12px;height:12px;border-radius:50%;background:${C.ink}}
h1{font-family:'CG';font-weight:700;font-size:164px;line-height:.86;letter-spacing:-.02em;color:${C.black}}
.s{margin-top:26px;font-size:24px;font-weight:500;letter-spacing:.42em;text-transform:uppercase;color:${C.ink}}
.t{font-family:'CG';font-style:italic;font-weight:500;font-size:46px;color:${C.charcoal}}
.t b{font-style:normal;font-family:'DM';font-size:22px;font-weight:500;letter-spacing:.02em;margin-left:22px;color:${C.charcoal}}
.r{flex:1;background:${C.black};position:relative}
</style><body><div class="l"><div class="k"><i></i>Salão de beleza · Lourdes, Belo Horizonte</div>
<div><h1>Studio<br>Portilho</h1><div class="s">Hair Beauty</div></div>
<div class="t">Ressalte a sua beleza.</div></div>
<div class="r"><svg viewBox="0 0 470 630" width="470" height="630">
<defs><clipPath id="a"><path d="M60 630V290a175 175 0 0 1 350 0V630z"/></clipPath></defs>
<path d="M60 630V290a175 175 0 0 1 350 0V630z" fill="${C.charcoal}"/>
<g clip-path="url(#a)" fill="none" stroke-linecap="round" stroke-width="2.4">
${Array.from({ length: 22 }, (_, i) => `<path d="M0 ${150 + i * 26} C 120 ${100 + i * 26}, 200 ${210 + i * 26}, 300 ${150 + i * 26} S 440 ${110 + i * 26}, 520 ${160 + i * 26}" stroke="${i % 3 === 2 ? C.ivory : i % 3 ? C.soft : C.gold}" stroke-opacity="${i % 3 === 2 ? .45 : .9}"/>`).join('')}
</g><circle cx="285" cy="250" r="96" fill="${C.gold}"/><circle cx="352" cy="438" r="26" fill="${C.soft}"/>
<circle cx="404" cy="96" r="9" fill="url(#g)"/><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F4C542"/><stop offset=".35" stop-color="#F28C28"/><stop offset=".7" stop-color="#E4527A"/><stop offset="1" stop-color="#B5379A"/></linearGradient></defs></svg></div></body>`;

const icon = (r) => `<!doctype html><meta charset="utf-8"><style>${faces}*{margin:0}
body{width:512px;height:512px;background:${C.black};${r ? 'border-radius:112px;' : ''}display:flex;align-items:center;justify-content:center}
span{font-family:'CG';font-weight:600;font-size:380px;line-height:1;color:${C.gold};transform:translateY(-14px)}</style><body><span>P</span></body>`;

const b = await chromium.launch();
const shot = async (html, w, h, scale = 1, omit = false) => {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  const file = `${mkdtempSync(`${tmpdir()}/brand-`)}/p.html`; writeFileSync(file, html);
  await p.goto(pathToFileURL(file).href); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  const buf = await p.screenshot({ omitBackground: omit }); await p.close(); return buf;
};

const ogPng = await shot(og, 1200, 630);
writeFileSync('public/og-image.png', await sharp(ogPng).png({ palette: true, quality: 92, effort: 10 }).toBuffer());

const square = await shot(icon(false), 512, 512);
const rounded = await shot(icon(true), 512, 512, 1, true);
const out = (name, buf, size) => sharp(buf).resize(size, size).png({ compressionLevel: 9 }).toFile(`public/${name}`);
await Promise.all([
  out('apple-touch-icon.png', square, 180), out('icon-192.png', square, 192), out('icon-512.png', square, 512),
  out('favicon-32.png', rounded, 32), out('favicon-16.png', rounded, 16),
]);
// favicon.ico com PNGs embutidos (16, 32, 48)
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => sharp(rounded).resize(s, s).png().toBuffer()));
const head = Buffer.alloc(6 + 16 * sizes.length); head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4);
let off = head.length;
sizes.forEach((s, i) => { const o = 6 + i * 16; head[o] = s; head[o + 1] = s; head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6); head.writeUInt32LE(pngs[i].length, o + 8); head.writeUInt32LE(off, o + 12); off += pngs[i].length; });
writeFileSync('public/favicon.ico', Buffer.concat([head, ...pngs]));
await b.close();
console.log('ok');
