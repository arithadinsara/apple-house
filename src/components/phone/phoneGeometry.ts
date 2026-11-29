import * as THREE from "three";

export type PhoneBuild = {
  side: THREE.BufferGeometry;
  face: THREE.BufferGeometry;
  height: number;
  width: number;
  depth: number;
  faceZ: number;
  cropX: number;
  cropY: number;
  buttons: { x: number; y: number; radius: number; length: number }[];
  bands: { x: number; y: number }[];
  port: { y: number; radius: number; length: number };
  speakers: { x: number; y: number; radius: number; length: number }[];
};

type Point = { x: number; y: number; nx: number; ny: number };

const leftButtons = [
  { top: 0.263, height: 0.056 },
  { top: 0.339, height: 0.056 },
];

const rightButtons = [{ top: 0.278, height: 0.092 }];

function roundedOutline(width: number, height: number, radius: number): Point[] {
  const w = width / 2;
  const h = height / 2;
  const r = Math.min(radius, w - 0.001, h - 0.001);
  const pts: Point[] = [];
  const cornerSteps = 18;
  const shortSteps = 12;
  const longSteps = 40;

  const line = (x0: number, y0: number, x1: number, y1: number, nx: number, ny: number, steps: number) => {
    for (let i = 0; i < steps; i += 1) {
      const t = i / steps;
      pts.push({ x: x0 + (x1 - x0) * t, y: y0 + (y1 - y0) * t, nx, ny });
    }
  };

  const arc = (cx: number, cy: number, a0: number, a1: number) => {
    for (let i = 0; i < cornerSteps; i += 1) {
      const a = a0 + ((a1 - a0) * i) / cornerSteps;
      const nx = Math.cos(a);
      const ny = Math.sin(a);
      pts.push({ x: cx + nx * r, y: cy + ny * r, nx, ny });
    }
  };

  line(-w + r, -h, w - r, -h, 0, -1, shortSteps);
  arc(w - r, -h + r, -Math.PI / 2, 0);
  line(w, -h + r, w, h - r, 1, 0, longSteps);
  arc(w - r, h - r, 0, Math.PI / 2);
  line(w - r, h, -w + r, h, 0, 1, shortSteps);
  arc(-w + r, h - r, Math.PI / 2, Math.PI);
  line(-w, h - r, -w, -h + r, -1, 0, longSteps);
  arc(-w + r, -h + r, Math.PI, Math.PI * 1.5);
  return pts;
}

function faceShape(width: number, height: number, radius: number) {
  const shape = new THREE.Shape();
  const w = width / 2;
  const h = height / 2;
  const r = Math.min(Math.max(radius, 0.02), w, h);
  shape.moveTo(-w + r, -h);
  shape.lineTo(w - r, -h);
  shape.absarc(w - r, -h + r, r, -Math.PI / 2, 0, false);
  shape.lineTo(w, h - r);
  shape.absarc(w - r, h - r, r, 0, Math.PI / 2, false);
  shape.lineTo(-w + r, h);
  shape.absarc(-w + r, h - r, r, Math.PI / 2, Math.PI, false);
  shape.lineTo(-w, -h + r);
  shape.absarc(-w + r, -h + r, r, Math.PI, Math.PI * 1.5, false);
  const geometry = new THREE.ShapeGeometry(shape, 32);
  const uv = geometry.getAttribute("uv");
  const sizeX = width || 1;
  const sizeY = height || 1;
  for (let i = 0; i < uv.count; i += 1) {
    uv.setXY(i, (uv.getX(i) + width / 2) / sizeX, (uv.getY(i) + height / 2) / sizeY);
  }
  uv.needsUpdate = true;
  return geometry;
}

function sideSamples(depth: number, fillet: number) {
  const samples: { z: number; inset: number; radial: number; nz: number }[] = [];
  const arc = 12;
  for (let i = 0; i <= arc; i += 1) {
    const a = (i / arc) * (Math.PI / 2);
    samples.push({
      z: depth / 2 - fillet + Math.cos(a) * fillet,
      inset: fillet - Math.sin(a) * fillet,
      radial: Math.sin(a),
      nz: Math.cos(a),
    });
  }
  const flat = 4;
  const zFront = depth / 2 - fillet;
  const zBack = -depth / 2 + fillet;
  for (let i = 1; i < flat; i += 1) {
    const t = i / flat;
    samples.push({
      z: zFront + (zBack - zFront) * t,
      inset: 0,
      radial: 1,
      nz: 0,
    });
  }
  for (let i = 0; i <= arc; i += 1) {
    const a = (i / arc) * (Math.PI / 2);
    samples.push({
      z: -depth / 2 + fillet - Math.sin(a) * fillet,
      inset: fillet - Math.cos(a) * fillet,
      radial: Math.cos(a),
      nz: -Math.sin(a),
    });
  }
  return samples;
}

function sideGeometry(points: Point[], depth: number, fillet: number) {
  const samples = sideSamples(depth, fillet);
  const positions: number[] = [];
  const normals: number[] = [];
  samples.forEach((sample) => {
    points.forEach((point) => {
      positions.push(point.x - point.nx * sample.inset, point.y - point.ny * sample.inset, sample.z);
      const nx = point.nx * sample.radial;
      const ny = point.ny * sample.radial;
      const nz = sample.nz;
      const length = Math.hypot(nx, ny, nz) || 1;
      normals.push(nx / length, ny / length, nz / length);
    });
  });

  const count = points.length;
  const indices: number[] = [];
  for (let row = 0; row < samples.length - 1; row += 1) {
    for (let i = 0; i < count; i += 1) {
      const j = (i + 1) % count;
      const a = row * count + i;
      const b = row * count + j;
      const c = (row + 1) * count + i;
      const d = (row + 1) * count + j;
      indices.push(a, b, c, b, d, c);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geometry.setIndex(indices);
  return geometry;
}

function pills(
  side: -1 | 1,
  specs: { top: number; height: number }[],
  width: number,
  height: number,
  radius: number,
) {
  return specs.map((spec) => {
    const span = spec.height * height;
    return {
      x: side * (width / 2 + radius * 0.28),
      y: height / 2 - (spec.top + spec.height / 2) * height,
      radius,
      length: Math.max(0.02, span - radius * 2),
    };
  });
}

export function buildPhone(ratio: number): PhoneBuild {
  const safeRatio = Math.min(0.58, Math.max(0.42, ratio || 0.49));
  const height = 2.7;
  const width = height * safeRatio;
  const depth = width * 0.132;
  const corner = width * 0.17;
  const fillet = depth * 0.22;
  const points = roundedOutline(width, height, corner);
  const faceInset = fillet * 0.92;
  const face = faceShape(width - faceInset * 2, height - faceInset * 2, corner - faceInset);
  const buttonRadius = depth * 0.155;

  return {
    side: sideGeometry(points, depth, fillet),
    face,
    height,
    width,
    depth,
    faceZ: depth / 2 + 0.003,
    cropX: faceInset / width,
    cropY: faceInset / height,
    buttons: [
      ...pills(-1, leftButtons, width, height, buttonRadius),
      ...pills(1, rightButtons, width, height, buttonRadius),
    ],
    bands: [-1, 1].flatMap((side) =>
      [0.4, -0.38].map((at) => ({
        x: side * (width / 2 + 0.002),
        y: height * at,
      })),
    ),
    port: {
      y: -height / 2 + depth * 0.02,
      radius: depth * 0.07,
      length: width * 0.085,
    },
    speakers: [-1, 1].map((side) => ({
      x: side * width * 0.23,
      y: -height / 2 + depth * 0.028,
      radius: depth * 0.032,
      length: width * 0.055,
    })),
  };
}
