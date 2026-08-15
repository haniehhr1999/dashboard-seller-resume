"use client";

import {
  CircleMarker,
  MapContainer,
  Popup,
  TileLayer,
} from "react-leaflet";

import {
  Building2,
  MapPin,
} from "lucide-react";

const OFFICE_POSITION: [number, number] = [
  35.6892,
  51.389,
];

export default function ContactMap() {
  return (
    <div className="relative h-full min-h-[460px] w-full">
      <MapContainer
        center={OFFICE_POSITION}
        zoom={14}
        scrollWheelZoom
        className="h-full min-h-[460px] w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <CircleMarker
          center={OFFICE_POSITION}
          radius={12}
          pathOptions={{
            color: "#ffffff",
            weight: 4,
            fillColor: "#2563eb",
            fillOpacity: 1,
          }}
        >
          <Popup>
            <div
              dir="rtl"
              className="min-w-[220px] py-1 text-right"
            >
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50">
                  <Building2 className="h-4 w-4 text-blue-600" />
                </div>

                <div>
                  <p className="font-bold text-slate-900">
                    بازار عمده
                  </p>

                  <p className="text-xs text-slate-500">
                    دفتر مرکزی
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-start gap-2 text-xs leading-6 text-slate-600">
                <MapPin className="mt-1 h-3.5 w-3.5 shrink-0 text-blue-600" />

                تهران، آدرس دفتر شما
              </div>
            </div>
          </Popup>
        </CircleMarker>
      </MapContainer>

      {/* Floating badge */}

      <div className="pointer-events-none absolute right-4 top-4 z-[500] hidden rounded-xl border border-white/50 bg-white/95 px-4 py-3 shadow-lg backdrop-blur md:block">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50">
            <MapPin className="h-4 w-4 text-blue-600" />
          </div>

          <div>
            <p className="text-xs font-bold text-slate-800">
              موقعیت دفتر مرکزی
            </p>

            <p className="mt-1 text-[10px] text-slate-400">
              برای مشاهده جزئیات روی نشانگر کلیک کنید
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}