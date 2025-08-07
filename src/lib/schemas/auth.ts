import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  password: z.string()
    .min(6, 'Password must be at least 6 characters')
    .regex(/[A-Za-z]/, 'Password must contain at least one letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export const forgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

export const resetPasswordSchema = z.object({
  password: z.string()
    .min(6, 'Password must be at least 6 characters')
    .regex(/[A-Za-z]/, 'Password must contain at least one letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export const artistRegistrationSchema = z.object({
  stageName: z.string().min(2, "Stage name must be at least 2 characters"),
  bio: z.string().min(10, "Bio must be at least 10 characters").max(500, "Bio must be less than 500 characters"),
  categories: z.array(z.string()).min(1, "Please select at least one category"),
  experienceYears: z.number().min(0, "Experience years must be 0 or more").max(50, "Experience years must be 50 or less"),
  languagesSpoken: z.array(z.string()).min(1, "Please specify at least one language"),
  socialMediaLinks: z.object({
    instagram: z.string().optional(),
    youtube: z.string().optional(),
    facebook: z.string().optional(),
    twitter: z.string().optional(),
  }).optional(),
  portfolioImages: z.array(z.instanceof(File)).max(10, "Maximum 10 images allowed").optional(),
  pricingTiers: z.array(z.object({
    eventType: z.enum(['social', 'corporate', 'ticketing']),
    dateType: z.enum(['normal', 'special', 'new_year']),
    basePrice: z.number().min(1, "Price must be greater than 0"),
    durationHours: z.number().min(1, "Duration must be at least 1 hour").default(2),
    includes: z.array(z.string()).optional(),
    excludes: z.array(z.string()).optional(),
    isNegotiable: z.boolean().default(false),
  })).min(1, "Please set at least one pricing tier"),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;
export type ArtistRegistrationData = z.infer<typeof artistRegistrationSchema>;