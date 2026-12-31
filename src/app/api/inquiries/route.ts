import { NextResponse } from 'next/server';
import { mkdir, readFile, writeFile } from 'fs/promises';
import path from 'path';
import { validateInquiry } from '@/lib/validateInquiry';
import type { BookingInquiryInput } from '@/types/lodge';

export async function POST(request: Request) {
  let body: Partial<BookingInquiryInput>;
  try {
    body = (await request.json()) as Partial<BookingInquiryInput>;
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON payload.' },
      { status: 400 }
    );
  }

  const input: BookingInquiryInput = {
    guestName: typeof body.guestName === 'string' ? body.guestName : '',
    contact: typeof body.contact === 'string' ? body.contact : '',
    roomSlug: typeof body.roomSlug === 'string' ? body.roomSlug : 'standard-room',
    checkIn: typeof body.checkIn === 'string' ? body.checkIn : '',
    checkOut: typeof body.checkOut === 'string' ? body.checkOut : '',
    guests: typeof body.guests === 'number' ? body.guests : Number(body.guests ?? 1),
    notes: typeof body.notes === 'string' ? body.notes.trim() : undefined,
  };

  const validation = validateInquiry(input);
  if (!validation.valid) {
    return NextResponse.json(
      { error: 'Validation failed.', errors: validation.errors },
      { status: 400 }
    );
  }

  const inquiryId = `BI-${Date.now().toString(36).toUpperCase()}`;

  try {
    const dataDir = path.join(process.cwd(), 'data');
    const filePath = path.join(dataDir, 'inquiries.json');
    await mkdir(dataDir, { recursive: true });
    let existing: unknown[] = [];
    try {
      const raw = await readFile(filePath, 'utf-8');
      existing = JSON.parse(raw) as unknown[];
    } catch {
      existing = [];
    }
    existing.push({
      inquiryId,
      ...input,
      createdAt: new Date().toISOString(),
    });
    await writeFile(filePath, JSON.stringify(existing, null, 2), 'utf-8');
  } catch {
    // Non-fatal in read-only serverless environments; WhatsApp handoff still proceeds
  }

  return NextResponse.json(
    {
      inquiryId,
      status: 'received',
      message: "Thank you! Your inquiry for Bablu's INN has been received. We will contact you shortly.",
    },
    { status: 201 }
  );
}
