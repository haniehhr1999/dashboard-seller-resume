import type { Metadata } from "next";

import Link from "next/link";

import {
  ArrowLeft,
  Boxes,
  PackageSearch,
  ShoppingCart,
  Store,
} from "lucide-react";

import ProductsClient from "../../../components/products/ProductsClient";

import { products } from "../../../data/products";

export const metadata: Metadata = {
  title:
    "محصولات عمده | بازار عمده",

  description:
    "مشاهده و جستجوی محصولات عمده از فروشندگان مختلف",
};

export default function ProductsPage() {
  return (
    <main
      dir="rtl"
      className="
        min-h-screen
        bg-[#f7f9fc]
        text-slate-900
      "
    >
      {/* ==============================
          HEADER
      ============================== */}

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
              className="font-bold text-blue-600"
            >
              محصولات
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

            <Link
              href="/contact"
              className="hover:text-blue-600"
            >
              تماس با ما
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/auth"
              className="
                hidden
                px-4
                py-2.5
                text-sm
                font-bold
                text-slate-600

                sm:block
              "
            >
              ورود
            </Link>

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
              "
            >
              ثبت‌نام رایگان
            </Link>
          </div>
        </div>
      </header>

      {/* ==============================
          HERO
      ============================== */}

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
              items-start
              justify-between
              gap-8

              lg:flex-row
              lg:items-center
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
                <PackageSearch className="h-4 w-4" />

                بازار محصولات عمده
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
                محصول مورد نیازت رو
                <span className="text-[#73b0ff]">
                  {" "}
                  پیدا کن.
                </span>
              </h1>

              <p
                className="
                  mt-4
                  max-w-[650px]

                  text-sm
                  leading-8
                  text-blue-100/60
                "
              >
                محصولات فروشندگان مختلف را
                بررسی کن، شرایط فروش را ببین و
                برای خرید عمده مستقیماً با
                تامین‌کننده وارد مذاکره شو.
              </p>
            </div>

            <div
              className="
                flex
                gap-3
              "
            >
              <Link
                href="/auth"
                className="
                  flex
                  items-center
                  gap-2

                  rounded-xl

                  bg-white

                  px-5
                  py-3

                  text-sm
                  font-black
                  text-[#082657]
                "
              >
                <ShoppingCart className="h-4 w-4" />

                ثبت درخواست خرید
              </Link>

              <Link
                href="/auth"
                className="
                  hidden
                  items-center
                  gap-2

                  rounded-xl

                  border
                  border-white/20

                  bg-white/10

                  px-5
                  py-3

                  text-sm
                  font-bold

                  sm:flex
                "
              >
                <Store className="h-4 w-4" />

                فروش محصول
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ==============================
          PRODUCTS
      ============================== */}

      <section
        className="
          mx-auto
          max-w-[1400px]

          px-5
          py-12

          lg:px-8
        "
      >
        <div className="mb-7">
          <h2
            className="
              text-2xl
              font-black
              text-[#081f44]
            "
          >
            محصولات عمده
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            جدیدترین محصولات عرضه شده توسط
            فروشندگان
          </p>
        </div>

        <ProductsClient
          products={products}
        />
      </section>

      {/* ==============================
          BUY REQUEST CTA
      ============================== */}

      <section
        className="
          mx-auto
          max-w-[1200px]

          px-5
          pb-20
        "
      >
        <div
          className="
            relative
            overflow-hidden

            rounded-[30px]

            bg-[#071f46]

            p-8

            text-white

            md:p-10
          "
        >
          <div
            className="
              absolute
              -left-20
              -top-20

              h-64
              w-64

              rounded-full

              bg-blue-500/20

              blur-3xl
            "
          />

          <div
            className="
              relative

              flex
              flex-col
              items-start
              justify-between
              gap-6

              md:flex-row
              md:items-center
            "
          >
            <div>
              <h2 className="text-2xl font-black">
                محصول مورد نظرت رو پیدا نکردی؟
              </h2>

              <p
                className="
                  mt-3
                  text-sm
                  leading-7
                  text-blue-100/60
                "
              >
                درخواست خرید ثبت کن تا فروشندگان
                مرتبط برایت پیشنهاد قیمت ارسال
                کنند.
              </p>
            </div>

            <Link
              href="/auth"
              className="
                flex
                shrink-0
                items-center
                gap-2

                rounded-xl

                bg-white

                px-6
                py-3

                text-sm
                font-black
                text-[#082657]
              "
            >
              ثبت درخواست خرید

              <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}