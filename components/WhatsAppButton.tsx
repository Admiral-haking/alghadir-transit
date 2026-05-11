"use client";
import { useState, useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { siteConfig } from "@/data/content";

/** دکمه شناور واتساپ در گوشه پایین-چپ صفحه */
const WhatsAppButton: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [tooltip, setTooltip] = useState(false);
  useEffect(() => {
    const handle = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", handle, { passive: true });
    return () => window.removeEventListener("scroll", handle);
  }, []);

  const url = `https://wa.me/${siteConfig.whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent("سلام! از سایت الغدیر پیام می‌دهم. در مورد حمل بار به عراق استعلام دارم.")}`;

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col items-end gap-3">
      {tooltip && (
        <div className="bg-green-500 text-white px-4 py-2 rounded-2xl shadow-xl text-sm font-bold animate-fade-in whitespace-nowrap relative">
          <span>استعلام سریع از واتساپ</span>
          <div className="absolute -bottom-1.5 right-4 w-3 h-3 bg-green-500 rotate-45" />
        </div>
      )}
      <a href={url} target="_blank" rel="noopener noreferrer"
        onMouseEnter={() => setTooltip(true)} onMouseLeave={() => setTooltip(false)}
        className={`group relative flex items-center justify-center w-16 h-16 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-110 hover:shadow-green-500/50 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        aria-label="ارسال پیام در واتساپ">
        <FaWhatsapp className="text-3xl" />
        <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-xs font-bold animate-ping-soft">۱</span>
      </a>
    </div>
  );
};

export default WhatsAppButton;