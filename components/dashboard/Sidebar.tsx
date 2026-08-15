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
import { currentStore } from "../../data/store";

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

export default function Sidebar({ open = false, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Overlay mobile */}
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/40 xl:hidden"
        />
      )}

      <aside
        className={cn(
          `
          fixed
          right-0
          top-0
          z-50

          flex
          h-screen
          w-[280px]
          flex-col

          overflow-hidden

          bg-gradient-to-b
          from-[#082657]
          via-[#07346f]
          to-[#061d43]

          px-4
          py-4

          text-white

          transition-transform
          duration-300

          xl:translate-x-0
          `,
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        {/* =========================
            Close mobile
        ========================== */}

        <button
          onClick={onClose}
          className="
            absolute
            left-3
            top-3

            flex
            h-8
            w-8
            items-center
            justify-center

            rounded-lg

            text-white/70

            transition
            hover:bg-white/10
            hover:text-white

            xl:hidden
          "
        >
          <X className="h-5 w-5" />
        </button>

        {/* =========================
            Store / Logo
        ========================== */}

        <div
          className="
            mb-5

            flex
            items-center
            gap-3

            rounded-2xl

            px-2
            py-2
          "
        >
          {/* Logo */}
          <div
            className="
              flex
              h-12
              w-12
              shrink-0
              items-center
              justify-center

              rounded-xl

              bg-white

              shadow-md
              shadow-blue-950/20
            "
          >
            <Boxes className="h-6 w-6 text-blue-600" />
          </div>

          {/* Store info */}
          <div className="min-w-0">
            <h2
              className="
                truncate
                text-[15px]
                font-bold
                text-white
              "
            >
              پخش کالا پیشرو
            </h2>

            <span
              className="
                mt-1.5
                inline-flex

                rounded-md

                border
                border-white/10

                bg-white/10

                px-2
                py-0.5

                text-[10px]
                text-blue-100
              "
            >
              فروشنده عمده
            </span>
          </div>
        </div>

        {/* Divider */}
        <div className="mb-3 h-px bg-white/10" />

        {/* =========================
            Navigation
        ========================== */}

        <nav
          className="
            flex
            min-h-0
            flex-1
            flex-col

            gap-1

            overflow-hidden
          "
        >
          {navItems.map((item) => {
            const Icon = item.icon;

            const active =
              pathname === item.href ||
              (item.href !== "/dashboard" &&
                pathname.startsWith(`${item.href}/`));

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  `
                  group

                  flex
                  h-[42px]
                  shrink-0
                  items-center
                  gap-3

                  rounded-xl

                  px-3

                  text-[13px]
                  font-medium

                  transition-all
                  duration-200
                  `,
                  active
                    ? `
                      bg-gradient-to-l
                      from-blue-500
                      to-blue-600

                      text-white

                      shadow-md
                      shadow-blue-950/20
                    `
                    : `
                      text-blue-50/90

                      hover:bg-white/10
                      hover:text-white
                    `,
                )}
              >
                <Icon
                  strokeWidth={1.8}
                  className={cn(
                    `
                    h-[18px]
                    w-[18px]
                    shrink-0
                    transition
                    `,
                    active
                      ? "text-white"
                      : "text-blue-100 group-hover:text-white",
                  )}
                />

                <span className="truncate">{item.title}</span>
              </Link>
            );
          })}
        </nav>

        {/* =========================
            Bottom
        ========================== */}

        <div
          className="
            mt-3
            shrink-0

            border-t
            border-white/10

            pt-3
          "
        >
          <Link
            href={`/store/${currentStore.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="
    group
    flex
    h-11
    w-full
    items-center
    justify-between

    rounded-xl

    border
    border-white/10

    bg-white/5

    px-4

    text-[13px]
    font-medium
    text-blue-50

    transition-all
    duration-200

    hover:border-white/20
    hover:bg-white/10
    hover:text-white
  "
          >
            <span>مشاهده فروشگاه</span>

            <ExternalLink
              className="
      h-4
      w-4
      transition-transform
      duration-200

      group-hover:-translate-x-0.5
      group-hover:-translate-y-0.5
    "
            />
          </Link>
        </div>
      </aside>
    </>
  );
}
