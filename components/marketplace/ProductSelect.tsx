"use client";

interface ProductSelectProps {
  category: string;
  value: string;
  onChange: (value: string) => void;
}

const productsByCategory: Record<string, string[]> = {
  "فلزات و فولاد": [
    "میلگرد",
    "تیرآهن",
    "ورق فولادی",
    "نبشی",
    "ناودانی",
    "شمش فولادی",
  ],

  "مواد غذایی": [
    "برنج",
    "روغن",
    "شکر",
    "چای",
    "حبوبات",
    "خشکبار",
  ],

  کشاورزی: [
    "گندم",
    "جو",
    "ذرت",
    "سیب زمینی",
    "پیاز",
    "زعفران",
  ],

  پتروشیمی: [
    "پلی اتیلن",
    "پلی پروپیلن",
    "قیر",
    "اوره",
    "متانول",
  ],

  "پلاستیک و پلیمر": [
    "گرانول",
    "مستربچ",
    "نایلون",
    "مواد اولیه پلاستیک",
  ],

  "مصالح ساختمانی": [
    "سیمان",
    "گچ",
    "آجر",
    "سنگ",
    "کاشی",
    "سرامیک",
  ],

  "لوازم صنعتی": [
    "الکتروموتور",
    "پمپ",
    "کمپرسور",
    "یاتاقان",
    "گیربکس",
  ],

  "نساجی و پوشاک": [
    "پارچه",
    "نخ",
    "الیاف",
    "پوشاک عمده",
  ],

  "بسته بندی": [
    "کارتن",
    "نایلون",
    "ظروف پلاستیکی",
    "جعبه",
  ],

  "لوازم الکترونیکی": [
    "قطعات الکترونیکی",
    "کابل",
    "آداپتور",
    "باتری",
  ],
};

const ProductSelect = ({
  category,
  value,
  onChange,
}: ProductSelectProps) => {
  const products = productsByCategory[category] || [];

  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        محصول
      </label>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={!category}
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
          disabled:cursor-not-allowed
          disabled:bg-slate-100
          disabled:text-slate-400
          focus:border-blue-500
          focus:ring-4
          focus:ring-blue-500/10
        "
      >
        <option value="">
          {category
            ? "همه محصولات"
            : "ابتدا دسته‌بندی را انتخاب کنید"}
        </option>

        {products.map((product) => (
          <option key={product}>{product}</option>
        ))}
      </select>
    </div>
  );
};

export default ProductSelect;