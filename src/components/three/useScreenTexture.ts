"use client";

import { useMemo } from "react";
import * as THREE from "three";

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/**
 * Looping lock-screen wallpaper drawn into a canvas texture:
 * drifting gradient, clock, and floating app icons.
 */
export function useScreenTexture() {
  const { canvas, texture } = useMemo(() => {
    const surface = document.createElement("canvas");
    surface.width = 360;
    surface.height = 780;
    const map = new THREE.CanvasTexture(surface);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 8;
    return { canvas: surface, texture: map };
  }, []);

  const update = (time: number) => {
    const ctx = canvas.getContext("2d");
    if (!ctx || document.hidden) return;

    const hue = (time * 18) % 360;
    const gradient = ctx.createLinearGradient(0, 0, 360, 780);
    gradient.addColorStop(0, `hsl(${hue}, 62%, 42%)`);
    gradient.addColorStop(0.45, `hsl(${(hue + 36) % 360}, 55%, 24%)`);
    gradient.addColorStop(1, `hsl(${(hue + 78) % 360}, 45%, 8%)`);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 360, 780);

    ctx.fillStyle = "rgba(255,255,255,0.14)";
    ctx.beginPath();
    ctx.arc(80 + Math.sin(time) * 20, 180, 90, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(280, 520 + Math.cos(time * 0.8) * 16, 120, 0, Math.PI * 2);
    ctx.fill();

    const now = new Date();
    const hours = now.getHours().toString().padStart(2, "0");
    const minutes = now.getMinutes().toString().padStart(2, "0");
    ctx.fillStyle = "white";
    ctx.textAlign = "center";
    ctx.font = "600 78px Inter, ui-sans-serif, system-ui, sans-serif";
    ctx.fillText(`${hours}:${minutes}`, 180, 250);
    ctx.font = "500 18px Inter, ui-sans-serif, system-ui, sans-serif";
    ctx.fillStyle = "rgba(255,255,255,0.82)";
    ctx.fillText("Apple House", 180, 286);

    const icons = ["#ff5a5f", "#34c759", "#0a84ff", "#ffcc00", "#bf5af2", "#ff9f0a"];
    icons.forEach((icon, index) => {
      const col = index % 3;
      const row = Math.floor(index / 3);
      const x = 48 + col * 104;
      const y = 470 + row * 112 + Math.sin(time * 1.6 + index) * 7;
      roundRect(ctx, x, y, 72, 72, 18);
      ctx.fillStyle = icon;
      ctx.fill();
    });

    texture.needsUpdate = true;
  };

  return { texture, update };
}
