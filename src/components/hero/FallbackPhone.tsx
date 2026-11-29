"use client";

import { slugify } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function PhoneSkeleton({ desktop }: { desktop: boolean }) {
  return (
    <div
      className={cn(
        "absolute top-1/2 aspect-[1/2.05] w-[42vw] max-w-[240px] -translate-y-[58%] animate-pulse rounded-[2.2rem] bg-white/10 md:w-[220px]",
        desktop ? "left-[62%]" : "left-1/2 -translate-x-1/2",
      )}
      aria-hidden="true"
    />
  );
}

export function FallbackPhone({
  colorName,
  desktop,
  reduced,
}: {
  colorName: string;
  desktop: boolean;
  reduced: boolean;
}) {
  const src = `/images/${slugify(`iPhone 15 Pro ${colorName}`)}.jpg`;

  return (
    <div
      className={cn(
        "pointer-events-none absolute top-[18%] w-[58vw] max-w-[280px] md:top-1/2 md:w-[300px] md:-translate-y-1/2",
        desktop ? "left-[58%]" : "left-1/2 -translate-x-1/2",
        !reduced && "animate-float",
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        key={src}
        src={src}
        alt=""
        className="w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)] animate-fade-in"
      />
    </div>
  );
}
