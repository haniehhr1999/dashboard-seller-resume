"use client";

import {
  useMemo,
  useState,
} from "react";

import Link from "next/link";

import {
  BadgeCheck,
  Building2,
  ChevronLeft,
  ChevronRight,
  Eye,
  MapPin,
  MoreHorizontal,
  Search,
  ShoppingCart,
  SlidersHorizontal,
  Star,
  Store,
  Users,
} from "lucide-react";

import type {
  Business,
  BusinessRole,
} from "../../types/business";

/* =========================================================
   TYPES
========================================================= */

interface BusinessesTableProps {
  businesses: Business[];
}

type RoleFilter =
  | "all"
  | BusinessRole;

type VerificationFilter =
  | "all"
  | "verified"
  | "unverified";

/* =========================================================
   HELPERS
========================================================= */

function getRoleTitle(
  role: BusinessRole,
) {
  switch (role) {
    case "buyer":
      return "خریدار";

    case "seller":
      return "فروشنده";

    case "both":
      return "خریدار و فروشنده";
  }
}

function getRoleStyle(
  role: BusinessRole,
) {
  switch (role) {
    case "buyer":
      return "bg-emerald-50 text-emerald-600";

    case "seller":
      return "bg-blue-50 text-blue-600";

    case "both":
      return "bg-violet-50 text-violet-600";
  }
}

function getRoleIcon(
  role: BusinessRole,
) {
  switch (role) {
    case "buyer":
      return ShoppingCart;

    case "seller":
      return Store;

    case "both":
      return Users;
  }
}

function formatMoney(
  value: number,
) {
  if (value >= 1_000_000_000) {
    return `${(
      value / 1_000_000_000
    ).toLocaleString("fa-IR", {
      maximumFractionDigits: 1,
    })} میلیارد`;
  }

  if (value >= 1_000_000) {
    return `${(
      value / 1_000_000
    ).toLocaleString("fa-IR", {
      maximumFractionDigits: 0,
    })} میلیون`;
  }

  return value.toLocaleString(
    "fa-IR",
  );
}

/* =========================================================
   COMPONENT
========================================================= */

export default function BusinessesTable({
  businesses,
}: BusinessesTableProps) {
  const [search, setSearch] =
    useState("");

  const [
    roleFilter,
    setRoleFilter,
  ] = useState<RoleFilter>("all");

  const [
    verificationFilter,
    setVerificationFilter,
  ] =
    useState<VerificationFilter>(
      "all",
    );

  const [city, setCity] =
    useState("all");

  const [sort, setSort] =
    useState("newest");

  /* =======================================================
     FILTER DATA
  ======================================================= */

  const cities = [
    "all",
    ...Array.from(
      new Set(
        businesses.map(
          (business) =>
            business.city,
        ),
      ),
    ),
  ];

  const filteredBusinesses =
    useMemo(() => {
      let result =
        businesses.filter(
          (business) => {
            const query =
              search
                .trim()
                .toLowerCase();

            const matchesSearch =
              !query ||
              business.name
                .toLowerCase()
                .includes(query) ||
              business.managerName
                .toLowerCase()
                .includes(query) ||
              business.category
                .toLowerCase()
                .includes(query);

            const matchesRole =
              roleFilter ===
                "all" ||
              business.role ===
                roleFilter ||
              (roleFilter ===
                "buyer" &&
                business.role ===
                  "both") ||
              (roleFilter ===
                "seller" &&
                business.role ===
                  "both");

            const matchesCity =
              city === "all" ||
              business.city === city;

            const matchesVerification =
              verificationFilter ===
                "all" ||
              (verificationFilter ===
                "verified" &&
                business.verified) ||
              (verificationFilter ===
                "unverified" &&
                !business.verified);

            return (
              matchesSearch &&
              matchesRole &&
              matchesCity &&
              matchesVerification
            );
          },
        );

      if (
        sort ===
        "rating-high"
      ) {
        result = [
          ...result,
        ].sort(
          (a, b) =>
            b.rating - a.rating,
        );
      }

      if (
        sort ===
        "deals-high"
      ) {
        result = [
          ...result,
        ].sort(
          (a, b) =>
            b.successfulDeals -
            a.successfulDeals,
        );
      }

      return result;
    }, [
      businesses,
      search,
      roleFilter,
      city,
      verificationFilter,
      sort,
    ]);

  const buyerCount =
    businesses.filter(
      (item) =>
        item.role === "buyer" ||
        item.role === "both",
    ).length;

  const sellerCount =
    businesses.filter(
      (item) =>
        item.role ===
          "seller" ||
        item.role === "both",
    ).length;

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <>
      {/* ===================================================
          TABS
      ==================================================== */}

      <div
        className="
          flex
          flex-wrap
          items-center
          gap-2
        "
      >
        <button
          onClick={() =>
            setRoleFilter("all")
          }
          className={`
            rounded-xl
            px-4
            py-2.5
            text-xs
            font-bold
            transition

            ${
              roleFilter === "all"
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
                `
            }
          `}
        >
          همه
          <span className="mr-2 opacity-70">
            {businesses.length.toLocaleString(
              "fa-IR",
            )}
          </span>
        </button>

        <button
          onClick={() =>
            setRoleFilter(
              "buyer",
            )
          }
          className={`
            flex
            items-center
            gap-2
            rounded-xl
            px-4
            py-2.5
            text-xs
            font-bold
            transition

            ${
              roleFilter ===
              "buyer"
                ? `
                  bg-emerald-600
                  text-white
                `
                : `
                  border
                  border-slate-200
                  bg-white
                  text-slate-500
                `
            }
          `}
        >
          <ShoppingCart className="h-4 w-4" />

          خریداران

          <span className="opacity-70">
            {buyerCount.toLocaleString(
              "fa-IR",
            )}
          </span>
        </button>

        <button
          onClick={() =>
            setRoleFilter(
              "seller",
            )
          }
          className={`
            flex
            items-center
            gap-2
            rounded-xl
            px-4
            py-2.5
            text-xs
            font-bold
            transition

            ${
              roleFilter ===
              "seller"
                ? `
                  bg-blue-600
                  text-white
                `
                : `
                  border
                  border-slate-200
                  bg-white
                  text-slate-500
                `
            }
          `}
        >
          <Store className="h-4 w-4" />

          فروشندگان

          <span className="opacity-70">
            {sellerCount.toLocaleString(
              "fa-IR",
            )}
          </span>
        </button>
      </div>

      {/* ===================================================
          FILTERS
      ==================================================== */}

      <div
        className="
          mt-5

          rounded-2xl

          border
          border-slate-200

          bg-white

          p-3

          shadow-[0_8px_30px_rgba(15,23,42,0.04)]
        "
      >
        <div
          className="
            grid
            gap-3

            xl:grid-cols-[1fr_180px_190px_190px]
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
                setSearch(
                  e.target.value,
                )
              }
              placeholder="نام شرکت، مدیر یا حوزه فعالیت..."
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
            <option value="all">
              همه شهرها
            </option>

            {cities
              .filter(
                (item) =>
                  item !== "all",
              )
              .map((item) => (
                <option
                  key={item}
                  value={item}
                >
                  {item}
                </option>
              ))}
          </select>

          {/* Verification */}

          <select
            value={
              verificationFilter
            }
            onChange={(e) =>
              setVerificationFilter(
                e.target
                  .value as VerificationFilter,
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
            <option value="all">
              همه وضعیت‌ها
            </option>

            <option value="verified">
              احراز شده
            </option>

            <option value="unverified">
              احراز نشده
            </option>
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
                setSort(
                  e.target.value,
                )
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

              <option value="rating-high">
                بیشترین امتیاز
              </option>

              <option value="deals-high">
                بیشترین معامله
              </option>
            </select>
          </div>
        </div>
      </div>

      {/* ===================================================
          COUNT
      ==================================================== */}

      <div
        className="
          mt-5
          flex
          items-center
          justify-between
        "
      >
        <p className="text-sm text-slate-500">
          <strong className="text-slate-800">
            {filteredBusinesses.length.toLocaleString(
              "fa-IR",
            )}
          </strong>{" "}
          کسب‌وکار پیدا شد
        </p>
      </div>

      {/* ===================================================
          TABLE
      ==================================================== */}

      <div
        className="
          mt-4
          overflow-hidden

          rounded-2xl

          border
          border-slate-200

          bg-white

          shadow-[0_10px_35px_rgba(15,23,42,0.04)]
        "
      >
        <div className="overflow-x-auto">
          <table
            className="
              w-full
              min-w-[1250px]
              border-collapse
              text-sm
            "
          >
            {/* HEAD */}

            <thead
              className="
                border-b
                border-slate-200

                bg-slate-50/80

                text-[11px]
                font-bold
                text-slate-500
              "
            >
              <tr>
                <th className="px-5 py-4 text-right">
                  کسب‌وکار
                </th>

                <th className="px-4 py-4 text-right">
                  نوع حساب
                </th>

                <th className="px-4 py-4 text-right">
                  مسئول
                </th>

                <th className="px-4 py-4 text-right">
                  موقعیت
                </th>

                <th className="px-4 py-4 text-right">
                  حوزه فعالیت
                </th>

                <th className="px-4 py-4 text-right">
                  معاملات
                </th>

                <th className="px-4 py-4 text-right">
                  حجم فعالیت
                </th>

                <th className="px-4 py-4 text-right">
                  امتیاز
                </th>

                <th className="px-4 py-4 text-right">
                  وضعیت
                </th>

                <th className="px-4 py-4 text-center">
                  عملیات
                </th>
              </tr>
            </thead>

            {/* BODY */}

            <tbody>
              {filteredBusinesses.map(
                (business) => {
                  const Icon =
                    getRoleIcon(
                      business.role,
                    );

                  const activity =
                    business.role ===
                    "buyer"
                      ? business.totalPurchases
                      : business.role ===
                          "seller"
                        ? business.totalSales
                        : business.totalPurchases +
                          business.totalSales;

                  return (
                    <tr
                      key={
                        business.id
                      }
                      className="
                        border-b
                        border-slate-100

                        transition

                        last:border-b-0

                        hover:bg-blue-50/30
                      "
                    >
                      {/* Business */}

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div
                            className="
                              flex
                              h-11
                              w-11
                              shrink-0
                              items-center
                              justify-center

                              rounded-xl

                              bg-gradient-to-br
                              from-blue-50
                              to-slate-50

                              text-blue-600
                            "
                          >
                            <Building2 className="h-5 w-5" />
                          </div>

                          <div>
                            <div className="flex items-center gap-1.5">
                              <p className="font-black text-slate-800">
                                {
                                  business.name
                                }
                              </p>

                              {business.verified && (
                                <BadgeCheck className="h-4 w-4 text-blue-600" />
                              )}
                            </div>

                            <p className="mt-1 text-[10px] text-slate-400">
                              عضویت{" "}
                              {
                                business.joinedAt
                              }
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Role */}

                      <td className="px-4 py-4">
                        <span
                          className={`
                            inline-flex
                            items-center
                            gap-1.5

                            whitespace-nowrap

                            rounded-lg

                            px-2.5
                            py-1.5

                            text-[10px]
                            font-bold

                            ${getRoleStyle(
                              business.role,
                            )}
                          `}
                        >
                          <Icon className="h-3.5 w-3.5" />

                          {getRoleTitle(
                            business.role,
                          )}
                        </span>
                      </td>

                      {/* Manager */}

                      <td className="px-4 py-4">
                        <p className="font-medium text-slate-700">
                          {
                            business.managerName
                          }
                        </p>

                        <p
                          dir="ltr"
                          className="
                            mt-1
                            text-right
                            text-[10px]
                            text-slate-400
                          "
                        >
                          {
                            business.mobile
                          }
                        </p>
                      </td>

                      {/* Location */}

                      <td className="px-4 py-4">
                        <div className="flex items-center gap-1.5 text-xs text-slate-600">
                          <MapPin className="h-3.5 w-3.5 text-slate-400" />

                          {
                            business.city
                          }
                        </div>

                        <p className="mt-1 text-[10px] text-slate-400">
                          {
                            business.province
                          }
                        </p>
                      </td>

                      {/* Category */}

                      <td className="px-4 py-4">
                        <span
                          className="
                            rounded-lg
                            bg-slate-100
                            px-2.5
                            py-1.5
                            text-[10px]
                            text-slate-600
                          "
                        >
                          {
                            business.category
                          }
                        </span>
                      </td>

                      {/* Deals */}

                      <td className="px-4 py-4">
                        <p className="font-black text-slate-700">
                          {business.successfulDeals.toLocaleString(
                            "fa-IR",
                          )}
                        </p>

                        <p className="mt-1 text-[10px] text-slate-400">
                          معامله موفق
                        </p>
                      </td>

                      {/* Money */}

                      <td className="px-4 py-4">
                        <p className="font-bold text-slate-700">
                          {formatMoney(
                            activity,
                          )}
                        </p>

                        <p className="mt-1 text-[10px] text-slate-400">
                          تومان
                        </p>
                      </td>

                      {/* Rating */}

                      <td className="px-4 py-4">
                        <div className="flex items-center gap-1">
                          <Star
                            className="
                              h-4
                              w-4

                              fill-yellow-400
                              text-yellow-400
                            "
                          />

                          <span className="font-black">
                            {
                              business.rating
                            }
                          </span>
                        </div>
                      </td>

                      {/* Status */}

                      <td className="px-4 py-4">
                        {business.status ===
                        "active" ? (
                          <span
                            className="
                              inline-flex
                              items-center
                              gap-1.5

                              rounded-lg

                              bg-emerald-50

                              px-2.5
                              py-1.5

                              text-[10px]
                              font-bold
                              text-emerald-600
                            "
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />

                            فعال
                          </span>
                        ) : business.status ===
                          "pending" ? (
                          <span
                            className="
                              inline-flex
                              items-center
                              gap-1.5

                              rounded-lg

                              bg-orange-50

                              px-2.5
                              py-1.5

                              text-[10px]
                              font-bold
                              text-orange-600
                            "
                          >
                            در انتظار تایید
                          </span>
                        ) : (
                          <span
                            className="
                              inline-flex
                              items-center
                              gap-1.5

                              rounded-lg

                              bg-red-50

                              px-2.5
                              py-1.5

                              text-[10px]
                              font-bold
                              text-red-600
                            "
                          >
                            مسدود
                          </span>
                        )}
                      </td>

                      {/* Actions */}

                      <td className="px-4 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <Link
                            href={`/store/${business.slug}`}
                            target="_blank"
                            className="
                              flex
                              h-9
                              w-9
                              items-center
                              justify-center

                              rounded-lg

                              bg-blue-50
                              text-blue-600

                              transition

                              hover:bg-blue-600
                              hover:text-white
                            "
                            title="مشاهده پروفایل"
                          >
                            <Eye className="h-4 w-4" />
                          </Link>

                          <button
                            className="
                              flex
                              h-9
                              w-9
                              items-center
                              justify-center

                              rounded-lg

                              text-slate-400

                              transition

                              hover:bg-slate-100
                              hover:text-slate-700
                            "
                          >
                            <MoreHorizontal className="h-5 w-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                },
              )}
            </tbody>
          </table>
        </div>

        {/* =================================================
            EMPTY
        ================================================== */}

        {filteredBusinesses.length ===
          0 && (
          <div className="py-16 text-center">
            <Search className="mx-auto h-9 w-9 text-slate-300" />

            <p className="mt-4 font-bold text-slate-700">
              کسب‌وکاری پیدا نشد
            </p>

            <p className="mt-2 text-xs text-slate-400">
              فیلترها یا عبارت جستجو را
              تغییر دهید.
            </p>
          </div>
        )}

        {/* =================================================
            PAGINATION
        ================================================== */}

        {filteredBusinesses.length >
          0 && (
          <div
            className="
              flex
              flex-col
              items-center
              justify-between
              gap-4

              border-t
              border-slate-100

              px-5
              py-4

              sm:flex-row
            "
          >
            <p className="text-xs text-slate-400">
              نمایش{" "}
              <strong className="text-slate-600">
                ۱
              </strong>{" "}
              تا{" "}
              <strong className="text-slate-600">
                {
                  filteredBusinesses.length
                }
              </strong>{" "}
              از{" "}
              {
                filteredBusinesses.length
              }{" "}
              مورد
            </p>

            <div className="flex items-center gap-1">
              <button
                className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center

                  rounded-lg

                  border
                  border-slate-200

                  bg-white

                  text-slate-500

                  hover:bg-slate-50
                "
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              <button
                className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center

                  rounded-lg

                  bg-blue-600

                  text-xs
                  font-bold
                  text-white
                "
              >
                ۱
              </button>

              <button
                className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center

                  rounded-lg

                  border
                  border-slate-200

                  bg-white

                  text-xs
                  text-slate-500
                "
              >
                ۲
              </button>

              <button
                className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center

                  rounded-lg

                  border
                  border-slate-200

                  bg-white

                  text-slate-500

                  hover:bg-slate-50
                "
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}