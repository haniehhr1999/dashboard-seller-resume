"use client";

import {
  useMemo,
  useState,
} from "react";

import Link from "next/link";

import {
  FiArrowLeft,
  FiBox,
  FiFilter,
  FiShoppingCart,
  FiTrendingUp,
} from "react-icons/fi";

import SellListingCard, {
  SellListing,
} from "../../../../components/marketplace/SellListingCard";

import ListingFilters, {
  ListingFilterState,
} from "../../../../components/marketplace/ListingFilters";

import Pagination from "../../../../components/marketplace/Pagination";
import SortDropdown from "../../../../components/marketplace/SortDropdown";

/* =========================================================
   MOCK DATA
========================================================= */

const sellListings: SellListing[] = [
  {
    id: 1,

    title:
      "فروش میلگرد آجدار سایز ۱۶",

    description:
      "میلگرد آجدار استاندارد کارخانه ذوب آهن، آماده بارگیری و ارسال.",

    category: "فلزات و فولاد",

    seller: {
      id: 1,
      name: "آهن تجارت ایرانیان",
      verified: true,
    },

    province: "تهران",
    city: "تهران",

    price: 29800000,
    priceUnit: "تن",

    quantity: 850,
    quantityUnit: "تن",

    minimumOrder: 10,

    createdAt: "۱۴۰۵/۰۵/۲۴",
  },

  {
    id: 2,

    title:
      "فروش عمده برنج هاشمی ممتاز",

    description:
      "برنج هاشمی درجه یک شمال با عطر و پخت عالی، مناسب فروشگاه و رستوران.",

    category: "مواد غذایی",

    seller: {
      id: 2,
      name: "بازرگانی شمال",
      verified: true,
    },

    province: "گیلان",
    city: "رشت",

    price: 128000,
    priceUnit: "کیلوگرم",

    quantity: 70,
    quantityUnit: "تن",

    minimumOrder: 500,

    createdAt: "۱۴۰۵/۰۵/۲۳",
  },

  {
    id: 3,

    title:
      "سیمان تیپ ۲ تحویل کارخانه",

    description:
      "عرضه سیمان تیپ دو به صورت عمده برای پروژه‌های ساختمانی.",

    category: "مصالح ساختمانی",

    seller: {
      id: 3,
      name: "مصالح گستر سپاهان",
      verified: true,
    },

    province: "اصفهان",
    city: "اصفهان",

    price: 1450000,
    priceUnit: "تن",

    quantity: 1200,
    quantityUnit: "تن",

    minimumOrder: 20,

    createdAt: "۱۴۰۵/۰۵/۲۲",
  },

  {
    id: 4,

    title:
      "گرانول پلی اتیلن سنگین",

    description:
      "گرانول مواد اولیه مناسب صنایع پلاستیک و تولید ظروف.",

    category: "پلاستیک و پلیمر",

    seller: {
      id: 4,
      name: "پلیمر پارس",
      verified: true,
    },

    province: "البرز",
    city: "کرج",

    price: 62500000,
    priceUnit: "تن",

    quantity: 130,
    quantityUnit: "تن",

    minimumOrder: 1,

    createdAt: "۱۴۰۵/۰۵/۲۱",
  },

  {
    id: 5,

    title:
      "فروش سیب زمینی صنعتی",

    description:
      "سیب زمینی مناسب تولید چیپس و صنایع غذایی، مستقیم از مزرعه.",

    category: "کشاورزی",

    seller: {
      id: 5,
      name: "کشاورزی سبز غرب",
      verified: false,
    },

    province: "همدان",
    city: "همدان",

    price: 19500,
    priceUnit: "کیلوگرم",

    quantity: 250,
    quantityUnit: "تن",

    minimumOrder: 5,

    createdAt: "۱۴۰۵/۰۵/۲۰",
  },

  {
    id: 6,

    title:
      "فروش نخ پنبه‌ای کارخانه",

    description:
      "نخ پنبه‌ای مناسب تولید پوشاک و پارچه، عرضه مستقیم.",

    category: "نساجی و پوشاک",

    seller: {
      id: 6,
      name: "نساجی کویر",
      verified: true,
    },

    province: "یزد",
    city: "یزد",

    price: 176000,
    priceUnit: "کیلوگرم",

    quantity: 30,
    quantityUnit: "تن",

    minimumOrder: 500,

    createdAt: "۱۴۰۵/۰۵/۱۹",
  },

  {
    id: 7,

    title:
      "کابل مسی صنعتی ۴ رشته",

    description:
      "کابل مسی استاندارد مناسب پروژه‌های صنعتی و ساختمانی.",

    category: "لوازم الکترونیکی",

    seller: {
      id: 7,
      name: "برق صنعت شرق",
      verified: true,
    },

    province: "خراسان رضوی",
    city: "مشهد",

    price: 870000,
    priceUnit: "متر",

    quantity: 18000,
    quantityUnit: "متر",

    minimumOrder: 100,

    createdAt: "۱۴۰۵/۰۵/۱۸",
  },

  {
    id: 8,

    title:
      "قیر ۶۰/۷۰ صادراتی",

    description:
      "قیر صادراتی با آنالیز و مدارک کامل، تحویل بندرعباس.",

    category: "پتروشیمی",

    seller: {
      id: 8,
      name: "پترو تجارت جنوب",
      verified: true,
    },

    province: "هرمزگان",
    city: "بندرعباس",

    price: 18900000,
    priceUnit: "تن",

    quantity: 500,
    quantityUnit: "تن",

    minimumOrder: 20,

    createdAt: "۱۴۰۵/۰۵/۱۷",
  },
];

/* =========================================================
   PAGE
========================================================= */

const ITEMS_PER_PAGE = 6;

export default function SellMarketplacePage() {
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

  const filteredListings =
    useMemo(() => {
      let result =
        sellListings.filter(
          (listing) => {
            const search =
              filters.search
                .trim()
                .toLowerCase();

            const matchesSearch =
              !search ||
              listing.title
                .toLowerCase()
                .includes(search) ||
              listing.description
                ?.toLowerCase()
                .includes(search);

            const matchesProvince =
              !filters.province ||
              listing.province ===
                filters.province;

            const matchesCity =
              !filters.city ||
              listing.city ===
                filters.city;

            const matchesCategory =
              !filters.category ||
              listing.category ===
                filters.category;

            const matchesProduct =
              !filters.product ||
              listing.title.includes(
                filters.product,
              ) ||
              listing.description?.includes(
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
            a.price - b.price,
        );
      }

      if (sort === "price-high") {
        result = [...result].sort(
          (a, b) =>
            b.price - a.price,
        );
      }

      return result;
    }, [filters, sort]);

  const totalPages = Math.ceil(
    filteredListings.length /
      ITEMS_PER_PAGE,
  );

  const paginatedListings =
    filteredListings.slice(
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
                <FiShoppingCart />

                بازار آگهی‌های فروش
              </div>

              <h1
                className="
                  mt-5

                  text-3xl
                  font-black

                  md:text-4xl
                "
              >
                آگهی‌های فروش عمده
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
                کالاهای عرضه‌شده توسط
                فروشندگان مختلف را مشاهده و
                تامین‌کننده مناسب کسب‌وکارت را
                پیدا کن.
              </p>
            </div>

            <Link
              href="/marketplace/buy"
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
              مشاهده درخواست‌های خرید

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
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <FiShoppingCart
              size={22}
              className="text-blue-600"
            />

            <p className="mt-4 text-2xl font-black">
              {sellListings.length.toLocaleString(
                "fa-IR",
              )}
            </p>

            <p className="mt-1 text-xs text-slate-400">
              آگهی فروش فعال
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <FiBox
              size={22}
              className="text-violet-600"
            />

            <p className="mt-4 text-2xl font-black">
              ۱۰
            </p>

            <p className="mt-1 text-xs text-slate-400">
              دسته‌بندی فعال
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <FiTrendingUp
              size={22}
              className="text-emerald-600"
            />

            <p className="mt-4 text-2xl font-black">
              ۳۶۲
            </p>

            <p className="mt-1 text-xs text-slate-400">
              فروشنده فعال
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
                جدیدترین آگهی‌ها
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                {
                  filteredListings.length
                }{" "}
                آگهی پیدا شد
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

          {paginatedListings.length >
          0 ? (
            <div
              className="
                mt-5
                grid
                gap-4

                md:grid-cols-2
                2xl:grid-cols-3
              "
            >
              {paginatedListings.map(
                (listing) => (
                  <SellListingCard
                    key={listing.id}
                    listing={listing}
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
                آگهی‌ای پیدا نشد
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