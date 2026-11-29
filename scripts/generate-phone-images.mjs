/**
 * Builds placeholder SVG phones from src/data/looks.ts.
 * Replace the files in /public/images with your own photos any time.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const looksFile = path.join(root, "src", "data", "looks.ts");
const outDir = path.join(root, "public", "images");

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function shade(hex, amount) {
  const value = Number.parseInt(hex.slice(1), 16);
  const clamp = (channel) => Math.max(0, Math.min(255, channel));
  const r = clamp((value >> 16) + amount);
  const g = clamp(((value >> 8) & 255) + amount);
  const b = clamp((value & 255) + amount);
  return `#${[r, g, b].map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
}

function phoneSvg({ hex, year, side }) {
  const light = shade(hex, 36);
  const dark = shade(hex, -42);
  const id = `${side}${hex.slice(1)}${year}`;
  const island = year >= 2022;
  const screen = side === "front"
    ? `
      <rect x="46" y="42" width="308" height="736" rx="48" fill="#0c0d12"/>
      <rect x="58" y="56" width="284" height="708" rx="40" fill="url(#screen-${id})"/>
      ${island
        ? `<rect x="150" y="74" width="100" height="28" rx="14" fill="#050506"/>`
        : `<path d="M164 56h72c14 0 22 10 22 22v6c0 10-8 16-18 16h-80c-10 0-18-6-18-16v-6c0-12 8-22 22-22z" fill="#050506"/>`}
      <text x="200" y="250" text-anchor="middle" fill="#ffffff" font-family="Arial, Helvetica, sans-serif" font-size="64" font-weight="700">9:41</text>
      <text x="200" y="296" text-anchor="middle" fill="#ffffff" fill-opacity="0.8" font-family="Arial, Helvetica, sans-serif" font-size="20">Apple House</text>
      <g fill="#ffffff">
        <rect x="92" y="520" width="52" height="52" rx="14" fill="#ff5a5f"/>
        <rect x="174" y="520" width="52" height="52" rx="14" fill="#34c759"/>
        <rect x="256" y="520" width="52" height="52" rx="14" fill="#0a84ff"/>
        <rect x="92" y="592" width="52" height="52" rx="14" fill="#ffcc00"/>
        <rect x="174" y="592" width="52" height="52" rx="14" fill="#bf5af2"/>
        <rect x="256" y="592" width="52" height="52" rx="14" fill="#ff9f0a"/>
      </g>`
    : `
      <rect x="62" y="70" width="128" height="148" rx="32" fill="${dark}"/>
      <circle cx="98" cy="112" r="24" fill="#111318"/>
      <circle cx="98" cy="112" r="14" fill="#1c2a44"/>
      <circle cx="154" cy="112" r="24" fill="#111318"/>
      <circle cx="154" cy="112" r="14" fill="#1c2a44"/>
      <circle cx="98" cy="172" r="24" fill="#111318"/>
      <circle cx="98" cy="172" r="14" fill="#1c2a44"/>
      <circle cx="154" cy="168" r="8" fill="#f4e2b0"/>
      <circle cx="200" cy="430" r="18" fill="${dark}" fill-opacity="0.55"/>`;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 820">
  <defs>
    <linearGradient id="body-${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${light}"/>
      <stop offset="0.45" stop-color="${hex}"/>
      <stop offset="1" stop-color="${dark}"/>
    </linearGradient>
    <linearGradient id="screen-${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#243056"/>
      <stop offset="0.55" stop-color="#3a2458"/>
      <stop offset="1" stop-color="#101018"/>
    </linearGradient>
  </defs>
  <rect x="28" y="18" width="344" height="784" rx="68" fill="url(#body-${id})"/>
  <rect x="18" y="210" width="10" height="54" rx="3" fill="${dark}"/>
  <rect x="18" y="280" width="10" height="78" rx="3" fill="${dark}"/>
  <rect x="372" y="250" width="10" height="96" rx="3" fill="${dark}"/>
  ${screen}
</svg>
`;
}

const source = await readFile(looksFile, "utf8");
const pattern = /\{\s*model:\s*"([^"]+)",\s*color:\s*"([^"]+)",\s*hex:\s*"(#[0-9A-Fa-f]+)",\s*year:\s*(\d+)\s*\}/g;
const looks = [...source.matchAll(pattern)].map((match) => ({
  model: match[1],
  color: match[2],
  hex: match[3],
  year: Number(match[4]),
}));

if (looks.length === 0) {
  throw new Error("No looks found in src/data/looks.ts");
}

await mkdir(outDir, { recursive: true });

await Promise.all(
  looks.flatMap((look) => {
    const base = slugify(`${look.model} ${look.color}`);
    return ["front", "back"].map(async (side) => {
      const file = side === "front" ? `${base}.svg` : `${base}-back.svg`;
      await writeFile(path.join(outDir, file), phoneSvg({ ...look, side }), "utf8");
    });
  }),
);

const hero = looks.find((look) => look.model === "iPhone 15 Pro" && look.color === "Natural Titanium") ?? looks[0];
await writeFile(path.join(outDir, "hero-iphone.svg"), phoneSvg({ ...hero, side: "front" }), "utf8");

console.log(`Wrote ${looks.length * 2 + 1} placeholder images to public/images`);
