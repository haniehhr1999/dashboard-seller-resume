import type { Metadata } from "next";

import Link from "next/link";

import {
  BadgeCheck,
  Boxes,
  Building2,
  ShoppingCart,
  Store,
  Users,
} from "lucide-react";

import BusinessesTable from "../../../components/lists/BusinessesTable";

import { businesses } from "../../../data/businesses";

export const metadata: Metadata = {
  title:
    "خریداران و فروشندگان | بازار عمده",

  description:
    "مشاهده خریداران و فروشندگان فعال در بازار عمده",
};

export default function ListsPage() {
  const buyerCount =
    businesses.filter(
      (item) =>
        item.role === "buyer" ||
        item.role === "both",
    ).length;

  const sellerCount =
    businesses.filter(
      (item) =>
        item.role === "seller" ||
        item.role === "both",
    ).length;

  const verifiedCount =
    businesses.filter(
      (item) => item.verified,
    ).length;

  return (
    <main
      dir="rtl"
      className="
        min-h-screen
        bg-[#f7f9fc]
        text-slate-900
      "
    >
      {/* =================================================
          HEADER
      ================================================== */}

      <header
        className="
          sticky
          top-0
          z-50

          border-b
          border-slate-200/70

          bg-white/90

          backdrop-blur-xl
        "
      >
        <div
          className="
            mx-auto
            flex
            h-[76px]
            max-w-[1400px]
            items-center
            justify-between

            px-5
            lg:px-8
          "
        >
          <Link
            href="/"
            className="flex items-center gap-3"
          >
            <div
              className="
                flex
                h-11
                w-11
                items-center
                justify-center

                rounded-xl

                bg-gradient-to-br
                from-blue-600
                to-[#07346f]

                shadow-lg
                shadow-blue-600/20
              "
            >
              <Boxes className="h-6 w-6 text-white" />
            </div>

            <div>
              <p className="font-black text-[#082657]">
                بازار عمده
              </p>

              <p className="mt-0.5 text-[10px] text-slate-400">
                بازار کسب‌وکارها
              </p>
            </div>
          </Link>

          <nav
            className="
              hidden
              items-center
              gap-7

              text-sm
              text-slate-500

              lg:flex
            "
          >
            <Link
              href="/"
              className="hover:text-blue-600"
            >
              خانه
            </Link>

            <Link
              href="/products"
              className="hover:text-blue-600"
            >
              محصولات
            </Link>

            <Link
              href="/lists"
              className="font-bold text-blue-600"
            >
              خریداران و فروشندگان
            </Link>

            <Link
              href="/blogs"
              className="hover:text-blue-600"
            >
              مجله
            </Link>

            <Link
              href="/about"
              className="hover:text-blue-600"
            >
              درباره ما
            </Link>
          </nav>

          <Link
            href="/auth"
            className="
              rounded-xl

              bg-blue-600

              px-4
              py-2.5

              text-sm
              font-bold
              text-white

              transition
              hover:bg-blue-700
            "
          >
            ورود / ثبت‌نام
          </Link>
        </div>
      </header>

      {/* =================================================
          HERO
      ================================================== */}

      <section
        className="
          relative
          overflow-hidden

          bg-gradient-to-l
          from-[#061937]
          via-[#082b62]
          to-[#0b438c]

          text-white
        "
      >
        <div
          className="
            absolute
            -right-48
            -top-52

            h-[550px]
            w-[550px]

            rounded-full

            border
            border-white/10
          "
        />

        <div
          className="
            absolute
            inset-0

            opacity-[0.06]

            [background-image:radial-gradient(#fff_1px,transparent_1px)]
            [background-size:28px_28px]
          "
        />

        <div
          className="
            relative

            mx-auto
            max-w-[1400px]

            px-5
            py-16

            lg:px-8
            lg:py-20
          "
        >
          <div
            className="
              flex
              flex-col
              justify-between
              gap-8

              lg:flex-row
              lg:items-end
            "
          >
            <div>
              <div
                className="
                  inline-flex
                  items-center
                  gap-2

                  rounded-full

                  border
                  border-white/10

                  bg-white/10

                  px-4
                  py-2

                  text-xs
                  text-blue-100
                "
              >
                <Building2 className="h-4 w-4" />

                شبکه کسب‌وکارها
              </div>

              <h1
                className="
                  mt-5

                  text-4xl
                  font-black
                  leading-[1.5]

                  md:text-5xl
                "
              >
                خریداران و فروشندگان
                <span className="text-[#70adff]">
                  {" "}
                  بازار عمده
                </span>
              </h1>

              <p
                className="
                  mt-4
                  max-w-[700px]

                  text-sm
                  leading-8
                  text-blue-100/60
                "
              >
                کسب‌وکارهای فعال بازار را
                بررسی کن، حوزه فعالیتشان را
                ببین و برای شروع همکاری، طرف
                تجاری مناسب را پیدا کن.
              </p>
            </div>

            <div className="flex gap-3">
              <div
                className="
                  rounded-2xl

                  border
                  border-white/10

                  bg-white/10

                  px-5
                  py-4

                  backdrop-blur
                "
              >
                <p className="text-2xl font-black">
                  {businesses.length.toLocaleString(
                    "fa-IR",
                  )}
                </p>

                <p className="mt-1 text-[10px] text-blue-100/50">
                  کسب‌وکار فعال
                </p>
              </div>

              <div
                className="
                  rounded-2xl

                  border
                  border-white/10

                  bg-white/10

                  px-5
                  py-4

                  backdrop-blur
                "
              >
                <p className="text-2xl font-black">
                  {verifiedCount.toLocaleString(
                    "fa-IR",
                  )}
                </p>

                <p className="mt-1 text-[10px] text-blue-100/50">
                  کسب‌وکار احراز شده
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================
          STATS
      ================================================== */}

      <section
        className="
          mx-auto
          max-w-[1400px]

          px-5
          pt-10

          lg:px-8
        "
      >
        <div
          className="
            grid
            gap-4

            sm:grid-cols-2
            xl:grid-cols-4
          "
        >
          {/* all */}

          <div
            className="
              flex
              items-center
              gap-4

              rounded-2xl

              border
              border-slate-200

              bg-white

              p-5

              shadow-[0_8px_30px_rgba(15,23,42,0.04)]
            "
          >
            <div
              className="
                flex
                h-12
                w-12
                items-center
                justify-center

                rounded-xl

                bg-blue-50

                text-blue-600
              "
            >
              <Users className="h-5 w-5" />
            </div>

            <div>
              <p className="text-xs text-slate-400">
                کل کسب‌وکارها
              </p>

              <p className="mt-1 text-xl font-black">
                {businesses.length.toLocaleString(
                  "fa-IR",
                )}
              </p>
            </div>
          </div>

          {/* buyers */}

          <div
            className="
              flex
              items-center
              gap-4

              rounded-2xl

              border
              border-slate-200

              bg-white

              p-5

              shadow-[0_8px_30px_rgba(15,23,42,0.04)]
            "
          >
            <div
              className="
                flex
                h-12
                w-12
                items-center
                justify-center

                rounded-xl

                bg-emerald-50

                text-emerald-600
              "
            >
              <ShoppingCart className="h-5 w-5" />
            </div>

            <div>
              <p className="text-xs text-slate-400">
                خریداران
              </p>

              <p className="mt-1 text-xl font-black">
                {buyerCount.toLocaleString(
                  "fa-IR",
                )}
              </p>
            </div>
          </div>

          {/* sellers */}

          <div
            className="
              flex
              items-center
              gap-4

              rounded-2xl

              border
              border-slate-200

              bg-white

              p-5

              shadow-[0_8px_30px_rgba(15,23,42,0.04)]
            "
          >
            <div
              className="
                flex
                h-12
                w-12
                items-center
                justify-center

                rounded-xl

                bg-violet-50

                text-violet-600
              "
            >
              <Store className="h-5 w-5" />
            </div>

            <div>
              <p className="text-xs text-slate-400">
                فروشندگان
              </p>

              <p className="mt-1 text-xl font-black">
                {sellerCount.toLocaleString(
                  "fa-IR",
                )}
              </p>
            </div>
          </div>

          {/* Verified */}

          <div
            className="
              flex
              items-center
              gap-4

              rounded-2xl

              border
              border-slate-200

              bg-white

              p-5

              shadow-[0_8px_30px_rgba(15,23,42,0.04)]
            "
          >
            <div
              className="
                flex
                h-12
                w-12
                items-center
                justify-center

                rounded-xl

                bg-sky-50

                text-sky-600
              "
            >
              <BadgeCheck className="h-5 w-5" />
            </div>

            <div>
              <p className="text-xs text-slate-400">
                احراز شده
              </p>

              <p className="mt-1 text-xl font-black">
                {verifiedCount.toLocaleString(
                  "fa-IR",
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================
          TABLE
      ================================================== */}

      <section
        className="
          mx-auto
          max-w-[1400px]

          px-5
          py-10

          lg:px-8
        "
      >
        <div className="mb-6">
          <h2 className="text-2xl font-black text-[#081f44]">
            لیست کسب‌وکارها
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            خریداران و فروشندگان فعال را
            جستجو و بررسی کنید.
          </p>
        </div>

        <BusinessesTable
          businesses={businesses}
        />
      </section>
    </main>
  );
}