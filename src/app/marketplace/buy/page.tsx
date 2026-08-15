"use client";

import {
  useMemo,
  useState,
} from "react";

import Link from "next/link";

import {
  FiArrowLeft,
  FiFilter,
  FiPackage,
  FiShoppingBag,
  FiTrendingUp,
} from "react-icons/fi";

import BuyRequestCard, {
  BuyRequest,
} from "../../../../components/marketplace/BuyRequestCard";

import ListingFilters, {
  ListingFilterState,
} from "../../../../components/marketplace/ListingFilters";

import Pagination from "../../../../components/marketplace/Pagination";
import SortDropdown from "../../../../components/marketplace/SortDropdown";

/* =========================================================
   MOCK DATA
========================================================= */

const buyRequests: BuyRequest[] = [
  {
    id: 1,

    title:
      "خرید ۵۰۰ تن میلگرد سایز ۱۶",

    description:
      "برای پروژه ساختمانی در تهران نیاز به میلگرد سایز ۱۶ با استاندارد معتبر داریم.",

    category: "فلزات و فولاد",

    buyer: {
      id: 1,
      name: "شرکت سازه گستر پارس",
      verified: true,
    },

    province: "تهران",
    city: "تهران",

    quantity: 500,
    quantityUnit: "تن",

    minPrice: 28000000,
    maxPrice: 31000000,

    deliveryDeadline:
      "حداکثر ۱۰ روز",

    expiresAt: "۱۴۰۵/۰۶/۱۰",

    createdAt: "۱۴۰۵/۰۵/۲۴",
  },

  {
    id: 2,

    title:
      "خرید عمده برنج هاشمی درجه یک",

    description:
      "جهت تامین فروشگاه‌های زنجیره‌ای نیازمند برنج هاشمی درجه یک شمال هستیم.",

    category: "مواد غذایی",

    buyer: {
      id: 2,
      name: "فروشگاه‌های زنجیره‌ای آریا",
      verified: true,
    },

    province: "گیلان",
    city: "رشت",

    quantity: 30,
    quantityUnit: "تن",

    minPrice: 115000,
    maxPrice: 135000,

    deliveryDeadline:
      "حداکثر یک هفته",

    expiresAt: "۱۴۰۵/۰۶/۰۵",

    createdAt: "۱۴۰۵/۰۵/۲۳",
  },

  {
    id: 3,

    title:
      "درخواست خرید ۲۰۰ تن سیمان تیپ ۲",

    description:
      "خرید سیمان تیپ ۲ برای پروژه عمرانی با تحویل در اصفهان.",

    category: "مصالح ساختمانی",

    buyer: {
      id: 3,
      name: "عمران سازان سپاهان",
      verified: true,
    },

    province: "اصفهان",
    city: "اصفهان",

    quantity: 200,
    quantityUnit: "تن",

    deliveryDeadline:
      "۱۵ روز",

    expiresAt: "۱۴۰۵/۰۶/۱۵",

    createdAt: "۱۴۰۵/۰۵/۲۲",
  },

  {
    id: 4,

    title:
      "خرید پلی اتیلن سنگین HDPE",

    description:
      "برای خط تولید ظروف پلاستیکی به مواد اولیه HDPE نیاز داریم.",

    category: "پتروشیمی",

    buyer: {
      id: 4,
      name: "صنایع پلاستیک نوین",
      verified: false,
    },

    province: "البرز",
    city: "کرج",

    quantity: 40,
    quantityUnit: "تن",

    minPrice: 59000000,
    maxPrice: 63000000,

    deliveryDeadline:
      "حداکثر ۵ روز",

    expiresAt: "۱۴۰۵/۰۶/۰۲",

    createdAt: "۱۴۰۵/۰۵/۲۱",
  },

  {
    id: 5,

    title:
      "خرید عمده نخ پنبه‌ای",

    description:
      "نیازمند تامین‌کننده نخ پنبه‌ای برای کارخانه تولید پوشاک هستیم.",

    category: "نساجی و پوشاک",

    buyer: {
      id: 5,
      name: "نساجی پارس",
      verified: true,
    },

    province: "یزد",
    city: "یزد",

    quantity: 12,
    quantityUnit: "تن",

    deliveryDeadline:
      "دو هفته",

    expiresAt: "۱۴۰۵/۰۶/۲۰",

    createdAt: "۱۴۰۵/۰۵/۲۰",
  },

  {
    id: 6,

    title:
      "خرید ۵۰ تن سیب زمینی صنعتی",

    description:
      "مناسب خط تولید چیپس، سایز متوسط و یکنواخت.",

    category: "کشاورزی",

    buyer: {
      id: 6,
      name: "صنایع غذایی بهار",
      verified: true,
    },

    province: "همدان",
    city: "همدان",

    quantity: 50,
    quantityUnit: "تن",

    minPrice: 18000,
    maxPrice: 22000,

    deliveryDeadline:
      "۷ روز",

    expiresAt: "۱۴۰۵/۰۶/۰۸",

    createdAt: "۱۴۰۵/۰۵/۱۹",
  },

  {
    id: 7,

    title:
      "خرید کابل برق صنعتی",

    description:
      "برای پروژه صنعتی نیازمند کابل مسی استاندارد در متراژ بالا هستیم.",

    category: "لوازم الکترونیکی",

    buyer: {
      id: 7,
      name: "توسعه انرژی شرق",
      verified: false,
    },

    province: "خراسان رضوی",
    city: "مشهد",

    quantity: 12000,
    quantityUnit: "متر",

    deliveryDeadline:
      "۲۰ روز",

    expiresAt: "۱۴۰۵/۰۶/۲۵",

    createdAt: "۱۴۰۵/۰۵/۱۸",
  },

  {
    id: 8,

    title:
      "خرید ۱۰۰ تن قیر صادراتی",

    description:
      "قیر با آنالیز معتبر جهت صادرات نیاز داریم.",

    category: "پتروشیمی",

    buyer: {
      id: 8,
      name: "بازرگانی خلیج فارس",
      verified: true,
    },

    province: "هرمزگان",
    city: "بندرعباس",

    quantity: 100,
    quantityUnit: "تن",

    deliveryDeadline:
      "۱۰ روز",

    expiresAt: "۱۴۰۵/۰۶/۱۲",

    createdAt: "۱۴۰۵/۰۵/۱۷",
  },
];

/* =========================================================
   PAGE
========================================================= */

const ITEMS_PER_PAGE = 6;

export default function BuyMarketplacePage() {
  const [filters, setFilters] =
    useState<ListingFilterState>({
      search: "",
      province: "",
      city: "",
      category: "",
      product: "",
    });

  const [sort, setSort] =
    useState("newest");

  const [currentPage, setCurrentPage] =
    useState(1);

  /* =======================================================
     FILTER
  ======================================================= */

  const filteredRequests =
    useMemo(() => {
      let result =
        buyRequests.filter(
          (request) => {
            const search =
              filters.search
                .trim()
                .toLowerCase();

            const matchesSearch =
              !search ||
              request.title
                .toLowerCase()
                .includes(search) ||
              request.description
                ?.toLowerCase()
                .includes(search);

            const matchesProvince =
              !filters.province ||
              request.province ===
                filters.province;

            const matchesCity =
              !filters.city ||
              request.city ===
                filters.city;

            const matchesCategory =
              !filters.category ||
              request.category ===
                filters.category;

            const matchesProduct =
              !filters.product ||
              request.title.includes(
                filters.product,
              ) ||
              request.description?.includes(
                filters.product,
              );

            return (
              matchesSearch &&
              matchesProvince &&
              matchesCity &&
              matchesCategory &&
              matchesProduct
            );
          },
        );

      if (sort === "oldest") {
        result = [...result].reverse();
      }

      if (sort === "price-low") {
        result = [...result].sort(
          (a, b) =>
            (a.minPrice ?? Infinity) -
            (b.minPrice ?? Infinity),
        );
      }

      if (sort === "price-high") {
        result = [...result].sort(
          (a, b) =>
            (b.maxPrice ?? 0) -
            (a.maxPrice ?? 0),
        );
      }

      return result;
    }, [filters, sort]);

  const totalPages = Math.ceil(
    filteredRequests.length /
      ITEMS_PER_PAGE,
  );

  const paginatedRequests =
    filteredRequests.slice(
      (currentPage - 1) *
        ITEMS_PER_PAGE,

      currentPage *
        ITEMS_PER_PAGE,
    );

  const handleFiltersChange = (
    newFilters: ListingFilterState,
  ) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  /* =======================================================
     UI
  ======================================================= */

  return (
    <main
      dir="rtl"
      className="
        min-h-screen
        bg-slate-50
      "
    >
      {/* HERO */}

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
            py-14

            lg:px-8
          "
        >
          <div
            className="
              flex
              flex-col
              justify-between
              gap-6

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
                <FiShoppingBag />

                بازار درخواست‌های خرید
              </div>

              <h1
                className="
                  mt-5

                  text-3xl
                  font-black

                  md:text-4xl
                "
              >
                درخواست‌های خرید
                خریداران
              </h1>

              <p
                className="
                  mt-3
                  max-w-[650px]

                  text-sm
                  leading-8
                  text-blue-100/60
                "
              >
                درخواست‌های خریداران را
                بررسی کن و اگر امکان تامین
                محصول را داری برایشان پیشنهاد
                قیمت ارسال کن.
              </p>
            </div>

            <Link
              href="/marketplace/sell"
              className="
                flex
                w-fit
                items-center
                gap-2

                rounded-xl

                bg-white

                px-5
                py-3

                text-sm
                font-bold
                text-[#082657]
              "
            >
              مشاهده آگهی‌های فروش

              <FiArrowLeft />
            </Link>
          </div>
        </div>
      </section>

      {/* STATS */}

      <section
        className="
          mx-auto
          max-w-[1400px]

          px-5
          pt-8

          lg:px-8
        "
      >
        <div
          className="
            grid
            gap-3

            sm:grid-cols-3
          "
        >
          <div
            className="
              rounded-2xl
              border
              border-slate-200
              bg-white
              p-5
            "
          >
            <FiShoppingBag
              size={22}
              className="text-indigo-600"
            />

            <p
              className="
                mt-4
                text-2xl
                font-black
              "
            >
              {buyRequests.length.toLocaleString(
                "fa-IR",
              )}
            </p>

            <p className="mt-1 text-xs text-slate-400">
              درخواست خرید فعال
            </p>
          </div>

          <div
            className="
              rounded-2xl
              border
              border-slate-200
              bg-white
              p-5
            "
          >
            <FiPackage
              size={22}
              className="text-blue-600"
            />

            <p className="mt-4 text-2xl font-black">
              ۱۰
            </p>

            <p className="mt-1 text-xs text-slate-400">
              دسته‌بندی فعال
            </p>
          </div>

          <div
            className="
              rounded-2xl
              border
              border-slate-200
              bg-white
              p-5
            "
          >
            <FiTrendingUp
              size={22}
              className="text-emerald-600"
            />

            <p className="mt-4 text-2xl font-black">
              ۲۴۸
            </p>

            <p className="mt-1 text-xs text-slate-400">
              پیشنهاد ارسال شده امروز
            </p>
          </div>
        </div>
      </section>

      {/* CONTENT */}

      <section
        className="
          mx-auto
          grid
          max-w-[1400px]
          items-start
          gap-6

          px-5
          py-8

          lg:grid-cols-[280px_1fr]
          lg:px-8
        "
      >
        {/* FILTER */}

        <div
          className="
            lg:sticky
            lg:top-5
          "
        >
          <ListingFilters
            filters={filters}
            onChange={
              handleFiltersChange
            }
          />
        </div>

        {/* LIST */}

        <div>
          <div
            className="
              flex
              flex-col
              justify-between
              gap-4

              sm:flex-row
              sm:items-center
            "
          >
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                جدیدترین درخواست‌ها
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                {
                  filteredRequests.length
                }{" "}
                درخواست پیدا شد
              </p>
            </div>

            <SortDropdown
              value={sort}
              onChange={(value) => {
                setSort(value);
                setCurrentPage(1);
              }}
            />
          </div>

          {paginatedRequests.length >
          0 ? (
            <div
              className="
                mt-5
                grid
                gap-4

                xl:grid-cols-2
              "
            >
              {paginatedRequests.map(
                (request) => (
                  <BuyRequestCard
                    key={request.id}
                    request={request}
                  />
                ),
              )}
            </div>
          ) : (
            <div
              className="
                mt-5
                rounded-2xl

                border
                border-dashed
                border-slate-300

                bg-white

                py-20

                text-center
              "
            >
              <FiFilter
                size={34}
                className="mx-auto text-slate-300"
              />

              <p className="mt-4 font-bold text-slate-700">
                درخواستی پیدا نشد
              </p>

              <p className="mt-2 text-xs text-slate-400">
                فیلترهای دیگری را امتحان
                کنید.
              </p>
            </div>
          )}

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={
              setCurrentPage
            }
          />
        </div>
      </section>
    </main>
  );
}