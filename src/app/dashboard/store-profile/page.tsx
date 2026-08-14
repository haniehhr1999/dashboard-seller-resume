import {
  Building2,
  CheckCircle2,
  Eye,
  MapPin,
  Save,
  ShieldCheck,
  Store,
} from "lucide-react";


import Badge from "../../../../components/ui/Badge";
import PageHeader from "../../../../components/ui/PageHeader";
import Panel from "../../../../components/ui/Panel";

export default function StoreProfilePage() {
  return (
    <div className="mx-auto max-w-[1600px]">
      <PageHeader
        title="پروفایل فروشگاه"
        description="مدیریت اطلاعات عمومی و صفحه فروشگاه شما"
        actions={
          <>
            <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm">
              <Eye className="h-4 w-4" />
              پیش‌نمایش
            </button>

            <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm text-white">
              <Save className="h-4 w-4" />
              ذخیره تغییرات
            </button>
          </>
        }
      />

      <Panel className="overflow-hidden">
        <div className="relative h-40 bg-gradient-to-l from-blue-100 via-blue-50 to-white">
          <div className="absolute -bottom-12 right-8 flex h-24 w-24 items-center justify-center rounded-3xl border-4 border-white bg-white shadow-lg">
            <Store className="h-10 w-10 text-blue-600" />
          </div>
        </div>

        <div className="px-8 pb-7 pt-16">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-black">
                  پخش کالا پیشرو
                </h2>

                <Badge tone="blue">
                  فروشنده عمده
                </Badge>

                <Badge tone="green">
                  تایید شده
                </Badge>
              </div>

              <p className="mt-2 text-sm text-slate-500">
                تامین و توزیع کالاهای مصرفی در سراسر
                کشور
              </p>
            </div>

            <div className="flex gap-8 text-center">
              <div>
                <p className="font-black">۸ سال</p>
                <p className="mt-1 text-xs text-slate-400">
                  سابقه
                </p>
              </div>

              <div>
                <p className="font-black">
                  ۱۲,۴۵۸
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  معامله
                </p>
              </div>

              <div>
                <p className="font-black">
                  کمتر از ۲ ساعت
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  پاسخگویی
                </p>
              </div>
            </div>
          </div>
        </div>
      </Panel>

      <div className="mt-5 grid gap-5 xl:grid-cols-2">
        <Panel className="p-5">
          <div className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-blue-600" />
            <h3 className="font-bold">
              اطلاعات شرکت
            </h3>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label>
              <span className="text-xs text-slate-500">
                نام فروشگاه
              </span>

              <input
                defaultValue="پخش کالا پیشرو"
                className="mt-2 h-11 w-full rounded-xl border border-slate-200 px-3 outline-none"
              />
            </label>

            <label>
              <span className="text-xs text-slate-500">
                نوع فعالیت
              </span>

              <select className="mt-2 h-11 w-full rounded-xl border border-slate-200 px-3">
                <option>پخش / عمده فروشی</option>
              </select>
            </label>

            <label>
              <span className="text-xs text-slate-500">
                شماره ثبت
              </span>

              <input
                defaultValue="۵۴۶۷۸۹"
                className="mt-2 h-11 w-full rounded-xl border border-slate-200 px-3"
              />
            </label>

            <label>
              <span className="text-xs text-slate-500">
                شناسه ملی
              </span>

              <input
                defaultValue="۱۴۰۱۲۳۴۵۶۷۸"
                className="mt-2 h-11 w-full rounded-xl border border-slate-200 px-3"
              />
            </label>
          </div>
        </Panel>

        <Panel className="p-5">
          <h3 className="font-bold">درباره ما</h3>

          <textarea
            defaultValue="پخش کالا پیشرو با بیش از ۸ سال سابقه در تامین و توزیع انواع کالاهای مصرفی، غذایی و بهداشتی در سراسر کشور فعالیت می‌کند."
            className="mt-4 h-40 w-full resize-none rounded-xl border border-slate-200 p-4 outline-none"
          />

          <div className="mt-4 flex flex-wrap gap-2">
            <Badge>مواد غذایی</Badge>
            <Badge>بهداشتی</Badge>
            <Badge>نوشیدنی</Badge>
            <Badge>شوینده</Badge>
          </div>
        </Panel>

        <Panel className="p-5">
          <div className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-blue-600" />
            <h3 className="font-bold">
              مناطق ارسال
            </h3>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {[
              "تهران",
              "البرز",
              "اصفهان",
              "قم",
              "خراسان رضوی",
            ].map((city) => (
              <Badge key={city}>{city}</Badge>
            ))}
          </div>
        </Panel>

        <Panel className="p-5">
          <div className="flex gap-3">
            <ShieldCheck className="h-8 w-8 text-emerald-600" />

            <div>
              <h3 className="font-bold">
                پروفایل تایید شده
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                اطلاعات هویتی و تجاری فروشگاه شما
                تایید شده است.
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            {[
              "شماره موبایل تایید شده",
              "اطلاعات شرکت تایید شده",
              "مدارک تجاری تایید شده",
            ].map((text) => (
              <div
                key={text}
                className="flex items-center gap-2 text-sm"
              >
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                {text}
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}