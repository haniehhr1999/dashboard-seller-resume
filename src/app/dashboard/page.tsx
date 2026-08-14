import type { LucideIcon } from "lucide-react";

import {
  ArrowUp,
  ChevronLeft,
  MessageCircle,
  Package,
  ShoppingCart,
  Tag,
  TrendingUp,
  Users,
} from "lucide-react";

/* ========================================
   Types
======================================== */

interface StatCardProps {
  title: string;
  value: string;
  unit: string;
  change: string;
  icon: LucideIcon;
  iconClassName: string;
}

interface PurchaseRequest {
  id: number;
  company: string;
  city: string;
  product: string;
  amount: string;
  time: string;
  status: "new" | "reviewing" | "answered";
}

interface Message {
  id: number;
  company: string;
  message: string;
  date: string;
  unread?: number;
  avatar: string;
}

interface Product {
  id: number;
  title: string;
  sales: string;
  price: string;
  rank: number;
}

/* ========================================
   Mock Data
======================================== */

const purchaseRequests: PurchaseRequest[] = [
  {
    id: 1,
    company: "فروشگاه پارسیان",
    city: "تهران",
    product: "قند شکسته قهوه‌ای ۱۰ کیلویی",
    amount: "۲۴۰,۰۰۰,۰۰۰ تومان",
    time: "۱۰ دقیقه پیش",
    status: "new",
  },
  {
    id: 2,
    company: "بازرگانی ایرانیان",
    city: "اصفهان",
    product: "برنج طارم هاشمی ۱۰ کیلویی",
    amount: "۳۱۰,۰۰۰,۰۰۰ تومان",
    time: "۳۵ دقیقه پیش",
    status: "reviewing",
  },
  {
    id: 3,
    company: "پخش آریا",
    city: "مشهد",
    product: "روغن مایع آفتابگردان ۱۸ لیتری",
    amount: "۱۸۵,۰۰۰,۰۰۰ تومان",
    time: "۱ ساعت پیش",
    status: "new",
  },
  {
    id: 4,
    company: "بازرگانی بهار",
    city: "تبریز",
    product: "عدس ریز درجه یک",
    amount: "۸۷,۵۰۰,۰۰۰ تومان",
    time: "۲ ساعت پیش",
    status: "answered",
  },
];

const messages: Message[] = [
  {
    id: 1,
    company: "فروشگاه پارسیان",
    message: "سلام، موجودی محصول برنج طارم هاشمی رو دارید؟",
    date: "۱۰:۳۰",
    unread: 2,
    avatar: "پ",
  },
  {
    id: 2,
    company: "بازرگانی ایرانیان",
    message: "لطفاً پیش‌فاکتور روغن مایع رو ارسال کنید.",
    date: "دیروز",
    avatar: "ا",
  },
  {
    id: 3,
    company: "پخش آریا",
    message: "شرایط ارسال بار به مشهد چگونه است؟",
    date: "دیروز",
    avatar: "آ",
  },
  {
    id: 4,
    company: "فروشگاه ستاره",
    message: "امکان ارسال سریع برای این سفارش وجود دارد؟",
    date: "۲۳ اردیبهشت",
    avatar: "س",
  },
];

const products: Product[] = [
  {
    id: 1,
    title: "برنج طارم هاشمی ۱۰ کیلویی",
    sales: "۱,۲۵۰ کیسه",
    price: "۳۱۰,۰۰۰ تومان",
    rank: 1,
  },
  {
    id: 2,
    title: "روغن مایع آفتابگردان",
    sales: "۹۸۰ عدد",
    price: "۱۸۵,۰۰۰ تومان",
    rank: 2,
  },
  {
    id: 3,
    title: "قند شکسته ۱۰ کیلویی",
    sales: "۸۷۰ کیسه",
    price: "۲۴۰,۰۰۰ تومان",
    rank: 3,
  },
  {
    id: 4,
    title: "عدس درجه یک",
    sales: "۶۵۰ بسته",
    price: "۸۷,۵۰۰ تومان",
    rank: 4,
  },
];

/* ========================================
   Components
======================================== */

function StatCard({
  title,
  value,
  unit,
  change,
  icon: Icon,
  iconClassName,
}: StatCardProps) {
  return (
    <div
      className="
        rounded-2xl
        border border-slate-200/70
        bg-white
        p-5
        shadow-[0_5px_25px_rgba(15,23,42,0.04)]
        transition
        hover:-translate-y-0.5
        hover:shadow-[0_8px_30px_rgba(15,23,42,0.07)]
      "
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500">{title}</p>

          <h3 className="mt-3 text-2xl font-bold text-slate-900">
            {value}
          </h3>

          <p className="mt-1 text-xs text-slate-400">{unit}</p>
        </div>

        <div
          className={`
            flex h-12 w-12
            items-center justify-center
            rounded-2xl
            ${iconClassName}
          `}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>

      <div className="mt-5 flex items-center gap-2 text-xs">
        <div className="flex items-center gap-1 text-emerald-600">
          <ArrowUp className="h-3.5 w-3.5" />

          <span className="font-bold">{change}</span>
        </div>

        <span className="text-slate-400">بیشتر از ماه گذشته</span>
      </div>
    </div>
  );
}

function StatusBadge({
  status,
}: {
  status: PurchaseRequest["status"];
}) {
  const styles = {
    new: {
      title: "جدید",
      className: "bg-orange-50 text-orange-600",
    },

    reviewing: {
      title: "در حال بررسی",
      className: "bg-blue-50 text-blue-600",
    },

    answered: {
      title: "پاسخ داده شد",
      className: "bg-emerald-50 text-emerald-600",
    },
  };

  const current = styles[status];

  return (
    <span
      className={`
        whitespace-nowrap
        rounded-lg
        px-2.5 py-1
        text-[11px]
        font-medium
        ${current.className}
      `}
    >
      {current.title}
    </span>
  );
}

/* ========================================
   Dashboard
======================================== */

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-[1600px]">
      {/* ========================================
          Welcome
      ======================================== */}

      <section className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 md:text-3xl">
            سلام علی محمدی 👋
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            خوش آمدید! امروز چه برنامه‌ای دارید؟
          </p>
        </div>

        <div
          className="
            rounded-xl
            border border-slate-200
            bg-white
            px-4 py-2.5
            text-xs text-slate-500
            shadow-sm
          "
        >
          پنجشنبه ۲۳ مرداد ۱۴۰۵
        </div>
      </section>

      {/* ========================================
          Stats
      ======================================== */}

      <section
        className="
          grid grid-cols-1
          gap-4
          sm:grid-cols-2
          2xl:grid-cols-4
        "
      >
        <StatCard
          title="فروش این ماه"
          value="۲,۴۸۶,۰۰۰,۰۰۰"
          unit="تومان"
          change="۱۸٪"
          icon={TrendingUp}
          iconClassName="bg-blue-50 text-blue-600"
        />

        <StatCard
          title="آگهی فعال"
          value="۲۴۸"
          unit="آگهی"
          change="۱۲٪"
          icon={Tag}
          iconClassName="bg-emerald-50 text-emerald-600"
        />

        <StatCard
          title="درخواست خرید جدید"
          value="۳۶"
          unit="درخواست"
          change="۸٪"
          icon={ShoppingCart}
          iconClassName="bg-violet-50 text-violet-600"
        />

        <StatCard
          title="مشتریان جدید"
          value="۵۷"
          unit="مشتری"
          change="۲۰٪"
          icon={Users}
          iconClassName="bg-sky-50 text-sky-600"
        />
      </section>

      {/* ========================================
          Dashboard Grid
      ======================================== */}

      <section
        className="
          mt-5 grid
          grid-cols-1
          gap-5
          2xl:grid-cols-12
        "
      >
        {/* ========================================
            Sales chart
        ======================================== */}

        <div
          className="
            rounded-2xl
            border border-slate-200/70
            bg-white
            p-5
            shadow-[0_5px_25px_rgba(15,23,42,0.04)]
            2xl:col-span-5
          "
        >
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="font-bold text-slate-900">نمودار فروش</h2>

              <p className="mt-1 text-xs text-slate-400">
                عملکرد فروش در ۳۰ روز اخیر
              </p>
            </div>

            <select
              className="
                rounded-lg
                border border-slate-200
                bg-white
                px-3 py-2
                text-xs text-slate-500
                outline-none
              "
            >
              <option>۳۰ روز گذشته</option>
              <option>۳ ماه گذشته</option>
              <option>۶ ماه گذشته</option>
            </select>
          </div>

          <div className="overflow-hidden">
            <svg
              viewBox="0 0 700 270"
              className="h-[270px] w-full"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient
                  id="dashboardGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor="#2563eb"
                    stopOpacity="0.25"
                  />

                  <stop
                    offset="100%"
                    stopColor="#2563eb"
                    stopOpacity="0"
                  />
                </linearGradient>
              </defs>

              {[35, 85, 135, 185, 235].map((y) => (
                <line
                  key={y}
                  x1="0"
                  x2="700"
                  y1={y}
                  y2={y}
                  stroke="#e2e8f0"
                  strokeDasharray="5 5"
                />
              ))}

              <polygon
                points="
                  0,220
                  70,190
                  140,205
                  210,130
                  280,155
                  350,105
                  420,125
                  490,75
                  560,150
                  630,110
                  700,35
                  700,270
                  0,270
                "
                fill="url(#dashboardGradient)"
              />

              <polyline
                points="
                  0,220
                  70,190
                  140,205
                  210,130
                  280,155
                  350,105
                  420,125
                  490,75
                  560,150
                  630,110
                  700,35
                "
                fill="none"
                stroke="#2563eb"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {[
                [0, 220],
                [70, 190],
                [140, 205],
                [210, 130],
                [280, 155],
                [350, 105],
                [420, 125],
                [490, 75],
                [560, 150],
                [630, 110],
                [700, 35],
              ].map(([x, y]) => (
                <circle
                  key={`${x}-${y}`}
                  cx={x}
                  cy={y}
                  r="5"
                  fill="#fff"
                  stroke="#2563eb"
                  strokeWidth="3"
                />
              ))}
            </svg>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs text-slate-400">
                متوسط فروش روزانه
              </p>

              <p className="mt-2 text-sm font-bold text-slate-800">
                ۸۲,۸۶۶,۰۰۰ تومان
              </p>
            </div>

            <div className="rounded-xl bg-emerald-50/60 p-4">
              <p className="text-xs text-slate-400">
                بیشترین فروش روزانه
              </p>

              <p className="mt-2 text-sm font-bold text-emerald-700">
                ۲۵۶,۰۰۰,۰۰۰ تومان
              </p>
            </div>
          </div>
        </div>

        {/* ========================================
            Purchase Requests
        ======================================== */}

        <div
          className="
            rounded-2xl
            border border-slate-200/70
            bg-white
            shadow-[0_5px_25px_rgba(15,23,42,0.04)]
            2xl:col-span-4
          "
        >
          <div
            className="
              flex items-center justify-between
              border-b border-slate-100
              p-5
            "
          >
            <div>
              <h2 className="font-bold text-slate-900">
                آخرین درخواست‌های خرید
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                جدیدترین فرصت‌های فروش
              </p>
            </div>

            <button className="text-xs font-medium text-blue-600">
              مشاهده همه
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {purchaseRequests.map((request) => (
              <div
                key={request.id}
                className="
                  group flex
                  items-center gap-3
                  p-4
                  transition
                  hover:bg-slate-50
                "
              >
                <div
                  className="
                    flex h-10 w-10
                    shrink-0 items-center
                    justify-center
                    rounded-xl
                    bg-blue-50
                    text-blue-600
                  "
                >
                  <ShoppingCart className="h-[18px] w-[18px]" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="truncate text-sm font-bold text-slate-800">
                      {request.company}
                    </h3>

                    <span className="shrink-0 text-[10px] text-slate-400">
                      {request.time}
                    </span>
                  </div>

                  <p className="mt-1 truncate text-xs text-slate-500">
                    {request.product}
                  </p>

                  <div className="mt-2 flex items-center justify-between">
                    <p className="text-xs font-bold text-blue-600">
                      {request.amount}
                    </p>

                    <StatusBadge status={request.status} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            className="
              flex w-full
              items-center justify-center
              gap-1
              border-t border-slate-100
              py-4
              text-xs font-medium
              text-blue-600
            "
          >
            مشاهده درخواست‌های بیشتر

            <ChevronLeft className="h-4 w-4" />
          </button>
        </div>

        {/* ========================================
            Messages
        ======================================== */}

        <div
          className="
            rounded-2xl
            border border-slate-200/70
            bg-white
            shadow-[0_5px_25px_rgba(15,23,42,0.04)]
            2xl:col-span-3
          "
        >
          <div
            className="
              flex items-center justify-between
              border-b border-slate-100
              p-5
            "
          >
            <div>
              <h2 className="font-bold text-slate-900">آخرین پیام‌ها</h2>

              <p className="mt-1 text-xs text-slate-400">
                گفتگوهای اخیر
              </p>
            </div>

            <MessageCircle className="h-5 w-5 text-blue-500" />
          </div>

          <div className="divide-y divide-slate-100">
            {messages.map((message) => (
              <div
                key={message.id}
                className="
                  flex cursor-pointer
                  items-start gap-3
                  p-4
                  transition
                  hover:bg-slate-50
                "
              >
                <div
                  className="
                    flex h-10 w-10
                    shrink-0 items-center
                    justify-center
                    rounded-full
                    bg-blue-50
                    text-xs font-bold
                    text-blue-600
                  "
                >
                  {message.avatar}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="truncate text-sm font-bold text-slate-800">
                      {message.company}
                    </h3>

                    <span className="text-[10px] text-slate-400">
                      {message.date}
                    </span>
                  </div>

                  <div className="mt-1 flex items-center gap-2">
                    <p className="line-clamp-1 flex-1 text-xs text-slate-500">
                      {message.message}
                    </p>

                    {message.unread && (
                      <span
                        className="
                          flex h-5 min-w-5
                          items-center justify-center
                          rounded-full
                          bg-blue-600
                          px-1
                          text-[10px]
                          text-white
                        "
                      >
                        {message.unread}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            className="
              m-4 flex
              w-[calc(100%-2rem)]
              items-center justify-center
              gap-2
              rounded-xl
              bg-blue-50
              py-3
              text-xs font-medium
              text-blue-600
              transition
              hover:bg-blue-100
            "
          >
            <MessageCircle className="h-4 w-4" />

            پیام جدید
          </button>
        </div>
      </section>

      {/* ========================================
          Top Products
      ======================================== */}

      <section
        className="
          mt-5
          rounded-2xl
          border border-slate-200/70
          bg-white
          p-5
          shadow-[0_5px_25px_rgba(15,23,42,0.04)]
        "
      >
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-slate-900">
              پرفروش‌ترین محصولات
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              محصولات برتر فروشگاه در این ماه
            </p>
          </div>

          <button className="text-xs font-medium text-blue-600">
            مشاهده همه
          </button>
        </div>

        <div
          className="
            grid grid-cols-1
            gap-3
            md:grid-cols-2
            xl:grid-cols-4
          "
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="
                group relative
                flex items-center gap-4
                rounded-xl
                border border-slate-100
                bg-slate-50/50
                p-4
                transition
                hover:border-blue-100
                hover:bg-blue-50/40
              "
            >
              <div
                className="
                  absolute left-3 top-3
                  flex h-6 w-6
                  items-center justify-center
                  rounded-full
                  bg-white
                  text-[10px] font-bold
                  text-slate-500
                  shadow-sm
                "
              >
                {product.rank}
              </div>

              <div
                className="
                  flex h-14 w-14
                  shrink-0 items-center
                  justify-center
                  rounded-xl
                  bg-white
                  shadow-sm
                "
              >
                <Package className="h-6 w-6 text-blue-500" />
              </div>

              <div className="min-w-0">
                <h3 className="truncate text-sm font-bold text-slate-800">
                  {product.title}
                </h3>

                <p className="mt-1 text-xs text-slate-400">
                  فروش: {product.sales}
                </p>

                <p className="mt-2 text-xs font-bold text-blue-600">
                  {product.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}