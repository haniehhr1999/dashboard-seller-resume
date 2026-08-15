"use client";

import dynamic from "next/dynamic";

const ContactMap = dynamic(
  () => import("../../components/contact/ContactMap"),
  {
    ssr: false,

    loading: () => (
      <div className="flex h-full min-h-[460px] items-center justify-center bg-slate-100">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />

          <span className="text-sm text-slate-500">
            در حال بارگذاری نقشه...
          </span>
        </div>
      </div>
    ),
  },
);

export default function ContactMapLoader() {
  return <ContactMap />;
}