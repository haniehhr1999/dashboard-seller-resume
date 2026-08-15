import type { Metadata } from "next";

import Link from "next/link";

import {
  ArrowLeft,
  BadgeCheck,
  BarChart3,
  Boxes,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  Factory,
  Hammer,
  Handshake,
  HeartPulse,
  Laptop,
  MapPin,
  MessageCircle,
  Package,
  PackageSearch,
  Search,
  Shirt,
  ShoppingCart,
  Sprout,
  Store,
  Truck,
  Users,
  Utensils,
  Wrench,
} from "lucide-react";

import HeroSlider from "../../components/home/HeroSlider";

export const metadata: Metadata = {
  title: "بازار عمده | خرید و فروش عمده",
  description:
    "سامانه ارتباط خریداران و فروشندگان عمده، ثبت درخواست خرید و مدیریت معاملات B2B",
};

const categories = [
  {
    title: "کشاورزی",
    description: "خشکبار، میوه، غلات و ...",
    icon: Sprout,
    color:
      "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600",
  },
  {
    title: "مواد غذایی",
    description: "نوشیدنی، حبوبات، پروتئین و ...",
    icon: Utensils,
    color:
      "bg-orange-50 text-orange-600 group-hover:bg-orange-500",
  },
  {
    title: "مواد اولیه و فلزات",
    description: "پلیمر، آهن، شیمیایی و ...",
    icon: Factory,
    color:
      "bg-slate-100 text-slate-600 group-hover:bg-slate-700",
  },
  {
    title: "ماشین‌آلات صنعتی",
    description: "تجهیزات و دستگاه‌های صنعتی",
    icon: Wrench,
    color:
      "bg-blue-50 text-blue-600 group-hover:bg-blue-600",
  },
  {
    title: "ساختمان و مصالح",
    description: "سیمان، آهن، سنگ و ...",
    icon: Hammer,
    color:
      "bg-amber-50 text-amber-600 group-hover:bg-amber-500",
  },
  {
    title: "آرایشی و بهداشتی",
    description: "محصولات سلامت و زیبایی",
    icon: HeartPulse,
    color:
      "bg-pink-50 text-pink-600 group-hover:bg-pink-500",
  },
  {
    title: "پوشاک و پارچه",
    description: "لباس، پارچه، کیف و کفش",
    icon: Shirt,
    color:
      "bg-violet-50 text-violet-600 group-hover:bg-violet-600",
  },
  {
    title: "لوازم خانگی",
    description: "الکترونیک و لوازم منزل",
    icon: Laptop,
    color:
      "bg-cyan-50 text-cyan-600 group-hover:bg-cyan-600",
  },
];

const products = [
  {
    id: 1,
    title: "برنج طارم هاشمی اعلا",
    category: "برنج و غلات",
    city: "مازندران",
    quantity: "۲۰ تن",
    seller: "بازرگانی شمال",
    verified: true,
  },
  {
    id: 2,
    title: "روغن آفتابگردان ۱۸ لیتری",
    category: "روغن خوراکی",
    city: "تهران",
    quantity: "۵۰۰ کارتن",
    seller: "پخش سپهر",
    verified: true,
  },
  {
    id: 3,
    title: "شکر سفید کریستال",
    category: "قند و شکر",
    city: "اصفهان",
    quantity: "۵۰ تن",
    seller: "تجارت پارس",
    verified: false,
  },
  {
    id: 4,
    title: "عدس کانادایی درجه یک",
    category: "حبوبات",
    city: "تبریز",
    quantity: "۱۲ تن",
    seller: "بازرگانی آذران",
    verified: true,
  },
  {
    id: 5,
    title: "خرمای مضافتی صادراتی",
    category: "خشکبار",
    city: "کرمان",
    quantity: "۳۰ تن",
    seller: "نخل جنوب",
    verified: true,
  },
  {
    id: 6,
    title: "پلی اتیلن سنگین",
    category: "مواد اولیه",
    city: "تهران",
    quantity: "۲۵ تن",
    seller: "صنایع پلیمری پارس",
    verified: true,
  },
];

const purchaseRequests = [
  {
    id: 1,
    company: "شرکت بازرگانی پارسیان",
    product: "برنج طارم اعلا",
    amount: "۱۰ تن",
    city: "تهران",
    date: "۱۰ دقیقه پیش",
    urgent: true,
  },
  {
    id: 2,
    company: "صنایع غذایی نوین",
    product: "روغن آفتابگردان",
    amount: "۵۰۰ کارتن",
    city: "مشهد",
    date: "۳۵ دقیقه پیش",
    urgent: true,
  },
  {
    id: 3,
    company: "پخش آریا",
    product: "شکر سفید",
    amount: "۲۰ تن",
    city: "اصفهان",
    date: "۱ ساعت پیش",
    urgent: false,
  },
  {
    id: 4,
    company: "تجارت البرز",
    product: "عدس سبز درجه یک",
    amount: "۲ تن",
    city: "کرج",
    date: "۲ ساعت پیش",
    urgent: false,
  },
];

export default function HomePage() {
  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#f7f9fc] text-slate-900"
    >
      {/* ==============================================
          HEADER
      =============================================== */}

      <header className="sticky top-0 z-[1000] border-b border-slate-200/60 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-[1400px] items-center gap-7 px-5 lg:px-8">
          {/* Logo */}

          <Link
            href="/"
            className="flex shrink-0 items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-[#07346f] shadow-lg shadow-blue-600/20">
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

          {/* Menu */}

          <nav className="hidden items-center gap-6 text-sm text-slate-600 lg:flex">
            <button className="flex items-center gap-1 font-medium transition hover:text-blue-600">
              دسته‌بندی‌ها
              <ChevronDown className="h-4 w-4" />
            </button>

            <Link
              href="#products"
              className="transition hover:text-blue-600"
            >
              محصولات
            </Link>

            <Link
              href="#requests"
              className="transition hover:text-blue-600"
            >
              درخواست‌های خرید
            </Link>

            <Link
              href="/about"
              className="transition hover:text-blue-600"
            >
              درباره ما
            </Link>

            <Link
              href="/contact"
              className="transition hover:text-blue-600"
            >
              تماس با ما
            </Link>
          </nav>

          {/* Actions */}

          <div className="mr-auto flex items-center gap-2">
            <Link
              href="/dashboard"
              className="hidden rounded-xl px-4 py-2.5 text-sm font-bold text-slate-600 transition hover:bg-slate-100 sm:block"
            >
              ورود
            </Link>

            <Link
              href="/dashboard"
              className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700"
            >
              ثبت‌نام رایگان
            </Link>
          </div>
        </div>
      </header>

      {/* ==============================================
          HERO SWIPER
      =============================================== */}

      <HeroSlider />

      {/* ==============================================
          SEARCH
      =============================================== */}

      <section
        id="market"
        className="relative z-20 mx-auto -mt-8 max-w-[1150px] px-5"
      >
        <div className="rounded-2xl border border-slate-200/70 bg-white p-3 shadow-[0_20px_50px_rgba(15,23,42,0.12)]">
          <div className="flex flex-col gap-3 md:flex-row">
            <div className="flex h-14 flex-1 items-center gap-3 rounded-xl bg-slate-50 px-4">
              <Search className="h-5 w-5 shrink-0 text-slate-400" />

              <input
                placeholder="دنبال چه محصولی هستید؟ مثلاً برنج، آهن، روغن..."
                className="h-full flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
              />
            </div>

            <select className="h-14 rounded-xl border border-slate-100 bg-slate-50 px-4 text-sm text-slate-500 outline-none md:w-[190px]">
              <option>همه دسته‌بندی‌ها</option>
              <option>کشاورزی</option>
              <option>مواد غذایی</option>
              <option>مواد اولیه</option>
            </select>

            <button className="flex h-14 items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 text-sm font-black text-white transition hover:bg-blue-700">
              <Search className="h-4 w-4" />
              جستجو
            </button>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap justify-center gap-2 text-xs">
          <span className="text-slate-400">
            جستجوهای محبوب:
          </span>

          {[
            "برنج",
            "روغن",
            "پسته",
            "میلگرد",
            "شکر",
          ].map((item) => (
            <button
              key={item}
              className="text-slate-500 transition hover:text-blue-600"
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      {/* ==============================================
          CATEGORIES
      =============================================== */}

      <section className="mx-auto max-w-[1400px] px-5 py-20 lg:px-8">
        <div className="flex items-end justify-between gap-5">
          <div>
            <span className="text-xs font-black text-blue-600">
              بازار را کشف کنید
            </span>

            <h2 className="mt-2 text-2xl font-black text-[#081f44] md:text-3xl">
              دسته‌بندی‌های اصلی
            </h2>

            <p className="mt-3 text-sm text-slate-500">
              محصول مورد نیازتان را در دسته‌بندی مناسب
              پیدا کنید.
            </p>
          </div>

          <button className="hidden items-center gap-1 text-sm font-bold text-blue-600 sm:flex">
            همه دسته‌بندی‌ها
            <ChevronLeft className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-9 grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-8">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <button
                key={category.title}
                className="group rounded-2xl border border-slate-200 bg-white p-4 text-right transition-all hover:-translate-y-1 hover:border-blue-100 hover:shadow-[0_15px_35px_rgba(15,23,42,0.08)]"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl transition group-hover:text-white ${category.color}`}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="mt-4 text-sm font-black text-slate-800">
                  {category.title}
                </h3>

                <p className="mt-2 line-clamp-2 text-[10px] leading-5 text-slate-400">
                  {category.description}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* ==============================================
          PRODUCTS
      =============================================== */}

      <section
        id="products"
        className="border-y border-slate-100 bg-white py-20"
      >
        <div className="mx-auto max-w-[1400px] px-5 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-black text-blue-600">
                <Package className="h-4 w-4" />
                تازه‌های بازار
              </div>

              <h2 className="mt-2 text-2xl font-black text-[#081f44] md:text-3xl">
                جدیدترین محصولات عمده
              </h2>
            </div>

            <button className="flex items-center gap-1 text-sm font-bold text-blue-600">
              مشاهده همه
              <ChevronLeft className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <article
                key={product.id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.09)]"
              >
                <div className="relative flex h-[185px] items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 to-blue-50">
                  <div className="absolute right-4 top-4 rounded-lg bg-white/90 px-2.5 py-1 text-[10px] font-bold text-slate-600 shadow-sm backdrop-blur">
                    {product.category}
                  </div>

                  <Package className="h-20 w-20 text-blue-200 transition-transform duration-300 group-hover:scale-110" />

                  <div className="absolute bottom-4 left-4 rounded-xl border border-white/80 bg-white/90 px-3 py-2 text-xs font-bold text-blue-600 shadow-sm">
                    موجودی {product.quantity}
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-base font-black text-slate-800">
                    {product.title}
                  </h3>

                  <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5" />
                    {product.city}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <p className="text-xs font-bold text-slate-700">
                          {product.seller}
                        </p>

                        {product.verified && (
                          <BadgeCheck className="h-4 w-4 text-blue-600" />
                        )}
                      </div>

                      <p className="mt-1 text-[10px] text-slate-400">
                        فروشنده عمده
                      </p>
                    </div>

                    <button className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-bold text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                      مشاهده قیمت
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==============================================
          REQUESTS
      =============================================== */}

      <section
        id="requests"
        className="mx-auto max-w-[1400px] px-5 py-20 lg:px-8"
      >
        <div className="grid items-start gap-8 xl:grid-cols-[1.1fr_0.9fr]">
          {/* Requests */}

          <div>
            <div className="flex items-end justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-black text-blue-600">
                  <ShoppingCart className="h-4 w-4" />
                  فرصت‌های فروش
                </div>

                <h2 className="mt-2 text-2xl font-black text-[#081f44] md:text-3xl">
                  جدیدترین درخواست‌های خرید
                </h2>

                <p className="mt-3 text-sm text-slate-500">
                  خریدارانی که همین حالا به دنبال کالا
                  هستند.
                </p>
              </div>

              <button className="hidden items-center gap-1 text-sm font-bold text-blue-600 sm:flex">
                مشاهده همه
                <ChevronLeft className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-8 space-y-3">
              {purchaseRequests.map((request) => (
                <article
                  key={request.id}
                  className="group flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-200 hover:shadow-lg sm:flex-row sm:items-center"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50">
                    <ShoppingCart className="h-5 w-5 text-blue-600" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-black text-slate-800">
                        {request.product}
                      </h3>

                      {request.urgent && (
                        <span className="rounded-md bg-red-50 px-2 py-1 text-[9px] font-bold text-red-500">
                          فوری
                        </span>
                      )}
                    </div>

                    <p className="mt-1 text-xs text-slate-400">
                      {request.company}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                      <span className="font-bold text-slate-700">
                        {request.amount}
                      </span>

                      <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {request.city}
                      </span>

                      <span>{request.date}</span>
                    </div>
                  </div>

                  <button className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-black text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                    ارسال پیشنهاد
                  </button>
                </article>
              ))}
            </div>
          </div>

          {/* RFQ */}

          <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#082657] to-[#061937] p-7 text-white shadow-xl">
            <div className="absolute -left-20 -top-16 h-60 w-60 rounded-full bg-blue-500/20 blur-3xl" />

            <div className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
                <PackageSearch className="h-6 w-6 text-blue-300" />
              </div>

              <h2 className="mt-6 text-2xl font-black">
                دنبال کالای خاصی هستید؟
              </h2>

              <p className="mt-3 text-sm leading-7 text-blue-100/60">
                نیازتان را ثبت کنید تا فروشندگان مرتبط
                بتوانند برای شما پیشنهاد قیمت ارسال
                کنند.
              </p>

              <form className="mt-7 space-y-3">
                <div>
                  <label className="mb-2 block text-xs text-blue-100/70">
                    نام محصول مورد نیاز
                  </label>

                  <input
                    placeholder="مثلاً برنج طارم"
                    className="h-12 w-full rounded-xl border border-white/10 bg-white/10 px-4 text-sm text-white outline-none placeholder:text-blue-100/30 focus:border-blue-400"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-2 block text-xs text-blue-100/70">
                      مقدار
                    </label>

                    <input
                      placeholder="مثلاً ۱۰"
                      className="h-12 w-full rounded-xl border border-white/10 bg-white/10 px-4 text-sm text-white outline-none placeholder:text-blue-100/30"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs text-blue-100/70">
                      واحد
                    </label>

                    <select className="h-12 w-full rounded-xl border border-white/10 bg-[#0b356c] px-4 text-sm text-white outline-none">
                      <option>تن</option>
                      <option>کیلوگرم</option>
                      <option>کارتن</option>
                      <option>عدد</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs text-blue-100/70">
                    شهر مقصد
                  </label>

                  <input
                    placeholder="مثلاً تهران"
                    className="h-12 w-full rounded-xl border border-white/10 bg-white/10 px-4 text-sm text-white outline-none placeholder:text-blue-100/30"
                  />
                </div>

                <button className="mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-white text-sm font-black text-[#082657] transition hover:bg-blue-50">
                  ثبت درخواست خرید
                  <ArrowLeft className="h-4 w-4" />
                </button>
              </form>

              <p className="mt-4 text-center text-[10px] text-blue-100/40">
                ثبت درخواست خرید رایگان است.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==============================================
          BUYER / SELLER
      =============================================== */}

      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-8">
          <div className="mx-auto max-w-[700px] text-center">
            <span className="text-xs font-black text-blue-600">
              یک بازار، برای هر دو طرف معامله
            </span>

            <h2 className="mt-3 text-3xl font-black text-[#081f44]">
              چه خریدار باشید چه فروشنده
            </h2>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {/* Buyer */}

            <article className="group relative overflow-hidden rounded-[28px] border border-blue-100 bg-blue-50/60 p-7 md:p-9">
              <div className="absolute -left-16 -top-20 h-60 w-60 rounded-full bg-blue-200/50 blur-3xl" />

              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600">
                  <ShoppingCart className="h-7 w-7 text-white" />
                </div>

                <h3 className="mt-6 text-2xl font-black text-[#081f44]">
                  خریدار عمده هستید؟
                </h3>

                <p className="mt-3 max-w-[500px] text-sm leading-8 text-slate-500">
                  کالا را جستجو کنید یا نیازتان را ثبت
                  کنید و پیشنهادهای فروشندگان مختلف را
                  بررسی کنید.
                </p>

                <div className="mt-6 space-y-3">
                  {[
                    "جستجوی تامین‌کنندگان",
                    "ثبت درخواست خرید",
                    "دریافت چند پیشنهاد قیمت",
                    "مذاکره مستقیم",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="h-4 w-4 text-blue-600" />
                      {item}
                    </div>
                  ))}
                </div>

                <button className="mt-7 flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-black text-white">
                  ثبت درخواست خرید
                  <ArrowLeft className="h-4 w-4" />
                </button>
              </div>
            </article>

            {/* Seller */}

            <article className="group relative overflow-hidden rounded-[28px] bg-[#071f46] p-7 text-white md:p-9">
              <div className="absolute -left-16 -top-20 h-60 w-60 rounded-full bg-blue-500/20 blur-3xl" />

              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
                  <Store className="h-7 w-7 text-blue-300" />
                </div>

                <h3 className="mt-6 text-2xl font-black">
                  فروشنده عمده هستید؟
                </h3>

                <p className="mt-3 max-w-[500px] text-sm leading-8 text-blue-100/60">
                  فروشگاه اختصاصی بسازید، محصولاتتان
                  را معرفی کنید و خریداران جدید پیدا
                  کنید.
                </p>

                <div className="mt-6 space-y-3">
                  {[
                    "فروشگاه اختصاصی",
                    "ثبت محصول و آگهی",
                    "مشاهده درخواست‌های خرید",
                    "CRM و گزارش فروش",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-sm text-blue-50"
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      {item}
                    </div>
                  ))}
                </div>

                <Link
                  href="/dashboard"
                  className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-black text-[#082657]"
                >
                  ساخت فروشگاه
                  <ArrowLeft className="h-4 w-4" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ==============================================
          HOW IT WORKS
      =============================================== */}

      <section className="mx-auto max-w-[1400px] px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-[700px] text-center">
          <span className="text-xs font-black text-blue-600">
            مسیر ساده معامله
          </span>

          <h2 className="mt-3 text-3xl font-black text-[#081f44]">
            سامانه چگونه کار می‌کند؟
          </h2>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {[
            {
              icon: Search,
              number: "۰۱",
              title: "جستجو یا ثبت نیاز",
              description:
                "محصول را پیدا کنید یا درخواست خرید خود را ثبت کنید.",
            },
            {
              icon: Users,
              number: "۰۲",
              title: "پیدا کردن طرف مناسب",
              description:
                "فروشنده یا خریداران مرتبط را بررسی کنید.",
            },
            {
              icon: MessageCircle,
              number: "۰۳",
              title: "مذاکره و پیشنهاد",
              description:
                "قیمت و شرایط معامله را با طرف مقابل بررسی کنید.",
            },
            {
              icon: Handshake,
              number: "۰۴",
              title: "شروع همکاری",
              description:
                "معامله را مدیریت کرده و ارتباط تجاری را ادامه دهید.",
            },
          ].map((step) => {
            const Icon = step.icon;

            return (
              <article
                key={step.number}
                className="relative rounded-2xl border border-slate-200 bg-white p-6"
              >
                <span className="absolute left-5 top-4 text-4xl font-black text-slate-100">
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
      </section>

      {/* ==============================================
          FEATURES
      =============================================== */}

      <section className="border-y border-slate-100 bg-white py-16">
        <div className="mx-auto grid max-w-[1200px] gap-5 px-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Handshake,
              title: "ارتباط مستقیم",
              text: "خریدار و فروشنده مستقیماً گفتگو می‌کنند.",
            },
            {
              icon: BadgeCheck,
              title: "اعتبار فروشندگان",
              text: "امکان نمایش وضعیت تایید و اطلاعات تجاری.",
            },
            {
              icon: BarChart3,
              title: "تحلیل و گزارش",
              text: "اطلاعات فروش و مشتریان را بهتر مدیریت کنید.",
            },
            {
              icon: Truck,
              title: "بازار سراسری",
              text: "فرصت‌های خرید و فروش در شهرهای مختلف.",
            },
          ].map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="flex items-start gap-4"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50">
                  <Icon className="h-5 w-5 text-blue-600" />
                </div>

                <div>
                  <h3 className="text-sm font-black">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-slate-400">
                    {feature.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ==============================================
          FINAL CTA
      =============================================== */}

      <section className="px-5 py-20">
        <div className="relative mx-auto max-w-[1200px] overflow-hidden rounded-[32px] bg-gradient-to-l from-[#082657] to-[#061937] px-7 py-12 text-white md:px-12">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />

          <div className="absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <span className="text-xs font-black text-blue-300">
                آماده شروع هستید؟
              </span>

              <h2 className="mt-3 max-w-[650px] text-3xl font-black leading-[1.5]">
                کسب‌وکارت را وارد بازار کن و فرصت‌های
                جدید را پیدا کن.
              </h2>

              <p className="mt-4 text-sm text-blue-100/60">
                ساخت حساب و شروع کار تنها چند دقیقه
                زمان می‌برد.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                href="/dashboard"
                className="rounded-xl bg-white px-6 py-3.5 text-sm font-black text-[#082657]"
              >
                شروع به فروش
              </Link>

              <button className="rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-bold backdrop-blur">
                درخواست خرید
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ==============================================
          FOOTER
      =============================================== */}

      <footer className="bg-[#051932] text-white">
        <div className="mx-auto max-w-[1400px] px-5 py-14 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600">
                  <Boxes className="h-5 w-5" />
                </div>

                <div>
                  <p className="font-black">
                    بازار عمده
                  </p>

                  <p className="text-[10px] text-blue-100/40">
                    بازار کسب‌وکارها
                  </p>
                </div>
              </div>

              <p className="mt-5 max-w-[300px] text-xs leading-7 text-blue-100/50">
                بستری برای ارتباط مستقیم خریداران و
                فروشندگان عمده و مدیریت بهتر فرصت‌های
                تجاری.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-black">
                دسترسی سریع
              </h3>

              <div className="mt-5 space-y-3 text-xs text-blue-100/50">
                <Link
                  href="/about"
                  className="block hover:text-white"
                >
                  درباره ما
                </Link>

                <Link
                  href="/contact"
                  className="block hover:text-white"
                >
                  تماس با ما
                </Link>

                <button className="block hover:text-white">
                  محصولات
                </button>

                <button className="block hover:text-white">
                  درخواست‌های خرید
                </button>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-black">
                فروشندگان
              </h3>

              <div className="mt-5 space-y-3 text-xs text-blue-100/50">
                <button className="block hover:text-white">
                  ایجاد فروشگاه
                </button>

                <button className="block hover:text-white">
                  ثبت محصول
                </button>

                <button className="block hover:text-white">
                  نحوه فروش
                </button>

                <button className="block hover:text-white">
                  احراز فروشنده
                </button>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-black">
                خریداران
              </h3>

              <div className="mt-5 space-y-3 text-xs text-blue-100/50">
                <button className="block hover:text-white">
                  ثبت درخواست خرید
                </button>

                <button className="block hover:text-white">
                  پیدا کردن فروشنده
                </button>

                <button className="block hover:text-white">
                  راهنمای خرید
                </button>

                <button className="block hover:text-white">
                  قوانین سامانه
                </button>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-[11px] text-blue-100/40 md:flex-row">
            <p>
              تمامی حقوق برای بازار عمده محفوظ است.
            </p>

            <div className="flex gap-5">
              <button>قوانین و مقررات</button>
              <button>حریم خصوصی</button>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}