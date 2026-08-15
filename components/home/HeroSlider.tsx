"use client";

import Link from "next/link";

import {
  ArrowLeft,
  BadgeCheck,
  BarChart3,
  Building2,
  CheckCircle2,
  MapPin,
  Package,
  Search,
  ShoppingCart,
  Sparkles,
  Store,
  TrendingUp,
  Users,
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";

import {
  A11y,
  Autoplay,
  Navigation,
  Pagination,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  {
    id: 1,
    badge: "بازار B2B برای کسب‌وکارها",
    title: "خرید و فروش عمده،",
    highlight: "ساده‌تر از همیشه",
    description:
      "محصول موردنظرت را پیدا کن، فروشندگان مختلف را بررسی کن یا نیاز خریدت را ثبت کن تا پیشنهادهای مناسب دریافت کنی.",
    primary: "ثبت درخواست خرید",
    secondary: "مشاهده بازار",
  },

  {
    id: 2,
    badge: "ویژه فروشندگان عمده",
    title: "محصول داری؟",
    highlight: "خریدار مناسبش را پیدا کن",
    description:
      "فروشگاهت را بساز، محصولات و آگهی‌هایت را منتشر کن و درخواست‌های خرید مرتبط با کسب‌وکارت را مشاهده کن.",
    primary: "ساخت فروشگاه",
    secondary: "مشاهده درخواست‌ها",
  },

  {
    id: 3,
    badge: "درخواست قیمت هوشمند",
    title: "یک نیاز ثبت کن،",
    highlight: "چند پیشنهاد دریافت کن",
    description:
      "به‌جای تماس با چندین فروشنده، درخواست خریدت را ثبت کن و پیشنهادهای مختلف را در یک محیط مقایسه و مدیریت کن.",
    primary: "درخواست قیمت",
    secondary: "نحوه کار سامانه",
  },
];

function FirstVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[500px]">
      <div className="absolute inset-12 rounded-full bg-blue-400/30 blur-[80px]" />

      <div className="relative rounded-[28px] border border-white/30 bg-white/95 p-5 shadow-[0_30px_80px_rgba(2,22,55,0.3)] backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <p className="text-sm font-black text-slate-900">
              فرصت مناسب برای شما
            </p>

            <p className="mt-1 text-xs text-slate-400">
              بر اساس محصولات فروشگاه
            </p>
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50">
            <Sparkles className="h-5 w-5 text-blue-600" />
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-slate-100 bg-slate-50 p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100">
                <ShoppingCart className="h-5 w-5 text-blue-600" />
              </div>

              <div>
                <p className="text-sm font-bold text-slate-900">
                  خرید ۱۰ تن برنج طارم
                </p>

                <div className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                  <MapPin className="h-3 w-3" />
                  تهران
                </div>
              </div>
            </div>

            <span className="rounded-lg bg-red-50 px-2 py-1 text-[10px] font-bold text-red-500">
              فوری
            </span>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            <div className="rounded-xl bg-white p-3">
              <p className="text-[10px] text-slate-400">
                مقدار
              </p>
              <p className="mt-1 text-xs font-black">
                ۱۰ تن
              </p>
            </div>

            <div className="rounded-xl bg-white p-3">
              <p className="text-[10px] text-slate-400">
                مهلت
              </p>
              <p className="mt-1 text-xs font-black">
                ۲ روز
              </p>
            </div>

            <div className="rounded-xl bg-emerald-50 p-3">
              <p className="text-[10px] text-emerald-600">
                تطابق
              </p>
              <p className="mt-1 text-xs font-black text-emerald-600">
                ۹۶٪
              </p>
            </div>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600">
            <Store className="h-5 w-5 text-white" />
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-1.5">
              <p className="text-sm font-black text-slate-900">
                پخش کالا پیشرو
              </p>

              <BadgeCheck className="h-4 w-4 text-blue-600" />
            </div>

            <p className="mt-1 text-[11px] text-slate-500">
              فروشنده تایید شده
            </p>
          </div>

          <button className="rounded-lg bg-blue-600 px-3 py-2 text-[10px] font-bold text-white">
            ارسال پیشنهاد
          </button>
        </div>
      </div>
    </div>
  );
}

function SellerVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[500px]">
      <div className="absolute inset-10 rounded-full bg-indigo-400/30 blur-[90px]" />

      <div className="relative rounded-[28px] border border-white/20 bg-white/95 p-5 shadow-[0_30px_80px_rgba(2,22,55,0.3)]">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600">
            <Store className="h-6 w-6 text-white" />
          </div>

          <div>
            <p className="font-black text-slate-900">
              داشبورد فروشنده
            </p>

            <p className="mt-1 text-xs text-slate-400">
              پخش کالا پیشرو
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-blue-50 p-4">
            <TrendingUp className="h-5 w-5 text-blue-600" />

            <p className="mt-4 text-[11px] text-slate-400">
              فرصت‌های جدید
            </p>

            <p className="mt-1 text-xl font-black text-slate-900">
              ۳۶
            </p>
          </div>

          <div className="rounded-2xl bg-emerald-50 p-4">
            <Users className="h-5 w-5 text-emerald-600" />

            <p className="mt-4 text-[11px] text-slate-400">
              مشتریان فعال
            </p>

            <p className="mt-1 text-xl font-black text-slate-900">
              ۱۲۸
            </p>
          </div>
        </div>

        <div className="mt-3 rounded-2xl border border-slate-100 p-4">
          <p className="text-xs font-bold text-slate-700">
            آخرین درخواست‌های خرید
          </p>

          {[
            ["برنج طارم", "۱۰ تن", "۹۶٪"],
            ["روغن آفتابگردان", "۵۰۰ کارتن", "۹۲٪"],
            ["شکر سفید", "۲۰ تن", "۸۷٪"],
          ].map(([name, amount, match]) => (
            <div
              key={name}
              className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3"
            >
              <div>
                <p className="text-xs font-bold text-slate-800">
                  {name}
                </p>

                <p className="mt-1 text-[10px] text-slate-400">
                  {amount}
                </p>
              </div>

              <span className="rounded-lg bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-600">
                {match} تطابق
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BuyerVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[500px]">
      <div className="absolute inset-10 rounded-full bg-cyan-400/20 blur-[90px]" />

      <div className="relative rounded-[28px] border border-white/20 bg-white/95 p-5 shadow-[0_30px_80px_rgba(2,22,55,0.3)]">
        <div>
          <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-[10px] font-bold text-blue-600">
            درخواست #۱۲۵۸۹
          </span>

          <h3 className="mt-4 font-black text-slate-900">
            خرید ۲۰ تن شکر سفید
          </h3>

          <p className="mt-1 text-xs text-slate-400">
            مقصد: اصفهان
          </p>
        </div>

        <div className="mt-5">
          <p className="mb-3 text-xs font-bold text-slate-500">
            پیشنهادهای دریافتی
          </p>

          {[
            {
              seller: "بازرگانی پارس",
              price: "۲۹,۲۰۰",
              badge: "بهترین قیمت",
            },
            {
              seller: "پخش سپهر",
              price: "۲۹,۸۵۰",
              badge: "تحویل سریع",
            },
            {
              seller: "تجارت آرمان",
              price: "۳۰,۱۰۰",
              badge: "فروشنده معتبر",
            },
          ].map((offer, index) => (
            <div
              key={offer.seller}
              className={`mb-2 flex items-center gap-3 rounded-xl border p-3 ${
                index === 0
                  ? "border-emerald-200 bg-emerald-50/70"
                  : "border-slate-100"
              }`}
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white shadow-sm">
                <Building2 className="h-4 w-4 text-blue-600" />
              </div>

              <div className="flex-1">
                <p className="text-xs font-bold text-slate-800">
                  {offer.seller}
                </p>

                <p className="mt-1 text-[10px] text-slate-400">
                  {offer.price} تومان / کیلو
                </p>
              </div>

              <span className="rounded-md bg-white px-2 py-1 text-[9px] font-bold text-blue-600">
                {offer.badge}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HeroSlider() {
  return (
    <Swiper
      dir="rtl"
      modules={[
        Navigation,
        Pagination,
        Autoplay,
        A11y,
      ]}
      slidesPerView={1}
      loop
      navigation
      pagination={{
        clickable: true,
      }}
      autoplay={{
        delay: 6500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      }}
      speed={900}
      className="home-hero-swiper"
    >
      {slides.map((slide, index) => (
        <SwiperSlide key={slide.id}>
          <section
            className={`
              relative
              min-h-[580px]
              overflow-hidden
              ${
                index === 0
                  ? "bg-gradient-to-l from-[#061b3d] via-[#082b62] to-[#0b438c]"
                  : index === 1
                    ? "bg-gradient-to-l from-[#071935] via-[#10295a] to-[#263b83]"
                    : "bg-gradient-to-l from-[#051d3d] via-[#06396d] to-[#076d83]"
              }
            `}
          >
            {/* decoration */}

            <div className="pointer-events-none absolute inset-0">
              <div className="absolute -right-28 -top-36 h-[430px] w-[430px] rounded-full border border-white/10" />

              <div className="absolute -right-10 -top-16 h-[300px] w-[300px] rounded-full border border-white/10" />

              <div className="absolute -bottom-48 left-[10%] h-[500px] w-[500px] rounded-full bg-blue-400/10 blur-[80px]" />

              <div
                className="
                  absolute inset-0 opacity-[0.08]
                  [background-image:radial-gradient(#fff_1px,transparent_1px)]
                  [background-size:28px_28px]
                "
              />
            </div>

            <div className="relative mx-auto grid min-h-[580px] max-w-[1400px] items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:px-10">
              {/* Text */}

              <div className="text-white">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-bold text-blue-100 backdrop-blur">
                  <Sparkles className="h-4 w-4" />
                  {slide.badge}
                </div>

                <h1 className="mt-6 max-w-[700px] text-4xl font-black leading-[1.55] md:text-5xl lg:text-[55px]">
                  {slide.title}

                  <span className="block text-[#69a7ff]">
                    {slide.highlight}
                  </span>
                </h1>

                <p className="mt-5 max-w-[620px] text-sm leading-8 text-blue-100/70 md:text-base">
                  {slide.description}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/dashboard"
                    className="flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-black text-[#082657] shadow-xl transition hover:-translate-y-0.5"
                  >
                    {slide.primary}

                    <ArrowLeft className="h-4 w-4" />
                  </Link>

                  <Link
                    href="#market"
                    className="rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:bg-white/15"
                  >
                    {slide.secondary}
                  </Link>
                </div>

                <div className="mt-9 flex flex-wrap gap-5 text-xs text-blue-100/70">
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    ارتباط مستقیم
                  </span>

                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    فروشندگان تاییدشده
                  </span>

                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    مدیریت مذاکرات
                  </span>
                </div>
              </div>

              {/* Visual */}

              <div className="hidden lg:block">
                {index === 0 && <FirstVisual />}

                {index === 1 && <SellerVisual />}

                {index === 2 && <BuyerVisual />}
              </div>
            </div>
          </section>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}