import {
  CheckCircle2,
  Clock,
  Send,
  XCircle,
} from "lucide-react";

import StatCard from "../../../../components/dashboard/StatCard";
import Badge from "../../../../components/ui/Badge";
import PageHeader from "../../../../components/ui/PageHeader";
import Panel from "../../../../components/ui/Panel";
import { offers } from  "../../../../data/mock-data";

export default function OffersPage() {
  return (
    <div className="mx-auto max-w-[1600px]">
      <PageHeader
        title="پیشنهادها"
        description="مدیریت پیشنهادهای ارسالی، دریافتی و متقابل"
        actions={
          <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm text-white">
            <Send className="h-4 w-4" />
            ارسال پیشنهاد جدید
          </button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="کل پیشنهادهای ارسالی"
          value="۲۴۸"
          icon={Send}
        />

        <StatCard
          title="پیشنهادهای قبول شده"
          value="۵۶"
          icon={CheckCircle2}
          iconClassName="bg-emerald-50 text-emerald-600"
        />

        <StatCard
          title="در انتظار مذاکره"
          value="۷۲"
          icon={Clock}
          iconClassName="bg-orange-50 text-orange-600"
        />

        <StatCard
          title="رد شده / منقضی"
          value="۱۲۰"
          icon={XCircle}
          iconClassName="bg-red-50 text-red-600"
        />
      </div>

      <Panel className="mt-5 overflow-hidden">
        <div className="flex gap-3 border-b border-slate-100 p-4">
          <button className="rounded-xl bg-blue-600 px-4 py-2 text-sm text-white">
            ارسالی
          </button>
          <button className="rounded-xl px-4 py-2 text-sm">
            دریافتی
          </button>
          <button className="rounded-xl px-4 py-2 text-sm">
            پیشنهاد متقابل
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1200px] text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="p-4 text-right">
                  شناسه
                </th>
                <th className="p-4 text-right">
                  خریدار
                </th>
                <th className="p-4 text-right">
                  محصول
                </th>
                <th className="p-4 text-right">
                  تعداد
                </th>
                <th className="p-4 text-right">
                  قیمت واحد
                </th>
                <th className="p-4 text-right">
                  حمل
                </th>
                <th className="p-4 text-right">
                  پرداخت
                </th>
                <th className="p-4 text-right">
                  اعتبار
                </th>
                <th className="p-4 text-right">
                  وضعیت
                </th>
              </tr>
            </thead>

            <tbody>
              {offers.map((offer) => (
                <tr
                  key={offer.id}
                  className="border-t border-slate-100"
                >
                  <td className="p-4 text-xs text-slate-500">
                    {offer.id}
                  </td>
                  <td className="p-4 font-bold">
                    {offer.buyer}
                  </td>
                  <td className="p-4">
                    {offer.product}
                  </td>
                  <td className="p-4">
                    {offer.quantity}
                  </td>
                  <td className="p-4 font-bold text-blue-600">
                    {offer.unitPrice}
                  </td>
                  <td className="p-4">
                    {offer.shipping}
                  </td>
                  <td className="p-4">
                    {offer.payment}
                  </td>
                  <td className="p-4">
                    {offer.validity}
                  </td>
                  <td className="p-4">
                    <Badge
                      tone={
                        offer.status === "قبول شده"
                          ? "green"
                          : offer.status === "پیشنهاد متقابل"
                            ? "blue"
                            : "orange"
                      }
                    >
                      {offer.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <Panel className="mt-5 p-5">
        <h2 className="font-bold">
          سیر مذاکره پیشنهاد منتخب
        </h2>

        <div className="mt-5 space-y-4 border-r-2 border-slate-100 pr-6">
          <div className="relative rounded-xl bg-emerald-50 p-4">
            <span className="absolute -right-[31px] top-5 h-3 w-3 rounded-full bg-emerald-500" />
            پیشنهاد اولیه شما ارسال شد.
          </div>

          <div className="relative rounded-xl bg-blue-50 p-4">
            <span className="absolute -right-[31px] top-5 h-3 w-3 rounded-full bg-blue-500" />
            خریدار پیشنهاد متقابل ارسال کرد.
          </div>

          <div className="relative rounded-xl bg-orange-50 p-4">
            <span className="absolute -right-[31px] top-5 h-3 w-3 rounded-full bg-orange-500" />
            پیشنهاد اصلاح‌شده برای خریدار ارسال شد.
          </div>
        </div>
      </Panel>
    </div>
  );
}