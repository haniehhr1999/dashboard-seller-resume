"use client";

interface ProvinceSelectProps {
  value: string;
  onChange: (value: string) => void;
}

export const provinces = [
  "آذربایجان شرقی",
  "آذربایجان غربی",
  "اردبیل",
  "اصفهان",
  "البرز",
  "ایلام",
  "بوشهر",
  "تهران",
  "چهارمحال و بختیاری",
  "خراسان جنوبی",
  "خراسان رضوی",
  "خراسان شمالی",
  "خوزستان",
  "زنجان",
  "سمنان",
  "سیستان و بلوچستان",
  "فارس",
  "قزوین",
  "قم",
  "کردستان",
  "کرمان",
  "کرمانشاه",
  "کهگیلویه و بویراحمد",
  "گلستان",
  "گیلان",
  "لرستان",
  "مازندران",
  "مرکزی",
  "هرمزگان",
  "همدان",
  "یزد",
];

const ProvinceSelect = ({ value, onChange }: ProvinceSelectProps) => {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        استان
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
          transition
          focus:border-blue-500
          focus:ring-4
          focus:ring-blue-500/10
        "
      >
        <option value="">همه استان‌ها</option>

        {provinces.map((province) => (
          <option key={province} value={province}>
            {province}
          </option>
        ))}
      </select>
    </div>
  );
};

export default ProvinceSelect;