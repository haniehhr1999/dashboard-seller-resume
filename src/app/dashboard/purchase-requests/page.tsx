import {
  Bell,
  Search,
  Send,
  ShoppingCart,
  Sparkles,
} from "lucide-react";


import { purchaseRequests } from "../../../../data/mock-data";
import StatCard from "../../../../components/dashboard/StatCard";
import Badge from "../../../../components/ui/Badge";
import PageHeader from "../../../../components/ui/PageHeader";
import Panel from "../../../../components/ui/Panel";

export default function PurchaseRequestsPage() {
  return (
    <div className="mx-auto max-w-[1600px]">
      <PageHeader
        title="درخواست‌های خرید"
        description="درخواست‌های خریداران عمده و فرصت‌های فروش مناسب شما"
        actions={
          <>
            <button className="flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2 text-sm text-blue-600">
              <Sparkles className="h-4 w-4" />
              درخواست‌های منطبق
            </button>

            <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm">
              <Bell className="h-4 w-4" />
              تنظیم هشدار
            </button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="درخواست‌های جدید"
          value="۴۲"
          icon={ShoppingCart}
        />

        <StatCard
          title="درخواست‌های فوری"
          value="۱۷"
          icon={Bell}
          iconClassName="bg-red-50 text-red-600"
        />

        <StatCard
          title="درخواست‌های منطبق"
          value="۳۸"
          icon={Sparkles}
          iconClassName="bg-emerald-50 text-emerald-600"
        />

        <StatCard
          title="پاسخ داده شده"
          value="۵۶"
          icon={Send}
          iconClassName="bg-violet-50 text-violet-600"
        />
      </div>

      <Panel className="mt-5 p-4">
        <div className="grid gap-3 lg:grid-cols-5">
          <div className="flex items-center rounded-xl border border-slate-200 px-3 lg:col-span-2">
            <Search className="ml-2 h-4 w-4 text-slate-400" />
            <input
              className="h-11 flex-1 outline-none"
              placeholder="نام محصول..."
            />
          </div>

          <select className="rounded-xl border border-slate-200 px-3">
            <option>همه دسته‌بندی‌ها</option>
          </select>

          <select className="rounded-xl border border-slate-200 px-3">
            <option>همه شهرها</option>
          </select>

          <select className="rounded-xl border border-slate-200 px-3">
            <option>مرتب‌سازی</option>
          </select>
        </div>
      </Panel>

      <Panel className="mt-5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="p-4 text-right">
                  خریدار
                </th>
                <th className="p-4 text-right">
                  محصول
                </th>
                <th className="p-4 text-right">
                  مقدار
                </th>
                <th className="p-4 text-right">
                  مقصد
                </th>
                <th className="p-4 text-right">
                  بودجه
                </th>
                <th className="p-4 text-right">
                  تطابق
                </th>
                <th className="p-4 text-right">
                  مهلت
                </th>
                <th className="p-4 text-right">
                  وضعیت
                </th>
                <th className="p-4 text-right">
                  اقدام
                </th>
              </tr>
            </thead>

            <tbody>
              {purchaseRequests.map((request) => (
                <tr
                  key={request.id}
                  className="border-t border-slate-100"
                >
                  <td className="p-4 font-bold">
                    {request.company}
                  </td>
                  <td className="p-4">
                    {request.product}
                  </td>
                  <td className="p-4">
                    {request.quantity}
                  </td>
                  <td className="p-4">
                    {request.city}
                  </td>
                  <td className="p-4">
                    {request.budget}
                  </td>

                  <td className="p-4">
                    <div className="w-24">
                      <div className="mb-1 text-xs font-bold text-emerald-600">
                        {request.match}٪
                      </div>

                      <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-emerald-500"
                          style={{
                            width: `${request.match}%`,
                          }}
                        />
                      </div>
                    </div>
                  </td>

                  <td className="p-4">
                    {request.deadline}
                  </td>

                  <td className="p-4">
                    <Badge
                      tone={
                        request.status === "فوری"
                          ? "red"
                          : request.status ===
                              "پیشنهاد ارسال شد"
                            ? "green"
                            : "blue"
                      }
                    >
                      {request.status}
                    </Badge>
                  </td>

                  <td className="p-4">
                    <button className="rounded-lg bg-blue-600 px-3 py-2 text-xs text-white">
                      ارسال پیشنهاد
                    </button>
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