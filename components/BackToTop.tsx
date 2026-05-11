"use client";
import { useState, useEffect } from "react";
import { FaArrowUp } from "react-icons/fa";

/** دکمه شناور بازگشت به بالا */
const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handle = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", handle, { passive: true });
    return () => window.removeEventListener("scroll", handle);
  }, []);

  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <button
      onClick={toTop}
      className={`fixed bottom-6 right-6 z-50 w-12 h-12 bg-gradient-to-br from-brand-700 to-brand-600 hover:from-brand-600 hover:to-brand-500 text-white rounded-2xl shadow-xl flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-brand-700/40 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
      }`}
      aria-label="برو به بالا"
    >
      <FaArrowUp className="text-lg" />
    </button>
  );
};

export default BackToTop;