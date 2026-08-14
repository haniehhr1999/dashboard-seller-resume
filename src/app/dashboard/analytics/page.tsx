import {
  BarChart3,
  Download,
  ShoppingCart,
  TrendingUp,
  Wallet,
} from "lucide-react";

import StatCard from "../../../../components/dashboard/StatCard";
import PageHeader from "../../../../components/ui/PageHeader";
import Panel from "../../../../components/ui/Panel";
import { products } from "../../../../data/mock-data"

const months = [
  25, 28, 26, 52, 41, 58, 74, 60, 75, 50, 67, 95,
];

export default function AnalyticsPage() {
  return (
    <div className="mx-auto max-w-[1600px]">
      <PageHeader
        title="گزارش‌ها و آمار"
        description="تحلیل عملکرد فروش، مشتریان و معاملات"
        actions={
          <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm">
            <Download className="h-4 w-4" />
            خروجی گزارش
          </button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="کل فروش"
          value="۲,۴۸۶,۰۰۰,۰۰۰"
          unit="تومان"
          icon={TrendingUp}
          change="۱۸.۲٪"
        />

        <StatCard
          title="سود ناخالص"
          value="۱,۲۳۸,۵۰۰,۰۰۰"
          unit="تومان"
          icon={Wallet}
          iconClassName="bg-emerald-50 text-emerald-600"
        />

        <StatCard
          title="میانگین سفارش"
          value="۱,۳۶۰,۰۰۰"
          unit="تومان"
          icon={ShoppingCart}
        />

        <StatCard
          title="نرخ تبدیل"
          value="۲.۴۸٪"
          icon={BarChart3}
        />
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-2">
        <Panel className="p-5">
          <h2 className="font-bold">
            روند فروش ماهانه
          </h2>

          <div className="mt-8 flex h-[260px] items-end gap-3">
            {months.map((height, index) => (
              <div
                key={index}
                className="flex h-full flex-1 items-end"
              >
                <div
                  style={{ height: `${height}%` }}
                  className="w-full rounded-t-lg bg-gradient-to-t from-blue-600 to-blue-400 transition hover:opacity-80"
                />
              </div>
            ))}
          </div>
        </Panel>

        <Panel className="p-5">
          <h2 className="font-bold">
            سهم فروش دسته‌بندی‌ها
          </h2>

          <div className="mt-8 flex items-center justify-center">
            <div className="relative h-48 w-48 rounded-full bg-[conic-gradient(#2563eb_0_35%,#22c55e_35%_58%,#f59e0b_58%_75%,#8b5cf6_75%_88%,#e2e8f0_88%)]">
              <div className="absolute inset-8 flex flex-col items-center justify-center rounded-full bg-white">
                <span className="text-xs text-slate-400">
                  کل فروش
                </span>
                <span className="mt-1 font-black">
                  ۲.۴B
                </span>
              </div>
            </div>
          </div>
        </Panel>
      </div>

      <Panel className="mt-5 overflow-hidden">
        <div className="p-5">
          <h2 className="font-bold">
            پرفروش‌ترین محصولات
          </h2>
        </div>

        {products.map((product, index) => (
          <div
            key={product.id}
            className="grid grid-cols-[60px_1fr_150px_150px] border-t border-slate-100 px-5 py-4 text-sm"
          >
            <span>{index + 1}</span>
            <span className="font-bold">
              {product.name}
            </span>
            <span>{product.stock} فروش</span>
            <span className="text-emerald-600">
              ↑ {12 + index}٪
            </span>
          </div>
        ))}
      </Panel>
    </div>
  );
}