"use client";

import { MessageCircle } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";

export function RegionNotice() {
  const [open, setOpen] = useState(false);
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-card transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        aria-label="Chat with us"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span className="hidden sm:inline">Chat with us</span>
      </button>
      {open
        ? createPortal(
            <div className="fixed inset-0 z-[90] grid place-items-center p-4">
              <button type="button" aria-label="Close" className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                className="relative w-full max-w-sm rounded-3xl bg-card p-6 text-foreground shadow-card"
              >
                <h2 id={titleId} className="text-xl font-semibold tracking-tight">
                  Chat with us
                </h2>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  Chatting is available for the Japanese region only.
                </p>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="mt-6 h-11 w-full rounded-full bg-foreground text-sm font-medium text-background"
                >
                  Close
                </button>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
