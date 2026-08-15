import Link from "next/link";
import {
  FiBox,
  FiCalendar,
  FiCheckCircle,
  FiMapPin,
  FiPackage,
  FiShoppingCart,
} from "react-icons/fi";

export interface SellListing {
  id: number | string;

  title: string;
  description?: string;

  image?: string;

  category?: string;

  seller: {
    id?: number | string;
    name: string;
    verified?: boolean;
  };

  province: string;
  city: string;

  price: number;
  priceUnit: string;

  quantity: number;
  quantityUnit: string;

  minimumOrder?: number;

  createdAt?: string;
}

interface SellListingCardProps {
  listing: SellListing;
}

const formatPrice = (price: number) => {
  return new Intl.NumberFormat("fa-IR").format(price);
};

const SellListingCard = ({
  listing,
}: SellListingCardProps) => {
  return (
    <article
      className="
        group
        overflow-hidden
        rounded-2xl
        border
        border-slate-200
        bg-white
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-blue-200
        hover:shadow-xl
        hover:shadow-slate-200/60
      "
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
        {listing.image ? (
          <img
            src={listing.image}
            alt={listing.title}
            className="
              h-full
              w-full
              object-cover
              transition
              duration-500
              group-hover:scale-105
            "
          />
        ) : (
          <div className="flex h-full items-center justify-center text-slate-300">
            <FiPackage size={50} />
          </div>
        )}

        <span
          className="
            absolute
            right-3
            top-3
            rounded-lg
            bg-blue-600
            px-3
            py-1.5
            text-xs
            font-medium
            text-white
            shadow-lg
          "
        >
          آگهی فروش
        </span>
      </div>

      <div className="p-5">
        {listing.category && (
          <span className="mb-2 block text-xs font-medium text-blue-600">
            {listing.category}
          </span>
        )}

        <h3 className="line-clamp-1 text-lg font-bold text-slate-900">
          {listing.title}
        </h3>

        {listing.description && (
          <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-6 text-slate-500">
            {listing.description}
          </p>
        )}

        <div className="mt-4 flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <span className="block text-xs text-slate-400">
              قیمت
            </span>

            <div className="mt-1">
              <span className="text-lg font-bold text-blue-700">
                {formatPrice(listing.price)}
              </span>

              <span className="mr-1 text-xs text-slate-500">
                تومان / {listing.priceUnit}
              </span>
            </div>
          </div>

          <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
            <FiShoppingCart size={20} />
          </div>
        </div>

        <div className="mt-4 space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-slate-500">
              <FiBox />
              موجودی
            </span>

            <strong className="text-slate-700">
              {listing.quantity}{" "}
              {listing.quantityUnit}
            </strong>
          </div>

          {listing.minimumOrder !== undefined && (
            <div className="flex items-center justify-between">
              <span className="text-slate-500">
                حداقل سفارش
              </span>

              <strong className="text-slate-700">
                {listing.minimumOrder}{" "}
                {listing.quantityUnit}
              </strong>
            </div>
          )}
        </div>

        <div className="mt-5 rounded-xl bg-slate-50 p-3">
          <div className="flex items-center gap-2">
            <span className="font-medium text-slate-700">
              {listing.seller.name}
            </span>

            {listing.seller.verified && (
              <FiCheckCircle className="text-emerald-500" />
            )}
          </div>

          <div className="mt-2 flex items-center gap-1 text-xs text-slate-500">
            <FiMapPin />

            {listing.province}، {listing.city}
          </div>
        </div>

        {listing.createdAt && (
          <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
            <FiCalendar />
            {listing.createdAt}
          </div>
        )}

        <Link
          href={`/marketplace/sell/${listing.id}`}
          className="
            mt-5
            flex
            h-11
            w-full
            items-center
            justify-center
            rounded-xl
            bg-slate-900
            text-sm
            font-medium
            text-white
            transition
            hover:bg-blue-700
          "
        >
          مشاهده جزئیات آگهی
        </Link>
      </div>
    </article>
  );
};

export default SellListingCard;