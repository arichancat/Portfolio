import { z } from "zod";

/**
 * Schema for validating optional public API query parameters or health checks.
 * Treats all user-supplied input as untrusted.
 */
export const healthQuerySchema = z.object({
  ping: z
    .string()
    .trim()
    .max(32, "Query parameter too long")
    .regex(/^[a-zA-Z0-9_-]*$/, "Invalid characters")
    .optional(),
});

/**
 * Validates that a URL uses an allowed, safe protocol (https, http, or mailto).
 * Prevents javascript:, data:, or vbscript: injection.
 */
export const safeUrlSchema = z
  .string()
  .trim()
  .refine((val) => {
    if (val.startsWith("mailto:")) return true;
    try {
      const parsed = new URL(val);
      return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch {
      return false;
    }
  }, "Unsafe or malformed URL");

/**
 * Escapes HTML special characters in plain text strings.
 */
export function sanitizePlainText(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");
}
