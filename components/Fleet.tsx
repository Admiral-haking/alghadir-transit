"use client";
import { fleetItems } from "@/data/content";
import ImagePlaceholder from "./ImagePlaceholder";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { FaShieldAlt, FaWeightHanging, FaTruck } from "react-icons/fa";

/** بخش ناوگان — کارت‌های تصویری با hover بزرگ‌نمایی */
const Fleet: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);
  return (
    <section id="fleet" className="py-24 bg-white">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="inline-block bg-brand-100 text-brand-700 px-4 py-1.5 rounded-full text-sm font-bold mb-4">ناوگان حمل‌ونقل</span>
          <h2 className="text-4xl md:text-5xl font-black text-brand-800 mb-4">ناوگان مدرن و متنوع</h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">مجهز به ناوگان متنوع و به‌روز برای پاسخگویی به هر نوع بار و مسیر.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {fleetItems.map((item, idx) => (
            <div
              key={idx}
              className={`group relative overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 ${
                isVisible ? "animate-fade-in" : "opacity-0"
              }`}
              style={{ animationDelay: `${idx * 0.15}s`, animationFillMode: "forwards" }}
            >
              <div className="relative h-80 overflow-hidden">
                <ImagePlaceholder src={item.img} alt={item.name} className="w-full h-full group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-900/95 via-brand-900/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-accent-300 transition-colors">{item.name}</h3>
                  <p className="text-blue-100 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">{item.desc}</p>
                </div>
                <div className="absolute top-4 right-4 w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <FaTruck className="text-lg" />
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* بج‌های اعتماد */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: FaShieldAlt, title: "بیمه کامل", desc: "همه محموله‌ها تحت پوشش بیمه CMR" },
            { icon: FaWeightHanging, title: "ظرفیت بالا", desc: "از ۱۰ تن تا ۲۲ تن بارگیری" },
            { icon: FaTruck, title: "ردیابی GPS", desc: "رهگیری لحظه‌ای آنلاین محموله" },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl hover:bg-brand-50 transition-all group cursor-default">
              <div className="w-12 h-12 bg-brand-100 rounded-xl flex items-center justify-center text-brand-700 text-xl group-hover:bg-brand-700 group-hover:text-white transition-all">
                <item.icon />
              </div>
              <div>
                <h4 className="font-bold text-brand-900">{item.title}</h4>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Fleet;