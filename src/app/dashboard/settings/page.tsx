import {
  Bell,
  CreditCard,
  Lock,
  Save,
  Settings,
  ShieldCheck,
  User,
  Users,
} from "lucide-react";

import PageHeader from "../../../../components/ui/PageHeader";
import Panel from "../../../../components/ui/Panel";

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-[1600px]">
      <PageHeader
        title="تنظیمات"
        description="مدیریت حساب، امنیت، اعلان‌ها و ترجیحات سامانه"
      />

      <Panel className="mb-5 overflow-x-auto p-2">
        <div className="flex min-w-max gap-2">
          {[
            [User, "حساب کاربری"],
            [ShieldCheck, "امنیت"],
            [Bell, "اعلان‌ها"],
            [Users, "تیم و دسترسی‌ها"],
            [CreditCard, "صورتحساب"],
            [Settings, "ترجیحات سیستم"],
          ].map(([Icon, label], index) => {
            const IconComponent =
              Icon as typeof User;

            return (
              <button
                key={label as string}
                className={`flex items-center gap-2 rounded-xl px-5 py-3 text-sm ${
                  index === 0
                    ? "bg-blue-50 text-blue-600"
                    : "text-slate-500"
                }`}
              >
                <IconComponent className="h-4 w-4" />
                {label as string}
              </button>
            );
          })}
        </div>
      </Panel>

      <div className="grid gap-5 xl:grid-cols-2">
        <Panel className="p-5">
          <div className="flex items-center gap-2">
            <User className="h-5 w-5 text-blue-600" />
            <h3 className="font-bold">
              اطلاعات حساب کاربری
            </h3>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <input
              defaultValue="علی محمدی"
              className="h-11 rounded-xl border border-slate-200 px-3"
            />

            <input
              defaultValue="09123456789"
              className="h-11 rounded-xl border border-slate-200 px-3"
            />

            <input
              defaultValue="ali@example.com"
              className="h-11 rounded-xl border border-slate-200 px-3 sm:col-span-2"
            />
          </div>

          <button className="mt-5 flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm text-white">
            <Save className="h-4 w-4" />
            ذخیره تغییرات
          </button>
        </Panel>

        <Panel className="p-5">
          <div className="flex items-center gap-2">
            <Lock className="h-5 w-5 text-blue-600" />
            <h3 className="font-bold">
              تغییر رمز عبور
            </h3>
          </div>

          <div className="mt-5 space-y-3">
            <input
              type="password"
              placeholder="رمز عبور فعلی"
              className="h-11 w-full rounded-xl border border-slate-200 px-3"
            />

            <input
              type="password"
              placeholder="رمز عبور جدید"
              className="h-11 w-full rounded-xl border border-slate-200 px-3"
            />

            <input
              type="password"
              placeholder="تکرار رمز عبور جدید"
              className="h-11 w-full rounded-xl border border-slate-200 px-3"
            />
          </div>

          <button className="mt-5 rounded-xl bg-blue-600 px-4 py-2.5 text-sm text-white">
            به‌روزرسانی رمز عبور
          </button>
        </Panel>

        <Panel className="p-5">
          <h3 className="font-bold">
            ترجیحات اعلان‌ها
          </h3>

          <div className="mt-5 space-y-4">
            {[
              "پیام جدید",
              "درخواست خرید جدید",
              "پیشنهاد جدید",
              "تغییر وضعیت معامله",
              "خبرنامه و پیشنهادات",
            ].map((notification, index) => (
              <label
                key={notification}
                className="flex items-center justify-between"
              >
                <span className="text-sm">
                  {notification}
                </span>

                <input
                  type="checkbox"
                  defaultChecked={index < 4}
                  className="h-5 w-5 accent-blue-600"
                />
              </label>
            ))}
          </div>
        </Panel>

        <Panel className="p-5">
          <h3 className="font-bold">
            احراز هویت دو مرحله‌ای
          </h3>

          <p className="mt-3 text-sm leading-7 text-slate-500">
            فعال‌سازی ورود دو مرحله‌ای باعث افزایش
            امنیت حساب فروشنده می‌شود.
          </p>

          <div className="mt-5 flex items-center justify-between rounded-xl bg-emerald-50 p-4">
            <div>
              <p className="font-bold text-emerald-700">
                Google Authenticator
              </p>

              <p className="mt-1 text-xs text-emerald-600">
                فعال
              </p>
            </div>

            <input
              type="checkbox"
              defaultChecked
              className="h-5 w-5 accent-emerald-600"
            />
          </div>
        </Panel>

        <Panel className="p-5 xl:col-span-2">
          <h3 className="font-bold text-red-600">
            منطقه خطر
          </h3>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-red-100 bg-red-50 p-4">
            <div>
              <p className="font-bold text-red-700">
                حذف دائمی حساب
              </p>

              <p className="mt-1 text-sm text-red-500">
                تمام اطلاعات و معاملات حساب حذف
                خواهند شد.
              </p>
            </div>

            <button className="rounded-xl bg-red-600 px-4 py-2 text-sm text-white">
              حذف حساب
            </button>
          </div>
        </Panel>
      </div>
    </div>
  );
}