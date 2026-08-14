import {
  CheckCircle2,
  Clock,
  CreditCard,
  TrendingUp,
} from "lucide-react";

import StatCard from "../../../../components/dashboard/StatCard";
import PageHeader from "../../../../components/ui/PageHeader";
import Panel from "../../../../components/ui/Panel";
import { deals } from  "../../../../data/mock-data"

const stages = [
  "جدید",
  "در حال مذاکره",
  "در انتظار پرداخت",
  "آماده‌سازی",
  "ارسال شده",
  "تکمیل شده",
] as const;

export default function DealsPage() {
  return (
    <div className="mx-auto max-w-[1700px]">
      <PageHeader
        title="معاملات"
        description="مدیریت معاملات و پیگیری وضعیت سفارش‌ها"
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="ارزش معاملات این ماه"
          value="۲,۴۸۶,۰۰۰,۰۰۰"
          unit="تومان"
          icon={TrendingUp}
        />

        <StatCard
          title="معاملات فعال"
          value="۴۲"
          icon={Clock}
        />

        <StatCard
          title="در انتظار پرداخت"
          value="۱۷"
          icon={CreditCard}
          iconClassName="bg-orange-50 text-orange-600"
        />

        <StatCard
          title="معاملات تکمیل شده"
          value="۱۲۸"
          icon={CheckCircle2}
          iconClassName="bg-emerald-50 text-emerald-600"
        />
      </div>

      <div className="mt-5 overflow-x-auto pb-3">
        <div className="flex min-w-max gap-4">
          {stages.map((stage) => {
            const stageDeals = deals.filter(
              (deal) => deal.stage === stage,
            );

            return (
              <div
                key={stage}
                className="w-[270px] shrink-0 rounded-2xl bg-slate-100/70 p-3"
              >
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-bold">
                    {stage}
                  </h3>

                  <span className="rounded-lg bg-white px-2 py-1 text-xs">
                    {stageDeals.length}
                  </span>
                </div>

                <div className="space-y-3">
                  {stageDeals.map((deal) => (
                    <div
                      key={deal.id}
                      className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                    >
                      <p className="text-xs text-slate-400">
                        #{deal.id}
                      </p>

                      <h4 className="mt-2 font-bold">
                        {deal.buyer}
                      </h4>

                      <p className="mt-2 text-sm text-slate-500">
                        {deal.product}
                      </p>

                      <div className="mt-3 border-t border-slate-100 pt-3 text-xs text-slate-500">
                        <p>{deal.quantity}</p>

                        <p className="mt-1 font-bold text-blue-600">
                          {deal.amount} تومان
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <Panel className="mt-3 p-5">
        <h2 className="font-bold">
          آخرین معاملات
        </h2>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[800px] text-sm">
            <tbody>
              {deals.slice(0, 5).map((deal) => (
                <tr
                  key={deal.id}
                  className="border-t border-slate-100"
                >
                  <td className="py-4">
                    #{deal.id}
                  </td>
                  <td className="py-4 font-bold">
                    {deal.buyer}
                  </td>
                  <td className="py-4">
                    {deal.product}
                  </td>
                  <td className="py-4">
                    {deal.quantity}
                  </td>
                  <td className="py-4 text-blue-600">
                    {deal.amount} تومان
                  </td>
                  <td className="py-4">
                    {deal.stage}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}