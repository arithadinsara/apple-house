import { ContactForm } from "@/components/contact/ContactForm";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { greetingMessage, whatsappHref } from "@/lib/whatsapp";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${siteConfig.name} by WhatsApp, email, or the form on this page.`,
};

export default function ContactPage() {
  return (
    <Container className="grid gap-12 pb-16 pt-28 lg:grid-cols-2">
      <div>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Contact</h1>
        <p className="mt-4 max-w-md text-muted-foreground">
          Ask about stock, battery health, or an order. WhatsApp is the fastest way in while online payments are paused.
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
            <dt className="text-muted-foreground">WhatsApp</dt>
            <dd className="font-medium">+{siteConfig.whatsappNumber}</dd>
          </div>
        </dl>
        <Button asChild className="mt-6 bg-[#25D366] text-white hover:bg-[#1ebe5d]">
          <a href={whatsappHref(greetingMessage())} target="_blank" rel="noreferrer">
            Chat with us
          </a>
        </Button>
      </div>
      <div className="rounded-3xl bg-card p-6 shadow-card">
        <ContactForm />
      </div>
    </Container>
  );
}
