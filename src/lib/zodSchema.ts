import { z } from "zod";

export const loginSchema = z.object({
  email: z.email({ error: "Enter a valid email address" }),
  password: z.string().min(1, { error: "Enter your password" }),
});

export type LoginValues = z.infer<typeof loginSchema>;

// The password limits are the defaults of Better Auth.
export const newAccountSchema = z
  .object({
    email: z.email({ error: "Enter a valid email address" }),
    password: z
      .string()
      .min(8, { error: "Use at least 8 characters for the password" })
      .max(128, { error: "Use at most 128 characters for the password" }),
    confirmPassword: z.string(),
  })
  .refine(({ password, confirmPassword }) => password === confirmPassword, {
    error: "The two passwords are not the same",
    path: ["confirmPassword"],
  });
