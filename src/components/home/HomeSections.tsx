import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { CutoutImage } from "@/components/shop/CutoutImage";
import { ProductCard } from "@/components/shop/ProductCard";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/config/currency";
import { siteConfig } from "@/config/site";
import { MODEL_ORDER } from "@/data/models";
import { getFeatured, products } from "@/data/products";
import { slugify } from "@/lib/utils";
import { BadgeCheck, ShieldCheck, Truck, Wrench } from "lucide-react";
import Link from "next/link";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Warranty included",
    body: `${siteConfig.warrantyMonths.new} months on new devices and ${siteConfig.warrantyMonths.used} months on certified used ones.`,
  },
  {
    icon: BadgeCheck,
    title: "Tested before shipping",
    body: "Display, cameras, Face ID, speakers, buttons, and battery are checked on every used phone.",
  },
  {
    icon: Truck,
    title: "Fast delivery",
    body: `Flat ${formatPrice(siteConfig.shippingFlat)} shipping, and free over ${formatPrice(siteConfig.freeShippingOver)}.`,
  },
  {
    icon: Wrench,
    title: "Japan only",
    body: "We ship within Japan. Email us before or after you buy, and a person replies.",
  },
];

export function HomeSections() {
  const featured = getFeatured();
  const newFrom = Math.min(...products.filter((product) => product.condition === "new").map((product) => product.price));
  const usedFrom = Math.min(...products.filter((product) => product.condition === "used").map((product) => product.price));

  return (
    <>
      <section className="py-16 sm:py-20">
        <Container>
          <Reveal>
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Featured</h2>
                <p className="mt-2 text-muted-foreground">A few phones people ask for first.</p>
              </div>
              <Button asChild variant="outline" className="hidden sm:inline-flex">
                <Link href="/shop">Shop all</Link>
              </Button>
            </div>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product, index) => (
              <Reveal key={product.id} delay={index * 0.04} className="h-full">
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-16">
        <Container>
          <Reveal>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Shop by model</h2>
            <p className="mt-2 text-muted-foreground">11 Pro through 15 Pro Max.</p>
          </Reveal>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-5">
            {MODEL_ORDER.map((model) => {
              const group = products.filter((product) => product.model === model);
              const from = Math.min(...group.map((product) => product.price));
              const image = `/images/${slugify(`${model} ${group[0]?.color ?? "Silver"}`)}-back.jpg`;
              return (
                <Reveal key={model}>
                  <Link
                    href={`/shop?model=${encodeURIComponent(model)}`}
                    className="flex h-full flex-col rounded-3xl bg-card p-4 shadow-card transition-transform hover:-translate-y-1"
                  >
                    <span className="relative block overflow-hidden rounded-2xl bg-[#0c0c0e] ring-1 ring-white/10">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            "radial-gradient(80% 70% at 50% 40%, rgba(255,255,255,0.16), rgba(255,255,255,0) 60%)",
                        }}
                      />
                      <CutoutImage src={image} alt="" className="relative mx-auto h-28 w-full object-contain p-3 drop-shadow-[0_12px_10px_rgba(0,0,0,0.5)]" />
                    </span>
                    <span className="mt-3 text-sm font-semibold">{model.replace("iPhone ", "")}</span>
                    <span className="text-xs text-muted-foreground">From {formatPrice(from)}</span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="pb-16">
        <Container className="grid gap-4 md:grid-cols-2">
          <Reveal>
            <Link href="/shop?condition=new" className="block h-full rounded-[2rem] bg-foreground p-8 text-background">
              <p className="text-xs uppercase tracking-[0.22em] opacity-70">New</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">Brand new</h2>
              <p className="mt-3 max-w-sm text-sm leading-6 opacity-80">
                Sealed or brand new iPhones with a {siteConfig.warrantyMonths.new}-month warranty. From {formatPrice(newFrom)}.
              </p>
            </Link>
          </Reveal>
          <Reveal delay={0.08}>
            <Link href="/shop?condition=used" className="block h-full rounded-[2rem] bg-card p-8 shadow-card">
              <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Used</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">Certified used</h2>
              <p className="mt-3 max-w-sm text-sm leading-6 text-muted-foreground">
                Tested devices with battery health listed and a {siteConfig.warrantyMonths.used}-month warranty. From {formatPrice(usedFrom)}.
              </p>
            </Link>
          </Reveal>
        </Container>
      </section>

      <section className="pb-8">
        <Container>
          <Reveal>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Why Apple House</h2>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((reason, index) => (
              <Reveal key={reason.title} delay={index * 0.05}>
                <article className="h-full rounded-3xl bg-card p-6 shadow-card">
                  <reason.icon className="h-5 w-5" aria-hidden="true" />
                  <h3 className="mt-4 font-semibold">{reason.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{reason.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
