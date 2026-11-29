import { ContactForm } from "@/components/contact/ContactForm";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${siteConfig.name} by email or the form on this page. Available for the Japanese region.`,
};

export default function ContactPage() {
  return (
    <Container className="grid gap-12 pb-16 pt-28 lg:grid-cols-2">
      <div>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Contact</h1>
        <p className="mt-4 max-w-md text-muted-foreground">
          Ask about stock, battery health, or an order. We reply by email.
        </p>
        <dl className="mt-8 space-y-4 text-sm">
          <div>
            <dt className="text-muted-foreground">Email</dt>
            <dd>
              <a className="font-medium hover:underline" href={`mailto:${siteConfig.email}`}>
                {siteConfig.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Shipping</dt>
            <dd className="font-medium">Available for the Japanese region</dd>
          </div>
        </dl>
        <Button asChild className="mt-6">
          <a href={`mailto:${siteConfig.email}`}>Email us</a>
        </Button>
      </div>
      <div className="rounded-3xl bg-card p-6 shadow-card">
        <ContactForm />
      </div>
    </Container>
  );
}
