"use client";
import { useState, useEffect } from "react";
import {
  FaEnvelope, FaTrash, FaSyncAlt, FaExclamationTriangle,
  FaUser, FaPhone, FaEnvelope as FaEnvelopeIcon, FaTag, FaClock,
  FaChevronDown, FaChevronUp, FaCheckCircle, FaTimesCircle
} from "react-icons/fa";
import type { ContactRecord, ApiResponse } from "@/types/api";

export default function AdminContacts() {
  const [contacts, setContacts] = useState<ContactRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);

  const fetchContacts = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/contacts");
      const json: ApiResponse<ContactRecord[]> = await res.json();
      if (json.success && json.data) {
        setContacts(json.data);
      } else {
        setError("خطا در دریافت پیام‌ها");
      }
    } catch {
      setError("خطا در ارتباط با سرور");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm("آیا از حذف این پیام اطمینان دارید؟")) return;
    setDeleting(id);
    try {
      const res = await fetch(`/api/admin/contacts/${id}`, { method: "DELETE" });
      const json: ApiResponse = await res.json();
      if (json.success) {
        setContacts((prev) => prev.filter((c) => c.id !== id));
      } else {
        alert(json.message);
      }
    } catch {
      alert("خطا در حذف پیام");
    } finally {
      setDeleting(null);
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="p-8">
      {/* هدر */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black text-brand-900">مدیریت پیام‌ها</h1>
          <p className="text-gray-500 mt-1">
            {contacts.length > 0
              ? `${contacts.length} پیام دریافتی`
              : "هنوز پیامی دریافت نشده"}
          </p>
        </div>
        <button
          onClick={fetchContacts}
          disabled={loading}
          className="flex items-center gap-2 bg-white border border-gray-200 hover:border-brand-200 text-gray-700 px-4 py-2 rounded-xl text-sm font-medium transition-all disabled:opacity-50"
        >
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

      {/* لودینگ */}
      {loading && (
        <div className="text-center py-20">
          <div className="w-12 h-12 border-4 border-brand-200 border-t-brand-700 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-500">در حال دریافت پیام‌ها...</p>
        </div>
      )}

      {/* لیست پیام‌ها */}
      {!loading && contacts.length === 0 && !error && (
        <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-gray-100">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaEnvelope className="text-3xl text-gray-400" />
          </div>
          <h3 className="text-xl font-bold text-gray-700 mb-2">هیچ پیامی وجود ندارد</h3>
          <p className="text-gray-400">هنوز پیامی از طریق فرم تماس دریافت نشده است.</p>
        </div>
      )}

      {/* کارت‌های پیام */}
      {!loading && contacts.length > 0 && (
        <div className="space-y-4">
          {contacts.map((contact) => {
            const isExpanded = expandedId === contact.id;
            const isDeleting = deleting === contact.id;

            return (
              <div
                key={contact.id}
                className={`bg-white rounded-2xl shadow-sm border transition-all ${
                  isExpanded ? "border-brand-200 shadow-md" : "border-gray-100 hover:border-gray-200"
                } ${isDeleting ? "opacity-50" : ""}`}
              >
                {/* خلاصه */}
                <div
                  className="flex items-center justify-between p-5 cursor-pointer"
                  onClick={() => setExpandedId(isExpanded ? null : contact.id)}
                >
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <div className="w-10 h-10 bg-brand-100 rounded-xl flex items-center justify-center text-brand-700 shrink-0">
                      <FaUser />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="font-bold text-gray-800">{contact.name}</span>
                        {contact.subject && (
                          <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                            {contact.subject}
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-gray-500 mt-0.5 flex items-center gap-4 flex-wrap">
                        <span className="flex items-center gap-1">
                          <FaClock className="text-[10px]" />
                          {formatDate(contact.createdAt)}
                        </span>
                        {contact.phone && (
                          <span className="flex items-center gap-1" dir="ltr">
                            <FaPhone className="text-[10px]" />
                            {contact.phone}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(contact.id);
                      }}
                      disabled={isDeleting}
                      className="w-9 h-9 bg-red-50 hover:bg-red-100 text-red-500 rounded-xl flex items-center justify-center transition-all disabled:opacity-50"
                      title="حذف"
                    >
                      <FaTrash className="text-sm" />
                    </button>
                    <button className="w-9 h-9 bg-gray-50 hover:bg-gray-100 text-gray-500 rounded-xl flex items-center justify-center transition-all">
                      {isExpanded ? <FaChevronUp className="text-sm" /> : <FaChevronDown className="text-sm" />}
                    </button>
                  </div>
                </div>

                {/* جزئیات */}
                {isExpanded && (
                  <div className="border-t border-gray-100 px-5 pb-5 pt-4 space-y-4">
                    <p className="text-gray-700 leading-relaxed bg-gray-50 rounded-xl p-4 text-sm">
                      {contact.message}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {contact.email && (
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <FaEnvelopeIcon className="text-brand-500 text-xs" />
                          <span dir="ltr">{contact.email}</span>
                        </div>
                      )}
                      {contact.phone && (
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <FaPhone className="text-brand-500 text-xs" />
                          <span dir="ltr">{contact.phone}</span>
                        </div>
                      )}
                      {contact.subject && (
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <FaTag className="text-brand-500 text-xs" />
                          <span>{contact.subject}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <FaClock className="text-brand-500 text-xs" />
                        <span>{formatDate(contact.createdAt)}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
