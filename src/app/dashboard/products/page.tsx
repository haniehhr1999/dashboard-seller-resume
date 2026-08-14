import {
  AlertTriangle,
  Boxes,
  Download,
  Package,
  Plus,
  Search,
} from "lucide-react";

import StatCard from "../../../../components/dashboard/StatCard";
import Badge from "../../../../components/ui/Badge";
import PageHeader from "../../../../components/ui/PageHeader";
import Panel from "../../../../components/ui/Panel";
import { products } from "../../../../data/mock-data";

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-[1600px]">
      <PageHeader
        title="مدیریت محصولات"
        description="مدیریت موجودی، قیمت‌گذاری و اطلاعات محصولات فروشگاه"
        actions={
          <>
            <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm text-white hover:bg-blue-700">
              <Plus className="h-4 w-4" />
              افزودن محصول جدید
            </button>

            <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm">
              ورود گروهی
            </button>

            <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm">
              <Download className="h-4 w-4" />
              خروجی اکسل
            </button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="کل محصولات"
          value="۴۰۸"
          unit="محصول"
          icon={Package}
        />

        <StatCard
          title="محصولات فعال"
          value="۳۶۲"
          unit="محصول"
          icon={Boxes}
          iconClassName="bg-emerald-50 text-emerald-600"
        />

        <StatCard
          title="محصولات کم‌موجود"
          value="۱۲"
          unit="محصول"
          icon={AlertTriangle}
          iconClassName="bg-orange-50 text-orange-600"
        />

        <StatCard
          title="تعداد دسته‌بندی‌ها"
          value="۲۴"
          unit="دسته‌بندی"
          icon={Boxes}
          iconClassName="bg-violet-50 text-violet-600"
        />
      </div>

      <Panel className="mt-5 p-4">
        <div className="grid gap-3 md:grid-cols-5">
          <div className="flex items-center rounded-xl border border-slate-200 px-3 md:col-span-2">
            <Search className="ml-2 h-4 w-4 text-slate-400" />

            <input
              placeholder="جستجو در نام یا کد محصول..."
              className="h-11 flex-1 outline-none"
            />
          </div>

          <select className="rounded-xl border border-slate-200 px-3 text-sm">
            <option>همه دسته‌بندی‌ها</option>
          </select>

          <select className="rounded-xl border border-slate-200 px-3 text-sm">
            <option>وضعیت موجودی: همه</option>
          </select>

          <select className="rounded-xl border border-slate-200 px-3 text-sm">
            <option>جدیدترین</option>
          </select>
        </div>
      </Panel>

      <Panel className="mt-5 overflow-hidden">
        <div className="border-b border-slate-100 p-5">
          <h2 className="font-bold">لیست محصولات</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-4 py-4 text-right">
                  محصول
                </th>
                <th className="px-4 py-4 text-right">
                  دسته‌بندی
                </th>
                <th className="px-4 py-4 text-right">
                  SKU
                </th>
                <th className="px-4 py-4 text-right">
                  واحد
                </th>
                <th className="px-4 py-4 text-right">
                  موجودی
                </th>
                <th className="px-4 py-4 text-right">
                  حداقل سفارش
                </th>
                <th className="px-4 py-4 text-right">
                  قیمت عمده
                </th>
                <th className="px-4 py-4 text-right">
                  وضعیت
                </th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr
                  key={product.id}
                  className="border-t border-slate-100 hover:bg-slate-50"
                >
                  <td className="px-4 py-4 font-bold">
                    {product.name}
                  </td>
                  <td className="px-4 py-4">
                    {product.category}
                  </td>
                  <td className="px-4 py-4 text-slate-500">
                    {product.sku}
                  </td>
                  <td className="px-4 py-4">
                    {product.unit}
                  </td>
                  <td className="px-4 py-4">
                    {product.stock}
                  </td>
                  <td className="px-4 py-4">
                    {product.minOrder}
                  </td>
                  <td className="px-4 py-4 font-bold text-blue-600">
                    {product.price} تومان
                  </td>

                  <td className="px-4 py-4">
                    <Badge
                      tone={
                        product.status === "فعال"
                          ? "green"
                          : product.status === "کم‌موجود"
                            ? "orange"
                            : "red"
                      }
                    >
                      {product.status}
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