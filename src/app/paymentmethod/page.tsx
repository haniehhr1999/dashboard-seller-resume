"use client";

import { useState } from "react";
import Link from "next/link";

import {
  FiArrowLeft,
  FiBarChart2,
  FiBox,
  FiCheck,
  FiCheckCircle,
  FiChevronLeft,
  FiCreditCard,
  FiHeadphones,
  FiMessageCircle,
  FiPackage,
  FiShield,
  FiShoppingBag,
  FiStar,
  FiTrendingUp,
  FiUsers,
  FiX,
  FiZap,
} from "react-icons/fi";

import { FaMedal } from "react-icons/fa";

/* =========================================================
   TYPES
========================================================= */

type BillingType = "monthly" | "yearly";

interface PlanFeature {
  title: string;
  enabled: boolean;
}

interface PricingPlan {
  id: "bronze" | "silver" | "gold";

  name: string;
  subtitle: string;

  monthlyPrice: number;
  yearlyPrice: number;

  badge?: string;

  popular?: boolean;

  features: PlanFeature[];
}

/* =========================================================
   DATA
========================================================= */

const plans: PricingPlan[] = [
  {
    id: "bronze",

    name: "برنزی",

    subtitle: "برای فروشنده‌هایی که تازه فعالیت خود را شروع کرده‌اند.",

    monthlyPrice: 390000,

    yearlyPrice: 3900000,

    features: [
      {
        title: "ثبت حداکثر ۳۰ محصول",
        enabled: true,
      },

      {
        title: "۱۰ آگهی فروش فعال",
        enabled: true,
      },

      {
        title: "فروشگاه اختصاصی",
        enabled: true,
      },

      {
        title: "مشاهده درخواست‌های خرید",
        enabled: true,
      },

      {
        title: "ارسال پیشنهاد قیمت",
        enabled: true,
      },

      {
        title: "پیام‌رسانی با خریداران",
        enabled: true,
      },

      {
        title: "گزارش فروش پایه",
        enabled: true,
      },

      {
        title: "مدیریت مشتریان CRM",
        enabled: false,
      },

      {
        title: "گزارش و تحلیل پیشرفته",
        enabled: false,
      },

      {
        title: "نمایش ویژه آگهی‌ها",
        enabled: false,
      },

      {
        title: "مدیریت اعضای تیم",
        enabled: false,
      },
    ],
  },

  {
    id: "silver",

    name: "نقره‌ای",

    subtitle: "برای فروشندگان فعال که می‌خواهند فروش بیشتری داشته باشند.",

    monthlyPrice: 890000,

    yearlyPrice: 8900000,

    badge: "محبوب‌ترین",

    popular: true,

    features: [
      {
        title: "ثبت حداکثر ۱۵۰ محصول",
        enabled: true,
      },

      {
        title: "۵۰ آگهی فروش فعال",
        enabled: true,
      },

      {
        title: "فروشگاه اختصاصی حرفه‌ای",
        enabled: true,
      },

      {
        title: "مشاهده تمام درخواست‌های خرید",
        enabled: true,
      },

      {
        title: "ارسال پیشنهاد قیمت نامحدود",
        enabled: true,
      },

      {
        title: "پیام‌رسانی نامحدود با خریداران",
        enabled: true,
      },

      {
        title: "CRM مدیریت مشتریان",
        enabled: true,
      },

      {
        title: "گزارش و تحلیل پیشرفته فروش",
        enabled: true,
      },

      {
        title: "نمایش بهتر آگهی‌ها در نتایج",
        enabled: true,
      },

      {
        title: "خروجی Excel از گزارش‌ها",
        enabled: true,
      },

      {
        title: "مدیریت اعضای تیم",
        enabled: false,
      },
    ],
  },

  {
    id: "gold",

    name: "طلایی",

    subtitle: "کامل‌ترین امکانات برای شرکت‌ها و فروشندگان حرفه‌ای.",

    monthlyPrice: 1690000,

    yearlyPrice: 16900000,

    badge: "فول امکانات",

    features: [
      {
        title: "ثبت محصول نامحدود",
        enabled: true,
      },

      {
        title: "آگهی فروش نامحدود",
        enabled: true,
      },

      {
        title: "فروشگاه اختصاصی حرفه‌ای",
        enabled: true,
      },

      {
        title: "مشاهده تمام درخواست‌های خرید",
        enabled: true,
      },

      {
        title: "ارسال پیشنهاد قیمت نامحدود",
        enabled: true,
      },

      {
        title: "پیام‌رسانی نامحدود",
        enabled: true,
      },

      {
        title: "CRM کامل مشتریان",
        enabled: true,
      },

      {
        title: "تحلیل پیشرفته فروش",
        enabled: true,
      },

      {
        title: "تحلیل رفتار مشتریان",
        enabled: true,
      },

      {
        title: "نمایش ویژه آگهی‌ها",
        enabled: true,
      },

      {
        title: "اولویت در نتایج جستجو",
        enabled: true,
      },

      {
        title: "خروجی Excel و گزارش کامل",
        enabled: true,
      },

      {
        title: "مدیریت اعضای تیم",
        enabled: true,
      },

      {
        title: "پشتیبانی ویژه",
        enabled: true,
      },
    ],
  },
];

/* =========================================================
   HELPERS
========================================================= */

const formatPrice = (price: number) => {
  return new Intl.NumberFormat("fa-IR").format(price);
};

/* =========================================================
   PAGE
========================================================= */

export default function PaymentMethodPage() {
  const [billingType, setBillingType] = useState<BillingType>("monthly");

  const [selectedPlan, setSelectedPlan] = useState<string>("silver");

  return (
    <main
      dir="rtl"
      className="
        min-h-screen
        bg-[#f7f9fc]
        text-slate-900
      "
    >
      {/* =====================================================
          HERO
      ====================================================== */}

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
        {/* Background */}

        <div
          className="
            absolute
            -right-52
            -top-56

            h-[600px]
            w-[600px]

            rounded-full

            border
            border-white/10
          "
        />

        <div
          className="
            absolute
            -bottom-52
            -left-20

            h-[500px]
            w-[500px]

            rounded-full

            bg-blue-400/10

            blur-[90px]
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
            max-w-[1200px]

            px-5
            py-20

            text-center

            lg:py-24
          "
        >
          {/* Badge */}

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
              font-medium
              text-blue-100
            "
          >
            <FiZap />
            پلن‌های ویژه فروشندگان
          </div>

          <h1
            className="
              mx-auto
              mt-6
              max-w-[850px]

              text-4xl
              font-black
              leading-[1.5]

              md:text-5xl
            "
          >
            پلنی رو انتخاب کن که با
            <span className="text-[#73b1ff]"> کسب‌وکارت رشد کنه.</span>
          </h1>

          <p
            className="
              mx-auto
              mt-5
              max-w-[680px]

              text-sm
              leading-8
              text-blue-100/60

              md:text-base
            "
          >
            از امکانات پایه برای شروع فروش تا ابزارهای حرفه‌ای مدیریت مشتری،
            تحلیل فروش و افزایش دیده‌شدن محصولات.
          </p>

          {/* Billing Toggle */}

          <div
            className="
              mx-auto
              mt-9

              flex
              w-fit
              items-center

              rounded-2xl

              border
              border-white/10

              bg-white/10

              p-1.5

              backdrop-blur
            "
          >
            <button
              type="button"
              onClick={() => setBillingType("monthly")}
              className={`
                rounded-xl

                px-5
                py-2.5

                text-xs
                font-bold

                transition-all

                ${
                  billingType === "monthly"
                    ? `
                      bg-white
                      text-[#082657]
                      shadow-md
                    `
                    : `
                      text-blue-100/70
                    `
                }
              `}
            >
              پرداخت ماهانه
            </button>

            <button
              type="button"
              onClick={() => setBillingType("yearly")}
              className={`
                flex
                items-center
                gap-2

                rounded-xl

                px-5
                py-2.5

                text-xs
                font-bold

                transition-all

                ${
                  billingType === "yearly"
                    ? `
                      bg-white
                      text-[#082657]
                      shadow-md
                    `
                    : `
                      text-blue-100/70
                    `
                }
              `}
            >
              پرداخت سالانه
              <span
                className="
                  rounded-md

                  bg-emerald-100

                  px-1.5
                  py-0.5

                  text-[9px]
                  text-emerald-700
                "
              >
                ۲ ماه رایگان
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================
          PRICING
      ====================================================== */}

      <section
        className="
          mx-auto
          max-w-[1250px]

          px-5
          py-16
        "
      >
        <div
          className="
            grid
            items-stretch
            gap-5

            lg:grid-cols-3
          "
        >
          {plans.map((plan) => {
            const isSelected = selectedPlan === plan.id;

            const price =
              billingType === "monthly" ? plan.monthlyPrice : plan.yearlyPrice;

            /* =================================================
               BRONZE COLORS
            ================================================= */

            const bronze = plan.id === "bronze";

            const silver = plan.id === "silver";

            const gold = plan.id === "gold";

            return (
              <article
                key={plan.id}
                className={`
                  relative

                  flex
                  flex-col

                  rounded-[26px]

                  border

                  bg-white

                  p-6

                  transition-all
                  duration-300

                  ${
                    plan.popular
                      ? `
                        border-blue-500

                        shadow-[0_20px_60px_rgba(37,99,235,0.14)]

                        lg:-translate-y-4
                      `
                      : `
                        border-slate-200

                        hover:-translate-y-1
                        hover:shadow-xl
                      `
                  }

                  ${
                    isSelected && !plan.popular ? "ring-2 ring-blue-500/20" : ""
                  }
                `}
              >
                {/* Badge */}

                {plan.badge && (
                  <div
                    className={`
                      absolute
                      -top-3
                      right-1/2

                      -translate-y-0
                      translate-x-1/2

                      rounded-full

                      px-4
                      py-1.5

                      text-[10px]
                      font-black

                      shadow-lg

                      ${
                        silver
                          ? `
                            bg-blue-600
                            text-white
                          `
                          : `
                            bg-amber-400
                            text-amber-950
                          `
                      }
                    `}
                  >
                    {plan.badge}
                  </div>
                )}

                {/* Medal */}

                <div
                  className={`
                    flex
                    h-14
                    w-14
                    items-center
                    justify-center

                    rounded-2xl

                    ${
                      bronze
                        ? `
                          bg-orange-50
                          text-orange-700
                        `
                        : silver
                          ? `
                            bg-slate-100
                            text-slate-600
                          `
                          : `
                            bg-amber-50
                            text-amber-500
                          `
                    }
                  `}
                >
                  <FaMedal size={25} />
                </div>

                {/* Plan */}

                <div className="mt-5">
                  <div className="flex items-center gap-2">
                    <h2
                      className="
                        text-2xl
                        font-black
                        text-slate-900
                      "
                    >
                      {plan.name}
                    </h2>

                    {gold && (
                      <FiStar
                        className="
                          fill-amber-400
                          text-amber-400
                        "
                      />
                    )}
                  </div>

                  <p
                    className="
                      mt-2
                      min-h-[52px]

                      text-xs
                      leading-6
                      text-slate-500
                    "
                  >
                    {plan.subtitle}
                  </p>
                </div>

                {/* Price */}

                <div
                  className="
                    mt-6

                    border-b
                    border-slate-100

                    pb-6
                  "
                >
                  <p className="text-xs text-slate-400">هزینه اشتراک</p>

                  <div
                    className="
                      mt-2
                      flex
                      items-end
                      gap-2
                    "
                  >
                    <strong
                      className="
                        text-3xl
                        font-black
                        text-[#082657]
                      "
                    >
                      {formatPrice(price)}
                    </strong>

                    <span
                      className="
                        pb-1
                        text-xs
                        text-slate-500
                      "
                    >
                      تومان
                    </span>
                  </div>

                  <p
                    className="
                      mt-2
                      text-[10px]
                      text-slate-400
                    "
                  >
                    {billingType === "monthly" ? "برای یک ماه" : "برای یک سال"}
                  </p>
                </div>

                {/* Features */}

                <div className="mt-6 flex-1">
                  <p
                    className="
                      mb-4
                      text-xs
                      font-bold
                      text-slate-500
                    "
                  >
                    امکانات این پلن
                  </p>

                  <ul className="space-y-3.5">
                    {plan.features.map((feature) => (
                      <li
                        key={feature.title}
                        className="
                            flex
                            items-start
                            gap-2.5
                          "
                      >
                        <span
                          className={`
                              mt-0.5

                              flex
                              h-5
                              w-5
                              shrink-0
                              items-center
                              justify-center

                              rounded-full

                              ${
                                feature.enabled
                                  ? `
                                    bg-emerald-50
                                    text-emerald-600
                                  `
                                  : `
                                    bg-slate-100
                                    text-slate-300
                                  `
                              }
                            `}
                        >
                          {feature.enabled ? (
                            <FiCheck size={12} />
                          ) : (
                            <FiX size={12} />
                          )}
                        </span>

                        <span
                          className={`
                              text-xs
                              leading-6

                              ${
                                feature.enabled
                                  ? "text-slate-600"
                                  : "text-slate-300"
                              }
                            `}
                        >
                          {feature.title}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Select */}

                <button
                  type="button"
                  onClick={() => setSelectedPlan(plan.id)}
                  className={`
                    mt-7

                    flex
                    h-12
                    w-full
                    items-center
                    justify-center
                    gap-2

                    rounded-xl

                    text-sm
                    font-bold

                    transition-all

                    ${
                      isSelected
                        ? `
                          bg-blue-600
                          text-white

                          shadow-lg
                          shadow-blue-600/20
                        `
                        : `
                          border
                          border-slate-200

                          bg-white

                          text-slate-700

                          hover:border-blue-300
                          hover:bg-blue-50
                          hover:text-blue-600
                        `
                    }
                  `}
                >
                  {isSelected && <FiCheckCircle />}

                  {isSelected ? "پلن انتخاب شده" : `انتخاب پلن ${plan.name}`}
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* =====================================================
          SELECTED PLAN / CHECKOUT
      ====================================================== */}

      <section
        className="
          mx-auto
          max-w-[1100px]

          px-5
          pb-16
        "
      >
        <div
          className="
            grid
            gap-6

            overflow-hidden

            rounded-[28px]

            border
            border-slate-200

            bg-white

            p-6

            shadow-[0_15px_50px_rgba(15,23,42,0.06)]

            md:grid-cols-[1fr_auto]
            md:items-center
            md:p-8
          "
        >
          <div>
            <div
              className="
                flex
                items-center
                gap-3
              "
            >
              <div
                className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center

                  rounded-xl

                  bg-blue-50

                  text-blue-600
                "
              >
                <FiCreditCard size={20} />
              </div>

              <div>
                <p className="text-xs text-slate-400">پلن انتخاب‌شده</p>

                <h3
                  className="
                    mt-1
                    text-lg
                    font-black
                    text-slate-900
                  "
                >
                  پلن {plans.find((item) => item.id === selectedPlan)?.name}
                </h3>
              </div>
            </div>

            <p
              className="
                mt-4
                text-sm
                leading-7
                text-slate-500
              "
            >
              بعد از پرداخت، امکانات پلن به صورت خودکار برای فروشگاه شما فعال
              می‌شود.
            </p>
          </div>

          <div
            className="
              flex
              flex-col
              gap-3

              sm:flex-row
              sm:items-center
            "
          >
            <div className="ml-5">
              <p className="text-xs text-slate-400">مبلغ قابل پرداخت</p>

              <p
                className="
                  mt-1
                  whitespace-nowrap

                  text-xl
                  font-black
                  text-blue-700
                "
              >
                {formatPrice(
                  billingType === "monthly"
                    ? (plans.find((item) => item.id === selectedPlan)
                        ?.monthlyPrice ?? 0)
                    : (plans.find((item) => item.id === selectedPlan)
                        ?.yearlyPrice ?? 0),
                )}{" "}
                تومان
              </p>
            </div>

            <button
              type="button"
              className="
                flex
                h-12
                items-center
                justify-center
                gap-2

                rounded-xl

                bg-blue-600

                px-7

                text-sm
                font-black
                text-white

                shadow-lg
                shadow-blue-600/20

                transition

                hover:bg-blue-700
              "
            >
              ادامه و پرداخت
              <FiArrowLeft />
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================
          FEATURE HIGHLIGHTS
      ====================================================== */}

      <section
        className="
          border-y
          border-slate-100

          bg-white

          py-16
        "
      >
        <div
          className="
            mx-auto
            max-w-[1200px]

            px-5
          "
        >
          <div className="text-center">
            <span
              className="
                text-xs
                font-black
                text-blue-600
              "
            >
              امکانات فروشندگان
            </span>

            <h2
              className="
                mt-2

                text-2xl
                font-black
                text-[#081f44]

                md:text-3xl
              "
            >
              ابزارهایی برای فروش بیشتر
            </h2>
          </div>

          <div
            className="
              mt-9

              grid
              gap-4

              sm:grid-cols-2
              lg:grid-cols-4
            "
          >
            <FeatureCard
              icon={<FiShoppingBag />}
              title="مدیریت فروش"
              text="محصولات، آگهی‌ها و پیشنهادهای فروش را یکجا مدیریت کنید."
            />

            <FeatureCard
              icon={<FiUsers />}
              title="CRM مشتریان"
              text="مشتریان مهم، تاریخچه خرید و پیگیری‌ها را مدیریت کنید."
            />

            <FeatureCard
              icon={<FiBarChart2 />}
              title="تحلیل داده"
              text="عملکرد فروش و رفتار مشتریان را با گزارش‌های دقیق بررسی کنید."
            />

            <FeatureCard
              icon={<FiTrendingUp />}
              title="دیده‌شدن بیشتر"
              text="با پلن‌های حرفه‌ای محصولات خود را در معرض خریداران بیشتری قرار دهید."
            />
          </div>
        </div>
      </section>

      {/* =====================================================
          COMPARISON
      ====================================================== */}

      <section
        className="
          mx-auto
          max-w-[1150px]

          px-5
          py-16
        "
      >
        <div className="text-center">
          <h2
            className="
              text-2xl
              font-black
              text-[#081f44]
            "
          >
            مقایسه سریع پلن‌ها
          </h2>

          <p
            className="
              mt-3
              text-sm
              text-slate-500
            "
          >
            ببین کدام پلن برای کسب‌وکار شما مناسب‌تر است.
          </p>
        </div>

        <div
          className="
            mt-8
            overflow-hidden

            rounded-2xl

            border
            border-slate-200

            bg-white
          "
        >
          <div className="overflow-x-auto">
            <table
              className="
                w-full
                min-w-[750px]

                text-sm
              "
            >
              <thead
                className="
                  bg-slate-50
                  text-slate-500
                "
              >
                <tr>
                  <th className="px-5 py-4 text-right">قابلیت</th>

                  <th className="px-5 py-4 text-center">برنزی</th>

                  <th className="px-5 py-4 text-center text-blue-600">
                    نقره‌ای
                  </th>

                  <th className="px-5 py-4 text-center text-amber-600">
                    طلایی
                  </th>
                </tr>
              </thead>

              <tbody>
                <ComparisonRow
                  title="محصول"
                  bronze="۳۰"
                  silver="۱۵۰"
                  gold="نامحدود"
                />

                <ComparisonRow
                  title="آگهی فعال"
                  bronze="۱۰"
                  silver="۵۰"
                  gold="نامحدود"
                />

                <ComparisonRow
                  title="فروشگاه اختصاصی"
                  bronze="✓"
                  silver="✓"
                  gold="✓"
                />

                <ComparisonRow
                  title="CRM مشتریان"
                  bronze="—"
                  silver="✓"
                  gold="✓"
                />

                <ComparisonRow
                  title="گزارش پیشرفته"
                  bronze="—"
                  silver="✓"
                  gold="✓"
                />

                <ComparisonRow
                  title="نمایش ویژه"
                  bronze="—"
                  silver="✓"
                  gold="✓"
                />

                <ComparisonRow
                  title="مدیریت تیم"
                  bronze="—"
                  silver="—"
                  gold="✓"
                />

                <ComparisonRow
                  title="پشتیبانی ویژه"
                  bronze="—"
                  silver="—"
                  gold="✓"
                />
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* =====================================================
          TRUST
      ====================================================== */}

      <section
        className="
          mx-auto
          max-w-[1100px]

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

              h-60
              w-60

              rounded-full

              bg-blue-500/20

              blur-3xl
            "
          />

          <div
            className="
              relative

              grid
              gap-7

              md:grid-cols-[1fr_auto]
              md:items-center
            "
          >
            <div>
              <FiShield size={28} className="text-blue-300" />

              <h2
                className="
                  mt-4
                  text-2xl
                  font-black
                "
              >
                هر زمان خواستی پلنت رو تغییر بده.
              </h2>

              <p
                className="
                  mt-3
                  max-w-[650px]

                  text-sm
                  leading-7
                  text-blue-100/60
                "
              >
                می‌تونی با پلن ساده شروع کنی و با رشد کسب‌وکارت به پلن‌های
                حرفه‌ای‌تر ارتقا بدی.
              </p>
            </div>

            <div
              className="
                flex
                gap-3
              "
            >
              <div
                className="
                  flex
                  items-center
                  gap-2

                  rounded-xl

                  bg-white/10

                  px-4
                  py-3

                  text-xs
                "
              >
                <FiHeadphones />
                پشتیبانی
              </div>

              <div
                className="
                  flex
                  items-center
                  gap-2

                  rounded-xl

                  bg-white/10

                  px-4
                  py-3

                  text-xs
                "
              >
                <FiShield />
                پرداخت امن
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

/* =========================================================
   FEATURE CARD
========================================================= */

interface FeatureCardProps {
  icon: React.ReactNode;

  title: string;

  text: string;
}

function FeatureCard({ icon, title, text }: FeatureCardProps) {
  return (
    <div
      className="
        rounded-2xl

        border
        border-slate-200

        bg-white

        p-5

        transition-all

        hover:-translate-y-1
        hover:border-blue-100
        hover:shadow-lg
      "
    >
      <div
        className="
          flex
          h-11
          w-11
          items-center
          justify-center

          rounded-xl

          bg-blue-50

          text-xl
          text-blue-600
        "
      >
        {icon}
      </div>

      <h3
        className="
          mt-4
          font-black
          text-slate-800
        "
      >
        {title}
      </h3>

      <p
        className="
          mt-2

          text-xs
          leading-6
          text-slate-500
        "
      >
        {text}
      </p>
    </div>
  );
}

/* =========================================================
   COMPARISON ROW
========================================================= */

interface ComparisonRowProps {
  title: string;

  bronze: string;

  silver: string;

  gold: string;
}

function ComparisonRow({ title, bronze, silver, gold }: ComparisonRowProps) {
  return (
    <tr
      className="
        border-t
        border-slate-100

        transition

        hover:bg-slate-50/70
      "
    >
      <td
        className="
          px-5
          py-4

          font-medium
          text-slate-700
        "
      >
        {title}
      </td>

      <td
        className="
          px-5
          py-4

          text-center
          text-slate-500
        "
      >
        {bronze}
      </td>

      <td
        className="
          bg-blue-50/30

          px-5
          py-4

          text-center
          font-bold
          text-blue-700
        "
      >
        {silver}
      </td>

      <td
        className="
          px-5
          py-4

          text-center
          font-bold
          text-amber-600
        "
      >
        {gold}
      </td>
    </tr>
  );
}
