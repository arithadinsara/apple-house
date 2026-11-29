import { MODEL_ORDER } from "@/data/models";

export function ModelMarquee() {
  const items = [...MODEL_ORDER, ...MODEL_ORDER];

  return (
    <section aria-label="iPhone models" className="border-y border-border bg-background">
      <div className="overflow-hidden py-4">
        <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
          {items.map((model, index) => (
            <span key={`${model}-${index}`} className="text-sm font-medium tracking-tight text-muted-foreground">
              {model}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
