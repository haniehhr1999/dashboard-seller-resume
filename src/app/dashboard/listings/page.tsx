import {
  Eye,
  FileText,
  Megaphone,
  MessageCircle,
  Plus,
} from "lucide-react";


import { listings } from "../../../../data/mock-data";
import StatCard from "../../../../components/dashboard/StatCard";
import Badge from "../../../../components/ui/Badge";
import PageHeader from "../../../../components/ui/PageHeader";
import Panel from "../../../../components/ui/Panel";


export default function ListingsPage() {
  return (
    <div className="mx-auto max-w-[1600px]">
      <PageHeader
        title="آگهی‌های فروش"
        description="مدیریت آگهی‌های فروش و پیگیری عملکرد آن‌ها"
        actions={
          <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm text-white">
            <Plus className="h-4 w-4" />
            ثبت آگهی جدید
          </button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="آگهی‌های فعال"
          value="۲۴"
          icon={Megaphone}
          iconClassName="bg-emerald-50 text-emerald-600"
          change="۱۵٪"
        />

        <StatCard
          title="آگهی‌های پیش‌نویس"
          value="۷"
          icon={FileText}
          iconClassName="bg-orange-50 text-orange-600"
        />

        <StatCard
          title="کل بازدیدها"
          value="۱۲,۴۸۶"
          icon={Eye}
          change="۱۸٪"
        />

        <StatCard
          title="پیام‌های دریافتی"
          value="۲۴۸"
          icon={MessageCircle}
          iconClassName="bg-violet-50 text-violet-600"
          change="۲۲٪"
        />
      </div>

      <Panel className="mt-5 p-4">
        <div className="flex flex-wrap gap-2">
          {[
            "همه",
            "فعال",
            "در انتظار تایید",
            "پیش‌نویس",
            "منقضی شده",
          ].map((item, index) => (
            <button
              key={item}
              className={`rounded-xl px-4 py-2 text-sm ${
                index === 0
                  ? "bg-blue-600 text-white"
                  : "bg-slate-50 text-slate-500"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </Panel>

      <Panel className="mt-5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-4 py-4 text-right">
                  عنوان آگهی
                </th>
                <th className="px-4 py-4 text-right">
                  محصول
                </th>
                <th className="px-4 py-4 text-right">
                  موجودی
                </th>
                <th className="px-4 py-4 text-right">
                  حداقل سفارش
                </th>
                <th className="px-4 py-4 text-right">
                  قیمت
                </th>
                <th className="px-4 py-4 text-right">
                  شهر
                </th>
                <th className="px-4 py-4 text-right">
                  بازدید
                </th>
                <th className="px-4 py-4 text-right">
                  استعلام
                </th>
                <th className="px-4 py-4 text-right">
                  وضعیت
                </th>
              </tr>
            </thead>

            <tbody>
              {listings.map((listing) => (
                <tr
                  key={listing.id}
                  className="border-t border-slate-100"
                >
                  <td className="px-4 py-4 font-bold text-blue-600">
                    {listing.title}
                  </td>
                  <td className="px-4 py-4">
                    {listing.product}
                  </td>
                  <td className="px-4 py-4">
                    {listing.quantity}
                  </td>
                  <td className="px-4 py-4">
                    {listing.minOrder}
                  </td>
                  <td className="px-4 py-4">
                    <Badge
                      tone={
                        listing.pricing === "قیمت ثابت"
                          ? "green"
                          : listing.pricing === "قیمت روز"
                            ? "orange"
                            : "blue"
                      }
                    >
                      {listing.pricing}
                    </Badge>
                  </td>
                  <td className="px-4 py-4">
                    {listing.city}
                  </td>
                  <td className="px-4 py-4">
                    {listing.views}
                  </td>
                  <td className="px-4 py-4">
                    {listing.inquiries}
                  </td>
                  <td className="px-4 py-4">
                    <Badge
                      tone={
                        listing.status === "فعال"
                          ? "green"
                          : "orange"
                      }
                    >
                      {listing.status}
                    </Badge>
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