import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function NotFound() {
  return (
    <Container className="py-32 text-center">
      <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">That page isn&apos;t here</h1>
      <p className="mt-3 text-muted-foreground">The phone or page you asked for has moved.</p>
      <Button asChild className="mt-6">
        <Link href="/shop">Back to the shop</Link>
      </Button>
    </Container>
  );
}
