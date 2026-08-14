import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

interface PanelProps {
  children: ReactNode;
  className?: string;
}

export default function Panel({
  children,
  className,
}: PanelProps) {
  return (
    <section
      className={cn(
        "rounded-2xl border border-slate-200/70 bg-white shadow-[0_5px_25px_rgba(15,23,42,0.04)]",
        className,
      )}
    >
      {children}
    </section>
  );
}