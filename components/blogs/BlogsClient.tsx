"use client";

import { useMemo, useState } from "react";

import {
  Search,
  SlidersHorizontal,
} from "lucide-react";

import BlogCard from "./BlogCard";

import { Blog } from "../../types/blogs";

interface BlogsClientProps {
  blogs: Blog[];
}

export default function BlogsClient({
  blogs,
}: BlogsClientProps) {
  const [search, setSearch] = useState("");

  const [category, setCategory] =
    useState("همه");

  const categories = [
    "همه",
    ...Array.from(
      new Set(
        blogs.map((blog) => blog.category),
      ),
    ),
  ];

  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog) => {
      const matchesSearch =
        blog.title
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        blog.excerpt
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCategory =
        category === "همه" ||
        blog.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [blogs, search, category]);

  return (
    <>
      {/* Search */}

      <div
        className="
          rounded-2xl
          border border-slate-200
          bg-white
          p-3
          shadow-[0_12px_35px_rgba(15,23,42,0.05)]
        "
      >
        <div
          className="
            flex
            flex-col
            gap-3

            md:flex-row
          "
        >
          <div
            className="
              flex
              h-12
              flex-1
              items-center
              rounded-xl
              bg-slate-50
              px-4
            "
          >
            <Search className="ml-3 h-4 w-4 text-slate-400" />

            <input
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="جستجو در مقالات..."
              className="
                h-full
                flex-1
                bg-transparent
                text-sm
                outline-none
                placeholder:text-slate-400
              "
            />
          </div>

          <div
            className="
              flex
              h-12
              items-center
              gap-2
              rounded-xl
              bg-slate-50
              px-4

              md:min-w-[210px]
            "
          >
            <SlidersHorizontal className="h-4 w-4 text-slate-400" />

            <select
              value={category}
              onChange={(event) =>
                setCategory(
                  event.target.value,
                )
              }
              className="
                h-full
                flex-1
                bg-transparent
                text-sm
                text-slate-600
                outline-none
              "
            >
              {categories.map((item) => (
                <option
                  key={item}
                  value={item}
                >
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Category buttons */}

      <div
        className="
          mt-5
          flex
          flex-wrap
          gap-2
        "
      >
        {categories.map((item) => (
          <button
            key={item}
            onClick={() =>
              setCategory(item)
            }
            className={`
              rounded-xl
              px-4
              py-2

              text-xs
              font-bold

              transition

              ${
                category === item
                  ? `
                    bg-blue-600
                    text-white
                    shadow-md
                    shadow-blue-600/20
                  `
                  : `
                    border
                    border-slate-200
                    bg-white
                    text-slate-500

                    hover:border-blue-200
                    hover:text-blue-600
                  `
              }
            `}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Cards */}

      {filteredBlogs.length > 0 ? (
        <div
          className="
            mt-8
            grid
            gap-5

            md:grid-cols-2
            xl:grid-cols-3
          "
        >
          {filteredBlogs.map((blog) => (
            <BlogCard
              key={blog.id}
              blog={blog}
            />
          ))}
        </div>
      ) : (
        <div
          className="
            mt-8
            rounded-2xl
            border
            border-dashed
            border-slate-300
            bg-white
            py-16
            text-center
          "
        >
          <Search className="mx-auto h-8 w-8 text-slate-300" />

          <p className="mt-4 font-bold text-slate-700">
            مقاله‌ای پیدا نشد
          </p>

          <p className="mt-2 text-xs text-slate-400">
            عبارت دیگری را امتحان کنید.
          </p>
        </div>
      )}
    </>
  );
}