"use client";
import { stats } from "@/data/content";
import { useScrollAnimation, useCounterAnimation } from "@/hooks/useScrollAnimation";

/** کارت آمار تکی با انیمیشن شمارنده */
const StatCard: React.FC<{ label: string; value: string; suffix?: string; delay: number }> = ({
  label, value, suffix, delay,
}) => {
  const num = parseInt(value.replace(/[^0-9]/g, ""));
  const count = useCounterAnimation(num, 2000, true);
  const { ref, isVisible } = useScrollAnimation(0.5);

  return (
    <div ref={ref} className="text-center animate-fade-in group" style={{ animationDelay: `${delay}s` }}>
      <div className="text-4xl md:text-5xl font-black text-accent-400 mb-2 tabular-nums">
        {isVisible && num > 0 ? count.toLocaleString("fa-IR") : value}
        {suffix && <span className="text-xl mr-1 text-accent-300">{suffix}</span>}
      </div>
      <div className="text-blue-100 text-lg font-medium">{label}</div>
    </div>
  );
};

/** بخش آمار با پس‌زمینه آبی و شمارنده */
const Stats: React.FC = () => (
  <section className="relative py-20 bg-gradient-to-l from-brand-800 via-brand-700 to-brand-900 text-white overflow-hidden">
    <div className="absolute inset-0 opacity-10"><div className="absolute inset-0 bg-grid-white" /></div>
    <div className="absolute top-0 right-0 w-48 h-48 bg-accent-400/10 rounded-full blur-3xl" />
    <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand-400/10 rounded-full blur-3xl" />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((s, i) => (
          <StatCard key={i} label={s.label} value={s.value} suffix={s.suffix} delay={i * 0.15} />
        ))}
      </div>
    </div>
  </section>
);

export default Stats;