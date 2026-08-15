import Link from "next/link";

import {
  ArrowUpLeft,
  BadgeCheck,
  MapPin,
  Package,
  Truck,} from "lucide-react";
import { Product } from "../../types/product";

// import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

function getPrice(product: Product) {
  switch (product.priceType) {
    case "daily":
      return "قیمت روز";

    case "request":
      return "استعلام قیمت";

    case "negotiable":
      return product.price
        ? `${product.price.toLocaleString("fa-IR")} تومان`
        : "توافقی";

    default:
      return product.price
        ? `${product.price.toLocaleString("fa-IR")} تومان`
        : "استعلام قیمت";
  }
}

export default function ProductCard({
  product,
}: ProductCardProps) {
  return (
    <article
      className="
        group
        flex
        h-full
        flex-col
        overflow-hidden
        rounded-2xl
        border
        border-slate-200
        bg-white
        transition-all
        duration-300

        hover:-translate-y-1
        hover:border-blue-100
        hover:shadow-[0_18px_45px_rgba(15,23,42,0.08)]
      "
    >
      {/* Product Image */}

      <Link
        href={`/products/${product.slug}`}
        className="
          relative
          flex
          h-[220px]
          items-center
          justify-center
          overflow-hidden

          bg-gradient-to-br
          from-slate-50
          to-blue-50
        "
      >
        <div
          className="
            absolute
            -right-16
            -top-16
            h-48
            w-48
            rounded-full
            bg-blue-100/60
            blur-3xl
          "
        />

        <Package
          className="
            relative
            h-20
            w-20
            text-blue-200
            transition-transform
            duration-300

            group-hover:scale-110
          "
        />

        <span
          className="
            absolute
            right-4
            top-4

            rounded-lg
            bg-white/90

            px-2.5
            py-1.5

            text-[10px]
            font-bold
            text-slate-600

            shadow-sm
          "
        >
          {product.subCategory}
        </span>

        {product.shippingAvailable && (
          <span
            className="
              absolute
              bottom-4
              right-4

              flex
              items-center
              gap-1

              rounded-lg

              bg-emerald-50

              px-2.5
              py-1.5

              text-[10px]
              font-bold
              text-emerald-600
            "
          >
            <Truck className="h-3 w-3" />

            امکان ارسال
          </span>
        )}
      </Link>

      {/* Content */}

      <div className="flex flex-1 flex-col p-5">
        <Link href={`/products/${product.slug}`}>
          <h2
            className="
              line-clamp-2
              text-[16px]
              font-black
              leading-7
              text-slate-800

              transition

              group-hover:text-blue-600
            "
          >
            {product.title}
          </h2>
        </Link>

        <p
          className="
            mt-2
            line-clamp-2
            text-xs
            leading-6
            text-slate-500
          "
        >
          {product.shortDescription}
        </p>

        <div
          className="
            mt-4
            flex
            items-center
            justify-between
          "
        >
          <div>
            <p className="text-[10px] text-slate-400">
              قیمت عمده
            </p>

            <p className="mt-1 font-black text-blue-600">
              {getPrice(product)}
            </p>

            {product.price &&
              product.priceType !== "daily" &&
              product.priceType !== "request" && (
                <p className="mt-1 text-[9px] text-slate-400">
                  هر {product.unit}
                </p>
              )}
          </div>

          <div className="text-left">
            <p className="text-[10px] text-slate-400">
              حداقل سفارش
            </p>

            <p className="mt-1 text-xs font-bold">
              {product.minimumOrder.toLocaleString(
                "fa-IR",
              )}{" "}
              {product.unit}
            </p>
          </div>
        </div>

        {/* Seller */}

        <div
          className="
            mt-5
            flex
            items-center
            justify-between

            border-t
            border-slate-100

            pt-4
          "
        >
          <div>
            <div className="flex items-center gap-1.5">
              <p className="text-xs font-bold text-slate-700">
                {product.seller.name}
              </p>

              {product.seller.verified && (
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

              {product.city}
            </p>
          </div>

          <Link
            href={`/products/${product.slug}`}
            className="
              flex
              h-9
              w-9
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
            <ArrowUpLeft className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}