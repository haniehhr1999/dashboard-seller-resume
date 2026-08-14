import {
  Diamond,
  Plus,
  RefreshCw,
  Search,
  Users,
} from "lucide-react";
import StatCard from "../../../../components/dashboard/StatCard";
import Badge from "../../../../components/ui/Badge";
import PageHeader from "../../../../components/ui/PageHeader";
import Panel from "../../../../components/ui/Panel";
import { customers } from "../../../../data/mock-data"

export default function CustomersPage() {
  return (
    <div className="mx-auto max-w-[1600px]">
      <PageHeader
        title="مشتریان"
        description="مدیریت و ارتباط با مشتریان عمده"
        actions={
          <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm text-white">
            <Plus className="h-4 w-4" />
            افزودن مشتری
          </button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="کل مشتریان"
          value="۱,۲۴۶"
          icon={Users}
        />

        <StatCard
          title="مشتریان فعال این ماه"
          value="۲۸۷"
          icon={Users}
        />

        <StatCard
          title="مشتریان تکرارشونده"
          value="۳۲۶"
          icon={RefreshCw}
          iconClassName="bg-emerald-50 text-emerald-600"
        />

        <StatCard
          title="مشتریان VIP"
          value="۴۸"
          icon={Diamond}
          iconClassName="bg-violet-50 text-violet-600"
        />
      </div>

      <Panel className="mt-5 p-4">
        <div className="flex items-center rounded-xl border border-slate-200 px-3">
          <Search className="ml-2 h-4 w-4 text-slate-400" />

          <input
            className="h-11 flex-1 outline-none"
            placeholder="جستجوی نام مشتری یا شرکت..."
          />
        </div>
      </Panel>

      <div className="mt-5 grid gap-5 xl:grid-cols-[1fr_360px]">
        <Panel className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="p-4 text-right">
                    شرکت
                  </th>
                  <th className="p-4 text-right">
                    شهر
                  </th>
                  <th className="p-4 text-right">
                    مسئول
                  </th>
                  <th className="p-4 text-right">
                    آخرین خرید
                  </th>
                  <th className="p-4 text-right">
                    مجموع خرید
                  </th>
                  <th className="p-4 text-right">
                    تعداد سفارش
                  </th>
                  <th className="p-4 text-right">
                    وضعیت
                  </th>
                </tr>
              </thead>

              <tbody>
                {customers.map((customer) => (
                  <tr
                    key={customer.id}
                    className="border-t border-slate-100"
                  >
                    <td className="p-4 font-bold">
                      {customer.company}
                    </td>
                    <td className="p-4">
                      {customer.city}
                    </td>
                    <td className="p-4">
                      {customer.person}
                    </td>
                    <td className="p-4">
                      {customer.lastPurchase}
                    </td>
                    <td className="p-4 font-bold">
                      {customer.total}
                    </td>
                    <td className="p-4">
                      {customer.orders}
                    </td>
                    <td className="p-4">
                      <Badge
                        tone={
                          customer.status === "VIP"
                            ? "purple"
                            : customer.status ===
                                "مشتری وفادار"
                              ? "green"
                              : "orange"
                        }
                      >
                        {customer.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        <Panel className="p-5">
          <Badge tone="green">
            مشتری وفادار
          </Badge>

          <h2 className="mt-4 text-xl font-black">
            شرکت تجارت پارس
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            تهران، بازار بزرگ
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-slate-50 p-3">
              <p className="text-xs text-slate-400">
                تعداد سفارش
              </p>
              <p className="mt-2 font-bold">۲۸</p>
            </div>

            <div className="rounded-xl bg-slate-50 p-3">
              <p className="text-xs text-slate-400">
                مجموع خرید
              </p>
              <p className="mt-2 font-bold">
                ۳۵۹M
              </p>
            </div>
          </div>

          <div className="mt-5">
            <p className="text-sm font-bold">
              محصولات مورد علاقه
            </p>

            <div className="mt-3 space-y-2">
              {[
                "برنج طارم هاشمی",
                "روغن آفتابگردان",
                "شکر سفید",
              ].map((product) => (
                <div
                  key={product}
                  className="rounded-xl bg-blue-50 px-3 py-2 text-sm text-blue-700"
                >
                  {product}
                </div>
              ))}
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
}