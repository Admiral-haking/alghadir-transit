"use client";
import { useEffect, useRef, useState, useCallback } from "react";

type ScrollAnimationOptions = {
  threshold?: number;
  triggerOnce?: boolean;
};

/* ─── تشخیص نمایان بودن یک المان در صفحه ─── */
export function useScrollAnimation(options?: ScrollAnimationOptions | number) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Handle both object and number parameters
  const threshold = typeof options === "number" ? options : options?.threshold ?? 0.1;
  const triggerOnce = typeof options === "object" ? (options.triggerOnce ?? true) : true;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (triggerOnce) observer.unobserve(el);
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, triggerOnce]);

  return { ref, isVisible };
}

/* ─── تشخیص سکشن فعال در حال نمایش ─── */
export function useActiveSection(ids: string[]): string {
  const [active, setActive] = useState(ids[0] || "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { threshold: 0.3, rootMargin: "-80px 0px 0px 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

/* ─── انیمیشن شمارنده اعداد ─── */
export function useCounterAnimation(end: number, duration = 2000, start = true) {
  const [count, setCount] = useState(0);
  const started = useRef(false);

  const animate = useCallback(() => {
    if (started.current) return;
    started.current = true;
    const begin = Date.now();
    const step = () => {
      const elapsed = Date.now() - begin;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - (1 - progress) * (1 - progress);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
      else setCount(end);
    };
    requestAnimationFrame(step);
  }, [end, duration]);

  useEffect(() => {
    if (start) animate();
  }, [start, animate]);

  return count;
}
