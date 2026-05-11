"use client";
import { useState, FormEvent } from "react";
import {
  FaPhone, FaEnvelope, FaMapMarkerAlt, FaMobileAlt,
  FaPaperPlane, FaSpinner, FaCheckCircle, FaExclamationCircle, FaClock, FaWhatsapp,
} from "react-icons/fa";
import { siteConfig } from "@/data/content";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import type { ContactFormData, FormStatus, ApiResponse } from "@/types/content";

/** فرم تماس با اعتبارسنجی، API واقعی و وضعیت‌های مختلف */
const Contact: React.FC = () => {
  const [data, setData] = useState<ContactFormData>({ name: "", email: "", phone: "", subject: "", message: "" });
  const [status, setStatus] = useState<FormStatus>("idle");
  const [error, setError] = useState("");
  const { ref, isVisible } = useScrollAnimation(0.1);

  const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setData((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!data.name.trim() || !data.message.trim()) {
      setError("لطفاً نام و پیام خود را وارد کنید.");
      setStatus("error");
      return;
    }
    setStatus("sending");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json: ApiResponse = await res.json();
      if (json.success) {
        setStatus("success");
        setData({ name: "", email: "", phone: "", subject: "", message: "" });
        setTimeout(() => setStatus("idle"), 4000);
      } else {
        // نمایش خطاهای فیلدها
        const errResponse = json as import("@/types/api").ApiErrorResponse;
        if (errResponse.errors && errResponse.errors.length > 0) {
          const fieldErrors = errResponse.errors.map((e) => e.message).join(" • ");
          setError(fieldErrors);
        } else {
          setError(json.message);
        }
        setStatus("error");
      }
    } catch {
      setError("خطا در ارسال پیام. لطفاً دوباره تلاش کنید.");
      setStatus("error");
    }
  };

  const info = [
    { icon: FaPhone, label: "تلفن دفتر", value: siteConfig.phone, href: `tel:${siteConfig.phone}` },
    { icon: FaMobileAlt, label: "همراه", value: siteConfig.mobile, href: `tel:${siteConfig.mobile}` },
    { icon: FaEnvelope, label: "ایمیل", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { icon: FaMapMarkerAlt, label: "آدرس", value: siteConfig.address },
    { icon: FaClock, label: "ساعت کاری", value: siteConfig.workingHours },
  ];

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-brand-50 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="inline-block bg-brand-100 text-brand-700 px-4 py-1.5 rounded-full text-sm font-bold mb-4">ارتباط با ما</span>
          <h2 className="text-4xl md:text-5xl font-black text-brand-800 mb-4">تماس با ما</h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">همین حالا برای استعلام قیمت و مشاوره رایگان اقدام کنید.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* اطلاعات تماس */}
          <div className={`space-y-6 transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}>
            {info.map((item, idx) => (
              <div key={idx} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-brand-50 transition-all group">
                <div className="w-14 h-14 bg-brand-100 rounded-xl flex items-center justify-center text-brand-700 text-2xl group-hover:bg-brand-700 group-hover:text-white transition-all"><item.icon /></div>
                <div>
                  <div className="font-bold text-gray-700 text-sm">{item.label}</div>
                  {item.href ? <a href={item.href} className="text-gray-600 hover:text-brand-700 transition-colors">{item.value}</a> : <div className="text-gray-600">{item.value}</div>}
                </div>
              </div>
            ))}
            <a href={`https://wa.me/${siteConfig.whatsappNumber.replace(/[^0-9]/g, "")}`} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-6 rounded-2xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 group">
              <FaWhatsapp className="text-2xl group-hover:scale-110 transition-transform" /><span>ارسال پیام در واتساپ</span>
            </a>
          </div>

          {/* فرم تماس */}
          <form onSubmit={submit} className={`lg:col-span-2 bg-gradient-to-b from-gray-50 to-white p-8 rounded-3xl shadow-xl border border-gray-100 space-y-6 relative transition-all duration-700 delay-300 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}>
            {status === "success" && (
              <div className="absolute inset-0 bg-green-50/95 backdrop-blur-sm rounded-3xl flex flex-col items-center justify-center z-20 animate-fade-in">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4"><FaCheckCircle className="text-green-500 text-5xl" /></div>
                <h3 className="text-2xl font-bold text-green-700 mb-2">پیام شما با موفقیت ارسال شد!</h3>
                <p className="text-green-600">در اسرع وقت با شما تماس خواهیم گرفت.</p>
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div><label className="text-sm font-medium text-gray-700 mr-1">نام و نام خانوادگی <span className="text-red-500">*</span></label>
                <input type="text" name="name" value={data.name} onChange={handle} placeholder="مثال: علی محمدی" required
                  className="w-full border border-gray-300 rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all bg-white" /></div>
              <div><label className="text-sm font-medium text-gray-700 mr-1">شماره تماس</label>
                <input type="tel" name="phone" value={data.phone} onChange={handle} placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                  className="w-full border border-gray-300 rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all bg-white" dir="ltr" /></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div><label className="text-sm font-medium text-gray-700 mr-1">ایمیل</label>
                <input type="email" name="email" value={data.email} onChange={handle} placeholder="info@example.com"
                  className="w-full border border-gray-300 rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all bg-white" dir="ltr" /></div>
              <div><label className="text-sm font-medium text-gray-700 mr-1">موضوع</label>
                <select name="subject" value={data.subject} onChange={handle}
                  className="w-full border border-gray-300 rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all bg-white">
                  <option value="">انتخاب موضوع...</option>
                  <option value="استعلام قیمت">استعلام قیمت</option>
                  <option value="مشاوره حمل">مشاوره حمل</option>
                  <option value="همکاری">همکاری تجاری</option>
                  <option value="سایر">سایر</option>
                </select></div>
            </div>
            <div><label className="text-sm font-medium text-gray-700 mr-1">پیام شما <span className="text-red-500">*</span></label>
              <textarea name="message" value={data.message} onChange={handle} rows={5} placeholder="جزئیات درخواست خود را بنویسید..." required
                className="w-full border border-gray-300 rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all resize-vertical bg-white" /></div>
            {status === "error" && (
              <div className="flex items-center gap-2 text-red-600 bg-red-50 p-4 rounded-2xl border border-red-100"><FaExclamationCircle className="text-xl flex-shrink-0" /><span>{error}</span></div>
            )}
            <button type="submit" disabled={status === "sending"}
              className={`w-full font-bold py-4 px-8 rounded-2xl transition-all shadow-md flex items-center justify-center gap-3 text-lg ${
                status === "sending" ? "bg-brand-400 cursor-not-allowed" : "bg-gradient-to-l from-brand-700 to-brand-600 hover:from-brand-800 hover:to-brand-700 text-white hover:shadow-xl hover:-translate-y-0.5"}`}>
              {status === "sending" ? <><FaSpinner className="animate-spin" /> در حال ارسال...</> : <><FaPaperPlane /> ارسال پیام</>}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;