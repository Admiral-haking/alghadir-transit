"use client";
import { useState, useEffect, useCallback } from "react";
import {
  FaSave, FaSyncAlt, FaExclamationTriangle, FaCheckCircle, FaPlus, FaTrash,
  FaCog, FaLink, FaTruck, FaShip, FaClipboardList, FaStar, FaQuestionCircle,
  FaInfoCircle, FaMapMarkerAlt, FaCity, FaUsers,
} from "react-icons/fa";
import type { ApiResponse, MasterContent, Service, ProcessStep, FleetItem, FAQItem, Testimonial, Stat, NavLink, CoverageCity, AboutFeature } from "@/types/api";

// ============================================================
// تَب‌های مدیریت محتوا
// ============================================================
const TABS = [
  { id: "siteConfig",    label: "تنظیمات سایت",  icon: FaCog },
  { id: "navLinks",      label: "منوها",          icon: FaLink },
  { id: "services",      label: "خدمات",          icon: FaTruck },
  { id: "processSteps",  label: "فرآیند",         icon: FaClipboardList },
  { id: "fleetItems",    label: "ناوگان",         icon: FaShip },
  { id: "testimonials",  label: "نظرات",          icon: FaStar },
  { id: "faqItems",      label: "سوالات متداول",  icon: FaQuestionCircle },
  { id: "stats",         label: "آمار",           icon: FaInfoCircle },
  { id: "aboutFeatures", label: "درباره ما",      icon: FaUsers },
  { id: "coverageCities",label: "شهرهای تحت پوشش",icon: FaMapMarkerAlt },
];

type TabId = typeof TABS[number]["id"];

export default function AdminContent() {
  const [activeTab, setActiveTab] = useState<TabId>("services");
  const [content, setContent] = useState<MasterContent>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/content");
      const json: ApiResponse<MasterContent> = await res.json();
      if (json.success && json.data) setContent(json.data);
      else setError("خطا در دریافت محتوا");
    } catch { setError("خطا در ارتباط با سرور"); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const saveSection = async (section: TabId, data: any) => {
    setSaving(true);
    setError(""); setSuccess("");
    try {
      const res = await fetch(`/api/admin/content?section=${section}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json: ApiResponse = await res.json();
      if (json.success) {
        setSuccess("محتوا با موفقیت ذخیره شد.");
        setTimeout(() => setSuccess(""), 3000);
        // تازه‌سازی کش فرانت‌اند
        try { await fetch("/api/admin/content?refresh=1"); } catch {}
      } else setError(json.message);
    } catch { setError("خطا در ذخیره"); }
    finally { setSaving(false); }
  };

  const updateField = (section: TabId, field: string, value: any) => {
    setContent((prev) => ({
      ...prev,
      [section]: { ...(prev as any)[section], [field]: value },
    }));
  };

  const addItem = (section: TabId, template: any) => {
    setContent((prev) => {
      const items = ((prev as any)[section] || []) as any[];
      return {
        ...prev,
        [section]: [...items, { ...template, _id: Date.now().toString(), order: items.length + 1, active: true }],
      };
    });
  };

  const updateItem = (section: TabId, idx: number, field: string, value: any) => {
    setContent((prev) => {
      const items = [...(((prev as any)[section] || []) as any[])] as any[];
      if (items[idx]) items[idx] = { ...items[idx], [field]: value };
      return { ...prev, [section]: items };
    });
  };

  const removeItem = (section: TabId, idx: number) => {
    if (!window.confirm("آیا از حذف این آیتم اطمینان دارید؟")) return;
    setContent((prev) => {
      const items = [...(((prev as any)[section] || []) as any[])] as any[];
      items.splice(idx, 1);
      return { ...prev, [section]: items };
    });
  };

  return (
    <div className="p-4 md:p-8" dir="rtl">
      {/* هدر */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-brand-900">مدیریت جامع محتوا</h1>
          <p className="text-gray-500 text-sm mt-1">تمام محتوای سایت از اینجا قابل ویرایش است</p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={fetchAll} disabled={loading}
            className="flex items-center gap-2 bg-white border border-gray-200 hover:border-brand-200 text-gray-700 px-3 py-2 rounded-xl text-sm font-medium transition-all disabled:opacity-50">
            <FaSyncAlt className={`text-sm ${loading ? "animate-spin" : ""}`} />
            بروزرسانی
          </button>
          <button onClick={() => saveSection(activeTab, (content as any)[activeTab])} disabled={saving}
            className="flex items-center gap-2 bg-gradient-to-l from-brand-700 to-brand-600 hover:from-brand-800 hover:to-brand-700 text-white px-5 py-2 rounded-xl text-sm font-bold transition-all disabled:opacity-50 shadow-lg">
            <FaSave className={`text-sm ${saving ? "animate-spin" : ""}`} />
            {saving ? "در حال ذخیره..." : "ذخیره changes"}
          </button>
        </div>
      </div>

      {/* پیام‌ها */}
      {error && <div className="flex items-center gap-3 bg-red-50 border border-red-100 text-red-700 p-4 rounded-2xl mb-6"><FaExclamationTriangle className="text-xl shrink-0" /><span>{error}</span></div>}
      {success && <div className="flex items-center gap-3 bg-green-50 border border-green-100 text-green-700 p-4 rounded-2xl mb-6"><FaCheckCircle className="text-xl shrink-0" /><span>{success}</span></div>}

      {/* تَب‌ها - ریسپانسیو */}
      <div className="flex flex-wrap gap-2 mb-8">
        {TABS.map((tab) => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs md:text-sm font-bold transition-all whitespace-nowrap ${
              activeTab === tab.id
                ? "bg-brand-700 text-white shadow-lg"
                : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"}`}>
            <tab.icon className="text-sm" />
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* لودینگ */}
      {loading && <div className="text-center py-20"><div className="w-12 h-12 border-4 border-brand-200 border-t-brand-700 rounded-full animate-spin mx-auto mb-4" /><p className="text-gray-500">در حال دریافت محتوا...</p></div>}

      {/* ===== رندر بخش‌ها ===== */}
      {!loading && <>
        {activeTab === "siteConfig" && <SiteConfigEditor data={(content.siteConfig || {}) as any} onChange={(f, v: any) => updateField("siteConfig", f, v)} />}
        {activeTab === "navLinks" && <ArrayEditor title="لینک‌های منو" items={content.navLinks || []} fields={[{ key: "id", label: "شناسه" }, { key: "label", label: "عنوان" }]} onUpdate={(i, f, v) => updateItem("navLinks", i, f, v)} onRemove={(i) => removeItem("navLinks", i)} onAdd={() => addItem("navLinks", { id: "new-section", label: "بخش جدید" })} />}
        {activeTab === "services" && <ArrayEditor title="خدمات" items={content.services || []} fields={[{ key: "title", label: "عنوان" }, { key: "desc", label: "توضیحات", type: "textarea" }, { key: "icon", label: "آیکون" }]} onUpdate={(i, f, v) => updateItem("services", i, f, v)} onRemove={(i) => removeItem("services", i)} onAdd={() => addItem("services", { title: "خدمت جدید", desc: "توضیحات", icon: "FaTruck" })} />}
        {activeTab === "processSteps" && <ProcessStepsEditor data={content.processSteps || []} onChange={(i, f, v) => updateItem("processSteps", i, f, v)} onRemove={(i) => removeItem("processSteps", i)} onAdd={() => addItem("processSteps", { title: "مرحله جدید", desc: "توضیحات", icon: "FaClipboardList", time: "۱ روز", details: ["جزئیات"], documents: ["مدارک"] })} />}
        {activeTab === "fleetItems" && <ArrayEditor title="ناوگان" items={content.fleetItems || []} fields={[{ key: "name", label: "نام" }, { key: "desc", label: "توضیحات", type: "textarea" }, { key: "img", label: "تصویر" }]} onUpdate={(i, f, v) => updateItem("fleetItems", i, f, v)} onRemove={(i) => removeItem("fleetItems", i)} onAdd={() => addItem("fleetItems", { name: "خودرو جدید", desc: "توضیحات", img: "/images/truck.jpg" })} />}
        {activeTab === "testimonials" && <ArrayEditor title="نظرات" items={content.testimonials || []} fields={[{ key: "name", label: "نام" }, { key: "role", label: "سمت" }, { key: "text", label: "متن نظر", type: "textarea" }, { key: "rating", label: "امتیاز", type: "number" }]} onUpdate={(i, f, v) => updateItem("testimonials", i, f, v)} onRemove={(i) => removeItem("testimonials", i)} onAdd={() => addItem("testimonials", { name: "مشتری جدید", role: "تاجر", text: "متن نظر...", rating: 5 })} />}
        {activeTab === "faqItems" && <ArrayEditor title="سوالات متداول" items={content.faqItems || []} fields={[{ key: "question", label: "سوال" }, { key: "answer", label: "پاسخ", type: "textarea" }]} onUpdate={(i, f, v) => updateItem("faqItems", i, f, v)} onRemove={(i) => removeItem("faqItems", i)} onAdd={() => addItem("faqItems", { question: "سوال جدید؟", answer: "پاسخ..." })} />}
        {activeTab === "stats" && <ArrayEditor title="آمار" items={content.stats || []} fields={[{ key: "label", label: "عنوان" }, { key: "value", label: "مقدار" }, { key: "suffix", label: "پسوند" }]} onUpdate={(i, f, v) => updateItem("stats", i, f, v)} onRemove={(i) => removeItem("stats", i)} onAdd={() => addItem("stats", { label: "آمار جدید", value: "۰", suffix: "+" })} />}
        {activeTab === "aboutFeatures" && <ArrayEditor title="ویژگی‌های درباره ما" items={content.aboutFeatures || []} fields={[{ key: "text", label: "متن ویژگی", type: "textarea" }]} onUpdate={(i, f, v) => updateItem("aboutFeatures", i, f, v)} onRemove={(i) => removeItem("aboutFeatures", i)} onAdd={() => addItem("aboutFeatures", { text: "ویژگی جدید..." })} />}
        {activeTab === "coverageCities" && <CoverageEditor data={content.coverageCities || []} onChange={(i, f, v) => updateItem("coverageCities", i, f, v)} onRemove={(i) => removeItem("coverageCities", i)} onAdd={() => addItem("coverageCities", { name: "شهر جدید", id: "new-city", lat: 33, lng: 44, province: "بغداد" })} />}
      </>}
    </div>
  );
}

// ============================================================
// ویرایشگر تنظیمات سایت
// ============================================================
function SiteConfigEditor({ data, onChange }: { data: Record<string, any>; onChange: (field: string, value: any) => void }) {
  const fields = [
    { key: "companyName", label: "نام شرکت", type: "text" },
    { key: "fullName", label: "نام کامل", type: "text" },
    { key: "slogan", label: "شعار", type: "text" },
    { key: "description", label: "توضیحات", type: "textarea" },
    { key: "phone", label: "تلفن", type: "text" },
    { key: "mobile", label: "موبایل", type: "text" },
    { key: "email", label: "ایمیل", type: "text" },
    { key: "address", label: "آدرس", type: "text" },
    { key: "workingHours", label: "ساعت کاری", type: "text" },
    { key: "whatsappNumber", label: "واتساپ", type: "text" },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <h2 className="text-lg font-bold text-gray-800 mb-6">تنظیمات عمومی سایت</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {fields.map((f) => (
          <div key={f.key}>
            <label className="text-xs font-medium text-gray-500 mb-1 block">{f.label}</label>
            {f.type === "textarea" ? (
              <textarea value={data[f.key] || ""} onChange={(e) => onChange(f.key, e.target.value)} rows={3}
                className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
            ) : (
              <input type="text" value={data[f.key] || ""} onChange={(e) => onChange(f.key, e.target.value)}
                className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// ویرایشگر آرایه‌ای (services, fleet, faq, stats, etc.)
// ============================================================
function ArrayEditor({
  title, items, fields, onUpdate, onRemove, onAdd
}: {
  title: string;
  items: any[];
  fields: { key: string; label: string; type?: string }[];
  onUpdate: (idx: number, field: string, value: any) => void;
  onRemove: (idx: number) => void;
  onAdd: () => void;
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-800">{items.length} {title}</h2>
        <button onClick={onAdd}
          className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl text-sm font-bold transition-all">
          <FaPlus className="text-xs" /> افزودن
        </button>
      </div>

      {items.length === 0 && (
        <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
          <p className="text-gray-400">موردی یافت نشد. دکمه افزودن را بزنید.</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((item, idx) => (
          <div key={item._id || idx} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-brand-700">#{idx + 1}</span>
              <button onClick={() => onRemove(idx)}
                className="w-8 h-8 bg-red-50 hover:bg-red-100 text-red-500 rounded-xl flex items-center justify-center transition-all">
                <FaTrash className="text-xs" />
              </button>
            </div>
            {fields.map((f) => (
              <div key={f.key}>
                <label className="text-xs font-medium text-gray-500 mb-1 block">{f.label}</label>
                {f.type === "textarea" ? (
                  <textarea value={item[f.key] || ""} onChange={(e) => onUpdate(idx, f.key, e.target.value)} rows={3}
                    className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
                ) : f.type === "number" ? (
                  <input type="number" value={item[f.key] || 0} onChange={(e) => onUpdate(idx, f.key, parseInt(e.target.value) || 0)}
                    className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
                ) : (
                  <input type="text" value={item[f.key] || ""} onChange={(e) => onUpdate(idx, f.key, e.target.value)}
                    className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
                )}
              </div>
            ))}
            {/* فعال/غیرفعال */}
            <label className="flex items-center gap-2 text-sm text-gray-600">
              <input type="checkbox" checked={item.active !== false} onChange={(e) => onUpdate(idx, "active", e.target.checked)}
                className="rounded border-gray-300 text-brand-600 focus:ring-brand-500" />
              فعال
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// ویرایشگر مراحل فرآیند (با جزئیات و مدارک)
// ============================================================
function ProcessStepsEditor({ data, onChange, onRemove, onAdd }: {
  data: ProcessStep[];
  onChange: (idx: number, field: string, value: any) => void;
  onRemove: (idx: number) => void;
  onAdd: () => void;
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-800">{data.length} مرحله</h2>
        <button onClick={onAdd}
          className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl text-sm font-bold transition-all">
          <FaPlus className="text-xs" /> افزودن
        </button>
      </div>

      {data.map((step, idx) => (
        <div key={step._id || idx} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-bold text-brand-700">مرحله {idx + 1}</span>
            <button onClick={() => onRemove(idx)}
              className="w-8 h-8 bg-red-50 hover:bg-red-100 text-red-500 rounded-xl flex items-center justify-center transition-all">
              <FaTrash className="text-xs" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-medium text-gray-500 mb-1 block">عنوان</label>
              <input type="text" value={step.title} onChange={(e) => onChange(idx, "title", e.target.value)}
                className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-500 mb-1 block">آیکون</label>
              <input type="text" value={step.icon} onChange={(e) => onChange(idx, "icon", e.target.value)}
                className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-500 mb-1 block">زمان</label>
              <input type="text" value={step.time} onChange={(e) => onChange(idx, "time", e.target.value)}
                className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
            </div>
            <div className="md:col-span-3">
              <label className="text-xs font-medium text-gray-500 mb-1 block">توضیحات</label>
              <textarea value={step.desc} onChange={(e) => onChange(idx, "desc", e.target.value)} rows={2}
                className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm text-gray-600 mt-4">
            <input type="checkbox" checked={(step as any).active !== false} onChange={(e) => onChange(idx, "active", e.target.checked)}
              className="rounded border-gray-300 text-brand-600 focus:ring-brand-500" />
            فعال
          </label>
        </div>
      ))}
    </div>
  );
}

// ============================================================
// ویرایشگر شهرهای تحت پوشش
// ============================================================
function CoverageEditor({ data, onChange, onRemove, onAdd }: {
  data: CoverageCity[];
  onChange: (idx: number, field: string, value: any) => void;
  onRemove: (idx: number) => void;
  onAdd: () => void;
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-800">{data.length} شهر</h2>
        <button onClick={onAdd}
          className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl text-sm font-bold transition-all">
          <FaPlus className="text-xs" /> افزودن
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.map((city, idx) => (
          <div key={city._id || idx} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-brand-700">{city.name}</span>
              <button onClick={() => onRemove(idx)}
                className="w-8 h-8 bg-red-50 hover:bg-red-100 text-red-500 rounded-xl flex items-center justify-center transition-all">
                <FaTrash className="text-xs" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1 block">نام</label>
                <input type="text" value={city.name} onChange={(e) => onChange(idx, "name", e.target.value)}
                  className="w-full border border-gray-200 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1 block">شناسه</label>
                <input type="text" value={city.id} onChange={(e) => onChange(idx, "id", e.target.value)}
                  className="w-full border border-gray-200 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1 block">عرض (lat)</label>
                <input type="number" step="0.001" value={city.lat} onChange={(e) => onChange(idx, "lat", parseFloat(e.target.value) || 0)}
                  className="w-full border border-gray-200 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1 block">طول (lng)</label>
                <input type="number" step="0.001" value={city.lng} onChange={(e) => onChange(idx, "lng", parseFloat(e.target.value) || 0)}
                  className="w-full border border-gray-200 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
              </div>
              <div className="col-span-2">
                <label className="text-xs font-medium text-gray-500 mb-1 block">استان</label>
                <input type="text" value={city.province} onChange={(e) => onChange(idx, "province", e.target.value)}
                  className="w-full border border-gray-200 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
