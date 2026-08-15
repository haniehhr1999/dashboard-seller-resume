import type { Metadata } from "next";

import Link from "next/link";

import {
  ArrowLeft,
  Boxes,
  Building2,
  CheckCircle2,
  Clock3,
  Headphones,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShoppingCart,
  Store,
} from "lucide-react";

import ContactMapLoader from "../../../components/contact/ContactMapLoader";

export const metadata: Metadata = {
  title: "تماس با ما | بازار عمده",
  description:
    "راه‌های ارتباط با تیم بازار عمده و پشتیبانی خریداران و فروشندگان",
};

/* =========================================================
   CONTACT PAGE
========================================================= */

export default function ContactPage() {
  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#f7f9fc] text-slate-900"
    >
      {/* =====================================================
          HEADER
      ====================================================== */}

      <header className="sticky top-0 z-[1000] border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[78px] max-w-[1400px] items-center justify-between px-5 lg:px-8">
          {/* Logo */}

          <Link
            href="/"
            className="flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 shadow-lg shadow-blue-600/20">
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
              className="transition hover:text-blue-600"
            >
              درباره ما
            </Link>

            <Link
              href="/contact"
              className="font-bold text-blue-600"
            >
              تماس با ما
            </Link>

            <Link
              href="/"
              className="transition hover:text-blue-600"
            >
              فروشندگان
            </Link>
          </nav>

          {/* Header Actions */}

          <div className="flex items-center gap-2">
            <Link
              href="/dashboard"
              className="hidden rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium transition hover:bg-slate-50 sm:block"
            >
              ورود فروشندگان
            </Link>

            <Link
              href="/dashboard"
              className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-blue-700"
            >
              شروع کنید
            </Link>
          </div>
        </div>
      </header>

      {/* =====================================================
          HERO
      ====================================================== */}

      <section className="relative overflow-hidden">
        {/* Background */}

        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-[220px] -top-[250px] h-[650px] w-[650px] rounded-full bg-blue-200/30 blur-[120px]" />

          <div className="absolute -left-[180px] top-20 h-[500px] w-[500px] rounded-full bg-indigo-200/20 blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-[1400px] px-5 py-20 text-center lg:px-8 lg:py-24">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700">
            <MessageCircle className="h-4 w-4" />

            در ارتباط باشیم
          </div>

          <h1 className="mx-auto mt-6 max-w-[800px] text-4xl font-black leading-[1.5] text-[#081f44] md:text-5xl">
            سوالی دارید؟
            <span className="text-blue-600">
              {" "}
              ما اینجاییم.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-[650px] text-sm leading-8 text-slate-500 md:text-base">
            اگر درباره ثبت فروشگاه، خرید عمده،
            درخواست قیمت یا نحوه استفاده از سامانه
            سوالی دارید، تیم ما آماده پاسخگویی است.
          </p>
        </div>
      </section>

      {/* =====================================================
          QUICK CONTACT CARDS
      ====================================================== */}

      <section className="mx-auto max-w-[1400px] px-5 lg:px-8">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {/* Phone */}

          <article className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.04)] transition hover:-translate-y-1 hover:shadow-xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 transition group-hover:bg-blue-600">
              <Phone className="h-5 w-5 text-blue-600 transition group-hover:text-white" />
            </div>

            <h3 className="mt-5 font-black">
              تماس با ما
            </h3>

            <p className="mt-2 text-xs leading-6 text-slate-400">
              برای مشاوره و سوالات عمومی
            </p>

            <p className="mt-4 font-bold text-slate-700">
              ۰۲۱-۰۰۰۰۰۰۰۰
            </p>
          </article>

          {/* Email */}

          <article className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.04)] transition hover:-translate-y-1 hover:shadow-xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 transition group-hover:bg-violet-600">
              <Mail className="h-5 w-5 text-violet-600 transition group-hover:text-white" />
            </div>

            <h3 className="mt-5 font-black">
              ایمیل
            </h3>

            <p className="mt-2 text-xs leading-6 text-slate-400">
              پیام خود را برای ما ارسال کنید
            </p>

            <p
              dir="ltr"
              className="mt-4 text-right font-bold text-slate-700"
            >
              support@example.com
            </p>
          </article>

          {/* Support */}

          <article className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.04)] transition hover:-translate-y-1 hover:shadow-xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 transition group-hover:bg-emerald-600">
              <Headphones className="h-5 w-5 text-emerald-600 transition group-hover:text-white" />
            </div>

            <h3 className="mt-5 font-black">
              پشتیبانی
            </h3>

            <p className="mt-2 text-xs leading-6 text-slate-400">
              پاسخگویی به فروشندگان و خریداران
            </p>

            <p className="mt-4 font-bold text-emerald-600">
              شنبه تا پنجشنبه
            </p>
          </article>

          {/* Address */}

          <article className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.04)] transition hover:-translate-y-1 hover:shadow-xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 transition group-hover:bg-orange-500">
              <MapPin className="h-5 w-5 text-orange-500 transition group-hover:text-white" />
            </div>

            <h3 className="mt-5 font-black">
              دفتر مرکزی
            </h3>

            <p className="mt-2 text-xs leading-6 text-slate-400">
              برای جلسات حضوری
            </p>

            <p className="mt-4 text-sm font-bold text-slate-700">
              تهران، آدرس دفتر شما
            </p>
          </article>
        </div>
      </section>

      {/* =====================================================
          FORM + INFO
      ====================================================== */}

      <section className="mx-auto grid max-w-[1400px] gap-6 px-5 py-20 lg:grid-cols-[1.25fr_0.75fr] lg:px-8">
        {/* ===============================================
            Form
        ================================================ */}

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_15px_45px_rgba(15,23,42,0.05)] md:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50">
              <Send className="h-5 w-5 text-blue-600" />
            </div>

            <div>
              <h2 className="text-xl font-black text-[#081f44]">
                برای ما پیام بفرستید
              </h2>

              <p className="mt-2 text-sm leading-7 text-slate-500">
                فرم زیر را تکمیل کنید؛ تیم ما در
                اولین فرصت با شما تماس خواهد گرفت.
              </p>
            </div>
          </div>

          <form className="mt-8">
            <div className="grid gap-5 md:grid-cols-2">
              {/* Name */}

              <label>
                <span className="mb-2 block text-xs font-bold text-slate-600">
                  نام و نام خانوادگی
                  <span className="text-red-500">
                    {" "}
                    *
                  </span>
                </span>

                <input
                  type="text"
                  placeholder="مثلاً علی محمدی"
                  className="
                    h-12
                    w-full
                    rounded-xl
                    border border-slate-200
                    bg-white
                    px-4
                    text-sm
                    outline-none
                    transition

                    placeholder:text-slate-300

                    focus:border-blue-400
                    focus:ring-4
                    focus:ring-blue-50
                  "
                />
              </label>

              {/* Mobile */}

              <label>
                <span className="mb-2 block text-xs font-bold text-slate-600">
                  شماره موبایل
                  <span className="text-red-500">
                    {" "}
                    *
                  </span>
                </span>

                <input
                  type="tel"
                  dir="ltr"
                  placeholder="0912 123 4567"
                  className="
                    h-12
                    w-full
                    rounded-xl
                    border border-slate-200
                    px-4
                    text-left
                    text-sm
                    outline-none
                    transition

                    placeholder:text-slate-300

                    focus:border-blue-400
                    focus:ring-4
                    focus:ring-blue-50
                  "
                />
              </label>

              {/* Email */}

              <label>
                <span className="mb-2 block text-xs font-bold text-slate-600">
                  ایمیل
                </span>

                <input
                  type="email"
                  dir="ltr"
                  placeholder="you@example.com"
                  className="
                    h-12
                    w-full
                    rounded-xl
                    border border-slate-200
                    px-4
                    text-left
                    text-sm
                    outline-none
                    transition

                    placeholder:text-slate-300

                    focus:border-blue-400
                    focus:ring-4
                    focus:ring-blue-50
                  "
                />
              </label>

              {/* Type */}

              <label>
                <span className="mb-2 block text-xs font-bold text-slate-600">
                  موضوع ارتباط
                </span>

                <select
                  defaultValue=""
                  className="
                    h-12
                    w-full
                    rounded-xl
                    border border-slate-200
                    bg-white
                    px-4
                    text-sm
                    text-slate-600
                    outline-none

                    focus:border-blue-400
                    focus:ring-4
                    focus:ring-blue-50
                  "
                >
                  <option value="" disabled>
                    انتخاب کنید
                  </option>

                  <option>
                    مشاوره برای فروشندگان
                  </option>

                  <option>
                    راهنمایی خریداران
                  </option>

                  <option>
                    مشکلات فنی
                  </option>

                  <option>
                    همکاری تجاری
                  </option>

                  <option>سایر</option>
                </select>
              </label>
            </div>

            {/* Subject */}

            <label className="mt-5 block">
              <span className="mb-2 block text-xs font-bold text-slate-600">
                عنوان پیام
              </span>

              <input
                type="text"
                placeholder="موضوع پیام خود را بنویسید..."
                className="
                  h-12
                  w-full
                  rounded-xl
                  border border-slate-200
                  px-4
                  text-sm
                  outline-none
                  transition

                  placeholder:text-slate-300

                  focus:border-blue-400
                  focus:ring-4
                  focus:ring-blue-50
                "
              />
            </label>

            {/* Message */}

            <label className="mt-5 block">
              <span className="mb-2 block text-xs font-bold text-slate-600">
                متن پیام
                <span className="text-red-500">
                  {" "}
                  *
                </span>
              </span>

              <textarea
                rows={7}
                placeholder="چطور می‌توانیم به شما کمک کنیم؟"
                className="
                  w-full
                  resize-none
                  rounded-xl
                  border border-slate-200
                  p-4
                  text-sm
                  leading-7
                  outline-none
                  transition

                  placeholder:text-slate-300

                  focus:border-blue-400
                  focus:ring-4
                  focus:ring-blue-50
                "
              />
            </label>

            <div className="mt-6 flex flex-col-reverse items-start justify-between gap-4 sm:flex-row sm:items-center">
              <p className="text-[11px] leading-6 text-slate-400">
                با ارسال فرم، اطلاعات شما فقط برای
                پاسخگویی به درخواستتان استفاده خواهد
                شد.
              </p>

              <button
                type="submit"
                className="
                  flex
                  w-full
                  items-center
                  justify-center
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

                  sm:w-auto
                "
              >
                ارسال پیام

                <ArrowLeft className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>

        {/* ===============================================
            Information
        ================================================ */}

        <div className="space-y-5">
          {/* Support */}

          <div className="rounded-3xl bg-gradient-to-l from-[#082657] to-[#061b3d] p-7 text-white shadow-xl shadow-blue-950/10">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
              <Headphones className="h-6 w-6 text-blue-300" />
            </div>

            <h2 className="mt-6 text-xl font-black">
              نیاز به پاسخ سریع دارید؟
            </h2>

            <p className="mt-3 text-sm leading-7 text-blue-100/60">
              برای مشکلات مربوط به حساب کاربری،
              فروشگاه، محصولات یا معاملات می‌توانید
              مستقیماً با پشتیبانی در ارتباط باشید.
            </p>

            <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-[#082657] transition hover:bg-blue-50">
              <MessageCircle className="h-4 w-4" />

              گفتگو با پشتیبانی
            </button>
          </div>

          {/* Working hours */}

          <div className="rounded-3xl border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50">
                <Clock3 className="h-5 w-5 text-blue-600" />
              </div>

              <div>
                <h3 className="font-black">
                  ساعات پاسخگویی
                </h3>

                <p className="mt-1 text-xs text-slate-400">
                  تیم پشتیبانی
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-slate-500">
                  شنبه تا چهارشنبه
                </span>

                <span className="font-bold">
                  ۸:۰۰ تا ۱۸:۰۰
                </span>
              </div>

              <div className="h-px bg-slate-100" />

              <div className="flex items-center justify-between">
                <span className="text-slate-500">
                  پنجشنبه
                </span>

                <span className="font-bold">
                  ۸:۰۰ تا ۱۴:۰۰
                </span>
              </div>

              <div className="h-px bg-slate-100" />

              <div className="flex items-center justify-between">
                <span className="text-slate-500">
                  جمعه
                </span>

                <span className="font-bold text-red-500">
                  تعطیل
                </span>
              </div>
            </div>
          </div>

          {/* Types */}

          <div className="rounded-3xl border border-slate-200 bg-white p-6">
            <h3 className="font-black">
              چطور می‌توانیم کمک کنیم؟
            </h3>

            <div className="mt-5 space-y-3">
              <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                <Store className="h-5 w-5 text-blue-600" />

                <div>
                  <p className="text-sm font-bold">
                    فروشندگان
                  </p>

                  <p className="mt-1 text-[11px] text-slate-400">
                    ساخت فروشگاه و فروش عمده
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                <ShoppingCart className="h-5 w-5 text-emerald-600" />

                <div>
                  <p className="text-sm font-bold">
                    خریداران
                  </p>

                  <p className="mt-1 text-[11px] text-slate-400">
                    ثبت نیاز و پیدا کردن تامین‌کننده
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                <Building2 className="h-5 w-5 text-violet-600" />

                <div>
                  <p className="text-sm font-bold">
                    همکاری تجاری
                  </p>

                  <p className="mt-1 text-[11px] text-slate-400">
                    همکاری شرکت‌ها و سازمان‌ها
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          MAP
      ====================================================== */}

      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-8">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-blue-600">
                موقعیت ما
              </span>

              <h2 className="mt-3 text-3xl font-black text-[#081f44]">
                از نزدیک پیدامون کنید
              </h2>

              <p className="mt-3 max-w-[600px] text-sm leading-7 text-slate-500">
                برای جلسات حضوری می‌توانید با
                هماهنگی قبلی به دفتر ما مراجعه کنید.
              </p>
            </div>

            <div className="flex items-start gap-3 rounded-xl bg-slate-50 px-4 py-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />

              <div>
                <p className="text-xs text-slate-400">
                  آدرس دفتر
                </p>

                <p className="mt-1 text-sm font-bold">
                  تهران، آدرس دفتر شما
                </p>
              </div>
            </div>
          </div>

          {/* Map container */}

          <div
            className="
              overflow-hidden
              rounded-[28px]
              border border-slate-200
              bg-slate-100
              shadow-[0_20px_60px_rgba(15,23,42,0.08)]
            "
          >
            <ContactMapLoader />
          </div>
        </div>
      </section>

      {/* =====================================================
          TRUST
      ====================================================== */}

      <section className="py-16">
        <div className="mx-auto max-w-[1100px] px-5">
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                title: "پاسخگویی سریع",
                text: "درخواست شما در اولین فرصت بررسی می‌شود.",
              },
              {
                title: "ارتباط مستقیم",
                text: "بدون واسطه با تیم سامانه در ارتباط هستید.",
              },
              {
                title: "پیگیری درخواست",
                text: "موضوع شما تا دریافت پاسخ مناسب پیگیری می‌شود.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />

                <div>
                  <p className="text-sm font-bold">
                    {item.title}
                  </p>

                  <p className="mt-2 text-xs leading-6 text-slate-400">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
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

            <Link href="/contact">
              تماس با ما
            </Link>

            <Link href="/">
              قوانین
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}