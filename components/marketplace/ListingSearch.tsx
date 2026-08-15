"use client";

import { FiSearch, FiX } from "react-icons/fi";

interface ListingSearchProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const ListingSearch = ({
  value,
  onChange,
  placeholder = "جستجوی محصول یا کالا...",
}: ListingSearchProps) => {
  return (
    <div className="relative w-full">
      <FiSearch
        size={20}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
      />

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="
          h-12
          w-full
          rounded-xl
          border
          border-slate-200
          bg-white
          pr-12
          pl-11
          text-sm
          text-slate-800
          outline-none
          transition
          placeholder:text-slate-400
          focus:border-blue-500
          focus:ring-4
          focus:ring-blue-500/10
        "
      />

      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          className="
            absolute
            left-4
            top-1/2
            -translate-y-1/2
            text-slate-400
            transition
            hover:text-slate-700
          "
        >
          <FiX size={18} />
        </button>
      )}
    </div>
  );
};

export default ListingSearch;