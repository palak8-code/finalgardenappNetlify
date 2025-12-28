import { z } from 'zod';

// Validation schemas for admin forms
// These ensure safe input by restricting characters and length

// Safe text pattern - allows alphanumeric, spaces, hyphens, and common punctuation
const safeTextPattern = /^[\p{L}\p{N}\s\-.,!?'"()]+$/u;

// Emoji pattern - allows only emoji characters (limited length)
const emojiPattern = /^[\p{Emoji}\p{Emoji_Presentation}\p{Emoji_Modifier}\p{Emoji_Modifier_Base}\p{Emoji_Component}]+$/u;

// Safe color pattern - allows common CSS color names or hex values
const safeColorPattern = /^(#[0-9a-fA-F]{3,8}|[a-zA-Z]{1,30})$/;

export const plantTypeSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Name is required')
    .max(100, 'Name must be less than 100 characters')
    .refine(
      (val) => safeTextPattern.test(val),
      'Name contains invalid characters'
    ),
  icon: z
    .string()
    .trim()
    .min(1, 'Icon is required')
    .max(10, 'Icon must be 10 characters or less')
});

export const activityTypeSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Name is required')
    .max(100, 'Name must be less than 100 characters')
    .refine(
      (val) => safeTextPattern.test(val),
      'Name contains invalid characters'
    ),
  icon: z
    .string()
    .trim()
    .min(1, 'Icon is required')
    .max(10, 'Icon must be 10 characters or less'),
  color: z
    .string()
    .trim()
    .min(1, 'Color is required')
    .max(30, 'Color must be less than 30 characters')
    .refine(
      (val) => safeColorPattern.test(val),
      'Color must be a valid color name or hex value'
    )
});

// Validation helper function - returns data or null, and error message
export function validateInput<T>(
  schema: z.ZodSchema<T>,
  data: unknown
): { data: T | null; error: string | null } {
  const result = schema.safeParse(data);
  if (result.success) {
    return { data: result.data, error: null };
  }
  // Get the first error message
  const firstError = result.error.errors[0];
  return { data: null, error: firstError?.message || 'Validation failed' };
}
