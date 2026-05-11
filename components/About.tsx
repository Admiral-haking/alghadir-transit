"use client";
import { FaCheckCircle, FaAward, FaUsers, FaFlag, FaTruck, FaStar } from "react-icons/fa";
import { aboutFeatures, siteConfig } from "@/data/content";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

/** بخش درباره ما — با تصویر، هاله‌های رنگی و کارت‌های آماری مدرن */
const About: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section id="about" className="relative py-28 bg-white overflow-hidden">
      {/* المان‌های تزئینی */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-50/60 rounded-full blur-3xl -translate-y-1/4 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent-50/40 rounded-full blur-3xl translate-y-1/4 -translate-x-1/4" />
        {/* بلاب مورفینگ */}
        <div
          className="absolute top-1/3 left-[15%] w-[200px] h-[200px] bg-brand-100/30 rounded-full blur-2xl"
          style={{ animation: "morphBlob 10s ease-in-out infinite" }}
        />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-20">
          {/* ===== ستون تصویر ===== */}
          <div className={`lg:w-1/2 w-full transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
            <div className="relative group">
              {/* هاله پشت تصویر */}
              <div className="absolute -top-4 -right-4 w-full h-full bg-gradient-to-br from-brand-200 to-accent-200 rounded-3xl -z-10 group-hover:-top-6 group-hover:-right-6 transition-all duration-500" />
              
              {/* تصویر */}
              <div className="relative overflow-hidden rounded-3xl">
                <img
                  src="/images/about-truck.jpg"
                  alt="ناوگان الغدیر"
                  className="w-full object-cover aspect-[4/3] transition-transform duration-700 group-hover:scale-105"
                />
                {/* اوورلی شیشه‌ای پایین */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-brand-900/60 to-transparent h-1/3" />
              </div>

              {/* کارت‌های آماری شناور */}
              <div className="absolute -bottom-6 -left-4 md:-left-8 flex gap-4">
                <div className="bg-white/95 backdrop-blur-sm p-5 rounded-2xl shadow-2xl border border-white/50 hover:-translate-y-1 transition-all duration-300">
                  <p className="text-3xl md:text-4xl font-black text-brand-700">۲۰<span className="text-accent-500 text-xl">+</span></p>
                  <p className="text-xs font-bold text-gray-500">سال تجربه</p>
                </div>
                <div className="bg-white/95 backdrop-blur-sm p-5 rounded-2xl shadow-2xl border border-white/50 hover:-translate-y-1 transition-all duration-300">
                  <p className="text-3xl md:text-4xl font-black text-brand-700">۱۵k<span className="text-accent-500 text-xl">+</span></p>
                  <p className="text-xs font-bold text-gray-500">بار موفق</p>
                </div>
              </div>

              {/* آیکون شناور دور */}
              <div className="absolute top-4 right-4 w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
                <FaTruck className="text-xl" />
              </div>
            </div>
          </div>

          {/* ===== ستون متن ===== */}
          <div className={`lg:w-1/2 w-full transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
            {/* برچسب */}
            <div className="inline-flex items-center gap-2 bg-brand-100/80 backdrop-blur-sm text-brand-700 px-5 py-2 rounded-full text-sm font-bold mb-5 border border-brand-200/50">
              <FaAward className="text-accent-500" />
              <span>درباره {siteConfig.companyName}</span>
            </div>

            {/* عنوان */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-brand-900 mb-6 leading-tight">
              چرا{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-brand-700 via-brand-500 to-brand-600">
                {siteConfig.companyName}
              </span>{" "}
              انتخاب تاجران حرفه‌ای؟
            </h2>

            <p className="text-gray-600 leading-relaxed mb-8 text-lg">
              ما با تکیه بر تخصص، ناوگان پیشرفته و تیمی مجرب، زنجیره حمل‌ونقل شما را از مبدا ایران تا مقصد عراق به صورت درب‌به‌درب مدیریت می‌کنیم.
            </p>

            {/* ویژگی‌ها */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {aboutFeatures.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 bg-gradient-to-l from-gray-50 to-white p-3.5 rounded-xl hover:from-brand-50 hover:to-white transition-all duration-300 group border border-transparent hover:border-brand-100"
                  style={{
                    animation: isVisible ? `fadeIn 0.5s ease-out ${0.3 + idx * 0.05}s forwards` : "none",
                    opacity: isVisible ? 0 : 0,
                  }}
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                    <FaCheckCircle className="text-white text-sm" />
                  </div>
                  <span className="text-gray-700 text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>

            {/* کارت‌های آمار پایینی */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: FaUsers, label: "مشتریان فعال", value: "۱۲۰۰+", color: "from-blue-500 to-blue-600" },
                { icon: FaFlag, label: "مقصد اصلی", value: "عراق", color: "from-emerald-500 to-green-600" },
                { icon: FaStar, label: "رضایت مشتری", value: "۹۸٪", color: "from-amber-500 to-orange-600" },
              ].map((item, idx) => (
                <div key={idx} className="relative group">
                  <div className="text-center p-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <div className={`w-10 h-10 mx-auto mb-2 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center text-white text-lg shadow-md group-hover:scale-110 transition-transform`}>
                      <item.icon />
                    </div>
                    <p className="font-bold text-brand-900 text-sm">{item.value}</p>
                    <p className="text-gray-400 text-xs">{item.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;