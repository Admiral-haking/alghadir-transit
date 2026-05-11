"use client";
import { useState } from "react";
import {
  FaClipboardList, FaHandshake, FaTruckMoving, FaCheckCircle,
  FaArrowDown, FaClock, FaChevronDown, FaChevronUp, FaFileAlt,
  FaMapMarkerAlt, FaFileContract
} from "react-icons/fa";
import { processSteps } from "@/data/content";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import type { ProcessStep } from "@/types/content";

/* ─── نگاشت آیکون‌ها ─── */
const iconMap: Record<string, React.ReactNode> = {
  FaClipboardList: <FaClipboardList />,
  FaHandshake: <FaHandshake />,
  FaTruckMoving: <FaTruckMoving />,
  FaCheckCircle: <FaCheckCircle />,
  FaMapMarkerAlt: <FaMapMarkerAlt />,
  FaFileContract: <FaFileContract />,
};

/* ─── رنگ‌بندی هر مرحله ─── */
const stepColors = [
  { from: "from-blue-500", to: "to-blue-600", light: "bg-blue-50", border: "border-blue-200", text: "text-blue-700", badge: "bg-blue-100 text-blue-700" },
  { from: "from-amber-500", to: "to-orange-600", light: "bg-amber-50", border: "border-amber-200", text: "text-amber-700", badge: "bg-amber-100 text-amber-700" },
  { from: "from-emerald-500", to: "to-green-600", light: "bg-emerald-50", border: "border-emerald-200", text: "text-emerald-700", badge: "bg-emerald-100 text-emerald-700" },
  { from: "from-violet-500", to: "to-purple-600", light: "bg-violet-50", border: "border-violet-200", text: "text-violet-700", badge: "bg-violet-100 text-violet-700" },
  { from: "from-rose-500", to: "to-pink-600", light: "bg-rose-50", border: "border-rose-200", text: "text-rose-700", badge: "bg-rose-100 text-rose-700" },
  { from: "from-cyan-500", to: "to-teal-600", light: "bg-cyan-50", border: "border-cyan-200", text: "text-cyan-700", badge: "bg-cyan-100 text-cyan-700" },
];

/* ─── کامپوننت اصلی ─── */
const Process: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);
  const [activeStep, setActiveStep] = useState<number>(0);

  const toggleExpand = (idx: number) => {
    setExpandedIdx(expandedIdx === idx ? null : idx);
  };

  return (
    <section id="process" className="relative py-28 bg-gradient-to-b from-white to-gray-50 overflow-hidden" dir="rtl">
      {/* المان‌های تزئینی */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-20 w-80 h-80 bg-brand-100/40 rounded-full blur-3xl" />
        <div className="absolute bottom-40 left-20 w-96 h-96 bg-accent-100/30 rounded-full blur-3xl" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-full bg-gradient-to-b from-brand-50/30 via-transparent to-brand-50/20 rounded-full blur-3xl" />
      </div>

      <div ref={ref} className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* ─── هدر ─── */}
        <div className={`text-center mb-20 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="inline-flex items-center gap-2 bg-brand-100/80 backdrop-blur-sm text-brand-700 px-5 py-2 rounded-full text-sm font-bold mb-5 border border-brand-200/50">
            <span className="w-2 h-2 bg-brand-500 rounded-full animate-ping-soft" />
            مراحل کاری
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-brand-900 mb-4 leading-tight">
            فرآیند حمل بار در <span className="text-gradient-gold">۶ گام</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            از مشاوره رایگان تا تحویل درب مقصد — مسیر حرفه‌ای حمل کالای شما
          </p>
        </div>

        {/* ─── نوار پیشرفت (دسکتاپ) ─── */}
        <div className={`hidden md:flex items-center justify-between mb-16 px-4 ${isVisible ? "animate-fade-in" : "opacity-0"}`}
             style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}>
          {processSteps.map((step, idx) => {
            const colors = stepColors[idx];
            const isActive = idx <= activeStep;
            return (
              <button
                key={idx}
                onClick={() => setActiveStep(idx)}
                className="flex flex-col items-center gap-2 group cursor-pointer"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold transition-all duration-300 
                  ${isActive ? `bg-gradient-to-br ${colors.from} ${colors.to} text-white shadow-lg scale-110` 
                             : "bg-gray-100 text-gray-400 hover:bg-gray-200"}`}>
                  {idx + 1}
                </div>
                <span className={`text-xs font-medium transition-colors duration-300 ${isActive ? "text-brand-700" : "text-gray-400"}`}>
                  {step.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* ─── تایم‌لاین ─── */}
        <div className="relative">
          {/* خط عمودی */}
          <div className="absolute right-[38px] md:right-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-200 via-brand-400 to-brand-200 rounded-full md:translate-x-0.5" />

          <div className="space-y-12 md:space-y-16">
            {processSteps.map((step, idx) => {
              const colors = stepColors[idx];
              const isEven = idx % 2 === 0;
              const isLast = idx === processSteps.length - 1;
              const isExpanded = expandedIdx === idx;

              return (
                <div
                  key={idx}
                  className={`relative flex flex-col md:flex-row items-start gap-6 md:gap-12 
                    ${isEven ? "md:flex-row" : "md:flex-row-reverse"}
                    ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                  style={{ transition: "all 0.6s ease-out", transitionDelay: `${idx * 0.2}s` }}
                >
                  {/* ─── کارت اصلی ─── */}
                  <div className={`flex-1 w-full bg-white/90 backdrop-blur-sm rounded-3xl p-6 md:p-8 shadow-lg hover:shadow-xl 
                    transition-all duration-500 border border-gray-100/80 
                    ${isExpanded ? `border-${colors.border.split("-")[1]}-300 shadow-xl` : ""}
                    ${isEven ? "md:text-left md:pr-16" : "md:text-right md:pl-16"}`}>
                    
                    {/* هدر کارت */}
                    <div className="flex items-start gap-4 mb-4">
                      {/* آیکون */}
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${colors.from} ${colors.to} flex items-center justify-center text-white text-2xl shadow-lg shrink-0 transition-transform duration-500 hover:scale-110`}>
                        {iconMap[step.icon]}
                      </div>

                      <div className="flex-1 min-w-0">
                        {/* عنوان و شماره */}
                        <div className="flex items-center gap-3 flex-wrap mb-1">
                          <span className={`inline-flex items-center justify-center w-7 h-7 rounded-lg bg-gradient-to-br ${colors.from} ${colors.to} text-white text-xs font-bold`}>
                            {idx + 1}
                          </span>
                          <h3 className="text-xl font-bold text-brand-900">
                            {step.title}
                          </h3>
                          {/* نشان زمان */}
                          <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full ${colors.badge}`}>
                            <FaClock className="text-[10px]" />
                            {step.time}
                          </span>
                        </div>
                        {/* توضیح کوتاه */}
                        <p className="text-gray-600 leading-relaxed text-sm mt-2">
                          {step.desc}
                        </p>
                      </div>

                      {/* دکمه گسترش */}
                      <button
                        onClick={() => toggleExpand(idx)}
                        className={`shrink-0 w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 
                          ${isExpanded 
                            ? `bg-gradient-to-br ${colors.from} ${colors.to} text-white shadow-md` 
                            : "bg-gray-100 text-gray-400 hover:bg-gray-200"}`}
                        aria-label={isExpanded ? "بستن جزئیات" : "نمایش جزئیات"}
                      >
                        {isExpanded ? <FaChevronUp className="text-xs" /> : <FaChevronDown className="text-xs" />}
                      </button>
                    </div>

                    {/* ─── جزئیات گسترش‌یافته ─── */}
                    <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isExpanded ? "max-h-[800px] opacity-100 mt-4" : "max-h-0 opacity-0"}`}>
                      <div className={`border-t pt-5 space-y-6 ${colors.border.split("-")[0] === "border" ? `border-${colors.border.split("-")[1]}-100` : "border-gray-100"}`}>
                        
                        {/* جزئیات مرحله */}
                        <div>
                          <h4 className={`text-sm font-bold ${colors.text} mb-3 flex items-center gap-2`}>
                            <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${colors.from} ${colors.to}`} />
                            جزئیات مرحله
                          </h4>
                          <ul className="space-y-2">
                            {step.details.map((detail, i) => (
                              <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                                <span className={`w-5 h-5 rounded-full ${colors.light} flex items-center justify-center shrink-0 mt-0.5`}>
                                  <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${colors.from} ${colors.to}`} />
                                </span>
                                {detail}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* مدارک مورد نیاز */}
                        <div>
                          <h4 className={`text-sm font-bold ${colors.text} mb-3 flex items-center gap-2`}>
                            <FaFileAlt className="text-xs" />
                            مدارک مورد نیاز
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {step.documents.map((doc, i) => (
                              <span key={i} className={`inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg ${colors.light} ${colors.text} font-medium border ${colors.border}`}>
                                <span className="w-1 h-1 rounded-full bg-current" />
                                {doc}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ─── نقطه روی تایم‌لاین ─── */}
                  <div className="absolute right-[29px] md:right-1/2 md:translate-x-1/2 top-6 z-10">
                    <div className={`w-[18px] h-[18px] rounded-full bg-gradient-to-br ${colors.from} ${colors.to} shadow-lg ring-4 ring-white transition-all duration-500 hover:scale-125`}>
                      <div className="absolute inset-0 rounded-full bg-white/20 animate-ping-soft" />
                    </div>
                  </div>

                  {/* ─── فلش پایین ─── */}
                  {!isLast && (
                    <div className="hidden md:flex absolute -bottom-10 left-1/2 -translate-x-1/2 text-brand-300">
                      <FaArrowDown className="text-xl animate-bounce" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* ─── پایان‌بندی ─── */}
          <div className="flex justify-center mt-12">
            <div className="inline-flex items-center gap-3 bg-gradient-to-l from-green-500 to-emerald-600 text-white px-6 py-3 rounded-full shadow-lg font-bold text-sm hover:shadow-xl transition-shadow">
              <FaCheckCircle className="text-lg" />
              تحویل درب مقصد در عراق
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
