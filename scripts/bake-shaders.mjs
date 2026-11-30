// Dev-only: node scripts/bake-shaders.mjs  → assets/raw/shader-*.png, deck-*.png (then `node scripts/build-assets.mjs` makes AVIF/WebP)
// The Payouts frame uses Figma shader fills (WebGPU) and four halftone vector patterns. The site has no canvas / WebGL / WebGPU at
// runtime, and these fills are static ("isAnimated": false, "usesMouse": false), so they are rendered once here and shipped as images:
//   · the shaders in headless Chromium's WebGPU, with Figma's own modules (scripts/shaders/, verbatim) and the frames' exact parameters
//   · the deck patterns (assets/raw/deck-pat-*.svg, Figma's exports) placed and rotated as in "Group 22", one image per card
import http from "node:http";
import { readFileSync } from "node:fs";
import sharp from "sharp";
import { chromium } from "playwright";

const LIME = { r: 0.7529411911964417, g: 0.95686274766922, b: 0.4627451002597809, a: 1 };
const noise = (o) => ({ cycles: 1, layerBlend: 0, sharpness: 0, turbulence: 0, saturation: 0, phase: 0, tileSizeX: 0, tileSizeY: 0, ...o });
// The triangles are drawn on a canvas 700 Figma px wider on each side than the 1400 frame, so a screen wider than the frame
// (1400 × --u) still gets rings to its edge. The shader measures position in units of the canvas height (scripts/shaders/
// concentric.mjs: `position.x *= aspect`), so with the height unchanged only the centre's x% has to move to the wider canvas.
const PAD = 700;
const wide = (x) => ((x / 100) * 1400 + PAD) / (1400 + 2 * PAD) * 100;
// [file, module, width, height, scale, params, post] — sizes are the Figma layer sizes the fill covers
const JOBS = [
  // 462:1652 "Section - Build with Yubit Pay" (the band mid-page)
  ["shader-tri-band", "concentric", 1400 + 2 * PAD, 447, 1.5, { falloff: 2, inverseFalloff: false, ringCount: 16, offset: 0, shape: 0, transform: { x: wide(83.96760559082031), y: 41.53932571411133, radius: 24.513031005859375, angle: 180 }, color: LIME }, "crop"],
  // 464:1674 "Frame 84" (closing band + footer)
  ["shader-tri-close", "concentric", 1400 + 2 * PAD, 1343, 1.5, { falloff: 2.799999952316284, inverseFalloff: false, ringCount: 16, offset: 0, shape: 0, transform: { x: wide(85.73163604736328), y: 15.621374130249023, radius: 7.99989652633667, angle: 180 }, color: LIME }, "crop"],
  // 506:1721 / 506:1730 / 506:1740 / 506:1749 the four "Less chasing. More clarity." cards: the fill sits at 20% over #152c22
  ["shader-bento-1", "fractal-noise", 613, 384, 1, noise({ layerScale: 13, layerFlow: 21, layerGain: 50, transform: { x: 50, y: 50, radius: 50, angle: 0 }, layers: 8, noiseType: 1 }), "card"],
  ["shader-bento-2", "fractal-noise", 613, 412, 1, noise({ layerScale: 23, layerFlow: 100, layerGain: 80, transform: { x: 50, y: 50, radius: 59.039833068847656, angle: -8.156063079833984 }, layers: 2.129999876022339, noiseType: 0 }), "card"],
  ["shader-bento-3", "fractal-noise", 613, 384, 1, noise({ layerScale: 71, layerFlow: 100, layerGain: 50, transform: { x: 50, y: 50, radius: 12.948654174804688, angle: 14.797483444213867 }, layers: 4.170000076293945, noiseType: 3 }), "card"],
  ["shader-bento-4", "fractal-noise", 613, 412, 1, noise({ layerScale: 47, layerFlow: 68, layerGain: 61, transform: { x: 50, y: 50, radius: 27.237751007080078, angle: 23.3576602935791 }, tileSizeX: 24, tileSizeY: 28, layers: 3.549999952316284, noiseType: 1 }), "card"],
];

const srv = http.createServer((q, s) => {
  if (q.url.startsWith("/shaders/")) { s.setHeader("content-type", "text/javascript"); return s.end(readFileSync(new URL("." + q.url, import.meta.url))); }
  s.setHeader("content-type", "text/html"); s.end("<!doctype html><title>bake</title>");
}).listen(4391);

const browser = await chromium.launch({ channel: "chromium", args: ["--enable-unsafe-webgpu"] });
const page = await browser.newPage();
await page.goto("http://localhost:4391/");
for (const [file, mod, w, h, scale, params, post] of JOBS) {
  const W = Math.round(w * scale), H = Math.round(h * scale);
  // the frame contract both modules use: { params, state, output: GPUTexture }; render into an offscreen texture and read it back
  const rgba = await page.evaluate(async ({ mod, W, H, params }) => {
    const m = await import(`/shaders/${mod}.mjs`);
    const device = await (await navigator.gpu.requestAdapter()).requestDevice();
    const output = device.createTexture({ size: [W, H], format: "rgba8unorm", usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC });
    const frame = { params, state: {}, output };
    m.setup(device, frame);
    m.render(device, frame);
    const bpr = Math.ceil((W * 4) / 256) * 256;
    const buf = device.createBuffer({ size: bpr * H, usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ });
    const enc = device.createCommandEncoder();
    enc.copyTextureToBuffer({ texture: output }, { buffer: buf, bytesPerRow: bpr }, [W, H]);
    device.queue.submit([enc.finish()]);
    await buf.mapAsync(GPUMapMode.READ);
    const src = new Uint8Array(buf.getMappedRange()), out = new Uint8Array(W * H * 4);
    for (let y = 0; y < H; y++) out.set(src.subarray(y * bpr, y * bpr + W * 4), y * W * 4);
    // hand the pixels back as one string (a numeric array of this size would not survive serialisation)
    let s = "";
    for (let i = 0; i < out.length; i += 0x8000) s += String.fromCharCode.apply(null, out.subarray(i, i + 0x8000));
    return btoa(s);
  }, { mod, W, H, params });
  const px = Buffer.from(rgba, "base64");
  const raw = { raw: { width: W, height: H, channels: 4 } };
  if (post === "card") {
    // the card: #152c22 with the (opaque) fill at 20% on top, flattened, so the shipped image is opaque
    const bg = [0x15, 0x2c, 0x22], out = Buffer.alloc(W * H * 3);
    for (let i = 0; i < W * H; i++) for (let c = 0; c < 3; c++) out[i * 3 + c] = Math.round(bg[c] * 0.8 + px[i * 4 + c] * 0.2);
    await sharp(out, { raw: { width: W, height: H, channels: 3 } }).png().toFile(`assets/raw/${file}.png`);
    console.log(file, `${W}×${H}`);
    continue;
  }
  // the triangles: keep only the box that holds visible rings (alpha > 2), and report where it sits in Figma px on the wide canvas
  let x0 = W, y0 = H, x1 = 0, y1 = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (px[(y * W + x) * 4 + 3] > 2) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  const box = { left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 };
  await sharp(px, raw).extract(box).png().toFile(`assets/raw/${file}.png`);
  const f = (v) => +(v / scale).toFixed(2);
  console.log(file, `${box.width}×${box.height}`, "→ Figma px on the wide canvas:", { left: f(box.left), top: f(box.top), width: f(box.width), height: f(box.height) }, "(the 1400 frame starts at", PAD + ")");
}
await browser.close();
srv.close();

// ---- the four deck cards of 483:5702 "Group 22": each pattern frame, rotated about its centre, placed where Figma puts it in the
//      card (centre = its rotated wrapper's box centre, from the design context), cut to the card's box. 2× for sharp dots.
const DECK = [
  // [card, card height, pattern, frame w, frame h, centre x, centre y, rotate°]   (all cards are 299 wide)
  [1, 262, "01", 272, 340, 28.81 + 406.391 / 2, -238.39 + 430.789 / 2, 30.3],
  [2, 242, "02", 158.097, 197.621, 299 + 49.27 - 240.48 / 2, -66.85 + 217.305 / 2, -69.49],
  [3, 242, "03", 308.186, 385.233, 299 + 204.28 - 493.218 / 2, -195.65 + 478.793 / 2, 127.39],
  [4, 242, "04", 220, 275, 299 + 67.07 - 247.54 / 2, -123.64 + 296.49 / 2, 6],
];
for (const [n, h, pat, fw, fh, cx, cy, rot] of DECK) {
  const inner = readFileSync(`assets/raw/deck-pat-${pat}.svg`, "utf8").replace(/<svg[^>]*>/, `<svg width="${fw}" height="${fh}" viewBox="0 0 ${fw} ${fh}" overflow="visible">`);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${299 * 2}" height="${h * 2}" viewBox="0 0 299 ${h}"><g transform="translate(${cx} ${cy}) rotate(${rot}) translate(${-fw / 2} ${-fh / 2})">${inner}</g></svg>`;
  await sharp(Buffer.from(svg)).png().toFile(`assets/raw/deck-${n}.png`);
  console.log(`deck-${n}`, `${299 * 2}×${h * 2}`);
}
