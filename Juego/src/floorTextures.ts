import * as THREE from 'three';
import type { ZoneId } from './types';

export interface FloorPBRSet {
  albedo: THREE.Texture;
  normal: THREE.Texture;
  roughness: THREE.Texture;
}

/** Deterministic PRNG for seamless procedural 90s industrial floor textures. */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Converts a grayscale height canvas into a seamless tangent-space normal map via Sobel filter. */
function buildNormalCanvasFromHeight(heightCanvas: HTMLCanvasElement, strength: number): HTMLCanvasElement {
  const size = heightCanvas.width;
  const hctx = heightCanvas.getContext('2d')!;
  const hData = hctx.getImageData(0, 0, size, size).data;

  const normalCanvas = document.createElement('canvas');
  normalCanvas.width = size;
  normalCanvas.height = size;
  const nctx = normalCanvas.getContext('2d')!;
  const nImg = nctx.createImageData(size, size);
  const nd = nImg.data;
  const mask = size - 1;

  const sampleH = (x: number, y: number) => hData[(((y & mask) * size + (x & mask)) << 2)] / 255;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const tl = sampleH(x - 1, y - 1);
      const t = sampleH(x, y - 1);
      const tr = sampleH(x + 1, y - 1);
      const l = sampleH(x - 1, y);
      const r = sampleH(x + 1, y);
      const bl = sampleH(x - 1, y + 1);
      const b = sampleH(x, y + 1);
      const br = sampleH(x + 1, y + 1);

      const dx = (tr + 2 * r + br - (tl + 2 * l + bl)) * strength;
      const dy = (bl + 2 * b + br - (tl + 2 * t + tr)) * strength;
      const dz = 1.0;
      const invLen = 1 / Math.hypot(dx, dy, dz);

      const idx = (y * size + x) << 2;
      nd[idx] = Math.round(((-dx * invLen) * 0.5 + 0.5) * 255);
      nd[idx + 1] = Math.round(((dy * invLen) * 0.5 + 0.5) * 255);
      nd[idx + 2] = Math.round(((dz * invLen) * 0.5 + 0.5) * 255);
      nd[idx + 3] = 255;
    }
  }
  nctx.putImageData(nImg, 0, 0);
  return normalCanvas;
}

function wrapCanvasTexture(canvas: HTMLCanvasElement, isColor: boolean): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

interface DrawCtx {
  size: number;
  ctx: CanvasRenderingContext2D;
  hctx: CanvasRenderingContext2D;
  rctx: CanvasRenderingContext2D;
  rand: () => number;
}

/** Draw a radial blotch seamlessly wrapped across tile boundaries. */
function drawWrappedRadial(
  target: CanvasRenderingContext2D,
  size: number,
  x: number,
  y: number,
  rad: number,
  innerColor: string,
  outerColor: string
): void {
  const oxs = [0];
  const oys = [0];
  if (x - rad < 0) oxs.push(size);
  if (x + rad > size) oxs.push(-size);
  if (y - rad < 0) oys.push(size);
  if (y + rad > size) oys.push(-size);

  for (const ox of oxs) {
    for (const oy of oys) {
      const cx = x + ox;
      const cy = y + oy;
      const g = target.createRadialGradient(cx, cy, 1, cx, cy, rad);
      g.addColorStop(0, innerColor);
      g.addColorStop(1, outerColor);
      target.fillStyle = g;
      target.beginPath();
      target.arc(cx, cy, rad, 0, Math.PI * 2);
      target.fill();
    }
  }
}

/** Draw a recessed beveled seam line (horizontal or vertical). */
function drawSeam(d: DrawCtx, horizontal: boolean, pos: number, start = 0, end = d.size, width = 6): void {
  const half = Math.floor(width / 2);
  const len = end - start;
  if (horizontal) {
    d.ctx.fillStyle = '#14171b';
    d.ctx.fillRect(start, pos - half, len, width);
    d.ctx.fillStyle = 'rgba(220, 232, 244, 0.22)';
    d.ctx.fillRect(start, pos + half, len, 2);
    d.ctx.fillStyle = 'rgba(10, 12, 16, 0.45)';
    d.ctx.fillRect(start, pos - half - 2, len, 2);

    d.hctx.fillStyle = '#1c1c1c';
    d.hctx.fillRect(start, pos - half, len, width);
    d.hctx.fillStyle = '#a8a8a8';
    d.hctx.fillRect(start, pos + half, len, 2);

    d.rctx.fillStyle = '#e6e6e6';
    d.rctx.fillRect(start, pos - half, len, width);
  } else {
    d.ctx.fillStyle = '#14171b';
    d.ctx.fillRect(pos - half, start, width, len);
    d.ctx.fillStyle = 'rgba(220, 232, 244, 0.18)';
    d.ctx.fillRect(pos + half, start, 2, len);
    d.ctx.fillStyle = 'rgba(10, 12, 16, 0.45)';
    d.ctx.fillRect(pos - half - 2, start, 2, len);

    d.hctx.fillStyle = '#1c1c1c';
    d.hctx.fillRect(pos - half, start, width, len);
    d.hctx.fillStyle = '#a8a8a8';
    d.hctx.fillRect(pos + half, start, 2, len);

    d.rctx.fillStyle = '#e6e6e6';
    d.rctx.fillRect(pos - half, start, width, len);
  }
}

/** Draw a heavy countersunk steel bolt / rivet head. */
function drawBolt(d: DrawCtx, x: number, y: number, radius = 4.6): void {
  d.ctx.fillStyle = '#101318';
  d.ctx.beginPath();
  d.ctx.arc(x, y, radius + 1.4, 0, Math.PI * 2);
  d.ctx.fill();

  const rg = d.ctx.createRadialGradient(x - 1.5, y - 1.5, 0.6, x, y, radius);
  rg.addColorStop(0, '#cfd8e2');
  rg.addColorStop(0.6, '#707882');
  rg.addColorStop(1, '#2a2f36');
  d.ctx.fillStyle = rg;
  d.ctx.beginPath();
  d.ctx.arc(x, y, radius, 0, Math.PI * 2);
  d.ctx.fill();

  // Hex slot
  d.ctx.fillStyle = '#191d22';
  d.ctx.fillRect(x - radius * 0.42, y - 1.1, radius * 0.84, 2.2);

  const hg = d.hctx.createRadialGradient(x, y, 0.5, x, y, radius + 1);
  hg.addColorStop(0, '#f4f4f4');
  hg.addColorStop(0.75, '#b6b6b6');
  hg.addColorStop(1, '#5a5a5a');
  d.hctx.fillStyle = hg;
  d.hctx.beginPath();
  d.hctx.arc(x, y, radius + 1, 0, Math.PI * 2);
  d.hctx.fill();

  d.rctx.fillStyle = '#484848';
  d.rctx.beginPath();
  d.rctx.arc(x, y, radius, 0, Math.PI * 2);
  d.rctx.fill();
}

/** Draw embossed industrial diamond-plate treads inside a rectangular region. */
function drawDiamondTreads(
  d: DrawCtx,
  x0: number,
  y0: number,
  w: number,
  h: number,
  step = 24,
  highlight = 'rgba(218, 224, 232, 0.22)'
): void {
  let row = 0;
  for (let y = y0 + step * 0.5; y < y0 + h - 8; y += step) {
    let col = 0;
    for (let x = x0 + step * 0.5; x < x0 + w - 8; x += step) {
      const horiz = (row + col) % 2 === 0;
      const rw = horiz ? 9.5 : 3.2;
      const rh = horiz ? 3.2 : 9.5;

      // Shadow underside
      d.ctx.fillStyle = 'rgba(10, 12, 15, 0.48)';
      d.ctx.beginPath();
      d.ctx.ellipse(x + 1.4, y + 1.6, rw, rh, 0, 0, Math.PI * 2);
      d.ctx.fill();

      // Raised steel crest
      d.ctx.fillStyle = highlight;
      d.ctx.beginPath();
      d.ctx.ellipse(x, y, rw * 0.9, rh * 0.9, 0, 0, Math.PI * 2);
      d.ctx.fill();

      // Height bump
      d.hctx.fillStyle = '#dcdcdc';
      d.hctx.beginPath();
      d.hctx.ellipse(x, y, rw * 0.95, rh * 0.95, 0, 0, Math.PI * 2);
      d.hctx.fill();

      // Polished tread crest (lower roughness)
      d.rctx.fillStyle = '#525252';
      d.rctx.beginPath();
      d.rctx.ellipse(x, y, rw * 0.85, rh * 0.85, 0, 0, Math.PI * 2);
      d.rctx.fill();

      col++;
    }
    row++;
  }
}

/** Draw weathered diagonal hazard warning stripes in a clipped band. */
function drawHazardBand(
  d: DrawCtx,
  x: number,
  y: number,
  w: number,
  h: number,
  amberHex = '#d4931a',
  darkHex = '#181a1f',
  stripeW = 18
): void {
  d.ctx.save();
  d.ctx.beginPath();
  d.ctx.rect(x, y, w, h);
  d.ctx.clip();

  d.ctx.fillStyle = amberHex;
  d.ctx.fillRect(x, y, w, h);
  d.ctx.fillStyle = darkHex;
  for (let sx = x - h - stripeW; sx < x + w + h + stripeW; sx += stripeW * 2) {
    d.ctx.beginPath();
    d.ctx.moveTo(sx, y);
    d.ctx.lineTo(sx + stripeW, y);
    d.ctx.lineTo(sx + stripeW - h, y + h);
    d.ctx.lineTo(sx - h, y + h);
    d.ctx.closePath();
    d.ctx.fill();
  }
  // Scuffing & chipped industrial paint
  const scuffs = Math.max(24, Math.floor((w * h) / 280));
  for (let i = 0; i < scuffs; i++) {
    const sx = x + d.rand() * w;
    const sy = y + d.rand() * h;
    d.ctx.fillStyle = d.rand() > 0.45 ? 'rgba(54, 48, 44, 0.62)' : 'rgba(128, 54, 22, 0.52)';
    d.ctx.fillRect(sx, sy, 3 + d.rand() * 10, 2 + d.rand() * 4);
  }
  d.ctx.restore();

  d.ctx.fillStyle = '#111317';
  d.ctx.fillRect(x, y - 2, w, 2);
  d.ctx.fillRect(x, y + h, w, 2);
}

/** Add subtle metallic brushed scratches & surface wear across the whole tile. */
function addBrushedWear(d: DrawCtx, count: number, brightAlpha = 0.055, darkAlpha = 0.08): void {
  for (let i = 0; i < count; i++) {
    const x = d.rand() * d.size;
    const y = d.rand() * d.size;
    const horiz = d.rand() > 0.35;
    const len = 10 + d.rand() * 46;
    const thick = 1 + d.rand() * 2;
    const bright = d.rand() > 0.48;
    d.ctx.fillStyle = bright
      ? `rgba(220, 232, 242, ${brightAlpha})`
      : `rgba(10, 12, 16, ${darkAlpha})`;
    d.ctx.fillRect(x, y, horiz ? len : thick, horiz ? thick : len);
    d.rctx.fillStyle = bright ? 'rgba(95, 95, 95, 0.16)' : 'rgba(185, 185, 185, 0.16)';
    d.rctx.fillRect(x, y, horiz ? len : thick, horiz ? thick : len);
  }
}

// ============================================================================
// ZONE 1: FUNDICIÓN INDUSTRIAL — Rusted Diamond-Plate & Slotted Steel Grating
// ============================================================================
function paintFoundryFloor(d: DrawCtx): void {
  const { size, ctx, hctx, rctx, rand } = d;
  const half = size / 2;

  // Base heavy cast iron steel
  ctx.fillStyle = '#48413d';
  ctx.fillRect(0, 0, size, size);
  hctx.fillStyle = '#808080';
  hctx.fillRect(0, 0, size, size);
  rctx.fillStyle = '#929292';
  rctx.fillRect(0, 0, size, size);

  // Subtle plate-to-plate tonal variation across 2x2 bolted panels
  const panelShades = ['#4d4540', '#443d39', '#453e3a', '#4b433e'];
  for (let py = 0; py < 2; py++) {
    for (let px = 0; px < 2; px++) {
      ctx.fillStyle = panelShades[py * 2 + px];
      ctx.fillRect(px * half + 4, py * half + 4, half - 8, half - 8);
    }
  }

  addBrushedWear(d, 520, 0.05, 0.075);

  // Quadrants (0,0) and (1,1): Heavy industrial diamond tread plate
  drawDiamondTreads(d, 16, 16, half - 32, half - 32, 22, 'rgba(218, 210, 200, 0.22)');
  drawDiamondTreads(d, half + 16, half + 16, half - 32, half - 32, 22, 'rgba(218, 210, 200, 0.22)');

  // Quadrants (1,0) and (0,1): Recessed heavy industrial furnace steel grating
  const drawGrateQuad = (qx: number, qy: number) => {
    const gx = qx + 22;
    const gy = qy + 22;
    const gw = half - 44;
    const gh = half - 44;

    // Outer recessed steel frame
    ctx.fillStyle = '#1b1817';
    ctx.fillRect(gx - 4, gy - 4, gw + 8, gh + 8);
    hctx.fillStyle = '#323232';
    hctx.fillRect(gx - 4, gy - 4, gw + 8, gh + 8);

    // Deep furnace void with subtle warm ember/soot glow underneath
    const voidGrad = ctx.createLinearGradient(gx, gy, gx, gy + gh);
    voidGrad.addColorStop(0, '#120d0c');
    voidGrad.addColorStop(0.5, '#22130e');
    voidGrad.addColorStop(1, '#120d0c');
    ctx.fillStyle = voidGrad;
    ctx.fillRect(gx, gy, gw, gh);
    hctx.fillStyle = '#121212';
    hctx.fillRect(gx, gy, gw, gh);
    rctx.fillStyle = '#f0f0f0';
    rctx.fillRect(gx, gy, gw, gh);

    // Heavy horizontal iron grate bars
    for (let by = gy + 8; by < gy + gh - 6; by += 18) {
      ctx.fillStyle = '#534944';
      ctx.fillRect(gx, by, gw, 7);
      ctx.fillStyle = 'rgba(230, 218, 208, 0.22)';
      ctx.fillRect(gx, by, gw, 2);
      ctx.fillStyle = '#241e1c';
      ctx.fillRect(gx, by + 6, gw, 2);

      hctx.fillStyle = '#b4b4b4';
      hctx.fillRect(gx, by, gw, 7);
      rctx.fillStyle = '#686868';
      rctx.fillRect(gx, by, gw, 7);
    }

    // Vertical cross-tie ribs
    for (let bx = gx + 34; bx < gx + gw - 20; bx += 52) {
      ctx.fillStyle = '#473e39';
      ctx.fillRect(bx, gy, 8, gh);
      ctx.fillStyle = 'rgba(220, 210, 200, 0.16)';
      ctx.fillRect(bx, gy, 2, gh);
      hctx.fillStyle = '#c4c4c4';
      hctx.fillRect(bx, gy, 8, gh);
      rctx.fillStyle = '#626262';
      rctx.fillRect(bx, gy, 8, gh);
    }
  };
  drawGrateQuad(half, 0);
  drawGrateQuad(0, half);

  // Recessed beveled plate seams
  drawSeam(d, true, 3);
  drawSeam(d, true, half);
  drawSeam(d, false, 3);
  drawSeam(d, false, half);

  // Subtle weathered hazard strip along one plate edge
  drawHazardBand(d, 16, half - 22, half - 32, 14, '#d9881a', '#181617', 14);
  drawHazardBand(d, half + 16, size - 22, half - 32, 14, '#d9881a', '#181617', 14);

  // Oxidized rust blooms & oil/soot patches (seamlessly wrapped)
  for (let i = 0; i < 60; i++) {
    const rx = rand() * size;
    const ry = rand() * size;
    const rad = 18 + rand() * 54;
    drawWrappedRadial(
      ctx,
      size,
      rx,
      ry,
      rad,
      `rgba(148, 58, 22, ${0.22 + rand() * 0.22})`,
      'rgba(82, 34, 14, 0)'
    );
    drawWrappedRadial(rctx, size, rx, ry, rad * 0.8, 'rgba(235, 235, 235, 0.42)', 'rgba(235, 235, 235, 0)');
  }

  // Heavy hex bolts at plate corners
  const corners = [
    [16, 16], [half - 16, 16], [16, half - 34], [half - 16, half - 34],
    [half + 16, 16], [size - 16, 16], [half + 16, half - 16], [size - 16, half - 16],
    [16, half + 16], [half - 16, half + 16], [16, size - 16], [half - 16, size - 16],
    [half + 16, half + 16], [size - 16, half + 16], [half + 16, size - 34], [size - 16, size - 34],
  ];
  for (const [bx, by] of corners) drawBolt(d, bx, by, 4.4);
}

// ============================================================================
// ZONE 2: AGUJA CIBERNÉTICA — Industrial Concrete Slabs & Recessed Cable Trenches
// ============================================================================
function paintSpireFloor(d: DrawCtx): void {
  const { size, ctx, hctx, rctx, rand } = d;
  const half = size / 2;

  // Base industrial brutalist slate concrete
  ctx.fillStyle = '#4c5560';
  ctx.fillRect(0, 0, size, size);
  hctx.fillStyle = '#848484';
  hctx.fillRect(0, 0, size, size);
  rctx.fillStyle = '#cccbc8'; // Matte concrete
  rctx.fillRect(0, 0, size, size);

  // Subtle cast-concrete aggregate mottling
  for (let i = 0; i < 120; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const rad = 16 + rand() * 48;
    const light = rand() > 0.48;
    drawWrappedRadial(
      ctx,
      size,
      x,
      y,
      rad,
      light ? 'rgba(130, 146, 164, 0.12)' : 'rgba(26, 32, 42, 0.16)',
      'rgba(60, 68, 78, 0)'
    );
  }

  // Fine mineral concrete grit & pitted pores
  for (let i = 0; i < 1600; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const sz = 1 + rand() * 2.2;
    const dark = rand() > 0.45;
    ctx.fillStyle = dark ? 'rgba(18, 24, 32, 0.22)' : 'rgba(185, 200, 215, 0.14)';
    ctx.fillRect(x, y, sz, sz);
    hctx.fillStyle = dark ? 'rgba(60, 60, 60, 0.28)' : 'rgba(165, 165, 165, 0.20)';
    hctx.fillRect(x, y, sz, sz);
  }

  // Hairline concrete expansion fractures
  ctx.strokeStyle = 'rgba(18, 22, 28, 0.45)';
  hctx.strokeStyle = 'rgba(35, 35, 35, 0.65)';
  ctx.lineWidth = 1.4;
  hctx.lineWidth = 1.8;
  for (let c = 0; c < 6; c++) {
    let cx = 24 + rand() * (size - 48);
    let cy = 24 + rand() * (size - 48);
    ctx.beginPath();
    hctx.beginPath();
    ctx.moveTo(cx, cy);
    hctx.moveTo(cx, cy);
    for (let s = 0; s < 5; s++) {
      cx += (rand() - 0.5) * 38;
      cy += (rand() - 0.5) * 38;
      ctx.lineTo(cx, cy);
      hctx.lineTo(cx, cy);
    }
    ctx.stroke();
    hctx.stroke();
  }

  // Recessed bolted steel cable trench running horizontally through center
  const trenchY = half - 32;
  const trenchH = 64;
  ctx.fillStyle = '#1e2630';
  ctx.fillRect(0, trenchY, size, trenchH);
  hctx.fillStyle = '#282828';
  hctx.fillRect(0, trenchY, size, trenchH);
  rctx.fillStyle = '#585858';
  rctx.fillRect(0, trenchY, size, trenchH);

  // Subtle recessed cyan-steel data conduits inside trench
  ctx.fillStyle = '#1d5d72';
  ctx.fillRect(0, trenchY + 18, size, 7);
  ctx.fillStyle = 'rgba(72, 212, 240, 0.55)';
  ctx.fillRect(0, trenchY + 20, size, 2);
  ctx.fillStyle = '#19495c';
  ctx.fillRect(0, trenchY + 39, size, 7);
  ctx.fillStyle = 'rgba(56, 189, 248, 0.42)';
  ctx.fillRect(0, trenchY + 41, size, 2);

  // Protective cast-steel trench crossbars over the conduits
  for (let bx = 6; bx < size; bx += 28) {
    ctx.fillStyle = '#3b444f';
    ctx.fillRect(bx, trenchY + 4, 14, trenchH - 8);
    ctx.fillStyle = 'rgba(195, 214, 232, 0.22)';
    ctx.fillRect(bx, trenchY + 4, 3, trenchH - 8);
    ctx.fillStyle = '#141920';
    ctx.fillRect(bx + 12, trenchY + 4, 2, trenchH - 8);

    hctx.fillStyle = '#c0c0c0';
    hctx.fillRect(bx, trenchY + 4, 14, trenchH - 8);
    rctx.fillStyle = '#5c5c5c';
    rctx.fillRect(bx, trenchY + 4, 14, trenchH - 8);
  }

  // Heavy steel flange rails bordering the cable trench
  ctx.fillStyle = '#333b44';
  ctx.fillRect(0, trenchY - 12, size, 12);
  ctx.fillRect(0, trenchY + trenchH, size, 12);
  hctx.fillStyle = '#a4a4a4';
  hctx.fillRect(0, trenchY - 12, size, 12);
  hctx.fillRect(0, trenchY + trenchH, size, 12);
  rctx.fillStyle = '#666666';
  rctx.fillRect(0, trenchY - 12, size, 12);
  rctx.fillRect(0, trenchY + trenchH, size, 12);

  // Weathered industrial hazard stripes flanking the top trench flange
  drawHazardBand(d, 0, trenchY - 24, size, 11, '#caa022', '#171c24', 16);

  // Concrete slab expansion joints
  drawSeam(d, true, 3, 0, size, 6);
  drawSeam(d, false, 3, 0, trenchY - 26, 6);
  drawSeam(d, false, half, 0, trenchY - 26, 6);
  drawSeam(d, false, 128, trenchY + trenchH + 12, size, 6);
  drawSeam(d, false, 384, trenchY + trenchH + 12, size, 6);

  // Flange anchor bolts
  for (let x = 24; x < size; x += 64) {
    drawBolt(d, x, trenchY - 6, 3.6);
    drawBolt(d, x, trenchY + trenchH + 6, 3.6);
  }

  // Subtle damp industrial grime & rust streaks near seams
  for (let i = 0; i < 36; i++) {
    const rx = rand() * size;
    const ry = rand() * size;
    const rad = 16 + rand() * 44;
    drawWrappedRadial(ctx, size, rx, ry, rad, 'rgba(32, 42, 54, 0.24)', 'rgba(32, 42, 54, 0)');
  }
}

// ============================================================================
// ZONE 3: ARENA DEL VACÍO — Forged Obsidian-Alloy Interlocking Deck Plates
// ============================================================================
function paintVoidFloor(d: DrawCtx): void {
  const { size, ctx, hctx, rctx, rand } = d;
  const half = size / 2;

  // Forged dark basalt-alloy base
  ctx.fillStyle = '#363042';
  ctx.fillRect(0, 0, size, size);
  hctx.fillStyle = '#747474';
  hctx.fillRect(0, 0, size, size);
  rctx.fillStyle = '#848484';
  rctx.fillRect(0, 0, size, size);

  addBrushedWear(d, 580, 0.055, 0.085);

  // 2x2 beveled octagonal forged alloy deck plates
  const drawOctaPlate = (ox: number, oy: number) => {
    const pad = 12;
    const cut = 36;
    const x0 = ox + pad;
    const y0 = oy + pad;
    const x1 = ox + half - pad;
    const y1 = oy + half - pad;

    const traceOcta = (t: CanvasRenderingContext2D, inset = 0) => {
      const a = x0 + inset;
      const b = y0 + inset;
      const c = x1 - inset;
      const e = y1 - inset;
      const k = Math.max(8, cut - inset * 0.6);
      t.beginPath();
      t.moveTo(a + k, b);
      t.lineTo(c - k, b);
      t.lineTo(c, b + k);
      t.lineTo(c, e - k);
      t.lineTo(c - k, e);
      t.lineTo(a + k, e);
      t.lineTo(a, e - k);
      t.lineTo(a, b + k);
      t.closePath();
    };

    // Deep recessed perimeter channel
    traceOcta(ctx, -4);
    ctx.fillStyle = '#14111c';
    ctx.fill();
    traceOcta(hctx, -4);
    hctx.fillStyle = '#1e1e1e';
    hctx.fill();

    // Raised beveled alloy plate
    traceOcta(ctx, 2);
    const pg = ctx.createLinearGradient(x0, y0, x1, y1);
    pg.addColorStop(0, '#494159');
    pg.addColorStop(0.5, '#3b3449');
    pg.addColorStop(1, '#2f293b');
    ctx.fillStyle = pg;
    ctx.fill();

    traceOcta(hctx, 2);
    hctx.fillStyle = '#a8a8a8';
    hctx.fill();

    traceOcta(rctx, 2);
    rctx.fillStyle = '#6c6c6c';
    rctx.fill();

    // Weathered tarnished-bronze inlaid trim ring
    traceOcta(ctx, 18);
    ctx.strokeStyle = 'rgba(196, 146, 58, 0.58)';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    traceOcta(hctx, 18);
    hctx.strokeStyle = '#525252';
    hctx.lineWidth = 4;
    hctx.stroke();

    // Inner recessed traction grooves
    const cx = ox + half / 2;
    const cy = oy + half / 2;
    for (let g = -44; g <= 44; g += 16) {
      ctx.fillStyle = 'rgba(16, 12, 24, 0.55)';
      ctx.fillRect(cx - 48, cy + g - 2, 96, 4);
      ctx.fillStyle = 'rgba(180, 168, 206, 0.14)';
      ctx.fillRect(cx - 48, cy + g + 2, 96, 1.5);

      hctx.fillStyle = '#5a5a5a';
      hctx.fillRect(cx - 48, cy + g - 2, 96, 4);
    }

    // Center lock nut
    drawBolt(d, cx, cy, 5.2);
  };

  drawOctaPlate(0, 0);
  drawOctaPlate(half, 0);
  drawOctaPlate(0, half);
  drawOctaPlate(half, half);

  // Corner gusset anchor bolts where octagonal bevels meet
  const gussets = [
    [0, 0], [half, 0], [0, half], [half, half], [size, 0], [0, size], [size, size], [half, size], [size, half],
  ];
  for (const [gx, gy] of gussets) {
    drawBolt(d, gx, gy, 5.5);
  }

  // Weathered metallic dust & oxidation patches
  for (let i = 0; i < 45; i++) {
    const rx = rand() * size;
    const ry = rand() * size;
    const rad = 18 + rand() * 48;
    drawWrappedRadial(
      ctx,
      size,
      rx,
      ry,
      rad,
      `rgba(92, 66, 118, ${0.14 + rand() * 0.14})`,
      'rgba(40, 30, 56, 0)'
    );
    drawWrappedRadial(rctx, size, rx, ry, rad * 0.75, 'rgba(220, 220, 220, 0.34)', 'rgba(220, 220, 220, 0)');
  }
}

// ============================================================================
// ZONE 4: REACTOR DE PLASMA — Grated Steel Catwalk & Coolant Conduit Deck
// ============================================================================
function paintReactorFloor(d: DrawCtx): void {
  const { size, ctx, hctx, rctx, rand } = d;
  const half = size / 2;

  // Deep sub-deck shadow beneath catwalk grating
  ctx.fillStyle = '#111c1b';
  ctx.fillRect(0, 0, size, size);
  hctx.fillStyle = '#161616';
  hctx.fillRect(0, 0, size, size);
  rctx.fillStyle = '#ebebeb';
  rctx.fillRect(0, 0, size, size);

  // Recessed industrial coolant pipes visible beneath the steel grating
  const drawSubPipe = (py: number, ph: number) => {
    const pg = ctx.createLinearGradient(0, py, 0, py + ph);
    pg.addColorStop(0, '#0e2c26');
    pg.addColorStop(0.35, '#1d6b58');
    pg.addColorStop(0.55, '#2b8a72');
    pg.addColorStop(1, '#0c221e');
    ctx.fillStyle = pg;
    ctx.fillRect(0, py, size, ph);
    hctx.fillStyle = '#383838';
    hctx.fillRect(0, py, size, ph);
  };
  drawSubPipe(78, 30);
  drawSubPipe(334, 30);

  // Open-grid industrial steel catwalk grating mesh across full deck
  const pitch = 24;
  for (let y = 0; y < size; y += pitch) {
    ctx.fillStyle = '#3b4a48';
    ctx.fillRect(0, y, size, 6);
    ctx.fillStyle = 'rgba(192, 228, 218, 0.22)';
    ctx.fillRect(0, y, size, 2);
    hctx.fillStyle = '#a6a6a6';
    hctx.fillRect(0, y, size, 6);
    rctx.fillStyle = '#646464';
    rctx.fillRect(0, y, size, 6);
  }
  for (let x = 0; x < size; x += pitch) {
    ctx.fillStyle = '#364442';
    ctx.fillRect(x, 0, 5, size);
    ctx.fillStyle = 'rgba(186, 220, 212, 0.16)';
    ctx.fillRect(x, 0, 1.5, size);
    hctx.fillStyle = '#9c9c9c';
    hctx.fillRect(x, 0, 5, size);
    rctx.fillStyle = '#686868';
    rctx.fillRect(x, 0, 5, size);
  }

  // Heavy solid riveted steel structural I-beam cross-frame (center & edges)
  const drawBeamH = (by: number, bh: number) => {
    ctx.fillStyle = '#404f4d';
    ctx.fillRect(0, by, size, bh);
    ctx.fillStyle = 'rgba(205, 232, 226, 0.18)';
    ctx.fillRect(0, by + 2, size, 2);
    ctx.fillStyle = '#171f1e';
    ctx.fillRect(0, by, size, 2);
    ctx.fillRect(0, by + bh - 2, size, 2);

    hctx.fillStyle = '#c8c8c8';
    hctx.fillRect(0, by, size, bh);
    rctx.fillStyle = '#5c5c5c';
    rctx.fillRect(0, by, size, bh);
  };
  const drawBeamV = (bx: number, bw: number) => {
    ctx.fillStyle = '#3d4c4a';
    ctx.fillRect(bx, 0, bw, size);
    ctx.fillStyle = 'rgba(205, 232, 226, 0.16)';
    ctx.fillRect(bx + 2, 0, 2, size);
    ctx.fillStyle = '#171f1e';
    ctx.fillRect(bx, 0, 2, size);
    ctx.fillRect(bx + bw - 2, 0, 2, size);

    hctx.fillStyle = '#c8c8c8';
    hctx.fillRect(bx, 0, bw, size);
    rctx.fillStyle = '#5c5c5c';
    rctx.fillRect(bx, 0, bw, size);
  };

  drawBeamH(0, 24);
  drawBeamH(size - 24, 24);
  drawBeamH(half - 22, 44);
  drawBeamV(0, 22);
  drawBeamV(size - 22, 22);
  drawBeamV(half - 20, 40);

  // Subtle diamond grip treads on center structural spine
  drawDiamondTreads(d, 26, half - 18, half - 50, 36, 18, 'rgba(200, 234, 226, 0.22)');
  drawDiamondTreads(d, half + 24, half - 18, half - 50, 36, 18, 'rgba(200, 234, 226, 0.22)');

  // Muted industrial emerald status pin-line recessed in center beam
  ctx.fillStyle = 'rgba(32, 198, 148, 0.52)';
  ctx.fillRect(0, half - 2, size, 4);

  // Oil stains & verdigris/rust oxidation on catwalk steel
  for (let i = 0; i < 42; i++) {
    const rx = rand() * size;
    const ry = rand() * size;
    const rad = 14 + rand() * 40;
    const isRust = rand() > 0.55;
    drawWrappedRadial(
      ctx,
      size,
      rx,
      ry,
      rad,
      isRust ? 'rgba(118, 62, 28, 0.24)' : 'rgba(18, 28, 26, 0.30)',
      'rgba(24, 34, 32, 0)'
    );
    drawWrappedRadial(rctx, size, rx, ry, rad * 0.8, 'rgba(225, 225, 225, 0.36)', 'rgba(225, 225, 225, 0)');
  }

  // Rivets along beams
  for (let p = 32; p < size; p += 48) {
    drawBolt(d, p, 12, 3.6);
    drawBolt(d, p, size - 12, 3.6);
    drawBolt(d, 11, p, 3.6);
    drawBolt(d, size - 11, p, 3.6);
  }
  drawBolt(d, half - 10, half - 10, 4.4);
  drawBolt(d, half + 10, half - 10, 4.4);
  drawBolt(d, half - 10, half + 10, 4.4);
  drawBolt(d, half + 10, half + 10, 4.4);
}

// ============================================================================
// ZONE 5: CIUDADELA HIPERVELOZ — Armored Alloy Track Deck & Machined Treads
// ============================================================================
function paintCitadelFloor(d: DrawCtx): void {
  const { size, ctx, hctx, rctx, rand } = d;
  const half = size / 2;

  // Heavy dark forged titanium-crimson armored steel
  ctx.fillStyle = '#3d3338';
  ctx.fillRect(0, 0, size, size);
  hctx.fillStyle = '#828282';
  hctx.fillRect(0, 0, size, size);
  rctx.fillStyle = '#7e7e7e';
  rctx.fillRect(0, 0, size, size);

  // Side armor deck bolsters (left & right 112px)
  ctx.fillStyle = '#32282d';
  ctx.fillRect(0, 0, 112, size);
  ctx.fillRect(size - 112, 0, 112, size);
  hctx.fillStyle = '#9a9a9a';
  hctx.fillRect(0, 0, 112, size);
  hctx.fillRect(size - 112, 0, 112, size);

  addBrushedWear(d, 620, 0.06, 0.085);

  // Diamond treads on outer armor bolsters
  drawDiamondTreads(d, 14, 14, 84, size - 28, 22, 'rgba(232, 210, 216, 0.20)');
  drawDiamondTreads(d, size - 98, 14, 84, size - 28, 22, 'rgba(232, 210, 216, 0.20)');

  // Center armored runner lane with machined traction ribs
  const laneX = 116;
  const laneW = size - 232;
  ctx.fillStyle = '#44383e';
  ctx.fillRect(laneX, 0, laneW, size);

  for (let ry = 8; ry < size; ry += 16) {
    ctx.fillStyle = 'rgba(16, 12, 16, 0.45)';
    ctx.fillRect(laneX + 12, ry, laneW - 24, 4);
    ctx.fillStyle = 'rgba(230, 206, 214, 0.14)';
    ctx.fillRect(laneX + 12, ry + 4, laneW - 24, 1.5);
    hctx.fillStyle = '#585858';
    hctx.fillRect(laneX + 12, ry, laneW - 24, 4);
  }

  // Weathered recessed crimson & antique-gold directional traction chevrons
  for (let cy = 64; cy < size; cy += 128) {
    const drawChev = (t: CanvasRenderingContext2D, yOff: number, fill: string) => {
      t.fillStyle = fill;
      t.beginPath();
      t.moveTo(half, cy - 32 + yOff);
      t.lineTo(half + 86, cy + 16 + yOff);
      t.lineTo(half + 86, cy + 38 + yOff);
      t.lineTo(half, cy - 10 + yOff);
      t.lineTo(half - 86, cy + 38 + yOff);
      t.lineTo(half - 86, cy + 16 + yOff);
      t.closePath();
      t.fill();
    };

    // Dark recessed groove border
    drawChev(ctx, 2, '#1a1115');
    drawChev(hctx, 0, '#444444');
    // Brushed weathered crimson inlay
    drawChev(ctx, 0, 'rgba(188, 42, 66, 0.72)');
    // Thin tarnished gold edge accent
    ctx.strokeStyle = 'rgba(218, 168, 62, 0.65)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(half - 84, cy + 16);
    ctx.lineTo(half, cy - 31);
    ctx.lineTo(half + 84, cy + 16);
    ctx.stroke();

    // Scuffing over painted chevrons so they feel worn and industrial
    for (let s = 0; s < 35; s++) {
      const sx = half - 82 + rand() * 164;
      const sy = cy - 30 + rand() * 68;
      ctx.fillStyle = 'rgba(48, 38, 44, 0.58)';
      ctx.fillRect(sx, sy, 3 + rand() * 10, 2 + rand() * 5);
    }
  }

  // Longitudinal brass-steel lane guide rails
  ctx.fillStyle = '#9a7836';
  ctx.fillRect(laneX - 4, 0, 5, size);
  ctx.fillRect(laneX + laneW - 1, 0, 5, size);
  rctx.fillStyle = '#4c4c4c';
  rctx.fillRect(laneX - 4, 0, 5, size);
  rctx.fillRect(laneX + laneW - 1, 0, 5, size);

  // Heavy bolted armor plate seams
  drawSeam(d, true, 3);
  drawSeam(d, true, half);
  drawSeam(d, false, 112);
  drawSeam(d, false, size - 112);

  // Scorch & wear streaks along high-speed deck
  for (let i = 0; i < 42; i++) {
    const rx = rand() * size;
    const ry = rand() * size;
    const rad = 16 + rand() * 44;
    drawWrappedRadial(ctx, size, rx, ry, rad, 'rgba(26, 14, 18, 0.28)', 'rgba(26, 14, 18, 0)');
    drawWrappedRadial(rctx, size, rx, ry, rad * 0.75, 'rgba(220, 220, 220, 0.34)', 'rgba(220, 220, 220, 0)');
  }

  // Countersunk titanium armor bolts
  for (let y = 24; y < size; y += 64) {
    drawBolt(d, 100, y, 4.0);
    drawBolt(d, size - 100, y, 4.0);
    drawBolt(d, 12, y, 3.8);
    drawBolt(d, size - 12, y, 3.8);
  }
}

const ZONE_SEEDS: Record<ZoneId, number> = {
  foundry: 104729,
  spire: 219847,
  void: 334913,
  reactor: 448129,
  citadel: 559301,
};

const ZONE_NORMAL_STRENGTH: Record<ZoneId, number> = {
  foundry: 3.4,
  spire: 2.8,
  void: 3.1,
  reactor: 3.5,
  citadel: 3.0,
};

/**
 * Generates a 512x512 seamless procedural 90s industrial sci-fi PBR floor texture set
 * (albedo, tangent-space normal, roughness) tailored to the specified zone.
 */
export function createZoneFloorPBR(zone: ZoneId): FloorPBRSet {
  const size = 512;
  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = size;
  albedoCanvas.height = size;
  const ctx = albedoCanvas.getContext('2d')!;

  const heightCanvas = document.createElement('canvas');
  heightCanvas.width = size;
  heightCanvas.height = size;
  const hctx = heightCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rctx = roughCanvas.getContext('2d')!;

  const d: DrawCtx = {
    size,
    ctx,
    hctx,
    rctx,
    rand: mulberry32(ZONE_SEEDS[zone]),
  };

  if (zone === 'foundry') paintFoundryFloor(d);
  else if (zone === 'spire') paintSpireFloor(d);
  else if (zone === 'void') paintVoidFloor(d);
  else if (zone === 'reactor') paintReactorFloor(d);
  else paintCitadelFloor(d);

  const normalCanvas = buildNormalCanvasFromHeight(heightCanvas, ZONE_NORMAL_STRENGTH[zone]);

  return {
    albedo: wrapCanvasTexture(albedoCanvas, true),
    normal: wrapCanvasTexture(normalCanvas, false),
    roughness: wrapCanvasTexture(roughCanvas, false),
  };
}

/**
 * Scales the UVs of a BoxGeometry per-face in world units so textures tile crisply
 * on tops, bottoms, and vertical sides without stretching or aspect-ratio distortion.
 *
 * BoxGeometry face order:
 *   0 (+x), 1 (-x): u spans d (depth), v spans h (height)
 *   2 (+y), 3 (-y): u spans w (width), v spans d (depth)
 *   4 (+z), 5 (-z): u spans w (width), v spans h (height)
 */
export function applyWorldBoxUVs(
  geo: THREE.BoxGeometry,
  w: number,
  h: number,
  d: number,
  floorTileSize = 3.2,
  sideTileSize = 3.6,
  sideTileHeight = sideTileSize,
  floorTileDepth = floorTileSize
): void {
  const uv = geo.attributes.uv as THREE.BufferAttribute;
  if (!uv || uv.count < 24) return;

  const faceScales: Array<[number, number]> = [
    [d / sideTileSize, h / sideTileHeight],   // 0: +x side
    [d / sideTileSize, h / sideTileHeight],   // 1: -x side
    [w / floorTileSize, d / floorTileDepth],  // 2: +y walkable floor top
    [w / floorTileSize, d / floorTileDepth],  // 3: -y underside
    [w / sideTileSize, h / sideTileHeight],   // 4: +z front side
    [w / sideTileSize, h / sideTileHeight],   // 5: -z back side
  ];

  for (let face = 0; face < 6; face++) {
    const [su, sv] = faceScales[face];
    const base = face * 4;
    for (let v = 0; v < 4; v++) {
      const idx = base + v;
      uv.setXY(idx, uv.getX(idx) * su, uv.getY(idx) * sv);
    }
  }
  uv.needsUpdate = true;
}
