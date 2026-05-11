"use client";
import { useEffect, useState } from "react";

/** نوار پیشرفت اسکرول در بالای صفحه */
const ScrollProgress: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handle = () => {
      const scroll = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? (scroll / total) * 100 : 0);
      setVisible(scroll > 100);
    };
    window.addEventListener("scroll", handle, { passive: true });
    return () => window.removeEventListener("scroll", handle);
  }, []);

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-[60] h-1 transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      dir="ltr"
    >
      <div
        className="h-full bg-gradient-to-l from-accent-400 via-brand-500 to-accent-400 rounded-full transition-all duration-150"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};

export default ScrollProgress;