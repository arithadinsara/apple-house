"use client";

import { loadCutout } from "@/lib/cutoutPhone";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export function useCutout(src: string) {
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

  return url;
}

export function CutoutImage({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const url = useCutout(src);
  if (!url) return <div className={cn("animate-pulse rounded-2xl bg-white/10", className)} aria-hidden="true" />;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={url} alt={alt} className={className} />
  );
}
