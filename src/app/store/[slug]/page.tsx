import Link from "next/link";
import { notFound } from "next/navigation";

import {
  BadgeCheck,
  Building2,
  ChevronLeft,
  Clock3,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  ShoppingCart,
  Star,
  Store,
  Truck,
} from "lucide-react";
import { currentStore } from "../../../../data/store";


interface StorePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function StorePage({
  params,
}: StorePageProps) {
  const { slug } = await params;

  // فعلاً Mock
  // بعداً اینجا API Call می‌زنیم.
  if (slug !== currentStore.slug) {
    notFound();
  }

  const store = currentStore;

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#f6f8fc] text-slate-900"
    >
      {/* =============================
          Navbar
      ============================== */}

      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-5">
          <Link
            href="/"
            className="flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600">
              <Package className="h-5 w-5 text-white" />
            </div>

            <div>
              <p className="font-black text-slate-900">
                بازار عمده
              </p>

              <p className="text-[10px] text-slate-400">
                بازار کسب‌وکارها
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <button className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm">
              ورود خریداران
            </button>

            <button className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm text-white">
              ثبت درخواست خرید
            </button>
          </div>
        </div>
      </header>

      {/* =============================
          Store Header
      ============================== */}

      <section className="mx-auto max-w-[1400px] px-5 pt-7">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_8px_35px_rgba(15,23,42,0.05)]">
          {/* Cover */}

          <div
            className="
              relative
              h-[190px]

              bg-gradient-to-l
              from-[#dceaff]
              via-[#edf5ff]
              to-[#f8fbff]
            "
          >
            <div className="absolute inset-0 opacity-30">
              <div className="absolute right-[10%] top-10 h-28 w-28 rounded-full bg-blue-200 blur-3xl" />

              <div className="absolute left-[20%] top-5 h-36 w-36 rounded-full bg-indigo-100 blur-3xl" />
            </div>
          </div>

          <div className="relative px-8 pb-7">
            {/* Logo */}

            <div
              className="
                absolute
                -top-16
                right-8

                flex
                h-32
                w-32
                items-center
                justify-center

                rounded-3xl

                border-[6px]
                border-white

                bg-white

                shadow-xl
              "
            >
              <Store className="h-14 w-14 text-blue-600" />
            </div>

            <div className="pt-20">
              <div className="flex flex-wrap items-start justify-between gap-6">
                {/* Store name */}

                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h1 className="text-3xl font-black">
                      {store.name}
                    </h1>

                    <span className="rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold text-blue-600">
                      {store.type}
                    </span>

                    {store.verified && (
                      <span className="flex items-center gap-1 rounded-lg bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-600">
                        <BadgeCheck className="h-4 w-4" />

                        تایید شده
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-5 text-sm text-slate-500">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />

                      <strong className="text-slate-800">
                        {store.rating}
                      </strong>

                      <span>
                        ({store.reviewsCount} نظر)
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />

                      تهران
                    </div>

                    <div className="flex items-center gap-1">
                      <Clock3 className="h-4 w-4" />

                      پاسخگویی {store.responseTime}
                    </div>
                  </div>
                </div>

                {/* Actions */}

                <div className="flex gap-3">
                  <button
                    className="
                      flex
                      items-center
                      gap-2

                      rounded-xl

                      border
                      border-slate-200

                      bg-white

                      px-5
                      py-3

                      text-sm
                      font-bold

                      transition

                      hover:bg-slate-50
                    "
                  >
                    <MessageCircle className="h-4 w-4" />

                    ارسال پیام
                  </button>

                  <button
                    className="
                      flex
                      items-center
                      gap-2

                      rounded-xl

                      bg-blue-600

                      px-5
                      py-3

                      text-sm
                      font-bold
                      text-white

                      transition

                      hover:bg-blue-700
                    "
                  >
                    <ShoppingCart className="h-4 w-4" />

                    درخواست خرید
                  </button>
                </div>
              </div>

              {/* Stats */}

              <div className="mt-8 grid grid-cols-2 gap-3 border-t border-slate-100 pt-6 md:grid-cols-4">
                <div>
                  <p className="text-xl font-black">
                    {store.yearsActive} سال
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    سابقه فعالیت
                  </p>
                </div>

                <div>
                  <p className="text-xl font-black">
                    {store.successfulDeals.toLocaleString(
                      "fa-IR",
                    )}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    معامله موفق
                  </p>
                </div>

                <div>
                  <p className="text-xl font-black">
                    {store.rating}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    امتیاز فروشگاه
                  </p>
                </div>

                <div>
                  <p className="text-xl font-black">
                    {store.responseTime}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    زمان پاسخگویی
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =============================
          Body
      ============================== */}

      <section className="mx-auto grid max-w-[1400px] gap-6 px-5 py-7 xl:grid-cols-[1fr_340px]">
        {/* Main */}

        <div className="space-y-6">
          {/* About */}

          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-black">
              درباره فروشگاه
            </h2>

            <p className="mt-4 max-w-4xl text-sm leading-8 text-slate-600">
              {store.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {store.categories.map((category) => (
                <span
                  key={category}
                  className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-600"
                >
                  {category}
                </span>
              ))}
            </div>
          </section>

          {/* Products */}

          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-black">
                  محصولات فروشگاه
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  محصولات قابل عرضه این فروشنده
                </p>
              </div>

              <button className="flex items-center gap-1 text-sm font-bold text-blue-600">
                مشاهده همه

                <ChevronLeft className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {store.products.map((product) => (
                <article
                  key={product.id}
                  className="
                    overflow-hidden
                    rounded-2xl

                    border
                    border-slate-200

                    transition

                    hover:-translate-y-1
                    hover:shadow-lg
                  "
                >
                  <div className="flex h-44 items-center justify-center bg-slate-50">
                    <Package className="h-16 w-16 text-blue-300" />
                  </div>

                  <div className="p-4">
                    <span className="text-xs text-slate-400">
                      {product.category}
                    </span>

                    <h3 className="mt-2 font-bold">
                      {product.name}
                    </h3>

                    <div className="mt-4 flex items-end justify-between">
                      <div>
                        <p className="text-xs text-slate-400">
                          قیمت عمده
                        </p>

                        <p className="mt-1 font-black text-blue-600">
                          {product.price}
                        </p>
                      </div>

                      <div className="text-left text-xs text-slate-400">
                        <p>
                          حداقل سفارش:
                        </p>

                        <p className="mt-1 font-bold text-slate-600">
                          {product.minOrder}
                        </p>
                      </div>
                    </div>

                    <button className="mt-5 w-full rounded-xl bg-blue-50 py-2.5 text-sm font-bold text-blue-600 hover:bg-blue-100">
                      مشاهده محصول
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}

        <aside className="space-y-5">
          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="font-black">
              اطلاعات فروشنده
            </h3>

            <div className="mt-5 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Building2 className="mt-0.5 h-4 w-4 text-blue-500" />

                <div>
                  <p className="text-xs text-slate-400">
                    نوع فعالیت
                  </p>

                  <p className="mt-1 font-medium">
                    عمده فروشی / پخش
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-blue-500" />

                <div>
                  <p className="text-xs text-slate-400">
                    آدرس
                  </p>

                  <p className="mt-1 leading-6">
                    {store.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 text-blue-500" />

                <div>
                  <p className="text-xs text-slate-400">
                    شماره تماس
                  </p>

                  <p className="mt-1 font-medium">
                    {store.phone}
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-2">
              <Truck className="h-5 w-5 text-blue-600" />

              <h3 className="font-black">
                مناطق ارسال
              </h3>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {store.shippingRegions.map((city) => (
                <span
                  key={city}
                  className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs"
                >
                  {city}
                </span>
              ))}
            </div>
          </section>
        </aside>
      </section>
    </main>
  );
}