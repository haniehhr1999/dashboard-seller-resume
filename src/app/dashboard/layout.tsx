"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

import {
  BarChart3,
  Bell,
  Boxes,
  Briefcase,
  ChevronDown,
  ExternalLink,
  LayoutDashboard,
  MessageSquare,
  Package,
  Percent,
  Search,
  Settings,
  ShoppingCart,
  Store,
  Tag,
  Users,
} from "lucide-react";

interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
}

const navItems: NavItem[] = [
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
    icon: Briefcase,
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

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#f6f8fc]">
      {/* =========================
          Sidebar
      ========================== */}

      <aside
        className="
          fixed right-0 top-0 z-50
          hidden h-screen w-[280px]
          flex-col
          bg-gradient-to-b
          from-[#082657]
          via-[#07346f]
          to-[#061d43]
          px-4 py-6
          text-white
          xl:flex
        "
      >
        {/* Logo */}
        <div className="mb-8 flex flex-col items-center">
          <div
            className="
              mb-3 flex h-16 w-16
              items-center justify-center
              rounded-2xl
              border border-white/20
              bg-white
              shadow-lg
            "
          >
            <Boxes className="h-8 w-8 text-blue-600" />
          </div>

          <h2 className="text-lg font-bold">پخش کالا پیشرو</h2>

          <span
            className="
              mt-2 rounded-lg
              border border-white/10
              bg-white/10
              px-3 py-1
              text-xs text-blue-100
            "
          >
            فروشنده عمده
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;

            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" &&
                pathname.startsWith(`${item.href}/`));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  group flex h-12
                  items-center justify-between
                  rounded-xl
                  px-4
                  text-sm
                  transition-all duration-200

                  ${
                    isActive
                      ? "bg-gradient-to-l from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-950/20"
                      : "text-blue-50 hover:bg-white/10"
                  }
                `}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    strokeWidth={1.8}
                    className={`
                      h-[19px] w-[19px]
                      ${
                        isActive
                          ? "text-white"
                          : "text-blue-100 group-hover:text-white"
                      }
                    `}
                  />

                  <span>{item.title}</span>
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Store button */}
        <div className="mt-5 border-t border-white/10 pt-5">
          <button
            className="
              flex w-full
              items-center justify-between
              rounded-xl
              border border-white/10
              bg-white/5
              px-4 py-3.5
              text-sm
              text-blue-50
              transition
              hover:bg-white/10
            "
          >
            <span>مشاهده فروشگاه</span>

            <ExternalLink className="h-4 w-4" />
          </button>
        </div>
      </aside>

      {/* =========================
          Main
      ========================== */}

      <div className="min-h-screen xl:mr-[280px]">
        {/* =========================
            Header
        ========================== */}

        <header
          className="
            sticky top-0 z-40
            flex h-[88px]
            items-center justify-between
            border-b border-slate-200/70
            bg-white/90
            px-5
            backdrop-blur-xl
            lg:px-8
          "
        >
          {/* Search */}

          <div className="hidden flex-1 justify-center lg:flex">
            <div
              className="
                flex h-12
                w-full max-w-[650px]
                items-center
                rounded-xl
                border border-slate-200
                bg-white
                px-4
                shadow-sm
                transition
                focus-within:border-blue-400
                focus-within:ring-4
                focus-within:ring-blue-50
              "
            >
              <Search className="ml-3 h-5 w-5 text-slate-400" />

              <input
                type="text"
                placeholder="جستجو در محصولات، آگهی‌ها، مشتریان و ..."
                className="
                  h-full flex-1
                  bg-transparent
                  text-sm text-slate-700
                  outline-none
                  placeholder:text-slate-400
                "
              />
            </div>
          </div>

          {/* User Area */}

          <div className="mr-auto flex items-center gap-4 lg:mr-8">
            {/* Chat */}

            <button
              className="
                hidden h-10 w-10
                items-center justify-center
                rounded-xl
                text-slate-500
                transition
                hover:bg-slate-100
                md:flex
              "
            >
              <MessageSquare className="h-5 w-5" />
            </button>

            {/* Notification */}

            <button
              className="
                relative flex h-10 w-10
                items-center justify-center
                rounded-xl
                text-slate-500
                transition
                hover:bg-slate-100
              "
            >
              <Bell className="h-5 w-5" />

              <span
                className="
                  absolute -left-0.5 -top-0.5
                  flex h-5 min-w-5
                  items-center justify-center
                  rounded-full
                  bg-red-500
                  px-1
                  text-[10px] font-bold
                  text-white
                  ring-2 ring-white
                "
              >
                ۳
              </span>
            </button>

            <div className="hidden h-8 w-px bg-slate-200 md:block" />

            {/* Profile */}

            <button className="flex items-center gap-3">
              <div
                className="
                  flex h-11 w-11
                  items-center justify-center
                  rounded-full
                  bg-gradient-to-br
                  from-blue-100
                  to-slate-200
                  text-sm font-bold
                  text-blue-700
                "
              >
                ع م
              </div>

              <div className="hidden text-right sm:block">
                <p className="text-sm font-bold text-slate-800">
                  علی محمدی
                </p>

                <p className="mt-0.5 text-xs text-slate-400">
                  فروشنده عمده
                </p>
              </div>

              <ChevronDown className="hidden h-4 w-4 text-slate-400 sm:block" />
            </button>
          </div>
        </header>

        {/* =========================
            Page Content
        ========================== */}

        <main className="p-4 md:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}