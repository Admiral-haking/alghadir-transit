"use client";
import { useRef } from "react";
import { FaTruck, FaShip, FaWarehouse, FaShieldAlt, FaFileContract, FaUmbrella, FaArrowLeft } from "react-icons/fa";
import { services } from "@/data/content";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const iconMap: Record<string, React.ReactNode> = {
  FaTruck: <FaTruck />, FaShip: <FaShip />, FaWarehouse: <FaWarehouse />,
  FaShieldAlt: <FaShieldAlt />, FaFileContract: <FaFileContract />, FaUmbrella: <FaUmbrella />,
};

const colorMap: Record<number, string> = {
  0: "from-blue-500 to-blue-600",
  1: "from-amber-500 to-orange-600",
  2: "from-emerald-500 to-green-600",
  3: "from-purple-500 to-violet-600",
  4: "from-rose-500 to-pink-600",
  5: "from-cyan-500 to-teal-600",
};

/** بخش خدمات با کارت‌های glassmorphism و انیمیشن ۳ بعدی hover */
const Services: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section id="services" className="relative py-28 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      {/* المان‌های تزئینی پس‌زمینه */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-40 left-20 w-72 h-72 bg-brand-100/40 rounded-full blur-3xl" />
        <div className="absolute bottom-40 right-20 w-96 h-96 bg-accent-100/30 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-brand-50/50 to-transparent rounded-full blur-3xl" />
        {/* خطوط هندسی */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.02]" viewBox="0 0 1000 1000" preserveAspectRatio="none">
          <defs>
            <pattern id="grid-serv" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-serv)" />
        </svg>
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* هدر */}
        <div className={`text-center mb-20 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="inline-flex items-center gap-2 bg-brand-100/80 backdrop-blur-sm text-brand-700 px-5 py-2 rounded-full text-sm font-bold mb-5 border border-brand-200/50">
            <span className="w-2 h-2 bg-brand-500 rounded-full animate-ping-soft" />
            خدمات تخصصی
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-brand-900 mb-4 leading-tight">
            خدمات جامع <span className="text-gradient-gold">حمل‌ونقل</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
            از ثبت سفارش تا تحویل درب مقصد، تمامی مراحل تحت پوشش خدمات حرفه‌ای الغدیر است.
          </p>
        </div>

        {/* گرید کارت‌ها */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => {
            const colorClass = colorMap[i] || colorMap[0];
            return (
              <div
                key={i}
                className="group relative perspective-1000"
                style={{
                  animation: isVisible ? `slideUp 0.6s ease-out ${i * 0.12}s forwards` : "none",
                  opacity: isVisible ? 0 : 0,
                }}
              >
                {/* کارت اصلی */}
                <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100/80 hover:border-transparent overflow-hidden h-full flex flex-col">
                  
                  {/* هاله hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${colorClass} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-3xl`} />
                  
                  {/* خط بالای کارت در hover */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${colorClass} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-t-3xl origin-right`} />

                  {/* شماره */}
                  <div className="absolute top-5 left-5 w-8 h-8 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center text-xs font-bold group-hover:bg-brand-700 group-hover:text-white transition-all duration-500">
                    {i + 1}
                  </div>

                  {/* آیکون */}
                  <div className="relative mb-7 mt-2">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl transition-all duration-500 shadow-md bg-gradient-to-br ${colorClass} text-white group-hover:shadow-xl group-hover:scale-110`}>
                      {iconMap[s.icon]}
                    </div>
                    {/* حلقه پالس */}
                    <div className={`absolute -top-1 -right-1 w-18 h-18 rounded-2xl bg-gradient-to-br ${colorClass} opacity-20 blur-xl group-hover:opacity-30 transition-opacity -z-10`} />
                  </div>

                  {/* محتوا */}
                  <h3 className="text-xl font-bold text-brand-900 mb-3 group-hover:text-brand-700 transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm flex-1">
                    {s.desc}
                  </p>

                  {/* لینک بیشتر */}
                  <div className="mt-6 pt-4 border-t border-gray-100 flex items-center gap-2 text-brand-500 text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                    <span>بیشتر بدانید</span>
                    <FaArrowLeft className="text-xs group-hover:-translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;