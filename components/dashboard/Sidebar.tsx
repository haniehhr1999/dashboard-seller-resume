"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Boxes,
  BriefcaseBusiness,
  ExternalLink,
  LayoutDashboard,
  MessageSquare,
  Package,
  Percent,
  Settings,
  ShoppingCart,
  Store,
  Tag,
  Users,
  X,
} from "lucide-react";
import { cn } from "../../lib/utils";


interface SidebarProps {
  open?: boolean;
  onClose?: () => void;
}

const navItems = [
  {
    title: "داشبورد",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "محصولات",
    href: "/dashboard/products",
    icon: Package,
  },
  {
    title: "آگهی‌های فروش",
    href: "/dashboard/listings",
    icon: Tag,
  },
  {
    title: "درخواست‌های خرید",
    href: "/dashboard/purchase-requests",
    icon: ShoppingCart,
  },
  {
    title: "پیشنهادها",
    href: "/dashboard/offers",
    icon: Percent,
  },
  {
    title: "معاملات",
    href: "/dashboard/deals",
    icon: BriefcaseBusiness,
  },
  {
    title: "مشتریان",
    href: "/dashboard/customers",
    icon: Users,
  },
  {
    title: "پیام‌ها",
    href: "/dashboard/messages",
    icon: MessageSquare,
  },
  {
    title: "گزارش‌ها و آمار",
    href: "/dashboard/analytics",
    icon: BarChart3,
  },
  {
    title: "پروفایل فروشگاه",
    href: "/dashboard/store-profile",
    icon: Store,
  },
  {
    title: "تنظیمات",
    href: "/dashboard/settings",
    icon: Settings,
  },
];

export default function Sidebar({
  open = false,
  onClose,
}: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/40 xl:hidden"
        />
      )}

      <aside
        className={cn(
          "fixed right-0 top-0 z-50 flex h-screen w-[280px] flex-col bg-gradient-to-b from-[#082657] via-[#07346f] to-[#061d43] px-4 py-6 text-white transition-transform duration-300",
          "xl:translate-x-0",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <button
          onClick={onClose}
          className="absolute left-4 top-4 xl:hidden"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-8 flex flex-col items-center">
          <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-lg">
            <Boxes className="h-8 w-8 text-blue-600" />
          </div>

          <h2 className="text-lg font-bold">
            پخش کالا پیشرو
          </h2>

          <span className="mt-2 rounded-lg border border-white/10 bg-white/10 px-3 py-1 text-xs text-blue-100">
            فروشنده عمده
          </span>
        </div>

        <nav className="flex-1 space-y-1.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;

            const active =
              pathname === item.href ||
              (item.href !== "/dashboard" &&
                pathname.startsWith(`${item.href}/`));

            return (
              <Link
                href={item.href}
                key={item.href}
                onClick={onClose}
                className={cn(
                  "flex h-12 items-center gap-3 rounded-xl px-4 text-sm transition",
                  active
                    ? "bg-gradient-to-l from-blue-500 to-blue-600 shadow-lg shadow-blue-950/20"
                    : "text-blue-50 hover:bg-white/10",
                )}
              >
                <Icon className="h-[19px] w-[19px]" />
                {item.title}
              </Link>
            );
          })}
        </nav>

        <div className="mt-4 border-t border-white/10 pt-4">
          <button className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm hover:bg-white/10">
            مشاهده فروشگاه
            <ExternalLink className="h-4 w-4" />
          </button>
        </div>
      </aside>
    </>
  );
}