import Link from "next/link";

import {
    AdIcon,
  ArrowUpLeft,
  BarChart3,
  BookOpen,
  CalendarDays,
  Clock3,
  PackageSearch,
  ShoppingCart,
  Store,
  Tags,
} from "lucide-react";
import { Blog } from "../../types/blogs";

interface BlogCardProps {
  blog: Blog;
}

function getCategoryIcon(category: string) {
  switch (category) {
    case "تحلیل بازار":
      return BarChart3;

    case "آموزش خریداران":
      return ShoppingCart;

    case "فروش آنلاین":
      return Store;

    case "راهنمای خرید":
      return PackageSearch;

    case "فروش و مذاکره":
      return Tags;

    default:
      return BookOpen;
  }
}

function getCategoryStyle(category: string) {
  switch (category) {
    case "تحلیل بازار":
      return "bg-violet-50 text-violet-600";

    case "آموزش خریداران":
      return "bg-emerald-50 text-emerald-600";

    case "فروش آنلاین":
      return "bg-cyan-50 text-cyan-600";

    case "راهنمای خرید":
      return "bg-blue-50 text-blue-600";

    case "فروش و مذاکره":
      return "bg-orange-50 text-orange-600";

    default:
      return "bg-slate-100 text-slate-600";
  }
}

export default function BlogCard({ blog }: BlogCardProps) {
  const Icon = getCategoryIcon(blog.category);

  return (
    <article
      className="
        group
        flex
        h-full
        flex-col
        overflow-hidden
        rounded-2xl
        border border-slate-200
        bg-white
        transition-all
        duration-300

        hover:-translate-y-1
        hover:border-blue-100
        hover:shadow-[0_18px_45px_rgba(15,23,42,0.08)]
      "
    >
      {/* Cover */}

      <Link
        href={`/blogs/${blog.slug}`}
        className="
          relative
          flex
          h-52.5
          items-center
          justify-center
          overflow-hidden
bg-linear-to-br
          from-[#061b3d]
          via-[#083069]
          to-[#0b57a4]
        "
      >
        <div
          className="
            absolute
            -right-12
            -top-16
            h-52
            w-52
            rounded-full
            border
            border-white/10
          "
        />

        <div
          className="
            absolute
            -bottom-20
            left-0
            h-64
            w-64
            rounded-full
            bg-blue-400/20
            blur-3xl
          "
        />

        <div
          className="
            absolute
            inset-0
            opacity-[0.08]
bg-[radial-gradient(#fff_1px,transparent_1px)]
            bg-size-[24px_24px]
          "
        />

        <div
          className="
            relative
            flex
            h-20
            w-20
            items-center
            justify-center
            rounded-3xl
            border
            border-white/10
            bg-white/10
            backdrop-blur

            transition
            duration-300

            group-hover:scale-110
          "
        >
          <AdIcon className="h-9 w-9 text-blue-200" />
        </div>

        <span
          className={`
            absolute
            right-4
            top-4

            rounded-lg

            px-3
            py-1.5

            text-[10px]
            font-bold

            ${getCategoryStyle(blog.category)}
          `}
        >
          {blog.category}
        </span>
      </Link>

      {/* Content */}

      <div className="flex flex-1 flex-col p-5">
        <div
          className="
            flex
            items-center
            gap-4
            text-[10px]
            text-slate-400
          "
        >
          <span className="flex items-center gap-1">
            <CalendarDays className="h-3.5 w-3.5" />
            {blog.publishedAt}
          </span>

          <span className="flex items-center gap-1">
            <Clock3 className="h-3.5 w-3.5" />
            {blog.readingTime}
          </span>
        </div>

        <Link href={`/blogs/${blog.slug}`}>
          <h2
            className="
              mt-4
              line-clamp-2
              text-[16px]
              font-black
              leading-7
              text-slate-800

              transition
              group-hover:text-blue-600
            "
          >
            {blog.title}
          </h2>
        </Link>

        <p
          className="
            mt-3
            line-clamp-3
            text-xs
            leading-6
            text-slate-500
          "
        >
          {blog.excerpt}
        </p>

        <div
          className="
            mt-auto
            flex
            items-center
            justify-between
            border-t
            border-slate-100
            pt-5
          "
        >
          <div>
            <p className="text-xs font-bold text-slate-700">
              {blog.author.name}
            </p>

            <p className="mt-1 text-[9px] text-slate-400">{blog.author.role}</p>
          </div>

          <Link
            href={`/blogs/${blog.slug}`}
            className="
              flex
              h-9
              w-9
              items-center
              justify-center

              rounded-xl

              bg-blue-50
              text-blue-600

              transition

              group-hover:bg-blue-600
              group-hover:text-white
            "
          >
            <ArrowUpLeft className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
