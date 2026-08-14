import {
  Paperclip,
  Search,
  Send,
  Smile,
} from "lucide-react";

import PageHeader from "../../../../components/ui/PageHeader";
import Panel from "../../../../components/ui/Panel";
import { conversations } from "../../../../data/mock-data"


export default function MessagesPage() {
  return (
    <div className="mx-auto max-w-[1600px]">
      <PageHeader
        title="پیام‌ها"
        description="مرکز گفتگو با خریداران و مدیریت مذاکرات"
      />

      <div className="grid min-h-[700px] gap-4 xl:grid-cols-[320px_1fr_300px]">
        <Panel className="overflow-hidden">
          <div className="p-4">
            <div className="flex items-center rounded-xl border border-slate-200 px-3">
              <Search className="ml-2 h-4 w-4 text-slate-400" />
              <input
                className="h-11 flex-1 outline-none"
                placeholder="جستجو در پیام‌ها..."
              />
            </div>
          </div>

          <div className="border-t border-slate-100">
            {conversations.map((conversation) => (
              <button
                key={conversation.id}
                className="flex w-full items-start gap-3 border-b border-slate-100 p-4 text-right hover:bg-slate-50"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 font-bold text-blue-600">
                  {conversation.company[0]}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex justify-between">
                    <p className="font-bold">
                      {conversation.company}
                    </p>

                    <span className="text-[10px] text-slate-400">
                      {conversation.time}
                    </span>
                  </div>

                  <p className="mt-1 truncate text-xs text-slate-500">
                    {conversation.message}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </Panel>

        <Panel className="flex flex-col overflow-hidden">
          <div className="border-b border-slate-100 p-5">
            <h2 className="text-lg font-bold">
              فروشگاه پارسیان
            </h2>

            <p className="mt-1 text-xs text-emerald-600">
              ● آنلاین
            </p>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50/50 p-5">
            <div className="mr-auto max-w-[70%] rounded-2xl rounded-bl-sm bg-white p-4 shadow-sm">
              سلام وقت بخیر، درخواست خرید برنج طارم
              هاشمی رو بررسی کردین؟
            </div>

            <div className="ml-auto max-w-[70%] rounded-2xl rounded-br-sm bg-blue-600 p-4 text-white">
              سلام، بله موجودی و قیمت‌ها رو بررسی
              کردیم. جزئیات پیشنهاد خدمتتون ارسال
              میشه.
            </div>

            <div className="ml-auto max-w-[70%] rounded-2xl border border-blue-200 bg-blue-50 p-4">
              <p className="font-bold text-blue-700">
                پیشنهاد قیمت جدید
              </p>

              <p className="mt-2 text-sm">
                ۵۰ کیسه برنج طارم هاشمی
              </p>

              <p className="mt-1 text-sm font-bold">
                ۱۰۵,۰۰۰,۰۰۰ تومان
              </p>
            </div>

            <div className="mr-auto max-w-[70%] rounded-2xl bg-white p-4 shadow-sm">
              ممنون. اگر امکان داره بار امروز ارسال
              بشه.
            </div>
          </div>

          <div className="border-t border-slate-100 bg-white p-4">
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 p-2">
              <button>
                <Paperclip className="h-5 w-5 text-slate-400" />
              </button>

              <button>
                <Smile className="h-5 w-5 text-slate-400" />
              </button>

              <input
                className="h-10 flex-1 outline-none"
                placeholder="پیام خود را بنویسید..."
              />

              <button className="flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 text-sm text-white">
                <Send className="h-4 w-4" />
                ارسال
              </button>
            </div>
          </div>
        </Panel>

        <Panel className="p-5">
          <h3 className="font-bold">
            خلاصه درخواست
          </h3>

          <div className="mt-5 space-y-4 text-sm">
            <div>
              <p className="text-slate-400">
                محصول
              </p>
              <p className="mt-1 font-bold">
                برنج طارم هاشمی
              </p>
            </div>

            <div>
              <p className="text-slate-400">
                مقدار
              </p>
              <p className="mt-1 font-bold">
                ۵۰ کیسه
              </p>
            </div>

            <div>
              <p className="text-slate-400">
                مقصد
              </p>
              <p className="mt-1 font-bold">
                تهران
              </p>
            </div>

            <div>
              <p className="text-slate-400">
                قیمت پیشنهادی
              </p>
              <p className="mt-1 font-bold text-blue-600">
                ۱۰۵,۰۰۰,۰۰۰ تومان
              </p>
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
}