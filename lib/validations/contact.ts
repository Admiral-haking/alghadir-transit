import { z } from "zod";
import type { ContactFormInput } from "@/types/api";

/**
 * اسکیمای اعتبارسنجی فرم تماس با Zod
 */
export const contactSchema = z.object({
  name: z
    .string()
    .min(2, "نام باید حداقل ۲ حرف باشد")
    .max(100, "نام حداکثر ۱۰۰ حرف")
    .trim(),

  email: z
    .string()
    .email("ایمیل معتبر نیست")
    .optional()
    .or(z.literal("")),

  phone: z
    .string()
    .regex(/^[\d\+\-\(\)\s]{7,20}$/, "شماره تماس معتبر نیست (مثال: ۰۹۱۲۳۴۵۶۷۸۹)")
    .optional()
    .or(z.literal("")),

  subject: z
    .string()
    .max(200, "موضوع حداکثر ۲۰۰ حرف")
    .optional()
    .or(z.literal("")),

  message: z
    .string()
    .min(10, "پیام باید حداقل ۱۰ حرف باشد")
    .max(5000, "پیام حداکثر ۵۰۰۰ حرف")
    .trim(),
});

export type ContactValidationResult = z.infer<typeof contactSchema>;

/**
 * اعتبارسنجی داده‌های فرم تماس
 * در صورت موفقیت: داده‌های پالایش‌شده را برمی‌گرداند
 * در صورت خطا: پیام‌های خطا را برمی‌گرداند
 */
export function validateContactInput(
  input: unknown
):
  | { success: true; data: ContactFormInput }
  | { success: false; errors: { field: string; message: string }[] } {
  const result = contactSchema.safeParse(input);

  if (result.success) {
    return {
      success: true,
      data: result.data as ContactFormInput,
    };
  }

  const errors = result.error.issues.map((issue) => ({
    field: issue.path.join(".") || "general",
    message: issue.message,
  }));

  return { success: false, errors };
}
