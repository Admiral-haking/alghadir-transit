"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FaTachometerAlt, FaEnvelope, FaEdit, FaHome,
} from "react-icons/fa";

const menuItems = [
  { href: "/admin", label: "داشبورد", icon: FaTachometerAlt },
  { href: "/admin/contacts", label: "پیام‌ها", icon: FaEnvelope },
  { href: "/admin/content", label: "مدیریت محتوا", icon: FaEdit },
];

const AdminSidebar: React.FC = () => {
  const pathname = usePathname();

  return (
    <aside className="w-16 md:w-64 bg-gradient-to-b from-brand-900 to-brand-950 text-white min-h-screen flex flex-col shrink-0 transition-all duration-300">
      {/* لوگو */}
      <div className="p-3 md:p-6 border-b border-brand-800/50">
        <Link href="/admin" className="flex items-center justify-center md:justify-start gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-accent-400 to-accent-500 rounded-xl flex items-center justify-center text-brand-900 font-black text-lg shrink-0">
            ا
          </div>
          <div className="hidden md:block">
            <div className="font-bold text-lg">پنل مدیریت</div>
            <div className="text-blue-300 text-xs">الغدیر ترانزیت</div>
          </div>
        </Link>
      </div>

      {/* منو */}
      <nav className="flex-1 p-2 md:p-4 space-y-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
          return (
            <Link key={item.href} href={item.href}
              className={`flex items-center justify-center md:justify-start gap-3 px-2 md:px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? "bg-accent-400/20 text-accent-300 border border-accent-400/20"
                  : "text-blue-200/70 hover:bg-white/5 hover:text-white"}`}
              title={item.label}>
              <item.icon className={`text-lg md:text-base shrink-0 ${isActive ? "text-accent-400" : ""}`} />
              <span className="hidden md:inline">{item.label}</span>
              {isActive && <div className="hidden md:block mr-auto w-1.5 h-1.5 bg-accent-400 rounded-full animate-ping-soft" />}
            </Link>
          );
        })}
      </nav>

      {/* پایین */}
      <div className="p-2 md:p-4 border-t border-brand-800/50">
        <Link href="/"
          className="flex items-center justify-center md:justify-start gap-3 px-2 md:px-4 py-3 rounded-xl text-sm font-medium text-blue-200/70 hover:bg-white/5 hover:text-white transition-all"
          title="بازگشت به سایت">
          <FaHome className="text-lg md:text-base shrink-0" />
          <span className="hidden md:inline">بازگشت به سایت</span>
        </Link>
      </div>
    </aside>
  );
};

export default AdminSidebar;
