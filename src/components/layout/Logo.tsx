import { AppleLogo } from "@/components/icons/AppleLogo";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <AppleLogo className="h-5 w-auto" />
      <span className="leading-none">
        <span className="block text-[13px] font-medium tracking-tight">{siteConfig.shortName}</span>
        <span className="mt-1 block text-[9px] font-normal uppercase tracking-[0.28em] opacity-60">By Aritha</span>
      </span>
    </span>
  );
}
