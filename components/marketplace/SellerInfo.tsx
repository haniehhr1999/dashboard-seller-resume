import {
  FiCheckCircle,
  FiMapPin,
  FiStar,
  FiUser,
} from "react-icons/fi";

interface SellerInfoProps {
  name: string;
  province?: string;
  city?: string;
  verified?: boolean;
  rating?: number;
  listingsCount?: number;
}

const SellerInfo = ({
  name,
  province,
  city,
  verified = false,
  rating,
  listingsCount,
}: SellerInfoProps) => {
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
            text-blue-600
            shadow-sm
          "
        >
          <FiUser size={21} />
        </div>

        <div className="min-w-0 flex-1">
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

              <span>
                {[province, city]
                  .filter(Boolean)
                  .join("، ")}
              </span>
            </div>
          )}

          <div className="mt-2 flex flex-wrap gap-4 text-xs text-slate-500">
            {rating !== undefined && (
              <span className="flex items-center gap-1">
                <FiStar className="text-amber-500" />
                {rating}
              </span>
            )}

            {listingsCount !== undefined && (
              <span>
                {listingsCount} آگهی فعال
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerInfo;