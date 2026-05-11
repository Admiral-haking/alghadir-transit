"use client";
import { useState, useEffect, useMemo } from "react";
import dynamic from "next/dynamic";
import { coverageCities, iranCities } from "@/data/content";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import {
  FaMapMarkerAlt,
  FaGlobeAsia,
  FaTruck,
  FaCity,
  FaBorderAll,
  FaRoute,
  FaCircle,
} from "react-icons/fa";

// ============================================================
// 📦 Dynamic Import for Leaflet (CSR only)
// ============================================================
const MapContent = dynamic(() => import("@/components/MapContent"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[500px] lg:h-[600px] rounded-3xl bg-gradient-to-br from-brand-50 to-gray-100 flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-brand-200 border-t-brand-700 rounded-full animate-spin mx-auto mb-4" />
        <p className="text-brand-600 font-bold text-sm">بارگذاری نقشه...</p>
      </div>
    </div>
  ),
});

// ============================================================
// 🏠 کامپوننت اصلی بخش نقشه تحت پوشش
// ============================================================
const Coverage: React.FC = () => {
  const [hovered, setHovered] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>("all");
  const [showIranCities, setShowIranCities] = useState(true);
  const [showRoutes, setShowRoutes] = useState(true);
  const { ref, isVisible } = useScrollAnimation(0.1);

  // فیلتر شهرهای عراق بر اساس استان
  const filtered = useMemo(
    () =>
      filter === "all"
        ? coverageCities
        : coverageCities.filter((c) => c.province === filter),
    [filter]
  );

  const provinces = useMemo(
    () => Array.from(new Set(coverageCities.map((c) => c.province))),
    []
  );

  // نقاط مبدا و مقصد برای مسیرها
  const routeLines = useMemo(() => {
    if (!showRoutes) return [];
    const lines: Array<{ from: string; coords: Array<[number, number]>; id: string }> = [];
    // مسیر از هر شهر ایران به چند شهر اصلی عراق
    const iraqTargets = filtered.length > 0 ? filtered : coverageCities;
    for (const iranCity of iranCities) {
      for (const iraqCity of iraqTargets) {
        lines.push({
          id: `${iranCity.id}-${iraqCity.id}`,
          from: iranCity.id,
          coords: [
            [iranCity.lat, iranCity.lng],
            [
              (iranCity.lat + iraqCity.lat) / 2 + 1.5,
              (iranCity.lng + iraqCity.lng) / 2,
            ],
            [iraqCity.lat, iraqCity.lng],
          ],
        });
      }
    }
    return lines;
  }, [showRoutes, filtered]);

  // ============================================================
  // 🎨 Render
  // ============================================================
  return (
    <section
      id="coverage"
      className="py-24 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden"
    >
      {/* دکوریشن پس‌زمینه */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-brand-100/30 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent-100/20 rounded-full blur-3xl" />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* ========== HEADER ========== */}
        <div
          className={`text-center mb-12 transition-all duration-700 ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-flex items-center gap-2 bg-brand-100 text-brand-700 px-5 py-2 rounded-full text-sm font-bold mb-4 shadow-sm">
            <FaGlobeAsia className="text-brand-500" />
            پوشش جغرافیایی
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-brand-900 mb-4 leading-tight">
            مناطق تحت پوشش در{" "}
            <span className="text-gradient-gold">عراق</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-3xl mx-auto leading-relaxed">
            ما از تمامی گمرکات ایران به کلیه استان‌ها و شهرهای اصلی عراق خدمات
            حمل و نقل مستقیم ارائه می‌دهیم
          </p>
        </div>

        {/* ========== ROUTE INDICATOR ========== */}
        <div
          className={`flex flex-wrap justify-center items-center gap-3 mb-10 transition-all duration-500 delay-100 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="flex items-center gap-2 bg-gradient-to-l from-brand-600 to-brand-700 text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-lg">
            <FaTruck />
            <span>ایران</span>
          </div>
          <div className="flex items-center gap-1 text-gray-400">
            <FaRoute className="text-accent-500" />
            <span className="text-xs">مرزهای زمینی</span>
            <FaRoute className="text-accent-500 flip-rtl" />
          </div>
          <div className="flex items-center gap-2 bg-gradient-to-l from-green-600 to-emerald-700 text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-lg">
            <FaMapMarkerAlt />
            <span>سراسر عراق</span>
          </div>
        </div>

        {/* ========== MAP + LIST ========== */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* ===== نقشه ===== */}
          <div
            className={`flex-1 w-full lg:flex-[1.4] transition-all duration-700 delay-200 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-8"
            }`}
          >
            <div className="relative rounded-3xl shadow-2xl border border-gray-100 overflow-hidden bg-white">
              {/* کنترل‌های نقشه */}
              <div className="absolute top-4 left-4 z-[1000] flex gap-2">
                <button
                  onClick={() => setShowIranCities((v) => !v)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all shadow-lg backdrop-blur-sm ${
                    showIranCities
                      ? "bg-amber-500 text-white"
                      : "bg-white/80 text-gray-600 hover:bg-white"
                  }`}
                >
                  <FaCity className="inline ml-1" />
                  مبدا
                </button>
                <button
                  onClick={() => setShowRoutes((v) => !v)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all shadow-lg backdrop-blur-sm ${
                    showRoutes
                      ? "bg-brand-600 text-white"
                      : "bg-white/80 text-gray-600 hover:bg-white"
                  }`}
                >
                  <FaRoute className="inline ml-1" />
                  مسیرها
                </button>
              </div>

              {/* نقشه */}
              <MapContent
                filteredCities={filtered}
                hoveredCity={hovered}
                onHover={setHovered}
                showIran={showIranCities}
                showRoutes={showRoutes}
              />

              {/* legend */}
              <div className="absolute bottom-4 right-4 z-[1000] bg-white/90 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg border border-gray-100 text-xs">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="w-3 h-3 rounded-full bg-amber-500 border-2 border-amber-300" />
                  <span className="text-gray-700">شهرهای مبدا (ایران)</span>
                </div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="w-3 h-3 rounded-full bg-blue-600 border-2 border-blue-300" />
                  <span className="text-gray-700">شهرهای مقصد (عراق)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-6 h-0.5 bg-gradient-to-l from-amber-400 to-blue-500" />
                  <span className="text-gray-700">مسیرهای حمل</span>
                </div>
              </div>
            </div>
          </div>

          {/* ===== لیست شهرها ===== */}
          <div
            className={`w-full lg:w-[360px] shrink-0 transition-all duration-700 delay-300 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-8"
            }`}
          >
            {/* فیلتر استان‌ها */}
            <div className="flex flex-wrap gap-2 mb-5">
              <button
                onClick={() => setFilter("all")}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 ${
                  filter === "all"
                    ? "bg-brand-700 text-white shadow-lg scale-105"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                همه شهرها
              </button>
              {provinces.map(
                (p) =>
                  p && (
                    <button
                      key={p}
                      onClick={() => setFilter(p)}
                      className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 ${
                        filter === p
                          ? "bg-brand-700 text-white shadow-lg scale-105"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      {p}
                    </button>
                  )
              )}
            </div>

            {/* لیست شهرها */}
            <div className="space-y-3 max-h-[500px] overflow-y-auto scroll-smooth pl-1">
              {filtered.map((city) => (
                <div
                  key={city.id}
                  onMouseEnter={() => setHovered(city.id)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => setHovered(city.id)}
                  className={`flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all duration-300 border-2 ${
                    hovered === city.id
                      ? "bg-brand-700 text-white border-brand-800 shadow-xl scale-[1.02]"
                      : "bg-white text-gray-700 border-gray-100 hover:border-brand-300 hover:shadow-lg"
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center text-lg transition-all shrink-0 ${
                      hovered === city.id
                        ? "bg-accent-400 text-brand-900"
                        : "bg-brand-100 text-brand-600"
                    }`}
                  >
                    <FaMapMarkerAlt />
                  </div>
                  <div className="min-w-0">
                    <span className="font-bold block truncate">
                      {city.name}
                    </span>
                    {city.province && (
                      <span
                        className={`text-xs mt-0.5 block ${
                          hovered === city.id
                            ? "text-blue-200"
                            : "text-gray-400"
                        }`}
                      >
                        استان {city.province}
                      </span>
                    )}
                  </div>
                  {hovered === city.id && (
                    <span className="mr-auto text-accent-300 text-xs font-bold bg-white/20 px-2.5 py-1 rounded-full">
                      ✓ تحت پوشش
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* توضیحات پایانی */}
            <div className="mt-6 bg-gradient-to-l from-brand-50 to-blue-50 rounded-2xl p-5 border border-brand-100">
              <div className="flex items-center gap-3 text-brand-800">
                <FaTruck className="text-2xl text-brand-500" />
                <p className="text-sm leading-relaxed font-medium">
                  علاوه بر این شهرها، کلیه مسیرهای منتهی به سایر استان‌های عراق
                  نیز تحت پوشش خدمات ما هستند.
                </p>
              </div>
              <div className="flex items-center gap-4 mt-3 pt-3 border-t border-brand-100">
                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                  <FaCircle className="text-amber-500 text-[8px]" />
                  <span>{iranCities.length} مبدا</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                  <FaCircle className="text-blue-600 text-[8px]" />
                  <span>{coverageCities.length} مقصد</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                  <FaBorderAll />
                  <span>{provinces.length} استان</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Coverage;