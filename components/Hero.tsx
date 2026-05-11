"use client";
import { useEffect, useState } from "react";
import { scrollToSection } from "@/lib/scroll";
import { siteConfig } from "@/data/content";
import { FaArrowDown, FaShieldAlt, FaClock, FaPercentage, FaTruck, FaGlobeAsia } from "react-icons/fa";

/** بخش هیرو با پارالاکس، بلاب‌های متحرک، ذرات شناور و افکت‌های بصری پیشرفته */
const Hero: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setMousePos({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight });
    };
    window.addEventListener("mousemove", handleMouse, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* تصویر پس‌زمینه با پارالاکس پیشرفته */}
      <div
        className="absolute inset-0 bg-[url('/images/hero-bg.jpg')] bg-cover bg-center bg-no-repeat scale-125"
        style={{
          transform: `translateY(${scrollY * 0.35}px) scale(1.15)`,
          filter: `brightness(${1 - scrollY * 0.0005})`,
        }}
      />
      
      {/* Overlay گرادیان چندلایه */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-900/90 via-brand-900/70 to-brand-950/95" />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-950/30 via-transparent to-brand-950/30" />
      
      {/* بلاب‌های متحرک (morphing blobs) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute w-[500px] h-[500px] bg-gradient-to-br from-accent-400/15 to-brand-400/10 rounded-full blur-3xl"
          style={{
            top: `${40 + (mousePos.y - 0.5) * 10}%`,
            left: `${35 + (mousePos.x - 0.5) * 10}%`,
            animation: "morphBlob 12s ease-in-out infinite, float-3 8s ease-in-out infinite",
          }}
        />
        <div
          className="absolute w-[350px] h-[350px] bg-gradient-to-br from-brand-400/10 to-accent-500/8 rounded-full blur-3xl"
          style={{
            top: `${60 + (mousePos.y - 0.5) * -8}%`,
            right: `${20 + (mousePos.x - 0.5) * -8}%`,
            animation: "morphBlob 15s ease-in-out 2s infinite, float-3 10s ease-in-out 1s infinite",
          }}
        />
        <div
          className="absolute w-[200px] h-[200px] bg-gradient-to-br from-blue-300/8 to-accent-300/5 rounded-full blur-3xl"
          style={{
            bottom: `${15 + (mousePos.y - 0.5) * 5}%`,
            left: `${25 + (mousePos.x - 0.5) * -5}%`,
            animation: "morphBlob 10s ease-in-out 4s infinite",
          }}
        />
      </div>

      {/* ذرات شناور (particles) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `float-3 ${5 + Math.random() * 8}s ease-in-out ${Math.random() * 5}s infinite`,
              width: `${1 + Math.random() * 3}px`,
              height: `${1 + Math.random() * 3}px`,
              opacity: 0.2 + Math.random() * 0.3,
            }}
          />
        ))}
      </div>

      {/* گرید پس‌زمینه */}
      <div className="absolute inset-0 bg-grid-white opacity-[0.03]" />

      {/* خطوط تزئینی */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-white/5 to-transparent" />
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-white/5 to-transparent" />
      </div>

      {/* محتوا */}
      <div className="relative z-10 text-center px-4 max-w-6xl">
        {/* برچسب با انیمیشن */}
        <div className="inline-flex items-center gap-2 bg-white/8 backdrop-blur-xl border border-white/15 px-5 py-2.5 rounded-full text-accent-300 text-sm font-bold mb-8 animate-fade-in hover:border-accent-400/30 transition-all duration-500">
          <FaGlobeAsia className="text-accent-400 animate-pulse-soft" />
          <span>حمل‌ونقل بین‌المللی ایران ↔ عراق</span>
          <span className="w-2 h-2 bg-green-400 rounded-full animate-ping-soft" />
        </div>

        {/* عنوان با انیمیشن */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black mb-8 leading-tight text-white">
          <span className="block animate-slide-up" style={{ animationDelay: "0.2s", animationFillMode: "both" }}>
            {siteConfig.slogan.split("،")[0]}
          </span>
          <span
            className="block text-transparent bg-clip-text bg-gradient-to-l from-accent-300 via-accent-400 to-accent-500 mt-3 text-shadow-glow animate-slide-up"
            style={{ animationDelay: "0.4s", animationFillMode: "both", backgroundSize: "200% 200%", animation: "gradientShift 4s ease-in-out infinite" }}
          >
            {siteConfig.slogan.split("،")[1] || "ایران به عراق"}
          </span>
        </h1>

        <p
          className="text-lg md:text-xl lg:text-2xl mb-12 max-w-3xl mx-auto text-blue-100/80 leading-relaxed animate-fade-in"
          style={{ animationDelay: "0.6s", animationFillMode: "both" }}
        >
          {siteConfig.description}
        </p>

        {/* دکمه‌های CTA */}
        <div
          className="flex flex-col sm:flex-row gap-5 justify-center items-center animate-slide-up"
          style={{ animationDelay: "0.8s", animationFillMode: "both" }}
        >
          <button
            onClick={() => scrollToSection("contact")}
            className="group relative bg-gradient-to-l from-accent-500 via-accent-400 to-accent-500 text-brand-900 font-bold py-4 px-10 rounded-full text-lg transition-all duration-500 shadow-2xl hover:shadow-accent-400/40 hover:-translate-y-1 cursor-pointer bg-[length:200%_100%] hover:bg-right"
            style={{ animation: "gradientShift 3s ease infinite" }}
          >
            <span className="relative z-10 flex items-center gap-2">
              <FaTruck className="group-hover:translate-x-1 transition-transform" />
              استعلام قیمت رایگان
            </span>
          </button>
          <button
            onClick={() => scrollToSection("services")}
            className="group border-2 border-white/25 hover:border-white/50 bg-white/5 hover:bg-white/10 text-white font-bold py-4 px-10 rounded-full text-lg backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl cursor-pointer"
          >
            <span className="flex items-center gap-2">
              مشاهده خدمات
              <span className="group-hover:translate-x-1 transition-transform">←</span>
            </span>
          </button>
        </div>

        {/* نشان‌های اعتماد با کارت شیشه‌ای */}
        <div
          className="mt-20 flex flex-wrap justify-center gap-4 max-w-2xl mx-auto animate-fade-in"
          style={{ animationDelay: "1s", animationFillMode: "both" }}
        >
          {[
            { icon: FaShieldAlt, text: "بیمه CMR", desc: "پوشش کامل" },
            { icon: FaClock, text: "تحویل سریع", desc: "۳ تا ۷ روز" },
            { icon: FaPercentage, text: "قیمت رقابتی", desc: "بدون هزینه پنهان" },
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl px-5 py-3 hover:bg-white/10 hover:border-white/20 transition-all duration-300 group"
            >
              <div className="w-10 h-10 bg-accent-400/20 rounded-xl flex items-center justify-center group-hover:bg-accent-400/30 transition-all">
                <item.icon className="text-accent-400 text-lg" />
              </div>
              <div className="text-right">
                <div className="text-white font-bold text-sm">{item.text}</div>
                <div className="text-blue-200/60 text-xs">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* نشانگر اسکرول */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <button
          onClick={() => scrollToSection("about")}
          className="text-white/40 hover:text-white/80 transition-colors cursor-pointer group"
          aria-label="اسکرول به پایین"
        >
          <div className="w-7 h-11 border-2 border-white/20 rounded-full flex justify-center pt-2 group-hover:border-white/40 transition-all">
            <div className="w-1.5 h-3 bg-white/60 rounded-full animate-ping-soft" />
          </div>
        </button>
      </div>
    </section>
  );
};

export default Hero;