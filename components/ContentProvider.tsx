"use client";
import { useEffect } from "react";
import { initContent } from "@/lib/store";

/**
 * Provider محتوا — در ریشه برنامه قرار می‌گیرد
 * و محتوای داینامیک را از API بارگیری می‌کند
 */
export function ContentProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    initContent();
  }, []);

  return <>{children}</>;
}
