"use client";
import { useState } from "react";
import { FaImage, FaTruck } from "react-icons/fa";

interface ImagePlaceholderProps {
  src: string;
  alt: string;
  className?: string;
  icon?: React.ReactNode;
}

/**
 * کامپوننت تصویر با قابلیت fallback
 * اگر تصویر واقعی وجود نداشته باشد، یک placeholder گرادیان نمایش می‌دهد
 */
const ImagePlaceholder: React.FC<ImagePlaceholderProps> = ({
  src,
  alt,
  className = "",
  icon,
}) => {
  const [error, setError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (error || !src) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-brand-800 to-brand-700 ${className}`}
      >
        <div className="text-center text-white/60">
          <div className="text-5xl mb-2">{icon || <FaTruck />}</div>
          <span className="text-xs font-bold tracking-wider opacity-50">الغدیر</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-brand-800 to-brand-700 animate-pulse">
          <FaImage className="text-white/30 text-3xl" />
        </div>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className={`w-full h-full object-cover transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
      />
    </div>
  );
};

export default ImagePlaceholder;