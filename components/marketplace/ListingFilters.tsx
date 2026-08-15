"use client";

import ListingSearch from "./ListingSearch";
import ProvinceSelect from "./ProvinceSelect";
import CitySelect from "./CitySelect";
import CategorySelect from "./CategorySelect";
import ProductSelect from "./ProductSelect";

import { FiFilter, FiRefreshCcw } from "react-icons/fi";

export interface ListingFilterState {
  search: string;
  province: string;
  city: string;
  category: string;
  product: string;
}

interface ListingFiltersProps {
  filters: ListingFilterState;
  onChange: (filters: ListingFilterState) => void;
}

const ListingFilters = ({
  filters,
  onChange,
}: ListingFiltersProps) => {
  const updateFilter = (
    key: keyof ListingFilterState,
    value: string,
  ) => {
    const newFilters = {
      ...filters,
      [key]: value,
    };

    if (key === "province") {
      newFilters.city = "";
    }

    if (key === "category") {
      newFilters.product = "";
    }

    onChange(newFilters);
  };

  const resetFilters = () => {
    onChange({
      search: "",
      province: "",
      city: "",
      category: "",
      product: "",
    });
  };

  return (
    <aside
      className="
        rounded-2xl
        border
        border-slate-200
        bg-white
        p-5
        shadow-sm
      "
    >
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
            <FiFilter size={18} />
          </div>

          <h2 className="font-bold text-slate-800">
            فیلتر آگهی‌ها
          </h2>
        </div>

        <button
          type="button"
          onClick={resetFilters}
          className="
            flex
            items-center
            gap-1.5
            text-xs
            text-slate-500
            transition
            hover:text-red-500
          "
        >
          <FiRefreshCcw size={14} />
          حذف فیلترها
        </button>
      </div>

      <div className="space-y-5">
        <ListingSearch
          value={filters.search}
          onChange={(value) =>
            updateFilter("search", value)
          }
        />

        <CategorySelect
          value={filters.category}
          onChange={(value) =>
            updateFilter("category", value)
          }
        />

        <ProductSelect
          category={filters.category}
          value={filters.product}
          onChange={(value) =>
            updateFilter("product", value)
          }
        />

        <ProvinceSelect
          value={filters.province}
          onChange={(value) =>
            updateFilter("province", value)
          }
        />

        <CitySelect
          province={filters.province}
          value={filters.city}
          onChange={(value) =>
            updateFilter("city", value)
          }
        />
      </div>
    </aside>
  );
};

export default ListingFilters;