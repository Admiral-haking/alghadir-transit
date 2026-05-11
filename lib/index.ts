// Config
export { env } from "@/lib/config/env";

// Constants
export { SITE, API, COLORS } from "@/lib/constants";

// Validations
export { contactSchema, validateContactInput } from "@/lib/validations/contact";

// Services
export { sendEmail, buildContactEmailHtml } from "@/lib/services/email";
export { saveContactRecord, getAllContactRecords } from "@/lib/services/storage";
export { readAllContent, saveAllContent, getContentSection, updateContentSection } from "@/lib/services/content";

// Hooks
export { useContent, getContentValue } from "@/lib/hooks/useContent";

// Types
export type {
  SiteConfig, NavLink, Service, FleetItem, ProcessStep,
  Stat, Testimonial, CoverageCity, FAQItem, AboutFeature,
  ContactFormInput, ContactRecord, SocialLink, IranCity,
  MasterContent, DashboardStats, ApiResponse,
  ContactFormData, FormStatus, EmailOptions,
} from "@/types/api";
