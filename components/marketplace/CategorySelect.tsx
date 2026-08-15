"use client";

interface CategorySelectProps {
  value: string;
  onChange: (value: string) => void;
}

export const categories = [
  "فلزات و فولاد",
  "مواد غذایی",
  "کشاورزی",
  "پتروشیمی",
  "پلاستیک و پلیمر",
  "مصالح ساختمانی",
  "لوازم صنعتی",
  "نساجی و پوشاک",
  "بسته بندی",
  "لوازم الکترونیکی",
];

const CategorySelect = ({
  value,
  onChange,
}: CategorySelectProps) => {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        دسته‌بندی
      </label>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="
          h-11
          w-full
          rounded-xl
          border
          border-slate-200
          bg-white
          px-3
          text-sm
          text-slate-700
          outline-none
          focus:border-blue-500
          focus:ring-4
          focus:ring-blue-500/10
        "
      >
        <option value="">همه دسته‌بندی‌ها</option>

        {categories.map((category) => (
          <option key={category}>{category}</option>
        ))}
      </select>
    </div>
  );
};

export default CategorySelect;