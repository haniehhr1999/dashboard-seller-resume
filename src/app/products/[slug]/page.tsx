import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  ArrowLeft,
  BadgeCheck,
  Boxes,
  CheckCircle2,
  ChevronLeft,
  Clock3,
  Heart,
  MapPin,
  MessageCircle,
  Package,
  ShieldCheck,
  ShoppingCart,
  Star,
  Store,
  Truck,
} from "lucide-react";

import ProductCard from "../../../../components/products/ProductCard";

import {
  getProductBySlug,
  products,
} from "../../../../data/products";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;

  const product =
    getProductBySlug(slug);

  if (!product) {
    return {
      title: "محصول پیدا نشد",
    };
  }

  return {
    title: `${product.title} | بازار عمده`,

    description:
      product.shortDescription,
  };
}

function getProductPrice(
  price: number | null,
  type:
    | "fixed"
    | "daily"
    | "negotiable"
    | "request",
) {
  if (type === "daily") {
    return "قیمت روز";
  }

  if (type === "request") {
    return "استعلام قیمت";
  }

  if (type === "negotiable") {
    return price
      ? `${price.toLocaleString(
          "fa-IR",
        )} تومان`
      : "قیمت توافقی";
  }

  return price
    ? `${price.toLocaleString(
        "fa-IR",
      )} تومان`
    : "استعلام قیمت";
}

export default async function ProductPage({
  params,
}: ProductPageProps) {
  const { slug } = await params;

  const product =
    getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts =
    products
      .filter(
        (item) =>
          item.id !== product.id &&
          item.category ===
            product.category,
      )
      .slice(0, 3);

  return (
    <main
      dir="rtl"
      className="
        min-h-screen
        bg-[#f7f9fc]
        text-slate-900
      "
    >
      {/* ===============================
          HEADER
      ================================ */}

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
            <Link href="/">
              خانه
            </Link>

            <Link
              href="/products"
              className="font-bold text-blue-600"
            >
              محصولات
            </Link>

            <Link href="/blogs">
              مجله
            </Link>

            <Link href="/about">
              درباره ما
            </Link>

            <Link href="/contact">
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
            "
          >
            ورود / ثبت‌نام
          </Link>
        </div>
      </header>

      {/* ===============================
          BREADCRUMB
      ================================ */}

      <div
        className="
          mx-auto
          max-w-[1400px]

          px-5
          pt-7

          lg:px-8
        "
      >
        <div
          className="
            flex
            flex-wrap
            items-center
            gap-2

            text-xs
            text-slate-400
          "
        >
          <Link href="/">
            خانه
          </Link>

          <ChevronLeft className="h-3 w-3" />

          <Link href="/products">
            محصولات
          </Link>

          <ChevronLeft className="h-3 w-3" />

          <span>
            {product.category}
          </span>

          <ChevronLeft className="h-3 w-3" />

          <span className="text-slate-600">
            {product.title}
          </span>
        </div>
      </div>

      {/* ===============================
          MAIN PRODUCT
      ================================ */}

      <section
        className="
          mx-auto
          grid
          max-w-[1400px]
          gap-6

          px-5
          py-7

          lg:grid-cols-[0.95fr_1.05fr]
          lg:px-8
        "
      >
        {/* Gallery */}

        <div>
          <div
            className="
              relative
              flex
              min-h-[480px]
              items-center
              justify-center

              overflow-hidden

              rounded-3xl

              border
              border-slate-200

              bg-gradient-to-br
              from-white
              to-blue-50
            "
          >
            <div
              className="
                absolute
                -right-24
                -top-24

                h-72
                w-72

                rounded-full

                bg-blue-100

                blur-[80px]
              "
            />

            <Package className="relative h-40 w-40 text-blue-200" />

            <button
              className="
                absolute
                left-5
                top-5

                flex
                h-11
                w-11
                items-center
                justify-center

                rounded-xl

                border
                border-slate-200

                bg-white

                text-slate-400

                shadow-sm

                hover:text-red-500
              "
            >
              <Heart className="h-5 w-5" />
            </button>

            {product.verified && (
              <span
                className="
                  absolute
                  right-5
                  top-5

                  flex
                  items-center
                  gap-1

                  rounded-xl

                  bg-emerald-50

                  px-3
                  py-2

                  text-xs
                  font-bold
                  text-emerald-600
                "
              >
                <ShieldCheck className="h-4 w-4" />

                محصول تاییدشده
              </span>
            )}
          </div>

          {/* thumbnails */}

          <div
            className="
              mt-3

              grid
              grid-cols-4
              gap-3
            "
          >
            {[1, 2, 3, 4].map(
              (item) => (
                <button
                  key={item}
                  className={`
                    flex
                    h-24
                    items-center
                    justify-center

                    rounded-xl

                    border

                    ${
                      item === 1
                        ? "border-blue-500 bg-blue-50"
                        : "border-slate-200 bg-white"
                    }
                  `}
                >
                  <Package
                    className={`
                      h-8
                      w-8

                      ${
                        item === 1
                          ? "text-blue-500"
                          : "text-slate-300"
                      }
                    `}
                  />
                </button>
              ),
            )}
          </div>
        </div>

        {/* Product Info */}

        <div
          className="
            rounded-3xl

            border
            border-slate-200

            bg-white

            p-6

            shadow-[0_10px_35px_rgba(15,23,42,0.04)]

            md:p-8
          "
        >
          <div
            className="
              flex
              flex-wrap
              items-center
              gap-2
            "
          >
            <span
              className="
                rounded-lg

                bg-blue-50

                px-3
                py-1.5

                text-[10px]
                font-bold
                text-blue-600
              "
            >
              {product.subCategory}
            </span>

            <span
              className="
                rounded-lg

                bg-slate-100

                px-3
                py-1.5

                text-[10px]
                text-slate-500
              "
            >
              کد محصول:{" "}
              {product.sku ??
                "—"}
            </span>
          </div>

          <h1
            className="
              mt-5

              text-2xl
              font-black
              leading-[1.6]
              text-[#081f44]

              md:text-3xl
            "
          >
            {product.title}
          </h1>

          <p
            className="
              mt-4

              text-sm
              leading-8
              text-slate-500
            "
          >
            {product.shortDescription}
          </p>

          {/* Location / date */}

          <div
            className="
              mt-5
              flex
              flex-wrap
              gap-5

              text-xs
              text-slate-400
            "
          >
            <span
              className="
                flex
                items-center
                gap-1
              "
            >
              <MapPin className="h-4 w-4" />

              {product.city}
            </span>

            <span
              className="
                flex
                items-center
                gap-1
              "
            >
              <Clock3 className="h-4 w-4" />

              ثبت شده در{" "}
              {product.createdAt}
            </span>
          </div>

          {/* Price */}

          <div
            className="
              mt-7

              rounded-2xl

              border
              border-blue-100

              bg-blue-50/60

              p-5
            "
          >
            <div
              className="
                flex
                flex-wrap
                items-end
                justify-between
                gap-5
              "
            >
              <div>
                <p className="text-xs text-slate-500">
                  قیمت عمده
                </p>

                <p
                  className="
                    mt-2

                    text-2xl
                    font-black
                    text-blue-600
                  "
                >
                  {getProductPrice(
                    product.price,
                    product.priceType,
                  )}
                </p>

                {product.price &&
                  product.priceType !==
                    "daily" &&
                  product.priceType !==
                    "request" && (
                    <p className="mt-1 text-xs text-slate-400">
                      برای هر{" "}
                      {product.unit}
                    </p>
                  )}
              </div>

              {product.priceType ===
                "daily" && (
                <span
                  className="
                    rounded-lg
                    bg-orange-50
                    px-3
                    py-2
                    text-xs
                    font-bold
                    text-orange-600
                  "
                >
                  قیمت نیازمند استعلام روزانه
                </span>
              )}
            </div>
          </div>

          {/* Quantity */}

          <div
            className="
              mt-5
              grid
              gap-3

              sm:grid-cols-3
            "
          >
            <div
              className="
                rounded-xl
                bg-slate-50
                p-4
              "
            >
              <p className="text-[10px] text-slate-400">
                حداقل سفارش
              </p>

              <p className="mt-2 text-sm font-black">
                {product.minimumOrder.toLocaleString(
                  "fa-IR",
                )}{" "}
                {product.unit}
              </p>
            </div>

            <div
              className="
                rounded-xl
                bg-slate-50
                p-4
              "
            >
              <p className="text-[10px] text-slate-400">
                موجودی
              </p>

              <p className="mt-2 text-sm font-black">
                {product.stock.toLocaleString(
                  "fa-IR",
                )}{" "}
                {product.unit}
              </p>
            </div>

            <div
              className="
                rounded-xl
                bg-slate-50
                p-4
              "
            >
              <p className="text-[10px] text-slate-400">
                ارسال
              </p>

              <p
                className={`
                  mt-2
                  text-sm
                  font-black

                  ${
                    product.shippingAvailable
                      ? "text-emerald-600"
                      : "text-slate-500"
                  }
                `}
              >
                {product.shippingAvailable
                  ? "امکان ارسال دارد"
                  : "تحویل حضوری"}
              </p>
            </div>
          </div>

          {/* CTA */}

          <div
            className="
              mt-6

              grid
              gap-3

              sm:grid-cols-[1fr_auto]
            "
          >
            <Link
              href="/auth"
              className="
                flex
                h-13
                items-center
                justify-center
                gap-2

                rounded-xl

                bg-blue-600

                px-6
                py-3.5

                text-sm
                font-black
                text-white

                shadow-lg
                shadow-blue-600/20

                hover:bg-blue-700
              "
            >
              <ShoppingCart className="h-5 w-5" />

              درخواست خرید / قیمت
            </Link>

            <Link
              href="/auth"
              className="
                flex
                h-13
                items-center
                justify-center
                gap-2

                rounded-xl

                border
                border-slate-200

                bg-white

                px-5
                py-3.5

                text-sm
                font-bold

                hover:bg-slate-50
              "
            >
              <MessageCircle className="h-5 w-5" />

              پیام
            </Link>
          </div>

          <p
            className="
              mt-4
              text-center
              text-[10px]
              text-slate-400
            "
          >
            برای مشاهده اطلاعات تماس و
            مذاکره مستقیم وارد حساب کاربری
            شوید.
          </p>
        </div>
      </section>

      {/* ===============================
          DETAILS + SELLER
      ================================ */}

      <section
        className="
          mx-auto
          grid
          max-w-[1400px]
          items-start
          gap-6

          px-5
          pb-14

          lg:grid-cols-[1fr_340px]
          lg:px-8
        "
      >
        {/* Product Details */}

        <div className="space-y-5">
          {/* Description */}

          <section
            className="
              rounded-2xl

              border
              border-slate-200

              bg-white

              p-6
            "
          >
            <h2
              className="
                text-xl
                font-black
                text-[#081f44]
              "
            >
              توضیحات محصول
            </h2>

            <p
              className="
                mt-5
                text-[14px]
                leading-8
                text-slate-600
              "
            >
              {product.description}
            </p>
          </section>

          {/* Specs */}

          <section
            className="
              rounded-2xl

              border
              border-slate-200

              bg-white

              p-6
            "
          >
            <h2
              className="
                text-xl
                font-black
                text-[#081f44]
              "
            >
              مشخصات محصول
            </h2>

            <div
              className="
                mt-6

                grid
                gap-x-8

                md:grid-cols-2
              "
            >
              {product.specifications.map(
                (spec) => (
                  <div
                    key={
                      spec.title
                    }
                    className="
                      flex
                      items-center
                      justify-between

                      border-b
                      border-slate-100

                      py-4
                    "
                  >
                    <span className="text-sm text-slate-400">
                      {spec.title}
                    </span>

                    <span className="text-sm font-bold text-slate-700">
                      {spec.value}
                    </span>
                  </div>
                ),
              )}
            </div>
          </section>

          {/* Business conditions */}

          <section
            className="
              rounded-2xl

              border
              border-slate-200

              bg-white

              p-6
            "
          >
            <h2 className="text-xl font-black text-[#081f44]">
              شرایط معامله
            </h2>

            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-500" />

                <div>
                  <p className="text-sm font-bold">
                    حداقل سفارش
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    حداقل مقدار سفارش این
                    محصول{" "}
                    {product.minimumOrder.toLocaleString(
                      "fa-IR",
                    )}{" "}
                    {product.unit} است.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Truck className="mt-0.5 h-5 w-5 text-blue-500" />

                <div>
                  <p className="text-sm font-bold">
                    حمل و ارسال
                  </p>

                  <p className="mt-1 text-xs leading-6 text-slate-500">
                    شرایط و هزینه حمل بر اساس
                    مقصد و حجم سفارش با فروشنده
                    هماهنگ می‌شود.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 text-violet-500" />

                <div>
                  <p className="text-sm font-bold">
                    شرایط پرداخت
                  </p>

                  <p className="mt-1 text-xs leading-6 text-slate-500">
                    شرایط پرداخت پس از
                    مذاکره میان خریدار و فروشنده
                    تعیین می‌شود.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* ===============================
            SELLER CARD
        ================================ */}

        <aside
          className="
            space-y-5

            lg:sticky
            lg:top-[100px]
          "
        >
          <section
            className="
              rounded-2xl

              border
              border-slate-200

              bg-white

              p-5
            "
          >
            <p className="text-xs text-slate-400">
              عرضه شده توسط
            </p>

            <div
              className="
                mt-4
                flex
                items-center
                gap-3
              "
            >
              <div
                className="
                  flex
                  h-14
                  w-14
                  shrink-0
                  items-center
                  justify-center

                  rounded-2xl

                  bg-blue-50
                "
              >
                <Store className="h-6 w-6 text-blue-600" />
              </div>

              <div>
                <div className="flex items-center gap-1">
                  <h3 className="font-black">
                    {product.seller.name}
                  </h3>

                  {product.seller
                    .verified && (
                    <BadgeCheck className="h-4 w-4 text-blue-600" />
                  )}
                </div>

                <p
                  className="
                    mt-1
                    flex
                    items-center
                    gap-1

                    text-[10px]
                    text-slate-400
                  "
                >
                  <MapPin className="h-3 w-3" />

                  {product.seller.city}
                </p>
              </div>
            </div>

            {/* Seller Stats */}

            <div
              className="
                mt-5
                grid
                grid-cols-2
                gap-2
              "
            >
              <div
                className="
                  rounded-xl
                  bg-slate-50
                  p-3
                  text-center
                "
              >
                <div
                  className="
                    flex
                    items-center
                    justify-center
                    gap-1
                  "
                >
                  <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />

                  <span className="font-black">
                    {product.seller.rating}
                  </span>
                </div>

                <p className="mt-1 text-[9px] text-slate-400">
                  امتیاز فروشنده
                </p>
              </div>

              <div
                className="
                  rounded-xl
                  bg-slate-50
                  p-3
                  text-center
                "
              >
                <p className="font-black">
                  {product.seller.successfulDeals.toLocaleString(
                    "fa-IR",
                  )}
                </p>

                <p className="mt-1 text-[9px] text-slate-400">
                  معامله موفق
                </p>
              </div>
            </div>

            <div
              className="
                mt-4
                flex
                items-center
                gap-2

                rounded-xl

                bg-emerald-50

                p-3
              "
            >
              <Clock3 className="h-4 w-4 text-emerald-600" />

              <div>
                <p className="text-[10px] text-emerald-600">
                  زمان پاسخگویی
                </p>

                <p className="mt-0.5 text-xs font-bold text-emerald-700">
                  {
                    product.seller
                      .responseTime
                  }
                </p>
              </div>
            </div>

            <Link
              href={`/store/${product.seller.slug}`}
              className="
                mt-5

                flex
                h-11
                items-center
                justify-center
                gap-2

                rounded-xl

                border
                border-blue-200

                bg-blue-50

                text-xs
                font-bold
                text-blue-600

                hover:bg-blue-100
              "
            >
              مشاهده فروشگاه

              <ArrowLeft className="h-4 w-4" />
            </Link>
          </section>

          {/* Security */}

          <section
            className="
              rounded-2xl

              border
              border-emerald-100

              bg-emerald-50/60

              p-5
            "
          >
            <div
              className="
                flex
                items-start
                gap-3
              "
            >
              <ShieldCheck className="h-6 w-6 shrink-0 text-emerald-600" />

              <div>
                <h3 className="text-sm font-black text-emerald-800">
                  نکته امنیتی
                </h3>

                <p
                  className="
                    mt-2

                    text-xs
                    leading-6
                    text-emerald-700/70
                  "
                >
                  قبل از پرداخت مبلغ، اطلاعات
                  فروشنده و شرایط معامله را
                  بررسی کنید.
                </p>
              </div>
            </div>
          </section>
        </aside>
      </section>

      {/* ===============================
          RELATED PRODUCTS
      ================================ */}

      {relatedProducts.length >
        0 && (
        <section
          className="
            border-t
            border-slate-100

            bg-white

            py-16
          "
        >
          <div
            className="
              mx-auto
              max-w-[1400px]

              px-5

              lg:px-8
            "
          >
            <div
              className="
                flex
                items-end
                justify-between
              "
            >
              <div>
                <span className="text-xs font-bold text-blue-600">
                  پیشنهادهای مشابه
                </span>

                <h2
                  className="
                    mt-2

                    text-2xl
                    font-black
                    text-[#081f44]
                  "
                >
                  محصولات مشابه
                </h2>
              </div>

              <Link
                href="/products"
                className="
                  flex
                  items-center
                  gap-1

                  text-xs
                  font-bold
                  text-blue-600
                "
              >
                همه محصولات

                <ChevronLeft className="h-4 w-4" />
              </Link>
            </div>

            <div
              className="
                mt-7
                grid
                gap-5

                md:grid-cols-2
                xl:grid-cols-3
              "
            >
              {relatedProducts.map(
                (item) => (
                  <ProductCard
                    key={item.id}
                    product={item}
                  />
                ),
              )}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}