"use client";
import { useState } from "react";
import { faqItems } from "@/data/content";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { FaPlus, FaMinus, FaQuestionCircle } from "react-icons/fa";

/** بخش سوالات متداول (آکاردئونی) */
const FAQ: React.FC = () => {
  const [open, setOpen] = useState<number | null>(null);
  const { ref, isVisible } = useScrollAnimation(0.1);
  return (
    <section id="faq" className="py-24 bg-white">
      <div ref={ref} className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="inline-block bg-brand-100 text-brand-700 px-4 py-1.5 rounded-full text-sm font-bold mb-4">سوالات متداول</span>
          <h2 className="text-4xl md:text-5xl font-black text-brand-800 mb-4">پاسخ به سوالات شما</h2>
          <p className="text-gray-500 text-lg">رایج‌ترین سوالات مشتریان درباره حمل بار به عراق.</p>
        </div>
        <div className="space-y-4">
          {faqItems.map((faq, idx) => (
            <div key={idx} className={`bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 hover:border-brand-200 transition-all ${open === idx ? "border-brand-300 shadow-lg" : ""} ${isVisible ? "animate-fade-in" : "opacity-0"}`}
              style={{ animationDelay: `${idx * 0.1}s`, animationFillMode: "forwards" }}>
              <button onClick={() => setOpen(open === idx ? null : idx)} className="w-full flex items-center justify-between p-5 text-right transition-all" aria-expanded={open === idx}>
                <div className="flex items-center gap-3">
                  <FaQuestionCircle className={`text-xl transition-colors ${open === idx ? "text-brand-600" : "text-brand-300"}`} />
                  <span className="font-bold text-brand-900 text-lg">{faq.question}</span>
                </div>
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all ${open === idx ? "bg-brand-600 text-white" : "bg-brand-100 text-brand-600"}`}>
                  {open === idx ? <FaMinus /> : <FaPlus />}
                </div>
              </button>
              <div className={`transition-all duration-300 overflow-hidden ${open === idx ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
                <div className="px-5 pb-5 pr-14 text-gray-600 leading-relaxed">{faq.answer}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;