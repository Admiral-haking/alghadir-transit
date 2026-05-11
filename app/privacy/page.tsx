import type { Metadata } from "next";
import Link from "next/link";
import { FaShieldAlt, FaLock, FaUserSecret, FaFileContract, FaCookieBite, FaEnvelope } from "react-icons/fa";

export const metadata: Metadata = {
  title: "حریم خصوصی",
  description: "سیاست حفظ حریم خصوصی شرکت حمل و نقل بین‌المللی الغدیر ترانزیت",
};

const sections = [
  {
    icon: FaLock,
    title: "اطلاعاتی که جمع‌آوری می‌کنیم",
    items: [
      "اطلاعات تماس: نام، شماره تلفن، ایمیل و آدرس",
      "اطلاعات محموله: نوع کالا، وزن، مبدا و مقصد",
      "اطلاعات مرورگر: IP، نوع دستگاه و رفتار مرور",
      "اطلاعات مالی: فاکتورها و سوابق پرداخت (در صورت نیاز)",
    ],
  },
  {
    icon: FaUserSecret,
    title: "استفاده از اطلاعات",
    items: [
      "ارائه خدمات حمل و نقل و مشاوره تخصصی",
      "ارسال پیشنهادات و به‌روزرسانی‌های خدماتی",
      "بهبود کیفیت خدمات و وبسایت",
      "پاسخگویی به درخواست‌های پشتیبانی",
    ],
  },
  {
    icon: FaShieldAlt,
    title: "امنیت اطلاعات",
    items: [
      "تمام اطلاعات شما با پروتکل SSL/TLS رمزنگاری می‌شود",
      "دسترسی به اطلاعات فقط برای پرسنل مجاز امکان‌پذیر است",
      "اطلاعات شما هرگز به اشخاص ثالث فروخته نمی‌شود",
      "اطلاعات محموله پس از ۵ سال به صورت خودکار حذف می‌شوند",
    ],
  },
  {
    icon: FaCookieBite,
    title: "کوکی‌ها (Cookies)",
    items: [
      "برای بهبود تجربه کاربری از کوکی‌های ضروری استفاده می‌کنیم",
      "کوکی‌های تحلیلی برای بررسی عملکرد وبسایت",
      "شما می‌توانید کوکی‌ها را در مرورگر خود مدیریت کنید",
      "کوکی‌های شخص ثالث برای تبلیغات استفاده نمی‌شوند",
    ],
  },
  {
    icon: FaFileContract,
    title: "حقوق شما",
    items: [
      "حق دسترسی به اطلاعات شخصی خود",
      "حق ویرایش و به‌روزرسانی اطلاعات",
      "حق حذف اطلاعات (درخواست حذف حساب)",
      "حق انصراف از دریافت ایمیل‌های تبلیغاتی",
    ],
  },
  {
    icon: FaEnvelope,
    title: "تماس با ما",
    items: [
      "برای اعمال حقوق خود می‌توانید با ما تماس بگیرید",
      "ایمیل: privacy@alghadirtransit.com",
      "تلفن: ۰۲۱-۱۲۳۴۵۶۷۸",
      "آدرس: تهران، خیابان انقلاب، پلاک ۱۰۰",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white" dir="rtl">
      {/* هدر */}
      <div className="bg-gradient-to-l from-brand-900 to-brand-800 text-white py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm mb-6">
            <FaShieldAlt className="text-accent-400" />
            حریم خصوصی
          </div>
          <h1 className="text-4xl md:text-5xl font-black mb-4">سیاست حفظ حریم خصوصی</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            آخرین به‌روزرسانی: فروردین ۱۴۰۴ — تعهد ما به حفظ امنیت اطلاعات شما
          </p>
        </div>
      </div>

      {/* محتوا */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        {/* مقدمه */}
        <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 mb-12">
          <p className="text-gray-600 leading-relaxed text-lg">
            شرکت حمل و نقل بین‌المللی <strong>الغدیر ترانزیت</strong> به حفظ حریم خصوصی اطلاعات 
            شما متعهد است. این سیاست نحوه جمع‌آوری، استفاده و محافظت از اطلاعات شخصی شما را 
            شرح می‌دهد. با استفاده از وبسایت ما، شما با شرایط این سیاست موافقت می‌کنید.
          </p>
        </div>

        {/* بخش‌ها */}
        <div className="space-y-8">
          {sections.map((section, idx) => (
            <div key={idx} className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 hover:border-brand-100 transition-all">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-gradient-to-br from-brand-500 to-brand-700 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg">
                  <section.icon />
                </div>
                <h2 className="text-2xl font-bold text-brand-900">{section.title}</h2>
              </div>
              <ul className="space-y-3">
                {section.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-600">
                    <span className="w-6 h-6 bg-brand-50 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                      <span className="w-2 h-2 bg-brand-500 rounded-full" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* لینک بازگشت */}
        <div className="text-center mt-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-brand-700 hover:bg-brand-800 text-white px-8 py-3 rounded-full font-bold transition-all shadow-lg hover:shadow-xl"
          >
            بازگشت به صفحه اصلی
          </Link>
        </div>
      </div>
    </div>
  );
}
