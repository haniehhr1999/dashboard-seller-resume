"use client";

import { useState } from "react";

import {
  ChevronDown,
  Search,
} from "lucide-react";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category: string;
}

interface FAQAccordionProps {
  faqs: FAQItem[];
}

export default function FAQAccordion({
  faqs,
}: FAQAccordionProps) {
  const [openId, setOpenId] =
    useState<number | null>(1);

  const [search, setSearch] =
    useState("");

  const [category, setCategory] =
    useState("همه");

  const categories = [
    "همه",
    ...Array.from(
      new Set(faqs.map((faq) => faq.category)),
    ),
  ];

  const filteredFaqs = faqs.filter((faq) => {
    const query = search
      .trim()
      .toLowerCase();

    const matchesSearch =
      !query ||
      faq.question
        .toLowerCase()
        .includes(query) ||
      faq.answer
        .toLowerCase()
        .includes(query);

    const matchesCategory =
      category === "همه" ||
      faq.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      {/* Search */}

      <div
        className="
          rounded-2xl
          border border-slate-200
          bg-white
          p-3
          shadow-[0_10px_35px_rgba(15,23,42,0.05)]
        "
      >
        <div
          className="
            flex
            h-13
            items-center
            rounded-xl
            bg-slate-50
            px-4
          "
        >
          <Search className="ml-3 h-5 w-5 text-slate-400" />

          <input
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            placeholder="سوالت رو جستجو کن..."
            className="
              h-13
              flex-1
              bg-transparent
              text-sm
              outline-none
              placeholder:text-slate-400
            "
          />
        </div>
      </div>

      {/* Categories */}

      <div className="mt-5 flex flex-wrap gap-2">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            className={`
              rounded-xl
              px-4
              py-2.5
              text-xs
              font-bold
              transition-all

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

      {/* FAQs */}

      <div className="mt-8 space-y-3">
        {filteredFaqs.map((faq) => {
          const isOpen = openId === faq.id;

          return (
            <article
              key={faq.id}
              className={`
                overflow-hidden
                rounded-2xl
                border
                bg-white
                transition-all
                duration-300

                ${
                  isOpen
                    ? `
                      border-blue-200
                      shadow-[0_10px_35px_rgba(37,99,235,0.06)]
                    `
                    : `
                      border-slate-200
                      hover:border-blue-100
                    `
                }
              `}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenId(
                    isOpen ? null : faq.id,
                  )
                }
                className="
                  flex
                  w-full
                  items-center
                  justify-between
                  gap-5
                  px-5
                  py-5
                  text-right
                "
              >
                <div>
                  <span
                    className="
                      mb-2
                      inline-block
                      text-[10px]
                      font-bold
                      text-blue-600
                    "
                  >
                    {faq.category}
                  </span>

                  <h3
                    className="
                      text-sm
                      font-black
                      leading-7
                      text-slate-800

                      md:text-[15px]
                    "
                  >
                    {faq.question}
                  </h3>
                </div>

                <div
                  className={`
                    flex
                    h-9
                    w-9
                    shrink-0
                    items-center
                    justify-center

                    rounded-xl

                    transition-all
                    duration-300

                    ${
                      isOpen
                        ? "bg-blue-600 text-white"
                        : "bg-blue-50 text-blue-600"
                    }
                  `}
                >
                  <ChevronDown
                    className={`
                      h-4
                      w-4
                      transition-transform
                      duration-300

                      ${
                        isOpen
                          ? "rotate-180"
                          : ""
                      }
                    `}
                  />
                </div>
              </button>

              <div
                className={`
                  grid
                  transition-all
                  duration-300

                  ${
                    isOpen
                      ? "grid-rows-[1fr]"
                      : "grid-rows-[0fr]"
                  }
                `}
              >
                <div className="overflow-hidden">
                  <div
                    className="
                      border-t
                      border-slate-100
                      px-5
                      py-5

                      text-sm
                      leading-8
                      text-slate-500
                    "
                  >
                    {faq.answer}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Empty */}

      {filteredFaqs.length === 0 && (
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
            سوالی پیدا نشد
          </p>

          <p className="mt-2 text-xs text-slate-400">
            عبارت دیگری رو جستجو کن.
          </p>
        </div>
      )}
    </div>
  );
}