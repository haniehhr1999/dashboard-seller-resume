import type { Metadata } from "next";

import Link from "next/link";

import {
  ArrowLeft,
  BookOpen,
  Boxes,
  CalendarDays,
  Clock3,
  Mail,
  TrendingUp,
} from "lucide-react";

import BlogsClient from "../../../components/blogs/BlogsClient";

import { blogs } from "../../../data/blogs";

export const metadata: Metadata = {
  title: "مجله بازار عمده",
  description:
    "مقالات، آموزش‌ها و تحلیل‌های بازار خرید و فروش عمده و تجارت B2B",
};

export default function BlogsPage() {
  const featuredBlog =
    blogs.find((blog) => blog.featured) ??
    blogs[0];

  const remainingBlogs = blogs.filter(
    (blog) =>
      blog.id !== featuredBlog.id,
  );

  return (
    <main
      dir="rtl"
      className="
        min-h-screen
        bg-[#f7f9fc]
        text-slate-900
      "
    >
      {/* =============================================
          HEADER
      ============================================== */}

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
              href="/blogs"
              className="font-bold text-blue-600"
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
            ورود / ثبت‌نام
          </Link>
        </div>
      </header>

      {/* =============================================
          HERO
      ============================================== */}

      <section
        className="
          relative
          overflow-hidden

          bg-gradient-to-l
          from-[#061937]
          via-[#082b62]
          to-[#0a438b]

          text-white
        "
      >
        <div
          className="
            absolute
            -right-40
            -top-48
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
            py-20
            text-center

            lg:px-8
            lg:py-24
          "
        >
          <div
            className="
              mx-auto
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
              font-bold
              text-blue-100
            "
          >
            <BookOpen className="h-4 w-4" />

            مجله بازار عمده
          </div>

          <h1
            className="
              mx-auto
              mt-6
              max-w-[800px]

              text-4xl
              font-black
              leading-[1.5]

              md:text-5xl
            "
          >
            هر چیزی که برای
            <span className="text-[#72afff]">
              {" "}
              تجارت بهتر{" "}
            </span>
            نیاز دارید.
          </h1>

          <p
            className="
              mx-auto
              mt-5
              max-w-[650px]

              text-sm
              leading-8
              text-blue-100/60
            "
          >
            آموزش، تحلیل بازار و راهکارهای عملی
            برای خریداران، فروشندگان و کسب‌وکارهای
            فعال در بازار عمده.
          </p>
        </div>
      </section>

      {/* =============================================
          FEATURED
      ============================================== */}

      <section
        className="
          mx-auto
          max-w-[1400px]

          px-5
          py-14

          lg:px-8
        "
      >
        <div
          className="
            overflow-hidden
            rounded-[28px]

            border
            border-slate-200

            bg-white

            shadow-[0_15px_50px_rgba(15,23,42,0.06)]

            lg:grid
            lg:grid-cols-[1fr_1.1fr]
          "
        >
          {/* Visual */}

          <div
            className="
              relative
              flex
              min-h-[350px]
              items-center
              justify-center
              overflow-hidden

              bg-gradient-to-br
              from-[#061b3d]
              via-[#08346f]
              to-[#1476c9]
            "
          >
            <div
              className="
                absolute
                -right-20
                -top-20
                h-72
                w-72
                rounded-full
                border
                border-white/10
              "
            />

            <div
              className="
                absolute
                -bottom-32
                left-0
                h-80
                w-80
                rounded-full

                bg-cyan-400/20
                blur-[80px]
              "
            />

            <div
              className="
                relative

                flex
                h-32
                w-32
                items-center
                justify-center

                rounded-[34px]

                border
                border-white/10

                bg-white/10

                backdrop-blur-xl
              "
            >
              <TrendingUp className="h-14 w-14 text-blue-200" />
            </div>
          </div>

          {/* Content */}

          <div
            className="
              flex
              flex-col
              justify-center

              p-7
              md:p-10
            "
          >
            <div className="flex flex-wrap items-center gap-3">
              <span
                className="
                  rounded-lg
                  bg-blue-50
                  px-3
                  py-1.5

                  text-[10px]
                  font-bold
                  text-blue-600
                "
              >
                مقاله منتخب
              </span>

              <span
                className="
                  text-[10px]
                  text-slate-400
                "
              >
                {featuredBlog.category}
              </span>
            </div>

            <Link
              href={`/blogs/${featuredBlog.slug}`}
            >
              <h2
                className="
                  mt-5

                  text-2xl
                  font-black
                  leading-[1.7]
                  text-[#081f44]

                  transition

                  hover:text-blue-600

                  md:text-3xl
                "
              >
                {featuredBlog.title}
              </h2>
            </Link>

            <p
              className="
                mt-5
                text-sm
                leading-8
                text-slate-500
              "
            >
              {featuredBlog.excerpt}
            </p>

            <div
              className="
                mt-6
                flex
                flex-wrap
                items-center
                gap-5

                text-xs
                text-slate-400
              "
            >
              <span className="flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4" />

                {featuredBlog.publishedAt}
              </span>

              <span className="flex items-center gap-1.5">
                <Clock3 className="h-4 w-4" />

                {featuredBlog.readingTime}
              </span>
            </div>

            <Link
              href={`/blogs/${featuredBlog.slug}`}
              className="
                mt-7

                inline-flex
                w-fit
                items-center
                gap-2

                rounded-xl

                bg-blue-600

                px-5
                py-3

                text-sm
                font-bold
                text-white

                transition

                hover:bg-blue-700
              "
            >
              مطالعه مقاله

              <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* =============================================
          BLOGS
      ============================================== */}

      <section
        className="
          mx-auto
          max-w-[1400px]

          px-5
          pb-20

          lg:px-8
        "
      >
        <div
          className="
            mb-7
            flex
            items-end
            justify-between
          "
        >
          <div>
            <span className="text-xs font-black text-blue-600">
              تازه‌ترین مطالب
            </span>

            <h2
              className="
                mt-2
                text-2xl
                font-black
                text-[#081f44]
              "
            >
              مقالات مجله
            </h2>
          </div>
        </div>

        <BlogsClient
          blogs={remainingBlogs}
        />
      </section>

      {/* =============================================
          NEWSLETTER
      ============================================== */}

      <section className="bg-white py-16">
        <div
          className="
            mx-auto
            max-w-[1100px]
            px-5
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
                -top-24
                h-72
                w-72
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
                gap-7

                lg:flex-row
                lg:items-center
              "
            >
              <div>
                <div
                  className="
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-xl
                    bg-white/10
                  "
                >
                  <Mail className="h-5 w-5 text-blue-300" />
                </div>

                <h2
                  className="
                    mt-5
                    text-2xl
                    font-black
                  "
                >
                  از بازار عقب نمون.
                </h2>

                <p
                  className="
                    mt-3
                    text-sm
                    text-blue-100/60
                  "
                >
                  مقالات و تحلیل‌های جدید را مستقیماً
                  دریافت کن.
                </p>
              </div>

              <div
                className="
                  flex
                  w-full
                  max-w-[460px]

                  rounded-xl

                  border
                  border-white/10

                  bg-white/10

                  p-1.5
                "
              >
                <input
                  dir="ltr"
                  placeholder="your@email.com"
                  className="
                    h-11
                    flex-1
                    bg-transparent
                    px-3
                    text-sm
                    outline-none
                    placeholder:text-blue-100/30
                  "
                />

                <button
                  className="
                    rounded-lg
                    bg-white
                    px-5
                    text-xs
                    font-black
                    text-[#082657]
                  "
                >
                  عضویت
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =============================================
          FOOTER
      ============================================== */}

      <footer
        className="
          bg-[#051932]
          text-white
        "
      >
        <div
          className="
            mx-auto
            flex
            max-w-[1400px]
            flex-col
            items-center
            justify-between
            gap-5

            px-5
            py-7

            md:flex-row
          "
        >
          <div className="flex items-center gap-3">
            <div
              className="
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-lg
                bg-blue-600
              "
            >
              <Boxes className="h-5 w-5" />
            </div>

            <span className="font-black">
              بازار عمده
            </span>
          </div>

          <p
            className="
              text-[11px]
              text-blue-100/40
            "
          >
            آموزش و تحلیل برای تجارت هوشمندتر
          </p>

          <div
            className="
              flex
              gap-5
              text-xs
              text-blue-100/50
            "
          >
            <Link href="/about">
              درباره ما
            </Link>

            <Link href="/contact">
              تماس با ما
            </Link>

            <Link href="/blogs">
              مجله
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}