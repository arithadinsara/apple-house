import { Logo } from "@/components/layout/Logo";
import { Container } from "@/components/layout/Container";
import { siteConfig } from "@/config/site";
import { greetingMessage, whatsappHref } from "@/lib/whatsapp";
import Link from "next/link";

const shopLinks = [
  { href: "/shop", label: "All iPhones" },
  { href: "/shop?condition=new", label: "Brand new" },
  { href: "/shop?condition=used", label: "Used deals" },
  { href: "/shop?model=iPhone%2015%20Pro", label: "iPhone 15 Pro" },
];

const companyLinks = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/cart", label: "Cart" },
];

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-card">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">{siteConfig.description}</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold">Shop</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {shopLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold">House</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {companyLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={whatsappHref(greetingMessage())} target="_blank" rel="noreferrer" className="hover:text-foreground">
                WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${siteConfig.email}`} className="hover:text-foreground">
                {siteConfig.email}
              </a>
            </li>
          </ul>
        </div>
      </Container>
      <Container className="flex flex-col gap-2 border-t border-border py-6 text-xs leading-5 text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        <p className="max-w-xl">
          {siteConfig.name} is an independent reseller and is not affiliated with Apple Inc. iPhone and Apple are trademarks of Apple Inc.
        </p>
      </Container>
    </footer>
  );
}
