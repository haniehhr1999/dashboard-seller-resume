"use client";

import {
  Bell,
  ChevronDown,
  Menu,
  MessageSquare,
  Search,
} from "lucide-react";

interface HeaderProps {
  onMenuClick?: () => void;
}

export default function Header({
  onMenuClick,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-[88px] items-center gap-4 border-b border-slate-200/70 bg-white/90 px-4 backdrop-blur-xl md:px-7">
      <button
        onClick={onMenuClick}
        className="flex h-10 w-10 items-center justify-center rounded-xl hover:bg-slate-100 xl:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="hidden flex-1 justify-center lg:flex">
        <div className="flex h-12 w-full max-w-[650px] items-center rounded-xl border border-slate-200 bg-white px-4 shadow-sm focus-within:border-blue-400">
          <Search className="ml-3 h-5 w-5 text-slate-400" />

          <input
            placeholder="جستجو در محصولات، آگهی‌ها، مشتریان و ..."
            className="h-full flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
          />
        </div>
      </div>

      <div className="mr-auto flex items-center gap-3">
        <button className="hidden h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 md:flex">
          <MessageSquare className="h-5 w-5" />
        </button>

        <button className="relative flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100">
          <Bell className="h-5 w-5" />

          <span className="absolute -left-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] text-white ring-2 ring-white">
            ۳
          </span>
        </button>

        <div className="hidden h-8 w-px bg-slate-200 sm:block" />

        <button className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
            ع م
          </div>

          <div className="hidden text-right sm:block">
            <p className="text-sm font-bold">
              علی محمدی
            </p>

            <p className="text-xs text-slate-400">
              فروشنده عمده
            </p>
          </div>

          <ChevronDown className="hidden h-4 w-4 text-slate-400 sm:block" />
        </button>
      </div>
    </header>
  );
}