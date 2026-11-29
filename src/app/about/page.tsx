import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: `About ${siteConfig.name}, an independent shop for new and certified used iPhones.`,
};

export default function AboutPage() {
  return (
    <Container className="max-w-3xl pb-16 pt-28">
      <Reveal>
        <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">{siteConfig.name}</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">A quieter way to buy an iPhone.</h1>
        <div className="mt-6 space-y-4 text-base leading-7 text-muted-foreground">
          <p>
            Apple House By Aritha is an independent reseller. We sell brand new and certified pre-owned iPhones, from the 11 Pro to the 15 Pro Max, and we say so plainly on every listing.
          </p>
          <p>
            Used phones are tested for display, cameras, Face ID, speakers, buttons, and battery health. New phones ship with a {siteConfig.warrantyMonths.new}-month warranty. Used phones ship with a {siteConfig.warrantyMonths.used}-month warranty. If something is off, you can reach us on WhatsApp.
          </p>
          <p>
            We are not Apple, and we don&apos;t pretend to be. Prices, stock, and the WhatsApp number live in a few config files so the shop can be updated without a database.
          </p>
        </div>
        <Button asChild className="mt-8">
          <Link href="/shop">Shop iPhones</Link>
        </Button>
      </Reveal>
    </Container>
  );
}
