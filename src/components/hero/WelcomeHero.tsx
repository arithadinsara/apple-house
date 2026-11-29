"use client";

import { HeroStage } from "@/components/hero/HeroStage";
import { IntroLoader } from "@/components/hero/IntroLoader";
import { ModelMarquee } from "@/components/hero/ModelMarquee";
import { introStorageKey } from "@/config/site";
import { useCallback, useEffect, useState } from "react";

type Phase = "checking" | "intro" | "ready";

export function WelcomeHero() {
  const [phase, setPhase] = useState<Phase>("checking");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = window.localStorage.getItem(introStorageKey) === "1";
    setPhase(reduced || seen ? "ready" : "intro");
  }, []);

  useEffect(() => {
    if (phase === "ready") return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [phase]);

  const finishIntro = useCallback(() => {
    window.localStorage.setItem(introStorageKey, "1");
    setPhase("ready");
  }, []);

  return (
    <>
      {phase === "checking" && <div className="fixed inset-0 z-[80] bg-black" aria-hidden="true" />}
      {phase === "intro" && <IntroLoader onDone={finishIntro} />}
      <HeroStage playText={phase === "ready"} />
      <ModelMarquee />
    </>
  );
}
