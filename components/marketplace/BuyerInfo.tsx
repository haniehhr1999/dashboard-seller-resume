import {
  FiCheckCircle,
  FiMapPin,
  FiShoppingBag,
} from "react-icons/fi";

interface BuyerInfoProps {
  name: string;
  province?: string;
  city?: string;
  verified?: boolean;
  requestsCount?: number;
}

const BuyerInfo = ({
  name,
  province,
  city,
  verified = false,
  requestsCount,
}: BuyerInfoProps) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <div className="flex items-start gap-3">
        <div
          className="
            flex
            h-11
            w-11
            shrink-0
            items-center
            justify-center
            rounded-xl
            bg-white
            text-indigo-600
            shadow-sm
          "
        >
          <FiShoppingBag size={20} />
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-bold text-slate-800">
              {name}
            </h3>

            {verified && (
              <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-xs text-emerald-600">
                <FiCheckCircle />
                تأیید شده
              </span>
            )}
          </div>

          {(province || city) && (
            <div className="mt-2 flex items-center gap-1 text-xs text-slate-500">
              <FiMapPin />

              {[province, city]
                .filter(Boolean)
                .join("، ")}
            </div>
          )}

          {requestsCount !== undefined && (
            <div className="mt-2 text-xs text-slate-500">
              {requestsCount} درخواست خرید فعال
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BuyerInfo;