import { describe, expect, it } from 'vitest';
import { validateInquiry } from '../validateInquiry';

describe('validateInquiry', () => {
  const validPayload = {
    guestName: 'Aarav Sharma',
    contact: '+91 9876543210',
    roomSlug: 'deluxe-room',
    checkIn: '2026-12-31',
    checkOut: '2027-01-02',
    guests: 2,
    notes: 'Early check-in requested',
  };

  it('accepts a valid inquiry', () => {
    const result = validateInquiry(validPayload);
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual({});
  });

  it('rejects blank or whitespace-only guest name', () => {
    const result = validateInquiry({ ...validPayload, guestName: '   ' });
    expect(result.valid).toBe(false);
    expect(result.errors.guestName).toBeDefined();
  });

  it('rejects invalid contact info', () => {
    const result = validateInquiry({ ...validPayload, contact: 'abc' });
    expect(result.valid).toBe(false);
    expect(result.errors.contact).toBeDefined();
  });

  it('rejects check-out date on or before check-in date', () => {
    const sameDay = validateInquiry({ ...validPayload, checkOut: validPayload.checkIn });
    expect(sameDay.valid).toBe(false);
    expect(sameDay.errors.checkOut).toBeDefined();

    const earlier = validateInquiry({ ...validPayload, checkOut: '2026-12-30' });
    expect(earlier.valid).toBe(false);
    expect(earlier.errors.checkOut).toBeDefined();
  });

  it('rejects guest count below 1', () => {
    const result = validateInquiry({ ...validPayload, guests: 0 });
    expect(result.valid).toBe(false);
    expect(result.errors.guests).toBeDefined();
  });
});
