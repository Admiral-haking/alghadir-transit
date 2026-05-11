"use client";
import { useState, useEffect, useCallback } from "react";
import {
  FaEnvelope, FaEdit, FaTruck, FaClipboardList, FaStar, FaShip, FaQuestionCircle,
  FaSyncAlt, FaExclamationTriangle, FaUsers, FaCog, FaLink, FaMapMarkerAlt,
} from "react-icons/fa";
import Link from "next/link";
import type { DashboardStats, ApiResponse, MasterContent } from "@/types/api";

const STAT_CARDS = [
  { key: "services", label: "خدمات", icon: FaTruck, color: "from-blue-500 to-blue-600", link: "/admin/content" },
  { key: "processSteps", label: "مراحل فرآیند", icon: FaClipboardList, color: "from-amber-500 to-orange-600", link: "/admin/content" },
  { key: "fleetItems", label: "ناوگان", icon: FaShip, color: "from-emerald-500 to-green-600", link: "/admin/content" },
  { key: "testimonials", label: "نظرات", icon: FaStar, color: "from-violet-500 to-purple-600", link: "/admin/content" },
  { key: "faqItems", label: "سوالات", icon: FaQuestionCircle, color: "from-rose-500 to-pink-600", link: "/admin/content" },
  { key: "aboutFeatures", label: "ویژگی‌ها", icon: FaUsers, color: "from-cyan-500 to-teal-600", link: "/admin/content" },
];

const QUICK_LINKS = [
  { href: "/admin/contacts", label: "مدیریت پیام‌ها", desc: "مشاهده و مدیریت پیام‌های دریافتی", icon: FaEnvelope, color: "bg-blue-50 border-blue-100 hover:bg-blue-100" },
  { href: "/admin/content", label: "مدیریت محتوا", desc: "ویرایش تمام بخش‌های سایت", icon: FaEdit, color: "bg-amber-50 border-amber-100 hover:bg-amber-100" },
];

export default function AdminDashboard() {
  const [stats, setStats] = useState<Record<string, number>>({});
  const [contactsCount, setContactsCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchData = useCallback(async () => {
    setLoading(true); setError("");
    try {
      // دریافت آمار محتوا
      const contentRes = await fetch("/api/admin/content");
      const contentJson: ApiResponse<MasterContent> = await contentRes.json();
      if (contentJson.success && contentJson.data) {
        const counts: Record<string, number> = {};
        Object.entries(contentJson.data).forEach(([key, val]) => {
          if (Array.isArray(val)) counts[key] = val.length;
        });
        setStats(counts);
      }

      // دریافت تعداد پیام‌ها
      const contactRes = await fetch("/api/admin/contacts");
      const contactJson: ApiResponse<any[]> = await contactRes.json();
      if (contactJson.success && contactJson.data) {
        setContactsCount(contactJson.data.length);
      }
    } catch {
      setError("خطا در دریافت آمار");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  return (
    <div className="p-4 md:p-8" dir="rtl">
      {/* هدر */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-brand-900">داشبورد مدیریت</h1>
          <p className="text-gray-500 text-sm mt-1">خلاصه وضعیت سایت الغدیر ترانزیت</p>
        </div>
        <button onClick={fetchData} disabled={loading}
          className="flex items-center gap-2 bg-white border border-gray-200 hover:border-brand-200 text-gray-700 px-4 py-2 rounded-xl text-sm font-medium transition-all disabled:opacity-50">
          <FaSyncAlt className={`text-sm ${loading ? "animate-spin" : ""}`} />
          بروزرسانی
        </button>
      </div>

      {/* خطا */}
      {error && (
        <div className="flex items-center gap-3 bg-red-50 border border-red-100 text-red-700 p-4 rounded-2xl mb-8">
          <FaExclamationTriangle className="text-xl shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* کارت‌های آمار */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 md:gap-4 mb-8">
        {/* پیام‌ها */}
        <Link href="/admin/contacts"
          className="bg-white rounded-2xl p-4 md:p-5 shadow-sm border border-gray-100 hover:shadow-lg hover:border-brand-100 transition-all group">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-brand-500 to-brand-700 rounded-xl flex items-center justify-center text-white text-lg md:text-xl shadow-lg group-hover:scale-110 transition-transform">
              <FaEnvelope />
            </div>
            <span className="text-2xl md:text-3xl font-black text-brand-900">
              {loading ? <span className="inline-block w-8 h-8 bg-gray-200 rounded animate-pulse" /> : contactsCount}
            </span>
          </div>
          <h3 className="text-xs md:text-sm font-bold text-gray-700">پیام‌ها</h3>
        </Link>

        {/* سایر کارت‌ها */}
        {STAT_CARDS.map((card) => (
          <Link key={card.key} href={card.link}
            className="bg-white rounded-2xl p-4 md:p-5 shadow-sm border border-gray-100 hover:shadow-lg hover:border-brand-100 transition-all group">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br ${card.color} rounded-xl flex items-center justify-center text-white text-lg md:text-xl shadow-lg group-hover:scale-110 transition-transform`}>
                <card.icon />
              </div>
              <span className="text-2xl md:text-3xl font-black text-brand-900">
                {loading ? <span className="inline-block w-8 h-8 bg-gray-200 rounded animate-pulse" /> : (stats[card.key] || 0)}
              </span>
            </div>
            <h3 className="text-xs md:text-sm font-bold text-gray-700">{card.label}</h3>
          </Link>
        ))}
      </div>

      {/* دسترسی سریع */}
      <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
        <h2 className="text-lg md:text-xl font-bold text-brand-900 mb-6">دسترسی سریع</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {QUICK_LINKS.map((link) => (
            <Link key={link.href} href={link.href}
              className={`flex items-center gap-4 p-4 rounded-xl transition-all border ${link.color}`}>
              <div className="w-12 h-12 bg-gradient-to-br from-brand-500 to-brand-700 rounded-xl flex items-center justify-center text-white text-xl shrink-0">
                <link.icon />
              </div>
              <div className="min-w-0">
                <div className="font-bold text-gray-800 text-sm md:text-base">{link.label}</div>
                <div className="text-xs md:text-sm text-gray-500 truncate">{link.desc}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* بخش راهنما */}
      <div className="mt-8 bg-gradient-to-l from-brand-800 to-brand-700 rounded-2xl p-6 md:p-8 text-white">
        <h2 className="text-lg md:text-xl font-bold mb-4">📋 راهنمای سریع</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
          <div className="flex items-center gap-3 bg-white/10 rounded-xl p-4">
            <FaCog className="text-accent-400 text-xl shrink-0" />
            <span>تنظیمات سایت را در بخش مدیریت محتوا ویرایش کنید</span>
          </div>
          <div className="flex items-center gap-3 bg-white/10 rounded-xl p-4">
            <FaLink className="text-accent-400 text-xl shrink-0" />
            <span>منوها و لینک‌های ناوبری قابل ویرایش هستند</span>
          </div>
          <div className="flex items-center gap-3 bg-white/10 rounded-xl p-4">
            <FaMapMarkerAlt className="text-accent-400 text-xl shrink-0" />
            <span>شهرهای تحت پوشش را با مختصات دقیق وارد کنید</span>
          </div>
        </div>
      </div>
    </div>
  );
}
