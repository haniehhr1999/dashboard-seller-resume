"use client";

import {
  useMemo,
  useState,
} from "react";

import {
  PackageSearch,
  Search,
  SlidersHorizontal,
} from "lucide-react";

import ProductCard from "./ProductCard";
import { Product } from "../../types/product";

// import type { Product } from "@/types/product";

interface ProductsClientProps {
  products: Product[];
}

export default function ProductsClient({
  products,
}: ProductsClientProps) {
  const [search, setSearch] =
    useState("");

  const [category, setCategory] =
    useState("همه");

  const [city, setCity] =
    useState("همه");

  const [sort, setSort] =
    useState("newest");

  const categories = [
    "همه",
    ...Array.from(
      new Set(
        products.map(
          (product) => product.category,
        ),
      ),
    ),
  ];

  const cities = [
    "همه",
    ...Array.from(
      new Set(
        products.map(
          (product) => product.city,
        ),
      ),
    ),
  ];

  const filteredProducts =
    useMemo(() => {
      let result = products.filter(
        (product) => {
          const query =
            search.trim().toLowerCase();

          const matchesSearch =
            !query ||
            product.title
              .toLowerCase()
              .includes(query) ||
            product.shortDescription
              .toLowerCase()
              .includes(query) ||
            product.tags.some((tag) =>
              tag
                .toLowerCase()
                .includes(query),
            );

          const matchesCategory =
            category === "همه" ||
            product.category === category;

          const matchesCity =
            city === "همه" ||
            product.city === city;

          return (
            matchesSearch &&
            matchesCategory &&
            matchesCity
          );
        },
      );

      if (sort === "price-low") {
        result = [...result].sort(
          (a, b) =>
            (a.price ?? Infinity) -
            (b.price ?? Infinity),
        );
      }

      if (sort === "price-high") {
        result = [...result].sort(
          (a, b) =>
            (b.price ?? 0) -
            (a.price ?? 0),
        );
      }

      return result;
    }, [
      products,
      search,
      category,
      city,
      sort,
    ]);

  return (
    <>
      {/* Filters */}

      <div
        className="
          rounded-2xl
          border
          border-slate-200
          bg-white

          p-3

          shadow-[0_10px_35px_rgba(15,23,42,0.05)]
        "
      >
        <div
          className="
            grid
            gap-3

            lg:grid-cols-[1fr_200px_180px_200px]
          "
        >
          {/* Search */}

          <div
            className="
              flex
              h-12
              items-center

              rounded-xl

              bg-slate-50

              px-4
            "
          >
            <Search className="ml-3 h-4 w-4 text-slate-400" />

            <input
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="جستجوی محصول..."
              className="
                h-full
                flex-1
                bg-transparent
                text-sm
                outline-none
              "
            />
          </div>

          {/* Category */}

          <select
            value={category}
            onChange={(e) =>
              setCategory(
                e.target.value,
              )
            }
            className="
              h-12
              rounded-xl
              border-0
              bg-slate-50
              px-4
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
                {item === "همه"
                  ? "همه دسته‌بندی‌ها"
                  : item}
              </option>
            ))}
          </select>

          {/* City */}

          <select
            value={city}
            onChange={(e) =>
              setCity(e.target.value)
            }
            className="
              h-12
              rounded-xl
              border-0
              bg-slate-50
              px-4
              text-sm
              text-slate-600
              outline-none
            "
          >
            {cities.map((item) => (
              <option
                key={item}
                value={item}
              >
                {item === "همه"
                  ? "همه شهرها"
                  : item}
              </option>
            ))}
          </select>

          {/* Sort */}

          <div
            className="
              flex
              items-center
              gap-2

              rounded-xl

              bg-slate-50

              px-3
            "
          >
            <SlidersHorizontal className="h-4 w-4 text-slate-400" />

            <select
              value={sort}
              onChange={(e) =>
                setSort(e.target.value)
              }
              className="
                h-12
                flex-1
                bg-transparent
                text-sm
                text-slate-600
                outline-none
              "
            >
              <option value="newest">
                جدیدترین
              </option>

              <option value="price-low">
                ارزان‌ترین
              </option>

              <option value="price-high">
                گران‌ترین
              </option>
            </select>
          </div>
        </div>
      </div>

      {/* count */}

      <div
        className="
          mt-6
          flex
          items-center
          justify-between
        "
      >
        <p className="text-sm text-slate-500">
          <strong className="text-slate-800">
            {filteredProducts.length.toLocaleString(
              "fa-IR",
            )}
          </strong>{" "}
          محصول پیدا شد
        </p>
      </div>

      {/* Products */}

      {filteredProducts.length ? (
        <div
          className="
            mt-5
            grid
            gap-5

            sm:grid-cols-2
            xl:grid-cols-3
          "
        >
          {filteredProducts.map(
            (product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ),
          )}
        </div>
      ) : (
        <div
          className="
            mt-7

            rounded-2xl

            border
            border-dashed
            border-slate-300

            bg-white

            py-16

            text-center
          "
        >
          <PackageSearch className="mx-auto h-9 w-9 text-slate-300" />

          <p className="mt-4 font-bold">
            محصولی پیدا نشد
          </p>

          <p className="mt-2 text-xs text-slate-400">
            فیلترها یا عبارت جستجو را تغییر
            دهید.
          </p>
        </div>
      )}
    </>
  );
}