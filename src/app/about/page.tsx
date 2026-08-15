import type { Metadata } from "next";

import Link from "next/link";

import {
  ArrowLeft,
  BadgeCheck,
  BarChart3,
  Boxes,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  Handshake,
  HeartHandshake,
  MessageCircle,
  PackageSearch,
  Search,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Store,
  Target,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";

export const metadata: Metadata = {
  title: "درباره ما | بازار عمده",
  description:
    "درباره سامانه بازار عمده؛ بستری برای ارتباط مستقیم خریداران و فروشندگان عمده، ثبت درخواست خرید و مدیریت معاملات.",
};

/* =========================================================
   DATA
========================================================= */

const problems = [
  {
    icon: Search,
    title: "پیدا کردن تامین‌کننده",
    description:
      "پیدا کردن یک فروشنده معتبر با موجودی و شرایط مناسب هنوز برای بسیاری از خریداران زمان‌بر است.",
  },
  {
    icon: MessageCircle,
    title: "مذاکرات پراکنده",
    description:
      "قیمت‌ها، شرایط تحویل و مذاکرات معمولاً میان تماس‌ها و پیام‌رسان‌های مختلف پراکنده می‌شوند.",
  },
  {
    icon: ShieldCheck,
    title: "مسئله اعتماد",
    description:
      "در معاملات عمده، شناخت اعتبار طرف معامله یکی از مهم‌ترین چالش‌های خریدار و فروشنده است.",
  },
];

const solutions = [
  {
    icon: Store,
    title: "فروشگاه اختصاصی",
    description:
      "هر فروشنده می‌تواند فروشگاه، محصولات، اطلاعات کسب‌وکار و شرایط فروش خود را معرفی کند.",
  },
  {
    icon: ShoppingCart,
    title: "درخواست خرید",
    description:
      "خریداران نیاز خود را ثبت می‌کنند و فروشندگان مرتبط می‌توانند برای آن پیشنهاد ارسال کنند.",
  },
  {
    icon: Handshake,
    title: "مدیریت مذاکره",
    description:
      "پیشنهاد قیمت، شرایط پرداخت و روند مذاکره به‌صورت ساختاریافته در سامانه نگهداری می‌شود.",
  },
  {
    icon: BarChart3,
    title: "گزارش و تحلیل",
    description:
      "فروشندگان می‌توانند عملکرد فروش، مشتریان، آگهی‌ها و فرصت‌های جدید را از داشبورد خود تحلیل کنند.",
  },
];

const steps = [
  {
    number: "۰۱",
    icon: Building2,
    title: "کسب‌وکارت را معرفی کن",
    description:
      "فروشگاهت را بساز، محصولاتت را اضافه کن و اطلاعات تجاری خودت را تکمیل کن.",
  },
  {
    number: "۰۲",
    icon: PackageSearch,
    title: "فرصت مناسب را پیدا کن",
    description:
      "آگهی‌های فروش یا درخواست‌های خرید مرتبط با حوزه فعالیتت را مشاهده کن.",
  },
  {
    number: "۰۳",
    icon: MessageCircle,
    title: "مذاکره را شروع کن",
    description:
      "با طرف مقابل گفتگو کن، قیمت بده و پیشنهادهای متقابل را مدیریت کن.",
  },
  {
    number: "۰۴",
    icon: BriefcaseBusiness,
    title: "معامله را مدیریت کن",
    description:
      "وضعیت معامله، مشتری و سوابق تجاری را مستقیماً از داشبورد پیگیری کن.",
  },
];

const values = [
  {
    icon: ShieldCheck,
    title: "اعتماد",
    description:
      "هدف ما ایجاد بستری است که شناخت و ارزیابی طرف معامله را آسان‌تر کند.",
  },
  {
    icon: Zap,
    title: "سرعت",
    description:
      "می‌خواهیم فاصله میان «نیاز به کالا» و «پیدا شدن تامین‌کننده» را کوتاه کنیم.",
  },
  {
    icon: Target,
    title: "شفافیت",
    description:
      "اطلاعات محصول، پیشنهادها و روند معامله باید واضح و قابل پیگیری باشند.",
  },
  {
    icon: HeartHandshake,
    title: "رابطه بلندمدت",
    description:
      "برای ما یک معامله پایان مسیر نیست؛ هدف ایجاد روابط تجاری ماندگار است.",
  },
];

/* =========================================================
   PAGE
========================================================= */

export default function AboutPage() {
  return (
    <main
      dir="rtl"
      className="min-h-screen overflow-hidden bg-[#f7f9fc] text-slate-900"
    >
      {/* =====================================================
          HEADER
      ====================================================== */}

      <header className="border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[78px] max-w-[1400px] items-center justify-between px-5 lg:px-8">
          {/* Logo */}

          <Link
            href="/"
            className="flex items-center gap-3"
          >
            <div
              className="
                flex h-11 w-11
                items-center justify-center
                rounded-xl
                bg-gradient-to-br
                from-blue-600
                to-blue-700
                shadow-lg
                shadow-blue-600/20
              "
            >
              <Boxes className="h-6 w-6 text-white" />
            </div>

            <div>
              <p className="font-black text-[#0a2d61]">
                بازار عمده
              </p>

              <p className="mt-0.5 text-[10px] text-slate-400">
                ارتباط هوشمند کسب‌وکارها
              </p>
            </div>
          </Link>

          {/* Navigation */}

          <nav className="hidden items-center gap-8 text-sm text-slate-600 lg:flex">
            <Link
              href="/"
              className="transition hover:text-blue-600"
            >
              خانه
            </Link>

            <Link
              href="/about"
              className="font-bold text-blue-600"
            >
              درباره ما
            </Link>

            <Link
              href="/"
              className="transition hover:text-blue-600"
            >
              فروشندگان
            </Link>

            <Link
              href="/"
              className="transition hover:text-blue-600"
            >
              درخواست‌های خرید
            </Link>
          </nav>

          {/* Actions */}

          <div className="flex items-center gap-2">
            <Link
              href="/dashboard"
              className="
                hidden
                rounded-xl
                border border-slate-200
                bg-white
                px-4 py-2.5
                text-sm font-medium
                transition
                hover:bg-slate-50
                sm:block
              "
            >
              ورود فروشندگان
            </Link>

            <Link
              href="/dashboard"
              className="
                rounded-xl
                bg-blue-600
                px-4 py-2.5
                text-sm font-bold
                text-white
                transition
                hover:bg-blue-700
              "
            >
              شروع کنید
            </Link>
          </div>
        </div>
      </header>

      {/* =====================================================
          HERO
      ====================================================== */}

      <section className="relative">
        {/* Background effects */}

        <div className="pointer-events-none absolute inset-0">
          <div
            className="
              absolute
              -right-[200px]
              -top-[200px]
              h-[600px]
              w-[600px]
              rounded-full
              bg-blue-200/30
              blur-[120px]
            "
          />

          <div
            className="
              absolute
              -left-[100px]
              top-[100px]
              h-[450px]
              w-[450px]
              rounded-full
              bg-indigo-200/20
              blur-[120px]
            "
          />
        </div>

        <div
          className="
            relative
            mx-auto
            grid
            max-w-[1400px]
            items-center
            gap-14
            px-5
            py-20
            lg:grid-cols-2
            lg:px-8
            lg:py-28
          "
        >
          {/* Content */}

          <div>
            <div
              className="
                mb-6
                inline-flex
                items-center
                gap-2
                rounded-full
                border border-blue-100
                bg-blue-50
                px-4 py-2
                text-xs
                font-bold
                text-blue-700
              "
            >
              <Sparkles className="h-4 w-4" />

              بازار B2B برای خرید و فروش عمده
            </div>

            <h1
              className="
                max-w-[700px]
                text-4xl
                font-black
                leading-[1.5]
                text-[#081f44]
                md:text-5xl
                lg:text-[56px]
              "
            >
              می‌خواهیم معامله عمده را
              <span className="text-blue-600">
                {" "}
                ساده‌تر، سریع‌تر و مطمئن‌تر{" "}
              </span>
              کنیم.
            </h1>

            <p
              className="
                mt-6
                max-w-[650px]
                text-[15px]
                leading-8
                text-slate-500
                md:text-base
              "
            >
              بازار عمده بستری برای ارتباط مستقیم
              خریداران و فروشندگان است؛ جایی که
              فروشنده می‌تواند محصولات و ظرفیت فروش
              خود را معرفی کند و خریدار نیز نیازش را
              ثبت کند تا طرف مناسب معامله راحت‌تر
              پیدا شود.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/dashboard"
                className="
                  flex
                  items-center
                  gap-2
                  rounded-xl
                  bg-blue-600
                  px-6
                  py-3.5
                  text-sm
                  font-bold
                  text-white
                  shadow-lg
                  shadow-blue-600/20
                  transition
                  hover:bg-blue-700
                "
              >
                ورود به سامانه

                <ArrowLeft className="h-4 w-4" />
              </Link>

              <Link
                href="#how-it-works"
                className="
                  rounded-xl
                  border border-slate-200
                  bg-white
                  px-6
                  py-3.5
                  text-sm
                  font-bold
                  text-slate-700
                  transition
                  hover:bg-slate-50
                "
              >
                سامانه چگونه کار می‌کند؟
              </Link>
            </div>
          </div>

          {/* Visual */}

          <div className="relative mx-auto w-full max-w-[560px]">
            <div
              className="
                absolute
                inset-12
                rounded-[40px]
                bg-blue-500/20
                blur-[70px]
              "
            />

            <div
              className="
                relative
                rounded-[32px]
                border border-white/80
                bg-white
                p-5
                shadow-[0_30px_80px_rgba(8,31,68,0.12)]
              "
            >
              {/* Mini header */}

              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <p className="text-sm font-black">
                    فرصت‌های بازار امروز
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    درخواست‌های منطبق با محصولات شما
                  </p>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50">
                  <TrendingUp className="h-5 w-5 text-blue-600" />
                </div>
              </div>

              {/* Buyer request */}

              <div
                className="
                  mt-4
                  rounded-2xl
                  border border-slate-100
                  bg-slate-50/70
                  p-4
                "
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100">
                      <ShoppingCart className="h-5 w-5 text-blue-600" />
                    </div>

                    <div>
                      <p className="text-sm font-bold">
                        درخواست خرید برنج طارم
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        شرکت بازرگانی پارسیان · تهران
                      </p>
                    </div>
                  </div>

                  <span className="rounded-lg bg-red-50 px-2 py-1 text-[10px] font-bold text-red-500">
                    فوری
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-2">
                  <div className="rounded-xl bg-white p-3">
                    <p className="text-[10px] text-slate-400">
                      مقدار
                    </p>

                    <p className="mt-1 text-xs font-bold">
                      ۱۰ تن
                    </p>
                  </div>

                  <div className="rounded-xl bg-white p-3">
                    <p className="text-[10px] text-slate-400">
                      مقصد
                    </p>

                    <p className="mt-1 text-xs font-bold">
                      تهران
                    </p>
                  </div>

                  <div className="rounded-xl bg-white p-3">
                    <p className="text-[10px] text-slate-400">
                      تطابق
                    </p>

                    <p className="mt-1 text-xs font-black text-emerald-600">
                      ۹۶٪
                    </p>
                  </div>
                </div>
              </div>

              {/* Seller */}

              <div
                className="
                  mt-3
                  rounded-2xl
                  border border-blue-100
                  bg-blue-50/60
                  p-4
                "
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600">
                    <Store className="h-5 w-5 text-white" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold">
                        پخش کالا پیشرو
                      </p>

                      <BadgeCheck className="h-4 w-4 text-blue-600" />
                    </div>

                    <p className="mt-1 text-xs text-slate-500">
                      فروشنده تایید شده
                    </p>
                  </div>

                  <button className="rounded-lg bg-blue-600 px-3 py-2 text-[11px] font-bold text-white">
                    ارسال پیشنهاد
                  </button>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-slate-100 p-3 text-center">
                  <p className="text-lg font-black text-blue-600">
                    RFQ
                  </p>

                  <p className="mt-1 text-[10px] text-slate-400">
                    درخواست قیمت
                  </p>
                </div>

                <div className="rounded-xl border border-slate-100 p-3 text-center">
                  <Handshake className="mx-auto h-5 w-5 text-emerald-500" />

                  <p className="mt-2 text-[10px] text-slate-400">
                    مذاکره مستقیم
                  </p>
                </div>

                <div className="rounded-xl border border-slate-100 p-3 text-center">
                  <BarChart3 className="mx-auto h-5 w-5 text-violet-500" />

                  <p className="mt-2 text-[10px] text-slate-400">
                    تحلیل بازار
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          WHY
      ====================================================== */}

      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-8">
          <div className="mx-auto max-w-[720px] text-center">
            <span className="text-xs font-bold text-blue-600">
              چرا این سامانه؟
            </span>

            <h2 className="mt-3 text-3xl font-black text-[#081f44]">
              تجارت عمده هنوز بیش از حد پیچیده است
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-500">
              بسیاری از معاملات هنوز با تماس‌های
              متعدد، پیام‌های پراکنده و جستجوی دستی
              برای تامین‌کننده انجام می‌شوند.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {problems.map((problem) => {
              const Icon = problem.icon;

              return (
                <article
                  key={problem.title}
                  className="
                    rounded-2xl
                    border border-slate-200
                    bg-white
                    p-6
                    transition
                    hover:-translate-y-1
                    hover:shadow-xl
                    hover:shadow-slate-200/40
                  "
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50">
                    <Icon className="h-5 w-5 text-red-500" />
                  </div>

                  <h3 className="mt-5 font-black">
                    {problem.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {problem.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================
          OUR SOLUTION
      ====================================================== */}

      <section className="py-20">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <span className="text-xs font-bold text-blue-600">
                راه‌حل ما
              </span>

              <h2 className="mt-3 text-3xl font-black leading-[1.5] text-[#081f44]">
                فراتر از یک سایت آگهی برای عمده‌فروش‌ها
              </h2>

              <p className="mt-5 text-sm leading-8 text-slate-500">
                هدف ما فقط نمایش محصول نیست. سامانه
                باید به خریدار و فروشنده کمک کند تا
                طرف مناسب را پیدا کنند، مذاکره کنند و
                رابطه تجاری خود را مدیریت کنند.
              </p>

              <div className="mt-7 space-y-3">
                {[
                  "ارتباط مستقیم خریدار و فروشنده",
                  "مدیریت درخواست خرید و پیشنهاد قیمت",
                  "پروفایل و فروشگاه اختصاصی فروشندگان",
                  "داشبورد CRM و گزارش‌های فروش",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />

                    <span className="text-sm text-slate-600">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {solutions.map((solution) => {
                const Icon = solution.icon;

                return (
                  <article
                    key={solution.title}
                    className="
                      rounded-2xl
                      border border-slate-200
                      bg-white
                      p-5
                      shadow-[0_5px_25px_rgba(15,23,42,0.03)]
                    "
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50">
                      <Icon className="h-5 w-5 text-blue-600" />
                    </div>

                    <h3 className="mt-4 font-black">
                      {solution.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-500">
                      {solution.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          BUYER / SELLER
      ====================================================== */}

      <section className="bg-[#071f46] py-20 text-white">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-8">
          <div className="mx-auto max-w-[700px] text-center">
            <span className="text-xs font-bold text-blue-300">
              دو سمت یک بازار
            </span>

            <h2 className="mt-3 text-3xl font-black">
              برای فروشنده و خریدار ساخته شده
            </h2>

            <p className="mt-4 text-sm leading-7 text-blue-100/60">
              هر دو طرف معامله باید از حضور در سامانه
              منفعت واقعی دریافت کنند.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {/* Seller */}

            <article
              className="
                rounded-3xl
                border border-white/10
                bg-white/[0.05]
                p-7
                backdrop-blur
              "
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500">
                <Store className="h-7 w-7" />
              </div>

              <h3 className="mt-6 text-2xl font-black">
                برای فروشندگان
              </h3>

              <p className="mt-3 text-sm leading-7 text-blue-100/60">
                یک فضای یکپارچه برای معرفی کسب‌وکار،
                پیدا کردن خریدار و مدیریت فروش.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  "فروشگاه اختصاصی",
                  "ثبت محصول",
                  "ثبت آگهی فروش",
                  "مشاهده درخواست‌های خرید",
                  "ارسال پیشنهاد",
                  "مدیریت مشتریان",
                  "پیام‌ها و مذاکرات",
                  "گزارش فروش",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-sm"
                  >
                    <CheckCircle2 className="h-4 w-4 text-blue-400" />
                    {item}
                  </div>
                ))}
              </div>
            </article>

            {/* Buyer */}

            <article
              className="
                rounded-3xl
                border border-white/10
                bg-white/[0.05]
                p-7
                backdrop-blur
              "
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500">
                <ShoppingCart className="h-7 w-7" />
              </div>

              <h3 className="mt-6 text-2xl font-black">
                برای خریداران
              </h3>

              <p className="mt-3 text-sm leading-7 text-blue-100/60">
                راهی سریع‌تر برای پیدا کردن تامین‌کننده
                و دریافت پیشنهادهای مختلف.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  "جستجوی محصولات",
                  "مقایسه فروشندگان",
                  "ثبت درخواست خرید",
                  "دریافت پیشنهاد قیمت",
                  "مذاکره مستقیم",
                  "مشاهده اعتبار فروشنده",
                  "ذخیره فروشندگان",
                  "مدیریت خریدها",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-sm"
                  >
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    {item}
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* =====================================================
          HOW IT WORKS
      ====================================================== */}

      <section
        id="how-it-works"
        className="bg-white py-20"
      >
        <div className="mx-auto max-w-[1400px] px-5 lg:px-8">
          <div className="mx-auto max-w-[700px] text-center">
            <span className="text-xs font-bold text-blue-600">
              مسیر معامله
            </span>

            <h2 className="mt-3 text-3xl font-black text-[#081f44]">
              از معرفی کسب‌وکار تا انجام معامله
            </h2>
          </div>

          <div className="relative mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.number}
                  className="
                    relative
                    rounded-2xl
                    border border-slate-200
                    bg-white
                    p-6
                  "
                >
                  <span
                    className="
                      absolute
                      left-5
                      top-4
                      text-4xl
                      font-black
                      text-slate-100
                    "
                  >
                    {step.number}
                  </span>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50">
                    <Icon className="h-5 w-5 text-blue-600" />
                  </div>

                  <h3 className="mt-5 font-black">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================
          VALUES
      ====================================================== */}

      <section className="py-20">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <span className="text-xs font-bold text-blue-600">
                ارزش‌های ما
              </span>

              <h2 className="mt-3 text-3xl font-black leading-[1.5] text-[#081f44]">
                تکنولوژی باید معامله را آسان‌تر کند،
                نه پیچیده‌تر
              </h2>

              <p className="mt-5 text-sm leading-8 text-slate-500">
                تصمیم‌های طراحی و توسعه سامانه را با
                یک سؤال ساده می‌سنجیم: آیا این قابلیت
                واقعاً به خریدار یا فروشنده کمک
                می‌کند معامله بهتری انجام دهد؟
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {values.map((value) => {
                const Icon = value.icon;

                return (
                  <article
                    key={value.title}
                    className="rounded-2xl border border-slate-200 bg-white p-5"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50">
                        <Icon className="h-5 w-5 text-blue-600" />
                      </div>

                      <h3 className="font-black">
                        {value.title}
                      </h3>
                    </div>

                    <p className="mt-4 text-sm leading-7 text-slate-500">
                      {value.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          VISION
      ====================================================== */}

      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1100px] px-5">
          <div
            className="
              relative
              overflow-hidden
              rounded-[32px]
              bg-gradient-to-l
              from-[#082657]
              to-[#061b3d]
              px-7
              py-12
              text-center
              text-white
              md:px-16
            "
          >
            <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl" />

            <div className="absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl" />

            <div className="relative">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
                <Target className="h-7 w-7 text-blue-300" />
              </div>

              <p className="mt-6 text-xs font-bold text-blue-300">
                چشم‌انداز ما
              </p>

              <h2 className="mx-auto mt-3 max-w-[750px] text-3xl font-black leading-[1.6]">
                ساختن زیرساختی که کسب‌وکارها برای
                پیدا کردن شریک تجاری بعدی‌شان به آن
                مراجعه کنند.
              </h2>

              <p className="mx-auto mt-5 max-w-[700px] text-sm leading-8 text-blue-100/60">
                هدف بلندمدت ما ایجاد یک شبکه تجاری
                مبتنی بر اعتماد، داده و ارتباط مستقیم
                میان کسب‌وکارهاست.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          CTA
      ====================================================== */}

      <section className="py-20">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-7 rounded-3xl border border-blue-100 bg-blue-50/70 p-8 md:flex-row md:p-10">
            <div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-blue-600" />

                <span className="text-xs font-bold text-blue-600">
                  شروع همکاری
                </span>
              </div>

              <h2 className="mt-3 text-2xl font-black text-[#081f44]">
                کسب‌وکارت را وارد بازار کن.
              </h2>

              <p className="mt-3 text-sm text-slate-500">
                فروشگاهت را بساز و اولین فرصت‌های
                خرید و فروش را پیدا کن.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                href="/dashboard"
                className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white hover:bg-blue-700"
              >
                ایجاد فروشگاه
              </Link>

              <Link
                href="/"
                className="rounded-xl border border-blue-200 bg-white px-6 py-3 text-sm font-bold text-blue-600"
              >
                مشاهده بازار
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          FOOTER
      ====================================================== */}

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-5 px-5 py-7 md:flex-row lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600">
              <Boxes className="h-5 w-5 text-white" />
            </div>

            <span className="font-black text-[#082657]">
              بازار عمده
            </span>
          </div>

          <p className="text-xs text-slate-400">
            بستری برای ارتباط مستقیم کسب‌وکارها
          </p>

          <div className="flex gap-5 text-xs text-slate-500">
            <Link href="/about">
              درباره ما
            </Link>

            <Link href="/">
              قوانین
            </Link>

            <Link href="/">
              تماس با ما
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}