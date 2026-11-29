export const heroFinishes = [
  {
    id: "natural",
    name: "Natural Titanium",
    hex: "#8F8A81",
    aura: "radial-gradient(circle at center, rgba(214,204,186,0.55), rgba(0,0,0,0) 68%)",
  },
  {
    id: "blue",
    name: "Blue Titanium",
    hex: "#3A4452",
    aura: "radial-gradient(circle at center, rgba(96,140,196,0.5), rgba(0,0,0,0) 68%)",
  },
  {
    id: "white",
    name: "White Titanium",
    hex: "#F2F1ED",
    aura: "radial-gradient(circle at center, rgba(255,255,255,0.45), rgba(0,0,0,0) 68%)",
  },
  {
    id: "black",
    name: "Black Titanium",
    hex: "#3C3C3E",
    aura: "radial-gradient(circle at center, rgba(150,150,160,0.4), rgba(0,0,0,0) 68%)",
  },
] as const;

export type HeroFinish = (typeof heroFinishes)[number];

export type HeroMotion = {
  progress: number;
  tiltX: number;
  tiltY: number;
  targetX: number;
  targetY: number;
};

export const heroFeatures = [
  {
    title: "Titanium design",
    body: "A light, strong frame with a softer edge. Built to feel as good as it looks.",
  },
  {
    title: "Pro camera system",
    body: "Three lenses for portraits, night shots, and close-ups, with a camera plateau you can feel.",
  },
  {
    title: "A17 Pro chip",
    body: "Console-class graphics and the speed to keep every app and game feeling instant.",
  },
  {
    title: "All-day battery",
    body: "Power through the day, then top up and go again. New or certified used.",
  },
];
