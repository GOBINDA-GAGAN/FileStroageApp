import { z } from "zod";

// ==============================
// Reusable Schemas
// ==============================

export const emailSchema = z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Please enter a valid email");

export const passwordSchema = z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(32, "Password must be less than 32 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(
        /[!@#$%^&*(),.?":{}|<>]/,
        "Password must contain at least one special character"
    );

// ==============================
// Register Schema
// ==============================

export const registerSchema = z.object({
    name: z
        .string()
        .trim()
        .min(3, "Name must be at least 3 characters")
        .max(50, "Name must be less than 50 characters"),

    email: emailSchema,

    password: passwordSchema,
     profilePic: z.string().url().optional(),
});

// ==============================
// Login Schema
// ==============================

export const loginSchema = z.object({
    email: emailSchema,

    password: z
        .string()
        .min(1, "Password is required"),
});

export type RegisterSchemaType = z.infer<typeof registerSchema>;
export type loginSchemaType = z.infer<typeof loginSchema>;