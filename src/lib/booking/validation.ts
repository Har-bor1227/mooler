import { z } from "zod";

function normalizeDigits(value: string) {
  return value
    .replace(/[۰-۹]/g, (digit) =>
      String(
        "۰۱۲۳۴۵۶۷۸۹".indexOf(digit),
      ),
    )
    .replace(/[٠-٩]/g, (digit) =>
      String(
        "٠١٢٣٤٥٦٧٨٩".indexOf(digit),
      ),
    );
}

export const createBookingSchema = z.object({
  date: z
    .string()
    .regex(
      /^\d{4}-\d{2}-\d{2}$/,
      "تاریخ نامعتبر است.",
    ),

  startTime: z
    .string()
    .regex(
      /^\d{2}:\d{2}$/,
      "ساعت نامعتبر است.",
    ),

  firstName: z
    .string()
    .trim()
    .min(2, "نام را وارد کنید.")
    .max(60),

  lastName: z
    .string()
    .trim()
    .min(2, "نام خانوادگی را وارد کنید.")
    .max(80),

  phone: z
    .string()
    .transform(normalizeDigits)
    .refine(
      (value) => /^09\d{9}$/.test(value),
      "شماره موبایل معتبر نیست.",
    ),

  trackingCode: z
    .string()
    .trim()
    .min(
      3,
      "کد پیگیری تراکنش را وارد کنید.",
    )
    .max(80),

  paymentCardId: z.coerce.number().int().positive(),
});

export type CreateBookingInput = z.input<
  typeof createBookingSchema
>;