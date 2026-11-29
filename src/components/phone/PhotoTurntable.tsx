"use client";

import { loadCutout } from "@/lib/cutoutPhone";
import { cn } from "@/lib/utils";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

export type PhonePose = {
  rotateY: number;
  rotateX: number;
  scale: number;
  y: number;
};

const DeviceStage = dynamic(() => import("@/components/phone/DeviceStage").then((mod) => mod.DeviceStage), {
  ssr: false,
});

export function PhotoTurntable({
  front,
  back,
  getPose,
  className,
  label = "iPhone",
}: {
  front: string;
  back: string;
  getPose: (delta: number) => PhonePose;
  className?: string;
  label?: string;
}) {
  const [faces, setFaces] = useState<{ front: string; back: string; edge: string; ratio: number } | null>(null);

  useEffect(() => {
    let cancelled = false;
    Promise.all([loadCutout(front), loadCutout(back)])
      .then(([frontCut, backCut]) => {
        if (cancelled) return;
        const ratio = frontCut.width > 0 && frontCut.height > 0 ? frontCut.width / frontCut.height : 1 / 2.05;
        setFaces({ front: frontCut.url, back: backCut.url, edge: backCut.edge, ratio });
      })
      .catch(() => {
        if (!cancelled) setFaces({ front, back, edge: "#b7b4ae", ratio: 1 / 2.05 });
      });
    return () => {
      cancelled = true;
    };
  }, [front, back]);

  return (
    <div
      className={cn("relative aspect-[1/2.05]", className)}
      style={faces ? { aspectRatio: `${faces.ratio}` } : undefined}
      aria-label={label}
      role="img"
    >
      {!faces ? (
        <div className="h-full w-full animate-pulse rounded-[2.2rem] bg-white/10" />
      ) : (
        <div className="absolute left-1/2 top-1/2 h-[124%] w-[124%] -translate-x-1/2 -translate-y-1/2">
          <DeviceStage front={faces.front} back={faces.back} edge={faces.edge} ratio={faces.ratio} getPose={getPose} />
        </div>
      )}
    </div>
  );
}
