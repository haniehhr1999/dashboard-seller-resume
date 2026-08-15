"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

import {
  ArrowLeft,
  BadgeCheck,
  Boxes,
  Building2,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  LockKeyhole,
  MessageSquareText,
  Phone,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Store,
  User,
  Users,
} from "lucide-react";

/* =========================================================
   TYPES
========================================================= */

type AuthMode = "login" | "register";

type AccountType = "buyer" | "seller";

type LoginMethod = "password" | "otp";

/* =========================================================
   COMPONENT
========================================================= */

export default function AuthPage() {
  const [mode, setMode] = useState<AuthMode>("login");

  const [accountType, setAccountType] =
    useState<AccountType>("buyer");

  const [loginMethod, setLoginMethod] =
    useState<LoginMethod>("password");

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const handleSubmit = (
    e: FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();

    /*
      بعداً:
      Login API
      Register API
      OTP API
    */

    console.log({
      mode,
      accountType,
      loginMethod,
    });
  };

  return (
    <main
      dir="rtl"
      className="
        min-h-screen
        bg-[#f5f8fc]
        text-slate-900
      "
    >
      <div
        className="
          grid
          min-h-screen

          lg:grid-cols-[1.05fr_0.95fr]
        "
      >
        {/* =====================================================
            FORM SIDE
        ====================================================== */}

        <section
          className="
            flex
            min-h-screen
            items-center
            justify-center

            px-5
            py-10

            sm:px-8
            lg:px-12
          "
        >
          <div className="w-full max-w-[520px]">
            {/* ===============================================
                Top Logo
            ================================================ */}

            <div className="mb-9 flex items-center justify-between">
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

              <Link
                href="/"
                className="
                  flex
                  items-center
                  gap-1

                  text-xs
                  font-bold
                  text-slate-400

                  transition
                  hover:text-blue-600
                "
              >
                بازگشت

                <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>

            {/* ===============================================
                Heading
            ================================================ */}

            <div>
              <h1
                className="
                  text-3xl
                  font-black
                  text-[#081f44]
                "
              >
                {mode === "login"
                  ? "خوش اومدی 👋"
                  : "حسابت رو بساز"}
              </h1>

              <p
                className="
                  mt-3
                  text-sm
                  leading-7
                  text-slate-500
                "
              >
                {mode === "login"
                  ? "برای ورود به حساب کاربری اطلاعاتت رو وارد کن."
                  : "فقط چند مرحله تا ورود به بازار کسب‌وکارها فاصله داری."}
              </p>
            </div>

            {/* ===============================================
                Login/Register Tabs
            ================================================ */}

            <div
              className="
                mt-7
                grid
                grid-cols-2

                rounded-2xl

                bg-slate-100

                p-1.5
              "
            >
              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  setLoginMethod("password");
                }}
                className={`
                  rounded-xl

                  py-3

                  text-sm
                  font-bold

                  transition-all
                  duration-200

                  ${
                    mode === "login"
                      ? `
                        bg-white
                        text-blue-600

                        shadow-sm
                      `
                      : `
                        text-slate-500

                        hover:text-slate-700
                      `
                  }
                `}
              >
                ورود
              </button>

              <button
                type="button"
                onClick={() => {
                  setMode("register");
                  setLoginMethod("password");
                }}
                className={`
                  rounded-xl

                  py-3

                  text-sm
                  font-bold

                  transition-all
                  duration-200

                  ${
                    mode === "register"
                      ? `
                        bg-white
                        text-blue-600

                        shadow-sm
                      `
                      : `
                        text-slate-500

                        hover:text-slate-700
                      `
                  }
                `}
              >
                ثبت‌نام
              </button>
            </div>

            {/* ===============================================
                Buyer / Seller
            ================================================ */}

            <div className="mt-7">
              <p
                className="
                  mb-3
                  text-xs
                  font-bold
                  text-slate-600
                "
              >
                می‌خوای به عنوان چه کسی وارد بشی؟
              </p>

              <div className="grid grid-cols-2 gap-3">
                {/* Buyer */}

                <button
                  type="button"
                  onClick={() =>
                    setAccountType("buyer")
                  }
                  className={`
                    relative
                    flex
                    items-center
                    gap-3

                    rounded-2xl

                    border

                    p-4

                    text-right

                    transition-all
                    duration-200

                    ${
                      accountType === "buyer"
                        ? `
                          border-blue-500
                          bg-blue-50/70

                          shadow-[0_6px_22px_rgba(37,99,235,0.08)]
                        `
                        : `
                          border-slate-200
                          bg-white

                          hover:border-blue-200
                        `
                    }
                  `}
                >
                  {accountType === "buyer" && (
                    <div
                      className="
                        absolute
                        left-3
                        top-3
                      "
                    >
                      <CheckCircle2
                        className="
                          h-4
                          w-4
                          text-blue-600
                        "
                      />
                    </div>
                  )}

                  <div
                    className={`
                      flex
                      h-11
                      w-11
                      shrink-0
                      items-center
                      justify-center

                      rounded-xl

                      ${
                        accountType === "buyer"
                          ? "bg-blue-600 text-white"
                          : "bg-blue-50 text-blue-600"
                      }
                    `}
                  >
                    <ShoppingCart className="h-5 w-5" />
                  </div>

                  <div>
                    <p
                      className="
                        text-sm
                        font-black
                        text-slate-800
                      "
                    >
                      خریدار
                    </p>

                    <p
                      className="
                        mt-1
                        text-[10px]
                        leading-5
                        text-slate-400
                      "
                    >
                      دنبال کالا و تامین‌کننده‌ام
                    </p>
                  </div>
                </button>

                {/* Seller */}

                <button
                  type="button"
                  onClick={() =>
                    setAccountType("seller")
                  }
                  className={`
                    relative
                    flex
                    items-center
                    gap-3

                    rounded-2xl

                    border

                    p-4

                    text-right

                    transition-all
                    duration-200

                    ${
                      accountType === "seller"
                        ? `
                          border-blue-500
                          bg-blue-50/70

                          shadow-[0_6px_22px_rgba(37,99,235,0.08)]
                        `
                        : `
                          border-slate-200
                          bg-white

                          hover:border-blue-200
                        `
                    }
                  `}
                >
                  {accountType === "seller" && (
                    <div
                      className="
                        absolute
                        left-3
                        top-3
                      "
                    >
                      <CheckCircle2
                        className="
                          h-4
                          w-4
                          text-blue-600
                        "
                      />
                    </div>
                  )}

                  <div
                    className={`
                      flex
                      h-11
                      w-11
                      shrink-0
                      items-center
                      justify-center

                      rounded-xl

                      ${
                        accountType === "seller"
                          ? "bg-blue-600 text-white"
                          : "bg-blue-50 text-blue-600"
                      }
                    `}
                  >
                    <Store className="h-5 w-5" />
                  </div>

                  <div>
                    <p
                      className="
                        text-sm
                        font-black
                        text-slate-800
                      "
                    >
                      فروشنده
                    </p>

                    <p
                      className="
                        mt-1
                        text-[10px]
                        leading-5
                        text-slate-400
                      "
                    >
                      می‌خوام محصول عمده بفروشم
                    </p>
                  </div>
                </button>
              </div>
            </div>

            {/* ===============================================
                Form
            ================================================ */}

            <form
              onSubmit={handleSubmit}
              className="mt-7"
            >
              {/* ===========================================
                  OTP Login
              ============================================ */}

              {mode === "login" &&
              loginMethod === "otp" ? (
                <>
                  <div
                    className="
                      mb-5
                      flex
                      items-start
                      gap-3

                      rounded-2xl

                      border
                      border-blue-100

                      bg-blue-50

                      p-4
                    "
                  >
                    <div
                      className="
                        flex
                        h-10
                        w-10
                        shrink-0
                        items-center
                        justify-center

                        rounded-xl

                        bg-white
                      "
                    >
                      <MessageSquareText className="h-5 w-5 text-blue-600" />
                    </div>

                    <div>
                      <p
                        className="
                          text-sm
                          font-black
                          text-blue-900
                        "
                      >
                        ورود با کد یکبار مصرف
                      </p>

                      <p
                        className="
                          mt-1
                          text-xs
                          leading-6
                          text-blue-700/70
                        "
                      >
                        شماره موبایل رو وارد کن تا
                        کد ورود برات ارسال بشه.
                      </p>
                    </div>
                  </div>

                  <label className="block">
                    <span
                      className="
                        mb-2
                        block
                        text-xs
                        font-bold
                        text-slate-600
                      "
                    >
                      شماره موبایل
                    </span>

                    <div
                      className="
                        flex
                        h-12
                        items-center

                        rounded-xl

                        border
                        border-slate-200

                        bg-white

                        px-4

                        transition

                        focus-within:border-blue-400
                        focus-within:ring-4
                        focus-within:ring-blue-50
                      "
                    >
                      <Phone className="ml-3 h-4 w-4 text-slate-400" />

                      <input
                        type="tel"
                        dir="ltr"
                        placeholder="0912 123 4567"
                        className="
                          h-full
                          flex-1

                          bg-transparent

                          text-left
                          text-sm

                          outline-none

                          placeholder:text-slate-300
                        "
                      />
                    </div>
                  </label>

                  <button
                    type="submit"
                    className="
                      mt-5

                      flex
                      h-12
                      w-full
                      items-center
                      justify-center
                      gap-2

                      rounded-xl

                      bg-blue-600

                      text-sm
                      font-black
                      text-white

                      shadow-lg
                      shadow-blue-600/20

                      transition

                      hover:bg-blue-700
                    "
                  >
                    دریافت کد ورود

                    <ArrowLeft className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setLoginMethod("password")
                    }
                    className="
                      mt-4
                      w-full

                      text-center
                      text-xs
                      font-bold
                      text-slate-500

                      transition
                      hover:text-blue-600
                    "
                  >
                    ورود با رمز عبور
                  </button>
                </>
              ) : (
                <>
                  {/* ===========================================
                      REGISTER NAME
                  ============================================ */}

                  {mode === "register" && (
                    <label className="block">
                      <span
                        className="
                          mb-2
                          block
                          text-xs
                          font-bold
                          text-slate-600
                        "
                      >
                        نام و نام خانوادگی
                      </span>

                      <div
                        className="
                          flex
                          h-12
                          items-center

                          rounded-xl

                          border
                          border-slate-200

                          bg-white

                          px-4

                          transition

                          focus-within:border-blue-400
                          focus-within:ring-4
                          focus-within:ring-blue-50
                        "
                      >
                        <User className="ml-3 h-4 w-4 text-slate-400" />

                        <input
                          type="text"
                          placeholder="مثلاً علی محمدی"
                          className="
                            h-full
                            flex-1

                            bg-transparent

                            text-sm

                            outline-none

                            placeholder:text-slate-300
                          "
                        />
                      </div>
                    </label>
                  )}

                  {/* ===========================================
                      MOBILE
                  ============================================ */}

                  <label
                    className={
                      mode === "register"
                        ? "mt-4 block"
                        : "block"
                    }
                  >
                    <span
                      className="
                        mb-2
                        block
                        text-xs
                        font-bold
                        text-slate-600
                      "
                    >
                      شماره موبایل
                    </span>

                    <div
                      className="
                        flex
                        h-12
                        items-center

                        rounded-xl

                        border
                        border-slate-200

                        bg-white

                        px-4

                        transition

                        focus-within:border-blue-400
                        focus-within:ring-4
                        focus-within:ring-blue-50
                      "
                    >
                      <Phone className="ml-3 h-4 w-4 text-slate-400" />

                      <input
                        type="tel"
                        dir="ltr"
                        placeholder="0912 123 4567"
                        className="
                          h-full
                          flex-1

                          bg-transparent

                          text-left
                          text-sm

                          outline-none

                          placeholder:text-slate-300
                        "
                      />
                    </div>
                  </label>

                  {/* ===========================================
                      PASSWORD
                  ============================================ */}

                  <label className="mt-4 block">
                    <div
                      className="
                        mb-2
                        flex
                        items-center
                        justify-between
                      "
                    >
                      <span
                        className="
                          text-xs
                          font-bold
                          text-slate-600
                        "
                      >
                        رمز عبور
                      </span>

                      {mode === "login" && (
                        <button
                          type="button"
                          className="
                            text-[11px]
                            font-bold
                            text-blue-600

                            hover:text-blue-700
                          "
                        >
                          رمز عبورت رو فراموش کردی؟
                        </button>
                      )}
                    </div>

                    <div
                      className="
                        flex
                        h-12
                        items-center

                        rounded-xl

                        border
                        border-slate-200

                        bg-white

                        px-4

                        transition

                        focus-within:border-blue-400
                        focus-within:ring-4
                        focus-within:ring-blue-50
                      "
                    >
                      <LockKeyhole className="ml-3 h-4 w-4 text-slate-400" />

                      <input
                        type={
                          showPassword
                            ? "text"
                            : "password"
                        }
                        placeholder="رمز عبور"
                        className="
                          h-full
                          flex-1

                          bg-transparent

                          text-sm

                          outline-none

                          placeholder:text-slate-300
                        "
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowPassword(
                            !showPassword,
                          )
                        }
                        className="
                          flex
                          h-8
                          w-8
                          items-center
                          justify-center

                          rounded-lg

                          text-slate-400

                          hover:bg-slate-100
                        "
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </label>

                  {/* ===========================================
                      CONFIRM PASSWORD
                  ============================================ */}

                  {mode === "register" && (
                    <label className="mt-4 block">
                      <span
                        className="
                          mb-2
                          block
                          text-xs
                          font-bold
                          text-slate-600
                        "
                      >
                        تکرار رمز عبور
                      </span>

                      <div
                        className="
                          flex
                          h-12
                          items-center

                          rounded-xl

                          border
                          border-slate-200

                          bg-white

                          px-4

                          transition

                          focus-within:border-blue-400
                          focus-within:ring-4
                          focus-within:ring-blue-50
                        "
                      >
                        <KeyRound className="ml-3 h-4 w-4 text-slate-400" />

                        <input
                          type={
                            showConfirmPassword
                              ? "text"
                              : "password"
                          }
                          placeholder="رمز عبور را دوباره وارد کنید"
                          className="
                            h-full
                            flex-1

                            bg-transparent

                            text-sm

                            outline-none

                            placeholder:text-slate-300
                          "
                        />

                        <button
                          type="button"
                          onClick={() =>
                            setShowConfirmPassword(
                              !showConfirmPassword,
                            )
                          }
                          className="
                            flex
                            h-8
                            w-8
                            items-center
                            justify-center

                            rounded-lg

                            text-slate-400

                            hover:bg-slate-100
                          "
                        >
                          {showConfirmPassword ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </label>
                  )}

                  {/* ===========================================
                      RULES REGISTER
                  ============================================ */}

                  {mode === "register" && (
                    <label
                      className="
                        mt-5
                        flex
                        cursor-pointer
                        items-start
                        gap-3
                      "
                    >
                      <input
                        type="checkbox"
                        className="
                          mt-1
                          h-4
                          w-4

                          accent-blue-600
                        "
                      />

                      <span
                        className="
                          text-xs
                          leading-6
                          text-slate-500
                        "
                      >
                        با ثبت‌نام،
                        <Link
                          href="/terms"
                          className="mx-1 font-bold text-blue-600"
                        >
                          قوانین و مقررات
                        </Link>
                        و
                        <Link
                          href="/privacy"
                          className="mx-1 font-bold text-blue-600"
                        >
                          حریم خصوصی
                        </Link>
                        را می‌پذیرم.
                      </span>
                    </label>
                  )}

                  {/* ===========================================
                      SUBMIT
                  ============================================ */}

                  <button
                    type="submit"
                    className="
                      mt-6

                      flex
                      h-12
                      w-full
                      items-center
                      justify-center
                      gap-2

                      rounded-xl

                      bg-blue-600

                      text-sm
                      font-black
                      text-white

                      shadow-lg
                      shadow-blue-600/20

                      transition

                      hover:bg-blue-700
                      hover:shadow-xl
                    "
                  >
                    {mode === "login"
                      ? "ورود به حساب"
                      : accountType === "seller"
                        ? "ساخت حساب فروشنده"
                        : "ساخت حساب خریدار"}

                    <ArrowLeft className="h-4 w-4" />
                  </button>

                  {/* ===========================================
                      OTP BUTTON
                  ============================================ */}

                  {mode === "login" && (
                    <>
                      <div
                        className="
                          my-5
                          flex
                          items-center
                          gap-3
                        "
                      >
                        <div className="h-px flex-1 bg-slate-200" />

                        <span className="text-[11px] text-slate-400">
                          یا
                        </span>

                        <div className="h-px flex-1 bg-slate-200" />
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setLoginMethod("otp")
                        }
                        className="
                          flex
                          h-12
                          w-full
                          items-center
                          justify-center
                          gap-2

                          rounded-xl

                          border
                          border-blue-200

                          bg-blue-50/70

                          text-sm
                          font-black
                          text-blue-600

                          transition-all

                          hover:border-blue-300
                          hover:bg-blue-100
                        "
                      >
                        <MessageSquareText className="h-5 w-5" />

                        ورود با کد یکبار مصرف
                      </button>

                      <p
                        className="
                          mt-3
                          text-center
                          text-[10px]
                          leading-5
                          text-slate-400
                        "
                      >
                        کد ورود به شماره موبایل شما
                        ارسال خواهد شد.
                      </p>
                    </>
                  )}
                </>
              )}
            </form>

            {/* ===============================================
                Footer text
            ================================================ */}

            <p
              className="
                mt-8
                text-center
                text-[11px]
                leading-6
                text-slate-400
              "
            >
              ورود شما به معنی پذیرش قوانین استفاده
              از سامانه است.
            </p>
          </div>
        </section>

        {/* =====================================================
            VISUAL SIDE
        ====================================================== */}

        <section
          className="
            relative
            hidden
            min-h-screen
            overflow-hidden

            bg-gradient-to-br
            from-[#061b3d]
            via-[#082b62]
            to-[#0b438c]

            lg:flex
            lg:items-center
            lg:justify-center

            px-12
            py-16
          "
        >
          {/* Decorations */}

          <div className="pointer-events-none absolute inset-0">
            <div
              className="
                absolute
                -right-[180px]
                -top-[180px]

                h-[500px]
                w-[500px]

                rounded-full

                border
                border-white/10
              "
            />

            <div
              className="
                absolute
                -right-[60px]
                -top-[60px]

                h-[300px]
                w-[300px]

                rounded-full

                border
                border-white/10
              "
            />

            <div
              className="
                absolute
                -bottom-32
                left-0

                h-[500px]
                w-[500px]

                rounded-full

                bg-blue-400/10

                blur-[100px]
              "
            />

            <div
              className="
                absolute
                inset-0

                opacity-[0.08]

                [background-image:radial-gradient(#fff_1px,transparent_1px)]
                [background-size:28px_28px]
              "
            />
          </div>

          <div className="relative w-full max-w-[600px]">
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
                font-bold
                text-blue-100

                backdrop-blur
              "
            >
              <Sparkles className="h-4 w-4" />

              یک بازار برای کسب‌وکارها
            </div>

            {/* Heading */}

            <h2
              className="
                mt-7

                text-4xl
                font-black
                leading-[1.55]

                text-white
              "
            >
              خرید و فروش عمده را
              <span className="block text-[#70adff]">
                هوشمندتر مدیریت کن.
              </span>
            </h2>

            <p
              className="
                mt-5
                max-w-[520px]

                text-sm
                leading-8

                text-blue-100/60
              "
            >
              خریداران و فروشندگان در یک محیط واحد
              با هم ارتباط می‌گیرند، پیشنهاد دریافت
              می‌کنند و معامله را مدیریت می‌کنند.
            </p>

            {/* ===============================================
                Fake dashboard card
            ================================================ */}

            <div
              className="
                mt-10

                rounded-[28px]

                border
                border-white/20

                bg-white/95

                p-5

                shadow-[0_30px_80px_rgba(1,15,40,0.35)]

                backdrop-blur
              "
            >
              {/* Header */}

              <div
                className="
                  flex
                  items-center
                  justify-between

                  border-b
                  border-slate-100

                  pb-4
                "
              >
                <div>
                  <p
                    className="
                      text-sm
                      font-black
                      text-slate-900
                    "
                  >
                    فرصت‌های امروز
                  </p>

                  <p
                    className="
                      mt-1
                      text-[10px]
                      text-slate-400
                    "
                  >
                    درخواست‌های متناسب با کسب‌وکار شما
                  </p>
                </div>

                <div
                  className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center

                    rounded-xl

                    bg-blue-50
                  "
                >
                  <Users className="h-5 w-5 text-blue-600" />
                </div>
              </div>

              {/* Request */}

              <div
                className="
                  mt-4

                  rounded-2xl

                  border
                  border-slate-100

                  bg-slate-50

                  p-4
                "
              >
                <div className="flex items-start justify-between">
                  <div className="flex gap-3">
                    <div
                      className="
                        flex
                        h-11
                        w-11
                        items-center
                        justify-center

                        rounded-xl

                        bg-blue-100
                      "
                    >
                      <ShoppingCart className="h-5 w-5 text-blue-600" />
                    </div>

                    <div>
                      <p
                        className="
                          text-sm
                          font-black
                          text-slate-800
                        "
                      >
                        خرید ۲۰ تن شکر سفید
                      </p>

                      <p
                        className="
                          mt-1
                          text-[10px]
                          text-slate-400
                        "
                      >
                        شرکت بازرگانی پارسیان · تهران
                      </p>
                    </div>
                  </div>

                  <span
                    className="
                      rounded-lg

                      bg-red-50

                      px-2
                      py-1

                      text-[9px]
                      font-bold
                      text-red-500
                    "
                  >
                    فوری
                  </span>
                </div>

                <div
                  className="
                    mt-4
                    grid
                    grid-cols-3
                    gap-2
                  "
                >
                  <div
                    className="
                      rounded-xl
                      bg-white
                      p-3
                    "
                  >
                    <p className="text-[9px] text-slate-400">
                      مقدار
                    </p>

                    <p className="mt-1 text-xs font-black">
                      ۲۰ تن
                    </p>
                  </div>

                  <div
                    className="
                      rounded-xl
                      bg-white
                      p-3
                    "
                  >
                    <p className="text-[9px] text-slate-400">
                      مقصد
                    </p>

                    <p className="mt-1 text-xs font-black">
                      تهران
                    </p>
                  </div>

                  <div
                    className="
                      rounded-xl
                      bg-emerald-50
                      p-3
                    "
                  >
                    <p className="text-[9px] text-emerald-600">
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

                  flex
                  items-center
                  gap-3

                  rounded-2xl

                  border
                  border-blue-100

                  bg-blue-50

                  p-4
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

                    bg-blue-600
                  "
                >
                  <Building2 className="h-5 w-5 text-white" />
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-1">
                    <p className="text-xs font-black text-slate-800">
                      پخش کالا پیشرو
                    </p>

                    <BadgeCheck className="h-4 w-4 text-blue-600" />
                  </div>

                  <p className="mt-1 text-[10px] text-slate-400">
                    فروشنده تایید شده
                  </p>
                </div>

                <span
                  className="
                    rounded-lg

                    bg-white

                    px-3
                    py-2

                    text-[10px]
                    font-bold
                    text-blue-600
                  "
                >
                  ارسال پیشنهاد
                </span>
              </div>
            </div>

            {/* ===============================================
                Features
            ================================================ */}

            <div
              className="
                mt-8

                grid
                grid-cols-3
                gap-3
              "
            >
              <div
                className="
                  rounded-2xl

                  border
                  border-white/10

                  bg-white/[0.06]

                  p-4

                  text-center
                "
              >
                <ShieldCheck className="mx-auto h-5 w-5 text-emerald-400" />

                <p
                  className="
                    mt-2
                    text-[11px]
                    font-bold
                    text-white
                  "
                >
                  احراز فروشنده
                </p>
              </div>

              <div
                className="
                  rounded-2xl

                  border
                  border-white/10

                  bg-white/[0.06]

                  p-4

                  text-center
                "
              >
                <Store className="mx-auto h-5 w-5 text-blue-300" />

                <p
                  className="
                    mt-2
                    text-[11px]
                    font-bold
                    text-white
                  "
                >
                  فروشگاه اختصاصی
                </p>
              </div>

              <div
                className="
                  rounded-2xl

                  border
                  border-white/10

                  bg-white/[0.06]

                  p-4

                  text-center
                "
              >
                <Users className="mx-auto h-5 w-5 text-violet-300" />

                <p
                  className="
                    mt-2
                    text-[11px]
                    font-bold
                    text-white
                  "
                >
                  ارتباط B2B
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}