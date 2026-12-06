import { describe, expect, it } from 'vitest';
import { contactInquiryErrorCodes, createContactInquiry } from '../../src/lib/validation/contact';

const valid = {
  name: 'Ada Lovelace',
  email: 'ada@example.org',
  inquiryType: 'freelance' as const,
  message: 'I would like to discuss a small internal workflow project.',
  locale: 'en' as const,
  turnstileToken: 'test-token',
  company: '',
};

describe('contact inquiry normalization', () => {
  it('creates a normalized inquiry with server-generated fields', () => {
    const inquiry = createContactInquiry(valid, {
      id: crypto.randomUUID(),
      receivedAt: '2026-12-05T21:00:00.000Z',
    });

    expect(inquiry.source).toBe('portfolio');
    expect(inquiry.receivedAt).toBe('2026-12-05T21:00:00.000Z');
    expect(inquiry.email).toBe('ada@example.org');
    expect(inquiry.locale).toBe('en');
  });

  it('rejects an invalid email', () => {
    expect(() =>
      createContactInquiry(
        { ...valid, email: 'not-an-email' },
        {
          id: crypto.randomUUID(),
          receivedAt: new Date().toISOString(),
        },
      ),
    ).toThrow();
    expect(contactInquiryErrorCodes({ ...valid, email: 'not-an-email' }).email).toBeDefined();
  });

  it('rejects a filled honeypot', () => {
    expect(() =>
      createContactInquiry(
        { ...valid, company: 'bot' },
        {
          id: crypto.randomUUID(),
          receivedAt: new Date().toISOString(),
        },
      ),
    ).toThrow();
  });

  it('rejects a too-short message', () => {
    expect(contactInquiryErrorCodes({ ...valid, message: 'short' }).message).toBeDefined();
  });

  it('accepts the four inquiry types', () => {
    for (const inquiryType of ['employment', 'freelance', 'collaboration', 'general'] as const) {
      const inquiry = createContactInquiry(
        { ...valid, inquiryType },
        {
          id: crypto.randomUUID(),
          receivedAt: new Date().toISOString(),
        },
      );
      expect(inquiry.inquiryType).toBe(inquiryType);
    }
  });
});
