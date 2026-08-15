"use client";

interface SortDropdownProps {
  value: string;
  onChange: (value: string) => void;
}

const SortDropdown = ({
  value,
  onChange,
}: SortDropdownProps) => {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="
        h-11
        rounded-xl
        border
        border-slate-200
        bg-white
        px-4
        text-sm
        text-slate-700
        outline-none
        focus:border-blue-500
        focus:ring-4
        focus:ring-blue-500/10
      "
    >
      <option value="newest">جدیدترین</option>
      <option value="oldest">قدیمی‌ترین</option>
      <option value="price-low">کمترین قیمت</option>
      <option value="price-high">بیشترین قیمت</option>
    </select>
  );
};

export default SortDropdown;