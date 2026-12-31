import { describe, expect, it } from 'vitest';
import { POST } from '../route';

describe('POST /api/inquiries', () => {
  it('returns 201 with an inquiryId for a valid payload', async () => {
    const req = new Request('http://localhost/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        guestName: 'Priya Deshmukh',
        contact: 'priya@example.com',
        roomSlug: 'standard-room',
        checkIn: '2026-12-31',
        checkOut: '2027-01-03',
        guests: 2,
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(201);
    const data = await res.json();
    expect(data.inquiryId).toMatch(/^BI-/);
    expect(data.status).toBe('received');
  });

  it('returns 400 for invalid dates or missing fields', async () => {
    const req = new Request('http://localhost/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        guestName: '   ',
        contact: 'bad',
        roomSlug: 'standard-room',
        checkIn: '2027-01-05',
        checkOut: '2027-01-02',
        guests: 2,
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(400);
    const data = await res.json();
    expect(data.errors.guestName).toBeDefined();
    expect(data.errors.contact).toBeDefined();
    expect(data.errors.checkOut).toBeDefined();
  });
});
