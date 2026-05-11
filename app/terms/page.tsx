import type { Metadata } from "next";
import Link from "next/link";
import { FaFileContract, FaHandshake, FaBalanceScale, FaExclamationTriangle, FaCheckCircle, FaQuestionCircle } from "react-icons/fa";

export const metadata: Metadata = {
  title: "قوانین و مقررات",
  description: "قوانین و مقررات استفاده از خدمات شرکت حمل و نقل بین‌المللی الغدیر ترانزیت",
};

const sections = [
  {
    icon: FaHandshake,
    title: "قرارداد حمل",
    items: [
      "کلیه حمل و نقل‌ها بر اساس بارنامه بین‌المللی CMR انجام می‌شود",
      "قرارداد حمل پس از توافق دو طرف و امضای بارنامه رسمی می‌گردد",
      "شرایط ویژه برای کالاهای خاص (خطرناک، فاسدشدنی، فوق‌سنگین) جداگانه تنظیم می‌شود",
      "تغییر در قرارداد فقط با توافق کتبی دو طرف معتبر است",
    ],
  },
  {
    icon: FaBalanceScale,
    title: "تعهدات الغدیر",
    items: [
      "حمل و تحویل کالا در بازه زمانی توافق شده",
      "حفظ سلامت و امنیت کالا در طول مسیر",
      "انجام تشریفات گمرکی طبق قوانین ایران و عراق",
      "ارائه گزارش‌های دوره‌ای از وضعیت محموله",
      "پشتیبانی ۲۴ ساعته در طول مسیر حمل",
    ],
  },
  {
    icon: FaCheckCircle,
    title: "تعهدات مشتری",
    items: [
      "ارائه اطلاعات دقیق و کامل از کالا (نوع، وزن، ابعاد، ارزش)",
      "تکمیل و ارائه مدارک لازم برای تشریفات گمرکی",
      "پرداخت به موقع هزینه‌ها طبق توافق",
      "رعایت قوانین صادرات و واردات ایران و عراق",
      "اطلاع از محدودیت‌های حمل کالاهای خاص",
    ],
  },
  {
    icon: FaExclamationTriangle,
    title: "مسئولیت و خسارت",
    items: [
      "مسئولیت الغدیر تا سقف تعیین شده در کنوانسیون CMR می‌باشد",
      "خسارت ناشی از تأخیر حداکثر تا مبلغ کرایه حمل محاسبه می‌شود",
      "خسارت ناشی از گم شدن یا آسیب به کالا بر اساس ارزش اظهار شده",
      "موارد فورس ماژور (جنگ، بلایای طبیعی، اعتصابات) از مسئولیت خارج است",
      "توصیه می‌شود کالاهای با ارزش بالا بیمه تکمیلی دریافت کنند",
    ],
  },
  {
    icon: FaQuestionCircle,
    title: "شرایط انصراف و استرداد",
    items: [
      "انصراف قبل از بارگیری: ۹۰٪ مبلغ پرداختی مسترد می‌شود",
      "انصراف پس از بارگیری: ۵۰٪ مبلغ پرداختی مسترد می‌شود",
      "انصراف در مسیر: هزینه متناسب با مسافت طی شده کسر می‌شود",
      "در صورت عدم تطابق کالا با مدارک، الغدیر حق فسخ قرارداد را دارد",
    ],
  },
  {
    icon: FaFileContract,
    title: "قوانین عمومی",
    items: [
      "حمل مواد ممنوعه (مواد مخدر، اسلحه، کالای قاچاق) اکیداً ممنوع است",
      "وبسایت ممکن است شامل لینک به سایت‌های دیگر باشد که مشمول این قوانین نیستند",
      "قوانین و مقررات ممکن است بدون اطلاع قبلی به‌روزرسانی شود",
      "قوانین جمهوری اسلامی ایران ملاک حل اختلافات می‌باشد",
      "مرجع حل اختلاف: دادگاه‌های تهران",
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white" dir="rtl">
      {/* هدر */}
      <div className="bg-gradient-to-l from-brand-900 to-brand-800 text-white py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm mb-6">
            <FaFileContract className="text-accent-400" />
            قوانین و مقررات
          </div>
          <h1 className="text-4xl md:text-5xl font-black mb-4">قوانین و مقررات استفاده از خدمات</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            آخرین به‌روزرسانی: فروردین ۱۴۰۴ — شرایط استفاده از خدمات الغدیر ترانزیت
          </p>
        </div>
      </div>

      {/* محتوا */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        {/* مقدمه */}
        <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 mb-12">
          <p className="text-gray-600 leading-relaxed text-lg">
            با ثبت سفارش و استفاده از خدمات <strong>شرکت حمل و نقل بین‌المللی الغدیر ترانزیت</strong>، 
            شما تمامی شرایط و قوانین زیر را پذیرفته‌اید. لطفاً قبل از استفاده از خدمات، این قوانین را 
            به دقت مطالعه فرمایید.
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
