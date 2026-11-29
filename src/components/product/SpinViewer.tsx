"use client";

import { PhotoTurntable } from "@/components/phone/PhotoTurntable";
import { useRef } from "react";

export function SpinViewer({ front, back }: { front: string; back: string }) {
  const drag = useRef({ active: false, rotation: 180, lastX: 0 });

  return (
    <div
      className="flex h-full w-full cursor-grab items-center justify-center [container-type:size] active:cursor-grabbing"
      aria-label="Drag to rotate the iPhone"
      onPointerDown={(event) => {
        drag.current.active = true;
        drag.current.lastX = event.clientX;
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        if (!drag.current.active) return;
        drag.current.rotation += (event.clientX - drag.current.lastX) * 0.45;
        drag.current.lastX = event.clientX;
      }}
      onPointerUp={() => {
        drag.current.active = false;
      }}
      onPointerCancel={() => {
        drag.current.active = false;
      }}
    >
      <PhotoTurntable
        front={front}
        back={back}
        className="h-[62cqh] w-[calc(62cqh*0.48)] max-w-[78cqw]"
        getPose={(delta) => {
          if (!drag.current.active) drag.current.rotation += delta * 36;
          return { rotateY: drag.current.rotation, rotateX: 8, scale: 1, y: 0 };
        }}
      />
    </div>
  );
}
