"use client";

import type { HeroMotion } from "@/components/hero/finishes";
import { loadCutout } from "@/lib/cutoutPhone";
import { useEffect, useRef, useState, type MutableRefObject } from "react";

const specs = [
  { src: "/images/iphone-11-pro-midnight-green-back.jpg", top: "12%", left: "3%", size: 118, depth: 16, blur: 0, opacity: 0.72 },
  { src: "/images/iphone-12-pro-pacific-blue-back.jpg", top: "66%", left: "6%", size: 96, depth: 28, blur: 0.4, opacity: 0.55 },
  { src: "/images/iphone-13-pro-sierra-blue-back.jpg", top: "12%", right: "4%", size: 140, depth: 12, blur: 0, opacity: 0.62 },
  { src: "/images/iphone-14-pro-deep-purple-back.jpg", top: "62%", right: "7%", size: 108, depth: 24, blur: 0.3, opacity: 0.55 },
  { src: "/images/iphone-15-pro-blue-titanium-back.jpg", top: "40%", left: "14%", size: 78, depth: 36, blur: 1.2, opacity: 0.4 },
];

function Cutout({ src }: { src: string }) {
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadCutout(src)
      .then((cut) => {
        if (!cancelled) setUrl(cut.url);
      })
      .catch(() => {
        if (!cancelled) setUrl(src);
      });
    return () => {
      cancelled = true;
    };
  }, [src]);

  if (!url) return null;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={url} alt="" className="h-full w-full object-contain drop-shadow-2xl" />
  );
}

export function FloatingPhones({ motion }: { motion: MutableRefObject<HeroMotion> }) {
  const nodes = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    let frame = 0;
    const loop = (now: number) => {
      const t = now / 1000;
      nodes.current.forEach((node, index) => {
        if (!node) return;
        const depth = specs[index].depth;
        const y = Math.sin(t * 0.45 + index) * 14;
        const x = motion.current.tiltX * depth;
        const py = motion.current.tiltY * depth * 0.6;
        node.style.transform = `translate3d(${x}px, ${y + py}px, 0)`;
      });
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [motion]);

  return (
    <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden="true">
      {specs.map((spec, index) => (
        <div
          key={spec.src}
          ref={(node) => {
            nodes.current[index] = node;
          }}
          className="absolute"
          style={{
            top: spec.top,
            left: spec.left,
            right: spec.right,
            width: spec.size,
            opacity: spec.opacity,
            filter: spec.blur ? `blur(${spec.blur}px)` : undefined,
          }}
        >
          <Cutout src={spec.src} />
        </div>
      ))}
    </div>
  );
}
