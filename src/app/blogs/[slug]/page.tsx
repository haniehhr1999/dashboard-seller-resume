import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpLeft,
  BookOpen,
  Boxes,
  CalendarDays,
  ChevronLeft,
  Clock3,
  Copy,
  Hash,
  Send,
  Share2,
  Sparkles,
  User,
} from "lucide-react";

import {
  blogs,
  getBlogBySlug,
} from "../../../../data/blogs";
import { FaFacebookSquare, FaLinkedin } from "react-icons/fa";

/* =========================================================
   TYPES
========================================================= */

interface BlogPageProps {
  params: Promise<{
    slug: string;
  }>;
}

/* =========================================================
   STATIC PARAMS
========================================================= */

export function generateStaticParams() {
  return blogs.map((blog) => ({
    slug: blog.slug,
  }));
}

/* =========================================================
   METADATA
========================================================= */

export async function generateMetadata({
  params,
}: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;

  const blog = getBlogBySlug(slug);

  if (!blog) {
    return {
      title: "مقاله پیدا نشد",
    };
  }

  return {
    title: `${blog.title} | بازار عمده`,

    description: blog.excerpt,
  };
}

/* =========================================================
   PAGE
========================================================= */

export default async function BlogPage({
  params,
}: BlogPageProps) {
  const { slug } = await params;

  const blog = getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  const relatedBlogs = blogs
    .filter(
      (item) =>
        item.id !== blog.id &&
        (item.category === blog.category ||
          item.tags.some((tag) =>
            blog.tags.includes(tag),
          )),
    )
    .slice(0, 3);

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
            href="/blogs"
            className="
              flex
              items-center
              gap-2

              rounded-xl

              border
              border-slate-200

              bg-white

              px-4
              py-2.5

              text-xs
              font-bold
              text-slate-600
            "
          >
            <ChevronLeft className="h-4 w-4 rotate-180" />

            مجله
          </Link>
        </div>
      </header>

      {/* =============================================
          ARTICLE HERO
      ============================================== */}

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
            max-w-[1050px]

            px-5
            py-16

            text-center

            md:py-20
          "
        >
          {/* Breadcrumb */}

          <div
            className="
              flex
              flex-wrap
              items-center
              justify-center
              gap-2

              text-[11px]
              text-blue-100/50
            "
          >
            <Link href="/">
              خانه
            </Link>

            <ChevronLeft className="h-3 w-3" />

            <Link href="/blogs">
              مجله
            </Link>

            <ChevronLeft className="h-3 w-3" />

            <span className="text-blue-200">
              {blog.category}
            </span>
          </div>

          <span
            className="
              mt-6
              inline-flex

              rounded-lg

              border
              border-white/10

              bg-white/10

              px-3
              py-1.5

              text-[10px]
              font-bold
              text-blue-100
            "
          >
            {blog.category}
          </span>

          <h1
            className="
              mx-auto
              mt-5
              max-w-[900px]

              text-3xl
              font-black
              leading-[1.75]

              md:text-5xl
            "
          >
            {blog.title}
          </h1>

          <p
            className="
              mx-auto
              mt-6
              max-w-[750px]

              text-sm
              leading-8
              text-blue-100/60

              md:text-base
            "
          >
            {blog.excerpt}
          </p>

          {/* Info */}

          <div
            className="
              mt-8
              flex
              flex-wrap
              items-center
              justify-center
              gap-5

              text-xs
              text-blue-100/60
            "
          >
            <span className="flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4" />
              {blog.publishedAt}
            </span>

            <span className="flex items-center gap-1.5">
              <Clock3 className="h-4 w-4" />
              {blog.readingTime} مطالعه
            </span>

            <span className="flex items-center gap-1.5">
              <User className="h-4 w-4" />
              {blog.author.name}
            </span>
          </div>
        </div>
      </section>

      {/* =============================================
          CONTENT
      ============================================== */}

      <section
        className="
          mx-auto
          grid
          max-w-[1250px]
          items-start
          gap-7

          px-5
          py-12

          lg:grid-cols-[1fr_290px]
        "
      >
        {/* ==========================================
            ARTICLE
        =========================================== */}

        <article
          className="
            rounded-[26px]

            border
            border-slate-200

            bg-white

            p-6

            shadow-[0_10px_40px_rgba(15,23,42,0.04)]

            md:p-10
          "
        >
          {/* Intro */}

          <div
            className="
              rounded-2xl

              border
              border-blue-100

              bg-blue-50/60

              p-5
            "
          >
            <div className="flex items-start gap-3">
              <div
                className="
                  flex
                  h-10
                  w-10
                  shrink-0
                  items-center
                  justify-center

                  rounded-xl

                  bg-blue-600
                "
              >
                <BookOpen className="h-5 w-5 text-white" />
              </div>

              <div>
                <p className="font-black text-[#082657]">
                  در این مقاله
                </p>

                <p
                  className="
                    mt-2
                    text-sm
                    leading-7
                    text-slate-600
                  "
                >
                  {blog.excerpt}
                </p>
              </div>
            </div>
          </div>

          {/* Sections */}

          <div
            className="
              mt-10
              space-y-12
            "
          >
            {blog.sections.map(
              (section, index) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28"
                >
                  <div
                    className="
                      flex
                      items-center
                      gap-3
                    "
                  >
                    <span
                      className="
                        flex
                        h-8
                        w-8
                        shrink-0
                        items-center
                        justify-center

                        rounded-lg

                        bg-blue-50

                        text-xs
                        font-black
                        text-blue-600
                      "
                    >
                      {String(
                        index + 1,
                      ).padStart(2, "0")}
                    </span>

                    <h2
                      className="
                        text-xl
                        font-black
                        leading-8
                        text-[#081f44]

                        md:text-2xl
                      "
                    >
                      {section.title}
                    </h2>
                  </div>

                  <div
                    className="
                      mt-5
                      space-y-4

                      text-[15px]
                      leading-[2.1]
                      text-slate-600
                    "
                  >
                    {section.paragraphs.map(
                      (paragraph) => (
                        <p key={paragraph}>
                          {paragraph}
                        </p>
                      ),
                    )}
                  </div>

                  {section.points && (
                    <div
                      className="
                        mt-6

                        rounded-2xl

                        border
                        border-slate-100

                        bg-slate-50

                        p-5
                      "
                    >
                      <ul className="space-y-3">
                        {section.points.map(
                          (point) => (
                            <li
                              key={point}
                              className="
                                flex
                                items-center
                                gap-3

                                text-sm
                                text-slate-600
                              "
                            >
                              <span
                                className="
                                  h-2
                                  w-2
                                  shrink-0
                                  rounded-full
                                  bg-blue-500
                                "
                              />

                              {point}
                            </li>
                          ),
                        )}
                      </ul>
                    </div>
                  )}
                </section>
              ),
            )}
          </div>

          {/* ==========================================
              TAGS
          =========================================== */}

          <div
            className="
              mt-12

              flex
              flex-wrap
              items-center
              gap-2

              border-t
              border-slate-100

              pt-6
            "
          >
            <Hash className="h-4 w-4 text-slate-400" />

            {blog.tags.map((tag) => (
              <span
                key={tag}
                className="
                  rounded-lg

                  bg-slate-100

                  px-3
                  py-1.5

                  text-xs
                  text-slate-500
                "
              >
                {tag}
              </span>
            ))}
          </div>

          {/* ==========================================
              AUTHOR
          =========================================== */}

          <div
            className="
              mt-8

              flex
              flex-col
              gap-4

              rounded-2xl

              bg-[#071f46]

              p-6

              text-white

              sm:flex-row
              sm:items-center
            "
          >
            <div
              className="
                flex
                h-14
                w-14
                shrink-0
                items-center
                justify-center

                rounded-2xl

                bg-white/10
              "
            >
              <User className="h-6 w-6 text-blue-300" />
            </div>

            <div>
              <p
                className="
                  text-xs
                  text-blue-200
                "
              >
                نویسنده
              </p>

              <h3 className="mt-1 font-black">
                {blog.author.name}
              </h3>

              <p
                className="
                  mt-2
                  text-xs
                  leading-6
                  text-blue-100/50
                "
              >
                {blog.author.bio}
              </p>
            </div>
          </div>
        </article>

        {/* ==========================================
            SIDEBAR
        =========================================== */}

        <aside
          className="
            space-y-5

            lg:sticky
            lg:top-[100px]
          "
        >
          {/* TOC */}

          <div
            className="
              rounded-2xl

              border
              border-slate-200

              bg-white

              p-5
            "
          >
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-blue-600" />

              <h3 className="font-black">
                فهرست مطالب
              </h3>
            </div>

            <div
              className="
                mt-5
                space-y-1
              "
            >
              {blog.sections.map(
                (section, index) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="
                      flex
                      items-start
                      gap-2

                      rounded-lg

                      px-2
                      py-2.5

                      text-xs
                      leading-5
                      text-slate-500

                      transition

                      hover:bg-blue-50
                      hover:text-blue-600
                    "
                  >
                    <span className="font-bold text-slate-300">
                      {index + 1}.
                    </span>

                    {section.title}
                  </a>
                ),
              )}
            </div>
          </div>

          {/* Share */}

          <div
            className="
              rounded-2xl

              border
              border-slate-200

              bg-white

              p-5
            "
          >
            <div className="flex items-center gap-2">
              <Share2 className="h-5 w-5 text-blue-600" />

              <h3 className="font-black">
                اشتراک مقاله
              </h3>
            </div>

            <p
              className="
                mt-2
                text-[11px]
                leading-6
                text-slate-400
              "
            >
              اگر این مقاله مفید بود برای همکارانت
              هم بفرست.
            </p>

            <div
              className="
                mt-4
                grid
                grid-cols-4
                gap-2
              "
            >
              <button
                className="
                  flex
                  h-10
                  items-center
                  justify-center

                  rounded-lg

                  bg-slate-50
                  text-slate-500

                  hover:bg-blue-50
                  hover:text-blue-600
                "
              >
                <Send className="h-4 w-4" />
              </button>

              <button
                className="
                  flex
                  h-10
                  items-center
                  justify-center

                  rounded-lg

                  bg-slate-50
                  text-slate-500

                  hover:bg-blue-50
                  hover:text-blue-600
                "
              >
                <FaLinkedin  className="h-4 w-4" />
              </button>

              <button
                className="
                  flex
                  h-10
                  items-center
                  justify-center

                  rounded-lg

                  bg-slate-50
                  text-slate-500

                  hover:bg-blue-50
                  hover:text-blue-600
                "
              >
                <FaFacebookSquare className="h-4 w-4" />
              </button>

              <button
                className="
                  flex
                  h-10
                  items-center
                  justify-center

                  rounded-lg

                  bg-slate-50
                  text-slate-500

                  hover:bg-blue-50
                  hover:text-blue-600
                "
              >
                <Copy className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* CTA */}

          <div
            className="
              relative
              overflow-hidden

              rounded-2xl

              bg-gradient-to-br
              from-blue-600
              to-[#07346f]

              p-5

              text-white
            "
          >
            <div
              className="
                absolute
                -left-12
                -top-12

                h-36
                w-36

                rounded-full

                bg-white/10
              "
            />

            <div className="relative">
              <Sparkles className="h-6 w-6 text-blue-200" />

              <h3
                className="
                  mt-4
                  font-black
                  leading-7
                "
              >
                دنبال تامین‌کننده هستی؟
              </h3>

              <p
                className="
                  mt-2
                  text-xs
                  leading-6
                  text-blue-100/70
                "
              >
                درخواست خریدت رو ثبت کن و پیشنهاد
                فروشندگان مختلف رو دریافت کن.
              </p>

              <Link
                href="/auth"
                className="
                  mt-5

                  flex
                  items-center
                  justify-center
                  gap-2

                  rounded-xl

                  bg-white

                  py-2.5

                  text-xs
                  font-black
                  text-blue-700
                "
              >
                ثبت درخواست خرید

                <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </aside>
      </section>

      {/* =============================================
          RELATED ARTICLES
      ============================================== */}

      {relatedBlogs.length > 0 && (
        <section className="bg-white py-16">
          <div
            className="
              mx-auto
              max-w-[1250px]

              px-5
            "
          >
            <div
              className="
                flex
                items-end
                justify-between
              "
            >
              <div>
                <span className="text-xs font-black text-blue-600">
                  ادامه مطالعه
                </span>

                <h2
                  className="
                    mt-2
                    text-2xl
                    font-black
                    text-[#081f44]
                  "
                >
                  مقالات مرتبط
                </h2>
              </div>

              <Link
                href="/blogs"
                className="
                  flex
                  items-center
                  gap-1

                  text-xs
                  font-bold
                  text-blue-600
                "
              >
                همه مقالات

                <ChevronLeft className="h-4 w-4" />
              </Link>
            </div>

            <div
              className="
                mt-7
                grid
                gap-4

                md:grid-cols-3
              "
            >
              {relatedBlogs.map(
                (related) => (
                  <Link
                    key={related.id}
                    href={`/blogs/${related.slug}`}
                    className="
                      group

                      rounded-2xl

                      border
                      border-slate-200

                      p-5

                      transition

                      hover:-translate-y-1
                      hover:border-blue-100
                      hover:shadow-lg
                    "
                  >
                    <span
                      className="
                        text-[10px]
                        font-bold
                        text-blue-600
                      "
                    >
                      {related.category}
                    </span>

                    <h3
                      className="
                        mt-3
                        line-clamp-2

                        font-black
                        leading-7
                        text-slate-800

                        transition

                        group-hover:text-blue-600
                      "
                    >
                      {related.title}
                    </h3>

                    <div
                      className="
                        mt-5
                        flex
                        items-center
                        justify-between

                        text-[10px]
                        text-slate-400
                      "
                    >
                      <span>
                        {related.readingTime}
                      </span>

                      <ArrowUpLeft className="h-4 w-4 text-blue-600" />
                    </div>
                  </Link>
                ),
              )}
            </div>
          </div>
        </section>
      )}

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
            <Link href="/blogs">
              مجله
            </Link>

            <Link href="/about">
              درباره ما
            </Link>

            <Link href="/contact">
              تماس با ما
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}