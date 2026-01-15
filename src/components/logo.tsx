import { Clapperboard } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "flex items-center gap-2 group transition-transform duration-300 ease-in-out hover:scale-105",
        className
      )}
    >
      <div className="p-2 bg-primary rounded-lg">
        <Clapperboard className="h-6 w-6 text-primary-foreground" />
      </div>
      <span className="text-2xl font-bold font-headline tracking-tighter text-foreground group-hover:text-primary transition-colors">
        SangamGoonj
      </span>
    </Link>
  );
}
