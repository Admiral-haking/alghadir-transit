"use client";
import { siteConfig, navLinks } from "@/data/content";
import {
  FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock,
  FaInstagram, FaTelegram, FaLinkedin, FaWhatsapp,
} from "react-icons/fa";
import { scrollToSection } from "@/lib/scroll";
import Link from "next/link";

const socialIcons: Record<string, React.ReactNode> = {
  FaInstagram: <FaInstagram />, FaTelegram: <FaTelegram />,
  FaLinkedin: <FaLinkedin />, FaWhatsapp: <FaWhatsapp />,
};

/** فوتر کامل با لینک‌های سریع، اطلاعات تماس، شبکه‌های اجتماعی */
const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-b from-brand-950 to-[#060f1e] text-white relative overflow-hidden">
      {/* نوار طلایی بالا */}
      <div className="h-1 bg-gradient-to-l from-accent-400 via-brand-400 to-accent-400" />
      
      {/* پس‌زمینه گرید */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-grid-white" />
      </div>
      
      {/* اشکال تزئینی */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-accent-400/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-20 w-48 h-48 bg-brand-400/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-8">
        {/* ردیف اصلی */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* ← ستون ۱: درباره شرکت */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-accent-400 to-accent-500 rounded-2xl flex items-center justify-center text-brand-900 font-black text-xl shadow-lg flex-shrink-0">
                غ
              </div>
              <div>
                <span className="text-2xl font-black block">{siteConfig.companyName}</span>
                <span className="text-blue-300 text-xs">شرکت حمل‌ونقل بین‌المللی</span>
              </div>
            </div>
            <p className="text-blue-200/80 text-sm leading-relaxed">
              {siteConfig.fullName}؛ همراه مطمئن شما در حمل‌ونقل زمینی و ترانزیت کالا بین ایران و عراق. با دو دهه تجربه درخشان در خدمت تجار و بازرگانان.
            </p>
            {/* شبکه‌های اجتماعی */}
            <div className="flex gap-2 pt-2">
              {siteConfig.socialLinks.map((s, i) => (
                <a
                  key={i}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/5 hover:bg-accent-400 hover:text-brand-900 rounded-xl flex items-center justify-center text-blue-300 transition-all duration-300 hover:scale-110 hover:shadow-lg"
                  aria-label={s.name}
                >
                  {socialIcons[s.icon] || <span>{s.name[0]}</span>}
                </a>
              ))}
            </div>
          </div>

          {/* ← ستون ۲: دسترسی سریع */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative">
              دسترسی سریع
              <span className="block w-8 h-1 bg-accent-400 rounded-full mt-2" />
            </h3>
            <ul className="space-y-3">
              {navLinks.map((item) => (
                <li key={item.id}>
                  <span
                    onClick={() => scrollToSection(item.id)}
                    className="text-blue-200/80 hover:text-white transition-all cursor-pointer flex items-center gap-2 group text-sm"
                  >
                    <span className="w-1.5 h-1.5 bg-brand-600 rounded-full group-hover:bg-accent-400 transition-colors" />
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* ← ستون ۳: اطلاعات تماس */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative">
              اطلاعات تماس
              <span className="block w-8 h-1 bg-accent-400 rounded-full mt-2" />
            </h3>
            <div className="space-y-4">
              {[
                { icon: FaPhone, val: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/[^0-9+]/g, '')}` },
                { icon: FaEnvelope, val: siteConfig.email, href: `mailto:${siteConfig.email}` },
                { icon: FaMapMarkerAlt, val: siteConfig.address },
                { icon: FaClock, val: siteConfig.workingHours },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-blue-200/80 text-sm group hover:text-white transition-colors">
                  <item.icon className="text-accent-400 group-hover:scale-110 transition-transform flex-shrink-0" />
                  {item.href ? (
                    <a href={item.href} className="hover:text-accent-300 transition-colors">{item.val}</a>
                  ) : (
                    <span>{item.val}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* ← ستون ۴: مشاوره رایگان */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative">
              مشاوره رایگان
              <span className="block w-8 h-1 bg-accent-400 rounded-full mt-2" />
            </h3>
            <p className="text-blue-200/80 text-sm leading-relaxed mb-6">
              برای دریافت مشاوره تخصصی در زمینه حمل بار به عراق، شماره تماس خود را وارد کنید.
            </p>
            <div className="flex flex-col gap-3">
              <div className="relative">
                <input
                  type="text"
                  placeholder="شماره تماس شما"
                  className="w-full bg-white/5 border border-brand-800/50 focus:border-accent-400/50 rounded-xl px-4 py-3 text-white placeholder-blue-300/50 focus:outline-none focus:ring-2 focus:ring-accent-400/20 transition-all text-sm"
                />
              </div>
              <button className="bg-accent-400 hover:bg-accent-300 text-brand-900 font-bold py-3 px-6 rounded-xl transition-all duration-300 hover:-translate-y-0.5 shadow-lg shadow-accent-400/20 hover:shadow-accent-400/30 text-sm">
                درخواست مشاوره
              </button>
              <p className="text-blue-300/50 text-xs text-center">
                اطلاعات شما نزد ما محفوظ است
              </p>
            </div>
          </div>
        </div>

        {/* خط پایانی */}
        <div className="border-t border-brand-800/30 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-blue-300/60 text-xs md:text-sm text-center md:text-right">
            © {new Date().getFullYear()} تمامی حقوق مادی و معنوی برای {siteConfig.fullName} محفوظ است.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="text-blue-300/60 text-xs hover:text-white transition-colors cursor-pointer">حریم خصوصی</Link>
            <span className="w-1 h-1 bg-brand-700 rounded-full" />
            <Link href="/terms" className="text-blue-300/60 text-xs hover:text-white transition-colors cursor-pointer">قوانین و مقررات</Link>
            <span className="w-1 h-1 bg-brand-700 rounded-full" />
            <Link href="/admin" className="text-blue-300/60 text-xs hover:text-accent-400 transition-colors cursor-pointer">پنل مدیریت</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;