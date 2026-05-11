/**
 * انواع داده‌های مشترک پروژه
 */

// ======================== Site Config ========================
export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface SiteConfig {
  _id?: string;
  companyName: string;
  fullName: string;
  slogan: string;
  description: string;
  phone: string;
  mobile: string;
  email: string;
  address: string;
  yearEstablished: string;
  whatsappNumber: string;
  workingHours: string;
  socialLinks: SocialLink[];
}

// ======================== Navigation ========================
export interface NavLink {
  _id?: string;
  order?: number;
  active?: boolean;
  id: string;
  label: string;

}

// ======================== Services ========================
export interface Service {
  _id?: string;
  order?: number;
  active?: boolean;
  title: string;
  desc: string;
  icon: string;

}

// ======================== Fleet ========================
export interface FleetItem {
  _id?: string;
  order?: number;
  active?: boolean;
  name: string;
  img: string;
  desc: string;

}

// ======================== Process ========================
export interface ProcessStep {
  _id?: string;
  title: string;
  desc: string;
  icon: string;
  time: string;
  details: string[];
  documents: string[];
  badge?: string;

}

// ======================== Stats ========================
export interface Stat {
  _id?: string;
  order?: number;
  active?: boolean;
  label: string;
  value: string;
  suffix?: string;

}

// ======================== Testimonials ========================
export interface Testimonial {
  _id?: string;
  order?: number;
  active?: boolean;
  name: string;
  role: string;
  text: string;
  avatar: string;
  rating: number;

}

// ======================== Coverage ========================
export interface CoverageCity {
  _id?: string;
  name: string;
  id: string;
  x?: number;
  y?: number;
  lat: number;
  lng: number;
  province: string;
  active?: boolean;
}

export interface IranCity {
  _id?: string;
  name: string;
  id: string;
  lat: number;
  lng: number;
  province: string;
  isBorder: boolean;
  active: boolean;
}

// ======================== FAQ ========================
export interface FAQItem {
  _id?: string;
  order?: number;
  active?: boolean;
  question: string;
  answer: string;

}

// ======================== About ========================
export interface AboutFeature {
  _id?: string;
  order?: number;
  active?: boolean;
  text: string;

}

// ======================== Master Content ========================
export interface MasterContent {
  siteConfig?: SiteConfig;
  navLinks?: NavLink[];
  services?: Service[];
  fleetItems?: FleetItem[];
  processSteps?: ProcessStep[];
  stats?: Stat[];
  testimonials?: Testimonial[];
  coverageCities?: CoverageCity[];
  iranCities?: IranCity[];
  faqItems?: FAQItem[];
  aboutFeatures?: AboutFeature[];
}

// ======================== Contact ========================
export interface ContactFormInput {
  name: string;
  email?: string;
  phone?: string;
  subject?: string;
  message: string;
}

export interface ContactRecord extends ContactFormInput {
  id: string;
  createdAt: string;
  ip?: string;
  userAgent?: string;
}

// ======================== API Response ========================
export interface ApiSuccessResponse<T = unknown> {
  success: true;
  message: string;
  data?: T;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  errors?: { field: string; message: string }[];
}

export type ApiResponse<T = unknown> = ApiSuccessResponse<T> | ApiErrorResponse;

// ======================== Storage ========================
export interface StorageCollection {
  contacts: ContactRecord[];
}

// ======================== Dashboard Stats ========================
export interface DashboardStats {
  totalContacts: number;
  todayContacts: number;
  totalServices: number;
  totalProcessSteps: number;
  totalTestimonials: number;
  totalFleet: number;
  totalFAQ: number;
}

// ======================== Backward Compatibility ========================
export interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export type FormStatus = "idle" | "sending" | "success" | "error";
