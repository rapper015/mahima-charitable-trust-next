import { z } from 'zod';

export const userSchema = z.object({
  userName: z
    .string()
    .min(3, { message: 'Username must be at least 3 characters' }),

  password: z
    .string()
    .min(6, { message: 'Password must be at least 6 characters' })
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&\-_.])[A-Za-z\d@$!%*?&\-_.]{6,}$/,
      {
        message:
          'Password must include uppercase, lowercase, number, and special character',
      }
    ),
});

export const donationSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  phoneNumber: z
    .string()
    .regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit phone number'),
  email: z
    .union([z.string().email('Invalid email'), z.literal('')])
    .optional()
    .transform((val) => (val === '' ? undefined : val)),
  amount: z.preprocess(
    (val) => {
      if (typeof val === "string" || typeof val === "number") {
        const num = Number(val);
        return isNaN(num) ? undefined : num;
      }
      return undefined;
    },
    z.number({
      required_error: "Amount is required",
      invalid_type_error: "Amount must be a number",
    }).min(1, { message: "Amount must be at least 1" })
  ),
  paymentType: z.enum(['one-time', 'recurring']),
  gateway: z.enum(['razorpay', 'paypal']),
});

export const weeklyMessageSchema = z.object({
  scripture: z.string().min(1, 'Scripture is required'),
  passageReference: z.string().min(1, 'Passage is required'),
  sermonBody: z.string().min(1, 'Sermon body is required'),
  prayerPoint: z.string().min(1, 'Prayer point is required'),
  publishDate: z.union([
  z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: 'Invalid date string',
  }).transform((val) => new Date(val)),

  z.instanceof(Date)
])
});

export const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Enter a valid phone number"),
  message: z.string().min(1, "Message is required"),
})