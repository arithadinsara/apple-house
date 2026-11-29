"use client";

import { Container } from "@/components/layout/Container";
import { FloatingPhones } from "@/components/hero/FloatingPhones";
import { heroFeatures, heroFinishes, type HeroMotion } from "@/components/hero/finishes";
import { PhotoTurntable } from "@/components/phone/PhotoTurntable";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { cn, slugify } from "@/lib/utils";
import { motion } from "framer-motion";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";

export function HeroStage({ playText }: { playText: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const featureRefs = useRef<(HTMLElement | null)[]>([]);
  const motionRef = useRef<HeroMotion>({ progress: 0, tiltX: 0, tiltY: 0, targetX: 0, targetY: 0 });
  const touching = useRef(false);
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [desktop, setDesktop] = useState(false);
  const [finishId, setFinishId] = useState<(typeof heroFinishes)[number]["id"]>("natural");
  const finish = heroFinishes.find((item) => item.id === finishId) ?? heroFinishes[0];

  useEffect(() => {
    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopQuery = window.matchMedia("(min-width: 768px)");
    const sync = () => {
      setReduced(reduceQuery.matches);
      setDesktop(desktopQuery.matches);
    };
    sync();
    setReady(true);
    reduceQuery.addEventListener("change", sync);
    desktopQuery.addEventListener("change", sync);
    return () => {
      reduceQuery.removeEventListener("change", sync);
      desktopQuery.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    let frame = 0;
    const loop = () => {
      const live = motionRef.current;
      live.tiltX += (live.targetX - live.tiltX) * 0.08;
      live.tiltY += (live.targetY - live.tiltY) * 0.08;
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const onTilt = (event: DeviceOrientationEvent) => {
      if (touching.current || reduced) return;
      const x = Math.max(-1, Math.min(1, (event.gamma || 0) / 35));
      const y = Math.max(-1, Math.min(1, ((event.beta || 45) - 45) / 40));
      motionRef.current.targetX = x;
      motionRef.current.targetY = y;
    };
    window.addEventListener("deviceorientation", onTilt);
    return () => window.removeEventListener("deviceorientation", onTilt);
  }, [reduced]);

  useEffect(() => {
    if (!ready || reduced) return;
    const section = sectionRef.current;
    const copy = copyRef.current;
    if (!section || !copy) return;

    let revert: (() => void) | undefined;
    let cancelled = false;

    (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const mobile = window.matchMedia("(max-width: 767px)").matches;
      const ctx = gsap.context(() => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: mobile ? "+=220%" : "+=320%",
            pin: true,
            scrub: 0.65,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        timeline.to(motionRef.current, { progress: 1, duration: 1, ease: "none" }, 0);
        timeline.to(copy, { autoAlpha: 0, y: -28, duration: 0.15 }, 0.08);
        featureRefs.current.forEach((element, index) => {
          if (!element) return;
          const start = 0.18 + index * 0.2;
          timeline.fromTo(
            element,
            { autoAlpha: 0, y: 36 },
            { autoAlpha: 1, y: 0, duration: 0.08 },
            start,
          );
          if (index < heroFeatures.length - 1) {
            timeline.to(element, { autoAlpha: 0, y: -24, duration: 0.07 }, start + 0.14);
          }
        });
      }, section);
      revert = () => ctx.revert();
      ScrollTrigger.refresh();
    })();

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [ready, reduced]);

  const pinStory = ready && !reduced;
  const frontSrc = `/images/${slugify(`iPhone 15 Pro ${finish.name}`)}.jpg`;
  const backSrc = `/images/${slugify(`iPhone 15 Pro ${finish.name}`)}-back.jpg`;
  const pose = useCallback(() => {
    const live = motionRef.current;
    const bob = reduced ? 0 : Math.sin(performance.now() / 850) * 12;
    const scale = (desktop ? 1 : 0.92) * (reduced ? 1 : 1 + Math.sin(live.progress * Math.PI) * 0.16);
    const spin = reduced ? 18 : (performance.now() / 45) % 360;
    return {
      rotateY: spin + live.progress * 360 + live.tiltX * 16,
      rotateX: reduced ? 0 : -live.tiltY * 8,
      scale,
      y: bob,
    };
  }, [desktop, reduced]);
  const words = siteConfig.tagline.split(" ");

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    motionRef.current.targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    motionRef.current.targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
  };

  return (
    <>
      <section
        id="welcome-hero"
        ref={sectionRef}
        onPointerMove={onPointerMove}
        onPointerDown={(event) => {
          touching.current = event.pointerType === "touch";
        }}
        onPointerUp={(event) => {
          if (event.pointerType === "touch") {
            touching.current = false;
            motionRef.current.targetX = 0;
            motionRef.current.targetY = 0;
          }
        }}
        onPointerLeave={() => {
          touching.current = false;
          motionRef.current.targetX = 0;
          motionRef.current.targetY = 0;
        }}
        className="relative h-[100svh] overflow-hidden bg-[#070708] text-white"
        style={{ touchAction: "pan-y" }}
      >
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[78vh] w-[78vh] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-all duration-700"
          style={{ background: finish.aura }}
        />
        <FloatingPhones motion={motionRef} />

        <div
          className={cn(
            "pointer-events-none absolute top-[14%] w-[72vw] max-w-[360px] md:top-1/2 md:w-[400px] md:-translate-y-1/2",
            desktop ? "left-[52%]" : "left-1/2 -translate-x-1/2",
          )}
        >
          <PhotoTurntable
            key={frontSrc}
            front={frontSrc}
            back={backSrc}
            getPose={pose}
            className="w-full"
            label={`${finish.name} iPhone 15 Pro`}
          />
        </div>

        <div className="relative z-10 flex h-full flex-col justify-end pb-28 md:justify-center md:pb-0">
          <Container>
            <div className="relative max-w-xl">
              <div ref={copyRef}>
                <p className="text-xs uppercase tracking-[0.28em] text-white/60">{siteConfig.name}</p>
                <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">
                  {words.map((word, index) => (
                    <motion.span
                      key={word}
                      className="mr-[0.28em] inline-block"
                      initial={{ opacity: 0, y: 22 }}
                      animate={playText ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
                      transition={{ delay: playText ? 0.08 + index * 0.07 : 0, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {word}
                    </motion.span>
                  ))}
                </h1>
                <motion.p
                  className="mt-5 max-w-md text-base leading-7 text-white/70 sm:text-lg"
                  initial={{ opacity: 0, y: 16 }}
                  animate={playText ? { opacity: 1, y: 0 } : { opacity: 0 }}
                  transition={{ delay: playText ? 0.55 : 0, duration: 0.5 }}
                >
                  Certified new and pre-owned iPhones, from the 11 Pro to the 15 Pro Max. Tested, warrantied, and ready to ship.
                </motion.p>
                <motion.div
                  className="mt-8 flex flex-col gap-3 sm:flex-row"
                  initial={{ opacity: 0, y: 16 }}
                  animate={playText ? { opacity: 1, y: 0 } : { opacity: 0 }}
                  transition={{ delay: playText ? 0.7 : 0, duration: 0.5 }}
                >
                  <Button asChild size="lg" className="group relative overflow-hidden bg-white text-black hover:bg-white">
                    <Link href="/shop">
                      Shop Now
                      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-black/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="border-white/25 bg-white/5 text-white hover:bg-white/10"
                  >
                    <Link href="/shop?condition=used">View Used Deals</Link>
                  </Button>
                </motion.div>
              </div>

              {pinStory &&
                heroFeatures.map((feature, index) => (
                  <article
                    key={feature.title}
                    ref={(node) => {
                      featureRefs.current[index] = node;
                    }}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex flex-col justify-center opacity-0"
                  >
                    <p className="text-xs uppercase tracking-[0.28em] text-white/50">0{index + 1}</p>
                    <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{feature.title}</h2>
                    <p className="mt-4 max-w-md text-base leading-7 text-white/70">{feature.body}</p>
                  </article>
                ))}
            </div>
          </Container>
        </div>

        <div
          className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 rounded-full bg-white/10 px-3 py-2 backdrop-blur-md md:left-auto md:right-10 md:translate-x-0"
          role="radiogroup"
          aria-label="iPhone finish"
        >
          {heroFinishes.map((item) => (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={item.id === finish.id}
              aria-label={item.name}
              title={item.name}
              onClick={() => setFinishId(item.id)}
              className={cn(
                "h-6 w-6 rounded-full border border-white/40 ring-offset-2 ring-offset-black transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
                item.id === finish.id ? "ring-2 ring-white" : "ring-0",
              )}
              style={{ background: item.hex }}
            />
          ))}
          <span className="pl-1 text-xs text-white/80">{finish.name}</span>
        </div>
      </section>

      {!pinStory && ready && (
        <section className="bg-background">
          <Container className="grid gap-6 py-16 sm:grid-cols-2">
            {heroFeatures.map((feature) => (
              <article key={feature.title} className="rounded-3xl bg-card p-6 shadow-card">
                <h2 className="text-2xl font-semibold tracking-tight">{feature.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{feature.body}</p>
              </article>
            ))}
          </Container>
        </section>
      )}
    </>
  );
}
