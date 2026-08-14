import type { LucideIcon } from "lucide-react";
import {
  ArrowDown,
  ArrowUp,
} from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  unit?: string;
  change?: string;
  positive?: boolean;
  icon: LucideIcon;
  iconClassName?: string;
}

export default function StatCard({
  title,
  value,
  unit,
  change,
  positive = true,
  icon: Icon,
  iconClassName = "bg-blue-50 text-blue-600",
}: StatCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-[0_5px_25px_rgba(15,23,42,0.04)]">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500">{title}</p>

          <p className="mt-3 text-2xl font-black text-slate-900">
            {value}
          </p>

          {unit && (
            <p className="mt-1 text-xs text-slate-400">
              {unit}
            </p>
          )}
        </div>

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl ${iconClassName}`}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>

      {change && (
        <div className="mt-5 flex items-center gap-2 text-xs">
          <span
            className={`flex items-center gap-1 font-bold ${
              positive ? "text-emerald-600" : "text-red-500"
            }`}
          >
            {positive ? (
              <ArrowUp className="h-3.5 w-3.5" />
            ) : (
              <ArrowDown className="h-3.5 w-3.5" />
            )}

            {change}
          </span>

          <span className="text-slate-400">
            نسبت به ماه گذشته
          </span>
        </div>
      )}
    </div>
  );
}