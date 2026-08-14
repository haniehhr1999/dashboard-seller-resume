import type { ReactNode } from "react";
import type { StatusTone } from "../../types";
import { cn } from "../../lib/utils";

interface BadgeProps {
  children: ReactNode;
  tone?: StatusTone;
}

const tones: Record<StatusTone, string> = {
  blue: "bg-blue-50 text-blue-600",
  green: "bg-emerald-50 text-emerald-600",
  orange: "bg-orange-50 text-orange-600",
  red: "bg-red-50 text-red-600",
  purple: "bg-violet-50 text-violet-600",
  gray: "bg-slate-100 text-slate-600",
};

export default function Badge({
  children,
  tone = "blue",
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-medium",
        tones[tone],
      )}
    >
      {children}
    </span>
  );
}