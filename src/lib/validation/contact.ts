import { contactInputSchema, contactInquirySchema } from '../../data/schemas';
import type { ContactInquiry } from '../../data/types';

export interface ContactInquiryOptions {
  id: string;
  receivedAt: string;
}

export function createContactInquiry(
  input: unknown,
  options: ContactInquiryOptions,
): ContactInquiry {
  const parsed = contactInputSchema.parse(input);
  return contactInquirySchema.parse({
    id: options.id,
    name: parsed.name,
    email: parsed.email,
    inquiryType: parsed.inquiryType,
    message: parsed.message,
    locale: parsed.locale,
    source: 'portfolio',
    receivedAt: options.receivedAt,
  });
}

export function contactInquiryErrorCodes(input: unknown): Record<string, string> {
  const result = contactInputSchema.safeParse(input);
  if (result.success) return {};

  const fields: Record<string, string> = {};
  for (const issue of result.error.issues) {
    const key = issue.path.join('.') || 'form';
    fields[key] ??= issue.code;
  }
  return fields;
}
