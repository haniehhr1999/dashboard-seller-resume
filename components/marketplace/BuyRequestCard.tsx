import Link from "next/link";

import {
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiMapPin,
  FiPackage,
} from "react-icons/fi";

export interface BuyRequest {
  id: number | string;

  title: string;
  description?: string;

  category?: string;

  buyer: {
    id?: number | string;
    name: string;
    verified?: boolean;
  };

  province: string;
  city: string;

  quantity: number;
  quantityUnit: string;

  minPrice?: number;
  maxPrice?: number;

  deliveryDeadline?: string;
  expiresAt?: string;

  createdAt?: string;
}

interface BuyRequestCardProps {
  request: BuyRequest;
}

const priceFormatter = new Intl.NumberFormat("fa-IR");

const BuyRequestCard = ({
  request,
}: BuyRequestCardProps) => {
  return (
    <article
      className="
        group
        rounded-2xl
        border
        border-slate-200
        bg-white
        p-5
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-indigo-200
        hover:shadow-xl
        hover:shadow-slate-200/60
      "
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <span
            className="
              inline-flex
              rounded-lg
              bg-indigo-50
              px-3
              py-1.5
              text-xs
              font-medium
              text-indigo-600
            "
          >
            درخواست خرید
          </span>

          {request.category && (
            <span className="mr-2 text-xs text-slate-400">
              {request.category}
            </span>
          )}
        </div>

        <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
          <FiPackage size={20} />
        </div>
      </div>

      <h3 className="mt-4 text-lg font-bold text-slate-900">
        {request.title}
      </h3>

      {request.description && (
        <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-6 text-slate-500">
          {request.description}
        </p>
      )}

      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-slate-50 p-3">
          <span className="text-xs text-slate-400">
            مقدار مورد نیاز
          </span>

          <strong className="mt-1 block text-sm text-slate-800">
            {request.quantity} {request.quantityUnit}
          </strong>
        </div>

        <div className="rounded-xl bg-slate-50 p-3">
          <span className="text-xs text-slate-400">
            قیمت پیشنهادی
          </span>

          <strong className="mt-1 block text-sm text-slate-800">
            {request.minPrice &&
            request.maxPrice
              ? `${priceFormatter.format(
                  request.minPrice,
                )} تا ${priceFormatter.format(
                  request.maxPrice,
                )}`
              : "توافقی"}
          </strong>
        </div>
      </div>

      <div className="mt-4 space-y-3">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <FiMapPin />

          {request.province}، {request.city}
        </div>

        {request.deliveryDeadline && (
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <FiClock />

            زمان تحویل: {request.deliveryDeadline}
          </div>
        )}

        {request.expiresAt && (
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <FiCalendar />

            اعتبار درخواست تا: {request.expiresAt}
          </div>
        )}
      </div>

      <div className="mt-5 rounded-xl border border-slate-100 bg-slate-50 p-3">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-slate-700">
            {request.buyer.name}
          </span>

          {request.buyer.verified && (
            <FiCheckCircle className="text-emerald-500" />
          )}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2">
        <Link
          href={`/marketplace/buy/${request.id}`}
          className="
            flex
            h-11
            items-center
            justify-center
            rounded-xl
            border
            border-slate-200
            text-sm
            font-medium
            text-slate-700
            transition
            hover:bg-slate-50
          "
        >
          مشاهده درخواست
        </Link>

        <Link
          href={`/marketplace/buy/${request.id}?offer=true`}
          className="
            flex
            h-11
            items-center
            justify-center
            rounded-xl
            bg-indigo-600
            text-sm
            font-medium
            text-white
            transition
            hover:bg-indigo-700
          "
        >
          ارسال پیشنهاد
        </Link>
      </div>
    </article>
  );
};

export default BuyRequestCard;