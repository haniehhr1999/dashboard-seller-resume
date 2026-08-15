import type { Metadata } from "next";

import Link from "next/link";

import {
  ArrowLeft,
  Boxes,
  Building2,
  CircleHelp,
  Headphones,
  MessageCircle,
  ShieldCheck,
  ShoppingCart,
  Store,
} from "lucide-react";

import FAQAccordion from "../../../components/faq/FAQAccordion";

export const metadata: Metadata = {
  title: "سوالات متداول | بازار عمده",
  description:
    "پاسخ به سوالات متداول خریداران و فروشندگان بازار عمده",
};

/* =========================================================
   FAQ DATA
========================================================= */

const faqs = [
  {
    id: 1,

    category: "عمومی",

    question:
      "بازار عمده دقیقاً چه کاری انجام می‌دهد؟",

    answer:
      "بازار عمده بستری برای ارتباط مستقیم خریداران و فروشندگان عمده است. فروشندگان می‌توانند محصولات و آگهی‌های خود را منتشر کنند و خریداران نیز می‌توانند محصولات را جستجو یا درخواست خرید ثبت کنند و از فروشندگان مختلف پیشنهاد دریافت کنند.",
  },

  {
    id: 2,

    category: "ثبت‌نام",

    question:
      "برای استفاده از سامانه باید ثبت‌نام کنم؟",

    answer:
      "برای مشاهده عمومی برخی محصولات و فروشگاه‌ها نیازی به ثبت‌نام نیست؛ اما برای ارسال پیام، ثبت درخواست خرید، ارسال پیشنهاد قیمت و مدیریت معاملات باید حساب کاربری داشته باشید.",
  },

  {
    id: 3,

    category: "ثبت‌نام",

    question:
      "هنگام ثبت‌نام باید خریدار یا فروشنده را انتخاب کنم؟",

    answer:
      "بله. هنگام ساخت حساب می‌توانید مشخص کنید فعالیت اصلی شما خرید یا فروش است. ساختار سامانه به شکلی طراحی شده که در آینده یک کسب‌وکار بتواند همزمان خریدار و فروشنده نیز باشد.",
  },

  {
    id: 4,

    category: "خریداران",

    question:
      "چطور می‌توانم درخواست خرید ثبت کنم؟",

    answer:
      "بعد از ورود به حساب خریدار می‌توانید محصول مورد نیاز، مقدار، واحد، شهر مقصد، زمان تحویل و سایر جزئیات را وارد کنید. پس از انتشار درخواست، فروشندگان مرتبط می‌توانند برای شما پیشنهاد قیمت ارسال کنند.",
  },

  {
    id: 5,

    category: "خریداران",

    question:
      "ثبت درخواست خرید هزینه دارد؟",

    answer:
      "در نسخه فعلی ثبت درخواست خرید به‌صورت رایگان در نظر گرفته شده است. در صورت تغییر مدل تجاری سامانه، شرایط پلن‌ها به صورت شفاف به کاربران اعلام خواهد شد.",
  },

  {
    id: 6,

    category: "خریداران",

    question:
      "چطور فروشنده معتبر را تشخیص دهم؟",

    answer:
      "پروفایل فروشنده می‌تواند شامل وضعیت احراز هویت، سابقه فعالیت، امتیاز کاربران، تعداد معاملات موفق، اطلاعات کسب‌وکار و نظرات مشتریان باشد. پیشنهاد می‌شود قبل از انجام هر معامله این اطلاعات را بررسی کنید.",
  },

  {
    id: 7,

    category: "فروشندگان",

    question:
      "چطور فروشگاه خودم را ایجاد کنم؟",

    answer:
      "بعد از ثبت‌نام به عنوان فروشنده وارد داشبورد شوید و از بخش پروفایل فروشگاه، نام فروشگاه، لوگو، توضیحات، اطلاعات شرکت، شهر، مناطق ارسال و سایر اطلاعات را تکمیل کنید.",
  },

  {
    id: 8,

    category: "فروشندگان",

    question:
      "آیا هر فروشنده صفحه اختصاصی دارد؟",

    answer:
      "بله. هر فروشنده دارای یک صفحه عمومی اختصاصی است که می‌تواند اطلاعات فروشگاه، محصولات، وضعیت احراز، امتیاز، سابقه و اطلاعات تماس خود را در آن نمایش دهد.",
  },

  {
    id: 9,

    category: "فروشندگان",

    question:
      "چطور محصول برای فروش ثبت کنم؟",

    answer:
      "از بخش محصولات در داشبورد فروشنده می‌توانید محصول جدید ایجاد کنید و اطلاعاتی مثل نام، دسته‌بندی، قیمت، موجودی، واحد فروش، حداقل سفارش، توضیحات و تصاویر را وارد کنید.",
  },

  {
    id: 10,

    category: "فروشندگان",

    question:
      "آگهی فروش چه تفاوتی با محصول دارد؟",

    answer:
      "محصول بخشی از کاتالوگ دائمی فروشگاه شماست، اما آگهی فروش یک پیشنهاد فروش مشخص با مقدار، قیمت، شهر، زمان اعتبار و شرایط خاص است. مثلاً محصول شما «برنج هاشمی» است ولی آگهی می‌تواند «فروش ۲۰ تن برنج هاشمی با تحویل تهران» باشد.",
  },

  {
    id: 11,

    category: "پیشنهاد و معامله",

    question:
      "پیشنهاد قیمت چگونه ارسال می‌شود؟",

    answer:
      "فروشنده می‌تواند درخواست خرید خریدار را مشاهده و برای آن قیمت واحد، مقدار قابل تامین، هزینه حمل، شرایط پرداخت، زمان تحویل و مدت اعتبار پیشنهاد را ثبت کند.",
  },

  {
    id: 12,

    category: "پیشنهاد و معامله",

    question:
      "Counter Offer چیست؟",

    answer:
      "Counter Offer یا پیشنهاد متقابل زمانی اتفاق می‌افتد که یکی از طرفین شرایط پیشنهاد اولیه را قبول ندارد و قیمت یا شرایط جدیدی پیشنهاد می‌کند. سابقه این رفت و برگشت‌ها می‌تواند داخل سیستم ذخیره شود.",
  },

  {
    id: 13,

    category: "پیشنهاد و معامله",

    question:
      "چه زمانی یک معامله ایجاد می‌شود؟",

    answer:
      "زمانی که پیشنهاد میان خریدار و فروشنده تایید شود، سیستم می‌تواند یک Deal ایجاد کند تا وضعیت پرداخت، آماده‌سازی کالا، ارسال، تحویل و تکمیل معامله قابل پیگیری باشد.",
  },

  {
    id: 14,

    category: "پیام‌ها",

    question:
      "آیا خریدار و فروشنده می‌توانند مستقیماً گفتگو کنند؟",

    answer:
      "بله. سیستم پیام‌رسان برای ارتباط مستقیم خریداران و فروشندگان در نظر گرفته شده است. گفتگو می‌تواند به درخواست خرید، محصول یا معامله خاصی مرتبط باشد.",
  },

  {
    id: 15,

    category: "امنیت",

    question:
      "اطلاعات کاربران چگونه محافظت می‌شود؟",

    answer:
      "در نسخه نهایی اطلاعات حساس مانند رمز عبور به صورت Hash ذخیره خواهند شد و ارتباط با Backend از طریق پروتکل امن HTTPS انجام می‌شود. همچنین قابلیت‌هایی مانند OTP و احراز هویت دو مرحله‌ای در طراحی سیستم در نظر گرفته شده‌اند.",
  },

  {
    id: 16,

    category: "امنیت",

    question:
      "آیا بازار عمده تضمین‌کننده معاملات است؟",

    answer:
      "سامانه بستری برای ارتباط و مدیریت فرآیند معامله است. کاربران باید پیش از پرداخت یا ارسال کالا، هویت، اعتبار و شرایط طرف مقابل را بررسی کنند. در نسخه‌های آینده قابلیت‌های بیشتری برای افزایش اعتماد و کاهش ریسک معاملات اضافه خواهد شد.",
  },

  {
    id: 17,

    category: "حساب کاربری",

    question:
      "اگر رمز عبورم را فراموش کردم چه کار کنم؟",

    answer:
      "در صفحه ورود می‌توانید از گزینه فراموشی رمز عبور استفاده کنید. همچنین امکان ورود با کد یکبار مصرف از طریق شماره موبایل در سیستم در نظر گرفته شده است.",
  },

  {
    id: 18,

    category: "حساب کاربری",

    question:
      "آیا می‌توانم حسابم را غیرفعال یا حذف کنم؟",

    answer:
      "بله. این امکان در بخش تنظیمات حساب در نظر گرفته شده است. برای جلوگیری از حذف اشتباه اطلاعات مهم، ممکن است حذف نهایی نیازمند تایید مجدد کاربر باشد.",
  },

  {
    id: 19,

    category: "پشتیبانی",

    question:
      "چطور با پشتیبانی تماس بگیرم؟",

    answer:
      "می‌توانید از صفحه تماس با ما فرم پشتیبانی را تکمیل کنید یا از راه‌های ارتباطی درج‌شده در سایت استفاده کنید. همچنین در آینده امکان گفتگو مستقیم با پشتیبانی داخل سامانه اضافه خواهد شد.",
  },

  {
    id: 20,

    category: "عمومی",

    question:
      "آیا سامانه فقط برای مواد غذایی است؟",

    answer:
      "خیر. ساختار Marketplace برای دسته‌بندی‌های مختلف طراحی شده است؛ از مواد غذایی و کشاورزی گرفته تا مواد اولیه، تجهیزات صنعتی، مصالح، پوشاک و سایر حوزه‌های عمده‌فروشی.",
  },
];

/* =========================================================
   PAGE
========================================================= */

export default function FAQPage() {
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
          HEADER
      ====================================================== */}

      <header
        className="
          sticky
          top-0
          z-50

          border-b
          border-slate-200/70

          bg-white/90

          backdrop-blur-xl
        "
      >
        <div
          className="
            mx-auto
            flex
            h-[76px]
            max-w-[1400px]
            items-center
            justify-between

            px-5
            lg:px-8
          "
        >
          <Link
            href="/"
            className="flex items-center gap-3"
          >
            <div
              className="
                flex
                h-11
                w-11
                items-center
                justify-center

                rounded-xl

                bg-gradient-to-br
                from-blue-600
                to-[#07346f]

                shadow-lg
                shadow-blue-600/20
              "
            >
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

          <nav
            className="
              hidden
              items-center
              gap-7

              text-sm
              text-slate-500

              lg:flex
            "
          >
            <Link
              href="/"
              className="transition hover:text-blue-600"
            >
              خانه
            </Link>

            <Link
              href="/products"
              className="transition hover:text-blue-600"
            >
              محصولات
            </Link>

            <Link
              href="/blogs"
              className="transition hover:text-blue-600"
            >
              مجله
            </Link>

            <Link
              href="/faq"
              className="font-bold text-blue-600"
            >
              سوالات متداول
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

          <Link
            href="/auth"
            className="
              rounded-xl
              bg-blue-600
              px-4
              py-2.5
              text-sm
              font-bold
              text-white
              transition
              hover:bg-blue-700
            "
          >
            ورود / ثبت‌نام
          </Link>
        </div>
      </header>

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
        {/* Decoration */}

        <div
          className="
            absolute
            -right-48
            -top-52

            h-[550px]
            w-[550px]

            rounded-full

            border
            border-white/10
          "
        />

        <div
          className="
            absolute
            -left-32
            bottom-[-220px]

            h-[480px]
            w-[480px]

            rounded-full

            bg-blue-400/10

            blur-[80px]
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
            max-w-[1400px]

            px-5
            py-20

            text-center

            lg:px-8
            lg:py-24
          "
        >
          <div
            className="
              mx-auto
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
              font-bold
              text-blue-100
            "
          >
            <CircleHelp className="h-4 w-4" />

            مرکز راهنمای بازار عمده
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
            سوالی داری؟
            <span className="text-[#72afff]">
              {" "}
              احتمالاً جوابش اینجاست.
            </span>
          </h1>

          <p
            className="
              mx-auto
              mt-5
              max-w-[650px]

              text-sm
              leading-8
              text-blue-100/60

              md:text-base
            "
          >
            پاسخ سوال‌های پرتکرار درباره ثبت‌نام،
            خرید، فروش، فروشگاه، پیشنهاد قیمت،
            معاملات و امنیت سامانه را اینجا پیدا
            کن.
          </p>
        </div>
      </section>

      {/* =====================================================
          QUICK HELP
      ====================================================== */}

      <section
        className="
          relative
          z-10

          mx-auto
          -mt-8
          max-w-[1100px]

          px-5
        "
      >
        <div
          className="
            grid
            gap-3

            rounded-2xl

            border
            border-slate-200

            bg-white

            p-4

            shadow-[0_18px_50px_rgba(15,23,42,0.10)]

            md:grid-cols-3
          "
        >
          <Link
            href="/products"
            className="
              group
              flex
              items-center
              gap-4
              rounded-xl
              p-4
              transition
              hover:bg-blue-50
            "
          >
            <div
              className="
                flex
                h-11
                w-11
                shrink-0
                items-center
                justify-center

                rounded-xl

                bg-blue-50
                text-blue-600

                transition

                group-hover:bg-blue-600
                group-hover:text-white
              "
            >
              <ShoppingCart className="h-5 w-5" />
            </div>

            <div>
              <p className="text-sm font-black">
                راهنمای خریداران
              </p>

              <p className="mt-1 text-[10px] text-slate-400">
                خرید و ثبت درخواست
              </p>
            </div>
          </Link>

          <Link
            href="/auth"
            className="
              group
              flex
              items-center
              gap-4
              rounded-xl
              p-4
              transition
              hover:bg-blue-50
            "
          >
            <div
              className="
                flex
                h-11
                w-11
                shrink-0
                items-center
                justify-center

                rounded-xl

                bg-violet-50
                text-violet-600

                transition

                group-hover:bg-violet-600
                group-hover:text-white
              "
            >
              <Store className="h-5 w-5" />
            </div>

            <div>
              <p className="text-sm font-black">
                راهنمای فروشندگان
              </p>

              <p className="mt-1 text-[10px] text-slate-400">
                فروشگاه و فروش محصول
              </p>
            </div>
          </Link>

          <Link
            href="/contact"
            className="
              group
              flex
              items-center
              gap-4
              rounded-xl
              p-4
              transition
              hover:bg-blue-50
            "
          >
            <div
              className="
                flex
                h-11
                w-11
                shrink-0
                items-center
                justify-center

                rounded-xl

                bg-emerald-50
                text-emerald-600

                transition

                group-hover:bg-emerald-600
                group-hover:text-white
              "
            >
              <Headphones className="h-5 w-5" />
            </div>

            <div>
              <p className="text-sm font-black">
                پشتیبانی
              </p>

              <p className="mt-1 text-[10px] text-slate-400">
                سوالت رو از ما بپرس
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* =====================================================
          FAQ CONTENT
      ====================================================== */}

      <section
        className="
          mx-auto
          grid
          max-w-[1250px]
          items-start
          gap-8

          px-5
          py-16

          lg:grid-cols-[1fr_300px]
        "
      >
        {/* Questions */}

        <div>
          <div className="mb-7">
            <span className="text-xs font-black text-blue-600">
              پرسش و پاسخ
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
              سوالات متداول
            </h2>

            <p
              className="
                mt-3
                text-sm
                leading-7
                text-slate-500
              "
            >
              سوال مورد نظرت رو جستجو کن یا از
              دسته‌بندی‌های زیر استفاده کن.
            </p>
          </div>

          <FAQAccordion faqs={faqs} />
        </div>

        {/* Sidebar */}

        <aside
          className="
            space-y-5

            lg:sticky
            lg:top-[100px]
          "
        >
          {/* Help */}

          <div
            className="
              relative
              overflow-hidden

              rounded-2xl

              bg-gradient-to-br
              from-[#082657]
              to-[#061937]

              p-6

              text-white
            "
          >
            <div
              className="
                absolute
                -left-12
                -top-12

                h-40
                w-40

                rounded-full

                bg-blue-500/20

                blur-2xl
              "
            />

            <div className="relative">
              <div
                className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center

                  rounded-xl

                  bg-white/10
                "
              >
                <MessageCircle className="h-5 w-5 text-blue-300" />
              </div>

              <h3
                className="
                  mt-5
                  text-lg
                  font-black
                "
              >
                جواب سوالت رو پیدا نکردی؟
              </h3>

              <p
                className="
                  mt-3
                  text-xs
                  leading-7
                  text-blue-100/60
                "
              >
                تیم پشتیبانی آماده است تا درباره
                خرید، فروش یا استفاده از سامانه
                راهنماییت کند.
              </p>

              <Link
                href="/contact"
                className="
                  mt-5

                  flex
                  items-center
                  justify-center
                  gap-2

                  rounded-xl

                  bg-white

                  px-4
                  py-3

                  text-xs
                  font-black
                  text-[#082657]
                "
              >
                تماس با پشتیبانی

                <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Trust */}

          <div
            className="
              rounded-2xl
              border
              border-slate-200
              bg-white
              p-5
            "
          >
            <div
              className="
                flex
                h-10
                w-10
                items-center
                justify-center

                rounded-xl

                bg-emerald-50
              "
            >
              <ShieldCheck className="h-5 w-5 text-emerald-600" />
            </div>

            <h3 className="mt-4 font-black">
              معاملات امن‌تر
            </h3>

            <p
              className="
                mt-2
                text-xs
                leading-6
                text-slate-500
              "
            >
              قبل از انجام معامله، اطلاعات فروشنده،
              وضعیت احراز و شرایط معامله را بررسی
              کنید.
            </p>
          </div>

          {/* Business */}

          <div
            className="
              rounded-2xl
              border
              border-slate-200
              bg-white
              p-5
            "
          >
            <Building2 className="h-6 w-6 text-blue-600" />

            <h3 className="mt-4 font-black">
              حساب تجاری داری؟
            </h3>

            <p
              className="
                mt-2
                text-xs
                leading-6
                text-slate-500
              "
            >
              برای دسترسی به قابلیت‌های کامل سامانه
              حساب کسب‌وکارت رو ایجاد کن.
            </p>

            <Link
              href="/auth"
              className="
                mt-4
                inline-flex
                items-center
                gap-1

                text-xs
                font-black
                text-blue-600
              "
            >
              ایجاد حساب

              <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>
        </aside>
      </section>

      {/* =====================================================
          CONTACT CTA
      ====================================================== */}

      <section className="bg-white py-16">
        <div
          className="
            mx-auto
            max-w-[1100px]
            px-5
          "
        >
          <div
            className="
              flex
              flex-col
              items-start
              justify-between
              gap-6

              rounded-[28px]

              border
              border-blue-100

              bg-blue-50/70

              p-7

              md:flex-row
              md:items-center
              md:p-9
            "
          >
            <div className="flex gap-4">
              <div
                className="
                  flex
                  h-12
                  w-12
                  shrink-0
                  items-center
                  justify-center

                  rounded-xl

                  bg-blue-600
                "
              >
                <Headphones className="h-6 w-6 text-white" />
              </div>

              <div>
                <h2
                  className="
                    text-xl
                    font-black
                    text-[#081f44]
                  "
                >
                  هنوز سوال داری؟
                </h2>

                <p
                  className="
                    mt-2
                    text-sm
                    leading-7
                    text-slate-500
                  "
                >
                  پیام بده؛ تیم ما کمکت می‌کنه.
                </p>
              </div>
            </div>

            <Link
              href="/contact"
              className="
                flex
                items-center
                gap-2

                rounded-xl

                bg-blue-600

                px-5
                py-3

                text-sm
                font-black
                text-white

                transition

                hover:bg-blue-700
              "
            >
              تماس با ما

              <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================
          FOOTER
      ====================================================== */}

      <footer
        className="
          bg-[#051932]
          text-white
        "
      >
        <div
          className="
            mx-auto
            flex
            max-w-[1400px]
            flex-col
            items-center
            justify-between
            gap-5

            px-5
            py-7

            md:flex-row
          "
        >
          <div className="flex items-center gap-3">
            <div
              className="
                flex
                h-9
                w-9
                items-center
                justify-center

                rounded-lg

                bg-blue-600
              "
            >
              <Boxes className="h-5 w-5" />
            </div>

            <span className="font-black">
              بازار عمده
            </span>
          </div>

          <p
            className="
              text-[11px]
              text-blue-100/40
            "
          >
            بستری برای ارتباط مستقیم کسب‌وکارها
          </p>

          <div
            className="
              flex
              gap-5

              text-xs
              text-blue-100/50
            "
          >
            <Link href="/about">
              درباره ما
            </Link>

            <Link href="/contact">
              تماس با ما
            </Link>

            <Link href="/faq">
              سوالات متداول
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}