import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "پخش کالا پیشرو",
  description: "سامانه مدیریت فروش عمده",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body
        className={`${vazirmatn.className} bg-[#f7f9fc] text-slate-900 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}