import type { Metadata } from "next";
import "./globals.css";

// فونت محلی Vazirmatn (بدون نیاز به Google Fonts)
import "@fontsource/vazirmatn/300.css";
import "@fontsource/vazirmatn/400.css";
import "@fontsource/vazirmatn/500.css";
import "@fontsource/vazirmatn/700.css";
import "@fontsource/vazirmatn/900.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://alghadirtransit.com"),
  title: {
    default: "شرکت باربری الغدیر | حمل و نقل زمینی ایران به عراق",
    template: "%s | الغدیر ترانزیت",
  },
  description:
    "شرکت الغدیر، پیشرو در حمل و نقل بین‌المللی کالا بین ایران و عراق با ناوگان مدرن و خدمات سریع و ایمن. استعلام قیمت رایگان و مشاوره تخصصی.",
  keywords: [
    "باربری",
    "حمل و نقل",
    "ایران به عراق",
    "ترانزیت کالا",
    "الغدیر",
    "حمل زمینی",
    "صادرات به عراق",
    "حمل بار به عراق",
    "شرکت حمل و نقل بین المللی",
    "باربری عراق",
  ],
  authors: [{ name: "الغدیر ترانزیت" }],
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "شرکت باربری الغدیر | حمل و نقل زمینی ایران به عراق",
    description:
      "شرکت الغدیر، پیشرو در حمل و نقل بین‌المللی کالا بین ایران و عراق با ناوگان مدرن و خدمات سریع و ایمن.",
    type: "website",
    locale: "fa_IR",
    siteName: "الغدیر",
    url: "https://alghadirtransit.com",
    images: [
      {
        url: "/images/og-image.svg",
        width: 1200,
        height: 630,
        alt: "الغدیر ترانزیت",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "شرکت باربری الغدیر | حمل و نقل زمینی ایران به عراق",
    description:
      "شرکت الغدیر، پیشرو در حمل و نقل بین‌المللی کالا بین ایران و عراق با ناوگان مدرن و خدمات سریع و ایمن.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://alghadirtransit.com",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        {/* Structured Data / Schema Markup */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "الغدیر ترانزیت",
              url: "https://alghadirtransit.com",
              logo: "https://alghadirtransit.com/favicon.ico",
              description:
                "شرکت حمل و نقل بین‌المللی کالا بین ایران و عراق",
              address: {
                "@type": "PostalAddress",
                streetAddress: "ایران، تهران، خیابان انقلاب",
                addressCountry: "IR",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+98-21-12345678",
                contactType: "customer service",
              },
              sameAs: [
                "https://instagram.com/alghadirtransit",
                "https://t.me/alghadirtransit",
                "https://linkedin.com/company/alghadirtransit",
              ],
            }),
          }}
        />
      </head>
      <body className="text-gray-800 bg-white font-vazir antialiased">
        {children}
      </body>
    </html>
  );
}