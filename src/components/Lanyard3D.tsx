import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, ThreeEvent, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { MoodConfig } from '../lib/themes';

interface LanyardProps {
  mood: MoodConfig;
  eventSourceRef?: React.RefObject<HTMLElement | null>;
  isMobile?: boolean;
  onFirstGrab?: () => void;
  flipped: boolean;
  onToggleFlip: () => void;
}

/* -------------------------------------------------------------------------- */
/* Procedural High-DPI Canvas Textures (Strap + Front ID + Back ID)           */
/* -------------------------------------------------------------------------- */
function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function createStrapTexture(_mood: MoodConfig): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  // Warm burnt-orange woven fabric strap
  ctx.fillStyle = '#E86A17';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle woven fabric rib lines
  ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
  for (let y = 0; y < canvas.height; y += 6) {
    ctx.fillRect(0, y, canvas.width, 2);
  }

  // Cream starburst / sparkle motifs along the strap
  const drawStarburst = (cx: number, cy: number, spikes: number, outerR: number, innerR: number) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = (i * Math.PI) / spikes;
      if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fillStyle = '#FDF4D6';
    ctx.fill();
    ctx.restore();
  };

  for (let y = 80; y < canvas.height; y += 220) {
    drawStarburst(56, y, 8, 42, 16);
    drawStarburst(200, y + 110, 8, 46, 18);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function drawCardFront(
  canvas: HTMLCanvasElement,
  _mood: MoodConfig,
  portraitImg: HTMLImageElement | null
) {
  const W = 1024;
  const H = 1480;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  // 1. Warm Cream / Ivory Paper Base (#FDF8E7)
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, '#FEFBEB');
  bgGrad.addColorStop(0.5, '#FBF5DF');
  bgGrad.addColorStop(1, '#F6EED2');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Subtle organic paper crease / fold lines
  ctx.save();
  ctx.strokeStyle = 'rgba(180, 165, 130, 0.14)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, H * 0.34);
  ctx.lineTo(W, H * 0.29);
  ctx.moveTo(W * 0.56, 0);
  ctx.lineTo(W * 0.52, H);
  ctx.moveTo(0, H * 0.72);
  ctx.lineTo(W, H * 0.77);
  ctx.stroke();
  ctx.restore();

  // 2. Top Cutout Zine Typography ("your new" / "designer" / "favorite")
  // Top black tilted box: "your new"
  ctx.save();
  ctx.translate(W / 2, 238);
  ctx.rotate(-0.025);
  ctx.fillStyle = '#18181B';
  ctx.fillRect(-248, -42, 496, 84);
  ctx.fillStyle = '#FEFBEB';
  ctx.font = '800 58px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('your new', 0, 2);
  ctx.restore();

  // Middle bold outlined slab-serif: "designer"
  ctx.save();
  ctx.translate(W / 2, 355);
  ctx.font = '900 150px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 18;
  ctx.strokeStyle = '#FFFFFF';
  ctx.strokeText('designer', 0, 0);
  ctx.fillStyle = '#18181B';
  ctx.fillText('designer', 0, 0);
  ctx.restore();

  // Bottom black tilted box: "favorite"
  ctx.save();
  ctx.translate(W / 2, 472);
  ctx.rotate(0.02);
  ctx.fillStyle = '#18181B';
  ctx.fillRect(-235, -42, 470, 84);
  ctx.fillStyle = '#FEFBEB';
  ctx.font = '800 58px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('favorite', 0, 2);
  ctx.restore();

  // 3. Center Rounded Square Portrait of Dzikra
  const pw = 540;
  const ph = 540;
  const px = (W - pw) / 2;
  const py = 575;

  ctx.save();
  roundRectPath(ctx, px, py, pw, ph, 34);
  ctx.clip();

  if (portraitImg && portraitImg.complete && portraitImg.naturalWidth > 0) {
    const imgRatio = portraitImg.naturalWidth / portraitImg.naturalHeight;
    const boxRatio = pw / ph;
    let drawW = pw;
    let drawH = ph;
    let drawX = px;
    let drawY = py;
    if (imgRatio > boxRatio) {
      drawW = ph * imgRatio;
      drawX = px - (drawW - pw) / 2;
    } else {
      drawH = pw / imgRatio;
      drawY = py - (drawH - ph) * 0.22;
    }
    ctx.drawImage(portraitImg, drawX, drawY, drawW, drawH);
  } else {
    ctx.fillStyle = '#E5E7EB';
    ctx.fillRect(px, py, pw, ph);
  }
  ctx.restore();

  // Subtle paper border around portrait
  roundRectPath(ctx, px, py, pw, ph, 34);
  ctx.strokeStyle = 'rgba(24, 24, 27, 0.12)';
  ctx.lineWidth = 3;
  ctx.stroke();

  // 4. Yellow Highlighter Strip + Name ("Dzikra S. Ramadhan")
  ctx.save();
  ctx.translate(W / 2, 1192);
  ctx.rotate(-0.008);
  ctx.fillStyle = '#FDE047';
  ctx.fillRect(-285, -24, 570, 48);
  ctx.fillStyle = '#18181B';
  ctx.font = '800 44px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Dzikra S. Ramadhan', 0, 2);
  ctx.restore();

  // 5. Subtitle Role
  ctx.fillStyle = '#52525B';
  ctx.font = '600 30px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Creative Developer & Designer', W / 2, 1258);

  // 6. Centered Crisp Barcode at Bottom
  const bars = [4, 2, 7, 3, 2, 5, 2, 4, 6, 2, 4, 2, 6, 3, 2, 5, 6, 2, 4, 2, 5, 3, 4];
  const totalBarW = bars.reduce((acc, b, idx) => acc + b + (idx % 2 === 0 ? 6 : 4), 0);
  let bx = (W - totalBarW) / 2;
  const by = 1324;
  const bh = 74;
  ctx.fillStyle = '#27272A';
  for (let i = 0; i < bars.length; i++) {
    const bw = bars[i]!;
    ctx.fillRect(bx, by, bw, bh);
    bx += bw + (i % 2 === 0 ? 6 : 4);
  }

  // Subtle outer card edge highlight
  roundRectPath(ctx, 10, 10, W - 20, H - 20, 64);
  ctx.strokeStyle = 'rgba(24, 24, 27, 0.08)';
  ctx.lineWidth = 3;
  ctx.stroke();
}

function drawCardBack(canvas: HTMLCanvasElement, _mood: MoodConfig) {
  const W = 1024;
  const H = 1480;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  // 1. Matching Warm Cream / Ivory Paper Base
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, '#FEFBEB');
  bgGrad.addColorStop(0.5, '#FBF5DF');
  bgGrad.addColorStop(1, '#F6EED2');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Subtle paper fold lines
  ctx.save();
  ctx.strokeStyle = 'rgba(180, 165, 130, 0.14)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, H * 0.28);
  ctx.lineTo(W, H * 0.32);
  ctx.moveTo(W * 0.48, 0);
  ctx.lineTo(W * 0.52, H);
  ctx.stroke();
  ctx.restore();

  // 2. Burnt-Orange Security / Pass Strip (matches lanyard strap!)
  ctx.fillStyle = '#E86A17';
  ctx.fillRect(0, 175, W, 74);

  ctx.fillStyle = '#FEFBEB';
  ctx.font = '700 25px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('CREATOR PASS  •  VERIFIED EDITION 2026', W / 2, 221);

  // 3. Holder Identity
  ctx.textAlign = 'left';
  ctx.fillStyle = '#E86A17';
  ctx.font = '700 24px "JetBrains Mono", monospace';
  ctx.fillText('// PASS HOLDER', 84, 345);

  ctx.fillStyle = '#18181B';
  ctx.font = '800 58px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Dzikra Septa', 84, 428);
  ctx.fillText('Ramadhan', 84, 498);

  ctx.fillStyle = '#52525B';
  ctx.font = '500 28px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Product Designer & Creative Developer', 84, 560);
  ctx.fillText('Jakarta, Indonesia · Working Globally', 84, 604);

  // 4. Yellow Highlighter Section Header ("// CORE CAPABILITIES")
  ctx.save();
  ctx.translate(84, 695);
  ctx.fillStyle = '#FDE047';
  ctx.fillRect(0, -20, 340, 42);
  ctx.fillStyle = '#18181B';
  ctx.font = '700 23px "JetBrains Mono", monospace';
  ctx.fillText('// CORE CAPABILITIES', 12, 9);
  ctx.restore();

  const chips = [
    ['REACT / NEXT.JS', 'TYPESCRIPT'],
    ['THREE.JS / WEBGL', 'FRAMER / FIGMA'],
    ['DESIGN SYSTEMS', 'NODE / SQL'],
  ];
  chips.forEach((row, rIdx) => {
    row.forEach((label, cIdx) => {
      const cx = 84 + cIdx * 438;
      const cy = 748 + rIdx * 86;
      roundRectPath(ctx, cx, cy, 416, 66, 16);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = 'rgba(24, 24, 27, 0.14)';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = '#18181B';
      ctx.font = '600 23px "JetBrains Mono", monospace';
      ctx.fillText(label, cx + 26, cy + 41);
    });
  });

  // 5. Crisp Dark-Ink QR Matrix Box on Bottom Left
  const qx = 84;
  const qy = 1075;
  const qs = 230;
  roundRectPath(ctx, qx, qy, qs, qs, 24);
  ctx.fillStyle = '#18181B';
  ctx.fill();

  ctx.fillStyle = '#FEFBEB';
  const cells = 9;
  const cellS = (qs - 44) / cells;
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      const corner = (r < 3 && c < 3) || (r < 3 && c >= cells - 3) || (r >= cells - 3 && c < 3);
      const hash = (r * 17 + c * 31 + r * c) % 5;
      if (corner || hash === 0 || hash === 2) {
        ctx.fillRect(qx + 22 + c * cellS, qy + 22 + r * cellS, cellS - 2, cellS - 2);
      }
    }
  }

  // 6. Serial No & Signature on Bottom Right
  ctx.fillStyle = '#71717A';
  ctx.font = '600 22px "JetBrains Mono", monospace';
  ctx.fillText('PASS SERIAL NO.', 356, 1125);
  ctx.fillStyle = '#18181B';
  ctx.font = '700 32px "JetBrains Mono", monospace';
  ctx.fillText('DSR-ID-2026-001', 356, 1170);

  ctx.fillStyle = '#E86A17';
  ctx.font = 'italic 64px Georgia, "Times New Roman", serif';
  ctx.fillText('Dzikra S. Ramadhan', 356, 1266);

  ctx.fillStyle = '#71717A';
  ctx.font = '500 21px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('TAP FLIP BUTTON OR DOUBLE-CLICK', W / 2, 1405);

  roundRectPath(ctx, 10, 10, W - 20, H - 20, 64);
  ctx.strokeStyle = 'rgba(24, 24, 27, 0.08)';
  ctx.lineWidth = 3;
  ctx.stroke();
}

/* -------------------------------------------------------------------------- */
/* Extruded Rounded Card Geometry with Real Punched Lanyard Slot Hole         */
/* -------------------------------------------------------------------------- */
function createCardGeometry(width: number, height: number, radius: number, depth: number) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;

  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - rFix(radius));
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);

  const hole = new THREE.Path();
  const hw = 0.28;
  const hh = 0.068;
  const hr = hh / 2;
  const hx = -hw / 2;
  const hy = height / 2 - 0.145;

  hole.moveTo(hx + hr, hy);
  hole.lineTo(hx + hw - hr, hy);
  hole.quadraticCurveTo(hx + hw, hy, hx + hw, hy + hr);
  hole.quadraticCurveTo(hx + hw, hy + hh, hx + hw - hr, hy + hh);
  hole.lineTo(hx + hr, hy + hh);
  hole.quadraticCurveTo(hx, hy + hh, hx, hy + hr);
  hole.quadraticCurveTo(hx, hy, hx + hr, hy);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.014,
    bevelThickness: 0.014,
  });
  geo.center();
  return geo;
}

function rFix(r: number) {
  return r;
}

function updateRibbonMesh(
  geo: THREE.BufferGeometry,
  points: THREE.Vector3[],
  width: number,
  twistBottom: number
) {
  const segs = points.length - 1;
  const posAttr = geo.attributes.position as THREE.BufferAttribute;
  const normAttr = geo.attributes.normal as THREE.BufferAttribute;

  const tangent = new THREE.Vector3();
  const side = new THREE.Vector3();
  const normal = new THREE.Vector3();

  for (let i = 0; i <= segs; i++) {
    const p = points[i]!;
    if (i < segs) {
      tangent.subVectors(points[i + 1]!, p).normalize();
    } else {
      tangent.subVectors(p, points[i - 1]!).normalize();
    }

    const t = i / segs;
    const angle = twistBottom * Math.pow(t, 1.3);
    side.set(Math.cos(angle), 0, Math.sin(angle));
    normal.crossVectors(tangent, side).normalize();
    if (normal.lengthSq() < 0.0001) {
      normal.set(0, 0, 1);
    }
    side.crossVectors(normal, tangent).normalize().multiplyScalar(width * 0.5);

    const idx = i * 2;
    posAttr.setXYZ(idx, p.x - side.x, p.y - side.y, p.z - side.z);
    posAttr.setXYZ(idx + 1, p.x + side.x, p.y + side.y, p.z + side.z);

    normAttr.setXYZ(idx, normal.x, normal.y, normal.z);
    normAttr.setXYZ(idx + 1, normal.x, normal.y, normal.z);
  }

  posAttr.needsUpdate = true;
  normAttr.needsUpdate = true;
  geo.computeBoundingSphere();
}

function createRibbonBufferGeometry(segments: number): THREE.BufferGeometry {
  const geo = new THREE.BufferGeometry();
  const vertices = new Float32Array((segments + 1) * 2 * 3);
  const normals = new Float32Array((segments + 1) * 2 * 3);
  const uvs = new Float32Array((segments + 1) * 2 * 2);
  const indices: number[] = [];

  for (let i = 0; i <= segments; i++) {
    const v = (i / segments) * 1.35;
    uvs[i * 4 + 0] = 0;
    uvs[i * 4 + 1] = v;
    uvs[i * 4 + 2] = 1;
    uvs[i * 4 + 3] = v;

    if (i < segments) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, c, b, b, c, d);
    }
  }

  geo.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

/* -------------------------------------------------------------------------- */
/* Interactive 3D Physics Scene (Responsive Desktop + Dedicated Mobile Stage) */
/* -------------------------------------------------------------------------- */
const CARD_W = 2.22;
const CARD_H = 3.21;
const ROPE_NODES = 22;
const CURVE_SAMPLES = 36;

function LanyardPhysicsScene({
  mood,
  isMobile,
  canvasWrapRef,
  onFirstGrab,
  flipped,
  onToggleFlip,
}: {
  mood: MoodConfig;
  isMobile: boolean;
  canvasWrapRef: React.RefObject<HTMLDivElement | null>;
  onFirstGrab?: () => void;
  flipped: boolean;
  onToggleFlip: () => void;
}) {
  const { camera, pointer, raycaster } = useThree();
  const cardGroupRef = useRef<THREE.Group>(null);
  const sheenMatRef = useRef<THREE.MeshBasicMaterial>(null);

  // Tuned rest proportions for Desktop vs Mobile Dedicated Stage
  const anchorY = isMobile ? 3.55 : 4.45;
  const restLen = isMobile ? 1.75 : 2.75;

  const [portraitImg, setPortraitImg] = useState<HTMLImageElement | null>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => setPortraitImg(img);
    img.src = 'assets/dzikra-card-portrait.png';
  }, []);

  const { frontTex, backTex, strapTex } = useMemo(() => {
    const fCanvas = document.createElement('canvas');
    drawCardFront(fCanvas, mood, portraitImg);
    const fTex = new THREE.CanvasTexture(fCanvas);
    fTex.colorSpace = THREE.SRGBColorSpace;
    fTex.anisotropy = 16;

    const bCanvas = document.createElement('canvas');
    drawCardBack(bCanvas, mood);
    const bTex = new THREE.CanvasTexture(bCanvas);
    bTex.colorSpace = THREE.SRGBColorSpace;
    bTex.anisotropy = 16;

    const sTex = createStrapTexture(mood);
    return { frontTex: fTex, backTex: bTex, strapTex: sTex };
  }, [mood, portraitImg]);

  useEffect(() => {
    return () => {
      frontTex.dispose();
      backTex.dispose();
      strapTex.dispose();
    };
  }, [frontTex, backTex, strapTex]);

  const cardBodyGeo = useMemo(() => createCardGeometry(CARD_W, CARD_H, 0.14, 0.036), []);
  const facePlaneGeo = useMemo(() => {
    const shape = new THREE.Shape();
    const w = CARD_W - 0.01;
    const h = CARD_H - 0.01;
    const r = 0.135;
    const x = -w / 2;
    const y = -h / 2;
    shape.moveTo(x + r, y);
    shape.lineTo(x + w - r, y);
    shape.quadraticCurveTo(x + w, y, x + w, y + r);
    shape.lineTo(x + w, y + h - r);
    shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    shape.lineTo(x + r, y + h);
    shape.quadraticCurveTo(x, y + h, x, y + h - r);
    shape.lineTo(x, y + r);
    shape.quadraticCurveTo(x, y, x + r, y);

    const hole = new THREE.Path();
    const hw = 0.285;
    const hh = 0.07;
    const hr = hh / 2;
    const hx = -hw / 2;
    const hy = h / 2 - 0.145;
    hole.moveTo(hx + hr, hy);
    hole.lineTo(hx + hw - hr, hy);
    hole.quadraticCurveTo(hx + hw, hy, hx + hw, hy + hr);
    hole.quadraticCurveTo(hx + hw, hy + hh, hx + hw - hr, hy + hh);
    hole.lineTo(hx + hr, hy + hh);
    hole.quadraticCurveTo(hx, hy + hh, hx, hy + hr);
    hole.quadraticCurveTo(hx, hy, hx + hr, hy);
    shape.holes.push(hole);

    const sGeo = new THREE.ShapeGeometry(shape, 24);
    const pos = sGeo.attributes.position as THREE.BufferAttribute;
    const uv = sGeo.attributes.uv as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      uv.setXY(i, (pos.getX(i) + w / 2) / w, (pos.getY(i) + h / 2) / h);
    }
    uv.needsUpdate = true;
    return sGeo;
  }, []);

  const leftStrapGeo = useMemo(() => createRibbonBufferGeometry(CURVE_SAMPLES), []);
  const rightStrapGeo = useMemo(() => createRibbonBufferGeometry(CURVE_SAMPLES), []);

  const sim = useRef({
    claspPos: new THREE.Vector3(0.22, anchorY - 0.8, 0.2),
    claspVel: new THREE.Vector3(-0.5, -2.2, 0),
    rot: new THREE.Vector3(-0.1, 0.2, 0.06),
    angVel: new THREE.Vector3(0, 0, 0),
    dragging: false,
    grabOffset: new THREE.Vector3(0, 0, 0),
    dragTarget: new THREE.Vector3(0, anchorY - restLen, 0),
    prevDragPos: new THREE.Vector3(0, anchorY - restLen, 0),
    nodes: Array.from({ length: ROPE_NODES }, (_, i) => {
      const t = i / (ROPE_NODES - 1);
      return new THREE.Vector3(0.22 * t, anchorY - t * 0.8, 0.2 * t);
    }),
    prevNodes: Array.from({ length: ROPE_NODES }, (_, i) => {
      const t = i / (ROPE_NODES - 1);
      return new THREE.Vector3(0.22 * t, anchorY - t * 0.8, 0.2 * t);
    }),
  });

  // Reset rope cleanly when switching between mobile/desktop breakpoint
  useEffect(() => {
    const s = sim.current;
    s.claspPos.set(0, anchorY - restLen, 0);
    s.claspVel.set(0, 0, 0);
    for (let i = 0; i < ROPE_NODES; i++) {
      const t = i / (ROPE_NODES - 1);
      s.nodes[i]!.set(0, anchorY - t * restLen, 0);
      s.prevNodes[i]!.set(0, anchorY - t * restLen, 0);
    }
  }, [anchorY, restLen]);

  useEffect(() => {
    if (isMobile) return;
    if (sim.current.dragging) {
      document.body.style.cursor = 'grabbing';
      document.body.style.userSelect = 'none';
    } else if (hovered) {
      document.body.style.cursor = 'grab';
      document.body.style.userSelect = '';
    } else {
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    }
    return () => {
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };
  }, [hovered, isMobile]);

  // Global window pointermove/up computed against the ACTUAL canvas bounding box (works in both fullscreen & contained mobile stage!)
  useEffect(() => {
    const dragPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const hitVec = new THREE.Vector3();

    const handleWindowMove = (e: PointerEvent) => {
      const s = sim.current;
      if (!s.dragging) return;

      const rect = canvasWrapRef.current?.getBoundingClientRect();
      const left = rect ? rect.left : 0;
      const top = rect ? rect.top : 0;
      const width = rect ? rect.width : window.innerWidth;
      const height = rect ? rect.height : window.innerHeight;

      const ndcX = ((e.clientX - left) / width) * 2 - 1;
      const ndcY = -((e.clientY - top) / height) * 2 + 1;
      raycaster.setFromCamera(new THREE.Vector2(ndcX, ndcY), camera);

      if (raycaster.ray.intersectPlane(dragPlane, hitVec)) {
        const desiredClasp = hitVec.clone().sub(s.grabOffset);
        const anchorPoint = new THREE.Vector3(0, anchorY, 0);
        const fromAnchor = desiredClasp.sub(anchorPoint);
        const dist = fromAnchor.length();
        const maxStretch = isMobile ? restLen + 1.35 : restLen + 2.4;
        if (dist > restLen) {
          const extra = dist - restLen;
          const dampedExtra = (maxStretch - restLen) * Math.tanh(extra / (maxStretch - restLen));
          fromAnchor.normalize().multiplyScalar(restLen + dampedExtra);
        }
        // Keep horizontal swing inside mobile stage bounds so card stays nicely framed
        if (isMobile) {
          fromAnchor.x = THREE.MathUtils.clamp(fromAnchor.x, -1.35, 1.35);
        }
        s.dragTarget.set(fromAnchor.x, anchorY + fromAnchor.y, 0.2);
      }
    };

    const handleWindowUp = () => {
      const s = sim.current;
      if (!s.dragging) return;
      s.dragging = false;
      if (!isMobile) {
        document.body.style.cursor = hovered ? 'grab' : '';
      }
      document.body.style.userSelect = '';
      s.angVel.y += THREE.MathUtils.clamp(s.claspVel.x * 0.45, -4.5, 4.5);
      s.angVel.x += THREE.MathUtils.clamp(-s.claspVel.y * 0.12, -1.8, 1.8);
    };

    window.addEventListener('pointermove', handleWindowMove);
    window.addEventListener('pointerup', handleWindowUp);
    window.addEventListener('pointercancel', handleWindowUp);
    return () => {
      window.removeEventListener('pointermove', handleWindowMove);
      window.removeEventListener('pointerup', handleWindowUp);
      window.removeEventListener('pointercancel', handleWindowUp);
    };
  }, [camera, raycaster, hovered, isMobile, anchorY, restLen, canvasWrapRef]);

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    const s = sim.current;
    s.dragging = true;
    if (!isMobile) {
      document.body.style.cursor = 'grabbing';
    }
    document.body.style.userSelect = 'none';
    onFirstGrab?.();

    s.grabOffset.copy(e.point).sub(s.claspPos);
    s.grabOffset.z = 0;
    s.dragTarget.copy(s.claspPos);
    s.prevDragPos.copy(s.claspPos);

    const localX = e.point.x - s.claspPos.x;
    s.angVel.z -= localX * 0.55;
  };

  const anchorVec = useMemo(() => new THREE.Vector3(0, anchorY, 0), [anchorY]);
  const leftAnchor = useMemo(() => new THREE.Vector3(-0.15, anchorY + 0.15, -0.025), [anchorY]);
  const rightAnchor = useMemo(() => new THREE.Vector3(0.15, anchorY + 0.15, 0.025), [anchorY]);
  const diffVec = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.033);
    const s = sim.current;
    const t = state.clock.elapsedTime;

    if (s.dragging) {
      s.prevDragPos.copy(s.claspPos);
      s.claspPos.lerp(s.dragTarget, 1 - Math.exp(-26 * dt));
      if (dt > 0.0001) {
        s.claspVel.subVectors(s.claspPos, s.prevDragPos).divideScalar(dt);
      }
    } else {
      const breezeX = Math.sin(t * 1.15) * 0.24 + Math.cos(t * 0.53) * 0.12;
      const breezeZ = Math.cos(t * 0.92) * 0.16;

      s.claspVel.y -= 24.5 * dt;
      s.claspVel.x += breezeX * dt;
      s.claspVel.z += breezeZ * dt;

      diffVec.subVectors(s.claspPos, anchorVec);
      const dist = diffVec.length();
      if (dist > restLen && dist > 0.0001) {
        const stretch = dist - restLen;
        const dir = diffVec.divideScalar(dist);
        const radialVel = s.claspVel.dot(dir);
        const springForce = stretch * 145.0 + radialVel * 11.5;
        s.claspVel.addScaledVector(dir, -springForce * dt);
      }

      const damp = Math.exp(-2.2 * dt);
      s.claspVel.multiplyScalar(damp);
      s.claspPos.addScaledVector(s.claspVel, dt);
    }

    const segLen = restLen / (ROPE_NODES - 1);
    const subSteps = 2;
    const subDt = dt / subSteps;

    for (let step = 0; step < subSteps; step++) {
      for (let i = 1; i < ROPE_NODES - 1; i++) {
        const p = s.nodes[i]!;
        const prev = s.prevNodes[i]!;
        const vx = (p.x - prev.x) * 0.985;
        const vy = (p.y - prev.y) * 0.985;
        const vz = (p.z - prev.z) * 0.985;

        prev.copy(p);
        p.x += vx;
        p.y += vy - 22.0 * subDt * subDt;
        p.z += vz;
      }

      s.nodes[0]!.copy(anchorVec);
      s.nodes[ROPE_NODES - 1]!.copy(s.claspPos);

      const totalDist = s.claspPos.distanceTo(anchorVec);
      const activeSegLen = Math.max(segLen, totalDist / (ROPE_NODES - 1));

      for (let iter = 0; iter < 18; iter++) {
        s.nodes[0]!.copy(anchorVec);
        s.nodes[ROPE_NODES - 1]!.copy(s.claspPos);

        for (let i = 0; i < ROPE_NODES - 1; i++) {
          const a = s.nodes[i]!;
          const b = s.nodes[i + 1]!;
          diffVec.subVectors(b, a);
          const d = diffVec.length();
          if (d < 0.00001) continue;
          const err = (d - activeSegLen) / d;
          if (i === 0) {
            b.addScaledVector(diffVec, -err);
          } else if (i + 1 === ROPE_NODES - 1) {
            a.addScaledVector(diffVec, err);
          } else {
            a.addScaledVector(diffVec, err * 0.5);
            b.addScaledVector(diffVec, -err * 0.5);
          }
        }
      }
    }

    const leftPts: THREE.Vector3[] = [];
    const rightPts: THREE.Vector3[] = [];
    for (let i = 0; i < ROPE_NODES; i++) {
      const u = i / (ROPE_NODES - 1);
      const spread = 1 - Math.pow(u, 1.35);
      const base = s.nodes[i]!;
      leftPts.push(
        new THREE.Vector3(
          base.x + leftAnchor.x * spread,
          base.y + (leftAnchor.y - anchorY) * spread,
          base.z + leftAnchor.z * spread - 0.012 * (1 - u)
        )
      );
      rightPts.push(
        new THREE.Vector3(
          base.x + rightAnchor.x * spread,
          base.y + (rightAnchor.y - anchorY) * spread,
          base.z + rightAnchor.z * spread + 0.012 * (1 - u)
        )
      );
    }

    const leftCurve = new THREE.CatmullRomCurve3(leftPts).getPoints(CURVE_SAMPLES);
    const rightCurve = new THREE.CatmullRomCurve3(rightPts).getPoints(CURVE_SAMPLES);

    updateRibbonMesh(leftStrapGeo, leftCurve, 0.21, s.rot.y * 0.65 + 0.12);
    updateRibbonMesh(rightStrapGeo, rightCurve, 0.21, s.rot.y * 0.65 - 0.12);

    const ropeDir = diffVec.subVectors(s.claspPos, s.nodes[ROPE_NODES - 4]!).normalize();
    const targetRotZ = THREE.MathUtils.clamp(
      Math.atan2(ropeDir.x, -ropeDir.y) * 0.72 - s.claspVel.x * 0.035,
      -0.68,
      0.68
    );
    const hoverTiltX = hovered && !s.dragging && !isMobile ? -pointer.y * 0.14 : 0;
    const hoverTiltY = hovered && !s.dragging && !isMobile ? pointer.x * 0.22 : 0;

    const targetRotX = THREE.MathUtils.clamp(
      s.claspVel.z * 0.06 + s.claspVel.y * 0.018 + hoverTiltX,
      -0.45,
      0.45
    );
    const baseFlipY = flipped ? Math.PI : 0;
    const targetRotY = baseFlipY + hoverTiltY + Math.sin(t * 0.7) * 0.06;

    s.angVel.x += (targetRotX - s.rot.x) * 28.0 * dt;
    s.angVel.y += (targetRotY - s.rot.y) * 18.0 * dt;
    s.angVel.z += (targetRotZ - s.rot.z) * 30.0 * dt;

    const angDamp = Math.exp(-5.4 * dt);
    s.angVel.multiplyScalar(angDamp);
    s.rot.addScaledVector(s.angVel, dt);

    if (cardGroupRef.current) {
      cardGroupRef.current.position.copy(s.claspPos);
      cardGroupRef.current.rotation.set(s.rot.x, s.rot.y, s.rot.z);
    }

    if (sheenMatRef.current) {
      const tiltMag = Math.abs(Math.sin(s.rot.y)) * 0.16 + Math.abs(s.rot.x) * 0.22;
      sheenMatRef.current.opacity = THREE.MathUtils.clamp(0.03 + tiltMag, 0.02, 0.22);
    }
  });

  const cardOffsetY = -(CARD_H / 2 + 0.11);

  return (
    <>
      <ambientLight intensity={1.15} />
      <directionalLight position={[3.5, 5.5, 6]} intensity={1.85} color="#fffaf2" />
      <pointLight position={[-4, 1.5, 4]} intensity={1.4} color={mood.accent} distance={14} />
      <pointLight position={[4, -2, 3.5]} intensity={1.2} color={mood.accentWarm} distance={14} />

      <mesh geometry={leftStrapGeo} renderOrder={2}>
        <meshStandardMaterial
          map={strapTex}
          side={THREE.DoubleSide}
          roughness={0.68}
          metalness={0.05}
        />
      </mesh>
      <mesh geometry={rightStrapGeo} renderOrder={3}>
        <meshStandardMaterial
          map={strapTex}
          side={THREE.DoubleSide}
          roughness={0.68}
          metalness={0.05}
        />
      </mesh>

      <group ref={cardGroupRef}>
        <mesh position={[0, 0.06, 0]}>
          <boxGeometry args={[0.27, 0.13, 0.065]} />
          <meshStandardMaterial color="#182024" metalness={0.85} roughness={0.25} />
        </mesh>

        <mesh position={[0, -0.03, 0]}>
          <cylinderGeometry args={[0.026, 0.026, 0.09, 16]} />
          <meshStandardMaterial color="#d4dce0" metalness={0.95} roughness={0.14} />
        </mesh>

        <mesh position={[0, -0.13, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.088, 0.017, 14, 32]} />
          <meshStandardMaterial color="#cbd5db" metalness={0.94} roughness={0.16} />
        </mesh>

        <group
          position={[0, cardOffsetY, 0]}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
          }}
          onPointerOut={() => setHovered(false)}
          onPointerDown={handlePointerDown}
          onDoubleClick={(e) => {
            e.stopPropagation();
            onToggleFlip();
          }}
        >
          <mesh geometry={cardBodyGeo}>
            <meshPhysicalMaterial
              color="#F5EED8"
              roughness={0.35}
              metalness={0.08}
              clearcoat={0.6}
              clearcoatRoughness={0.25}
            />
          </mesh>

          <mesh geometry={facePlaneGeo} position={[0, 0, 0.034]}>
            <meshPhysicalMaterial
              map={frontTex}
              roughness={0.24}
              metalness={0.08}
              clearcoat={0.95}
              clearcoatRoughness={0.14}
            />
          </mesh>

          <mesh geometry={facePlaneGeo} position={[0, 0, 0.0355]}>
            <meshBasicMaterial
              ref={sheenMatRef}
              color={mood.accent}
              transparent
              opacity={0.06}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>

          <mesh geometry={facePlaneGeo} position={[0, 0, -0.034]} rotation={[0, Math.PI, 0]}>
            <meshPhysicalMaterial
              map={backTex}
              roughness={0.26}
              metalness={0.08}
              clearcoat={0.9}
              clearcoatRoughness={0.16}
            />
          </mesh>
        </group>
      </group>
    </>
  );
}

export function Lanyard3D({
  mood,
  eventSourceRef,
  isMobile = false,
  onFirstGrab,
  flipped,
  onToggleFlip,
}: LanyardProps) {
  const canvasWrapRef = useRef<HTMLDivElement | null>(null);
  const mobileCardTouchPadRef = useRef<HTMLDivElement | null>(null);

  if (isMobile) {
    // MOBILE MODE: Contained 3D stage with ZERO text overlap & Scroll-Safe Card Hit-Pad!
    // Left, right, top & bottom margins remain 100% native touch-scrollable (`pan-y`),
    // while touching directly on the center card pad (`touch-action: none`) lets you pull the card in ALL directions!
    return (
      <div ref={canvasWrapRef} className="relative h-full w-full overflow-hidden">
        {/* Scroll-safe touch capture pad strictly over the center card area */}
        <div
          ref={mobileCardTouchPadRef}
          aria-label="Tarik kartu 3D"
          className="absolute top-[16%] left-1/2 z-20 h-[72%] w-[190px] -translate-x-1/2 rounded-3xl"
          style={{ touchAction: 'none' }}
        />

        <Canvas
          camera={{ position: [0, 0.15, 8.9], fov: 38 }}
          dpr={[1, 1.75]}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          eventSource={mobileCardTouchPadRef as React.RefObject<HTMLElement>}
          eventPrefix="client"
          style={{ pointerEvents: 'none' }}
        >
          <LanyardPhysicsScene
            mood={mood}
            isMobile={true}
            canvasWrapRef={canvasWrapRef}
            onFirstGrab={onFirstGrab}
            flipped={flipped}
            onToggleFlip={onToggleFlip}
          />
        </Canvas>
      </div>
    );
  }

  // DESKTOP MODE: Full Hero Reference Layout
  return (
    <div ref={canvasWrapRef} className="pointer-events-none absolute inset-0 z-20">
      <Canvas
        camera={{ position: [0, 0.35, 8.15], fov: 36 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        eventSource={eventSourceRef as React.RefObject<HTMLElement>}
        eventPrefix="client"
        style={{ pointerEvents: 'none' }}
      >
        <LanyardPhysicsScene
          mood={mood}
          isMobile={false}
          canvasWrapRef={canvasWrapRef}
          onFirstGrab={onFirstGrab}
          flipped={flipped}
          onToggleFlip={onToggleFlip}
        />
      </Canvas>
    </div>
  );
}
