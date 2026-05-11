"use client";
import { useState, useEffect, useCallback } from "react";
import { testimonials } from "@/data/content";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { FaQuoteRight, FaStar, FaChevronRight, FaChevronLeft, FaCircle } from "react-icons/fa";

/** بخش نظرات با اسلایدر کاروسلی و کارت‌های شیشه‌ای */
const Testimonials: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const { ref, isVisible } = useScrollAnimation(0.1);

  const next = useCallback(() => setCurrent((p) => (p + 1) % testimonials.length), []);
  const prev = useCallback(() => setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length), []);

  useEffect(() => {
    if (!autoPlay) return;
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, [autoPlay, next]);

  const goTo = (i: number) => {
    setCurrent(i);
    setAutoPlay(false);
    setTimeout(() => setAutoPlay(true), 8000);
  };

  const visible = [];
  for (let i = 0; i < Math.min(3, testimonials.length); i++) {
    const idx = (current + i) % testimonials.length;
    visible.push({ ...testimonials[idx], globalIdx: idx });
  }

  return (
    <section id="testimonials" className="relative py-28 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      {/* المان‌های تزئینی */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-accent-100/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-brand-100/30 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-brand-50/40 to-accent-50/40 rounded-full blur-3xl" />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* هدر */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="inline-flex items-center gap-2 bg-brand-100/80 backdrop-blur-sm text-brand-700 px-5 py-2 rounded-full text-sm font-bold mb-5 border border-brand-200/50">
            <span className="w-2 h-2 bg-brand-500 rounded-full animate-ping-soft" />
            نظرات مشتریان
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-brand-900 mb-4 leading-tight">
            مشتریان ما چه <span className="text-gradient-gold">می‌گویند؟</span>
          </h2>
          <p className="text-gray-500 text-lg">نظرات واقعی از شرکای تجاری ما در ایران و عراق</p>
        </div>

        {/* کاروسل */}
        <div className="relative">
          {/* دکمه‌های نویگیشن */}
          <button
            onClick={prev}
            className="absolute -right-4 md:-right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/90 backdrop-blur-sm shadow-xl rounded-full flex items-center justify-center text-brand-700 hover:bg-brand-700 hover:text-white transition-all duration-300 border border-gray-100 hover:border-brand-700 hidden md:flex"
            aria-label="قبلی"
          >
            <FaChevronRight />
          </button>
          <button
            onClick={next}
            className="absolute -left-4 md:-left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/90 backdrop-blur-sm shadow-xl rounded-full flex items-center justify-center text-brand-700 hover:bg-brand-700 hover:text-white transition-all duration-300 border border-gray-100 hover:border-brand-700 hidden md:flex"
            aria-label="بعدی"
          >
            <FaChevronLeft />
          </button>

          {/* کارت‌ها */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {visible.map((t, idx) => {
              const isCenter = idx === 0;
              return (
                <div
                  key={`${t.globalIdx}-${idx}`}
                  className={`relative transition-all duration-500 ${
                    isCenter
                      ? "md:scale-105 md:shadow-2xl z-10"
                      : "md:opacity-60 md:scale-95"
                  } ${isVisible ? "animate-fade-in" : "opacity-0"}`}
                  style={{ animationDelay: `${idx * 0.15}s`, animationFillMode: "forwards" }}
                >
                  <div className={`relative bg-white/80 backdrop-blur-sm rounded-3xl p-8 border transition-all duration-500 h-full ${
                    isCenter
                      ? "border-brand-200 shadow-2xl"
                      : "border-gray-100 shadow-lg hover:shadow-xl"
                  }`}>
                    {/* آیکون نقل قول */}
                    <div className="absolute top-6 left-6">
                      <FaQuoteRight className={`text-5xl transition-colors ${
                        isCenter ? "text-brand-100" : "text-gray-100"
                      }`} />
                    </div>

                    {/* محتوای اصلی */}
                    <div className="flex items-center gap-4 mb-6 relative z-10">
                      <div className="relative">
                        <img
                          src={t.avatar}
                          alt={t.name}
                          className={`w-16 h-16 rounded-2xl object-cover border-2 transition-all ${
                            isCenter ? "border-brand-400" : "border-gray-200"
                          }`}
                        />
                        {isCenter && (
                          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-400 rounded-full border-2 border-white" />
                        )}
                      </div>
                      <div>
                        <div className="font-bold text-brand-900 text-lg">{t.name}</div>
                        <div className="text-sm text-gray-400">{t.role}</div>
                        <div className="flex gap-1 mt-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <FaStar
                              key={i}
                              className={`text-xs ${
                                i < t.rating ? "text-accent-400" : "text-gray-200"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* متن */}
                    <p className="text-gray-600 leading-relaxed italic relative z-10">
                      &ldquo;{t.text}&rdquo;
                    </p>

                    {/* خط گرادیانی پایین */}
                    <div className={`mt-6 h-1 rounded-full bg-gradient-to-l transition-all duration-500 ${
                      isCenter ? "from-brand-500 via-accent-400 to-brand-500" : "from-brand-200 to-brand-100"
                    }`} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* دات‌های نویگیشن */}
          <div className="flex items-center justify-center gap-3 mt-12">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goTo(idx)}
                className={`transition-all duration-500 rounded-full ${
                  idx === current
                    ? "w-10 h-3 bg-brand-700 shadow-md"
                    : "w-3 h-3 bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`برو به نظر ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;