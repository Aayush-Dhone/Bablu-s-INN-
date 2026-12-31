import { NextResponse } from 'next/server';
import { mkdir, readFile, writeFile } from 'fs/promises';
import path from 'path';
import { ROOMS } from '@/data/rooms';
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

  const roomName =
    ROOMS.find((r) => r.slug === input.roomSlug)?.name ?? input.roomSlug;
  const alertText = [
    `New Bablu's INN Inquiry (${inquiryId})`,
    `Name: ${input.guestName}`,
    `Contact: ${input.contact}`,
    `Room: ${roomName}`,
    `Check-in: ${input.checkIn}`,
    `Check-out: ${input.checkOut}`,
    `Guests: ${input.guests}`,
    input.notes ? `Notes: ${input.notes}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const deskPhone = process.env.DESK_WHATSAPP_NUMBER ?? '919284897997';
  const twilioSid = process.env.TWILIO_ACCOUNT_SID;
  const twilioToken = process.env.TWILIO_AUTH_TOKEN;
  const twilioFrom = process.env.TWILIO_WHATSAPP_FROM ?? 'whatsapp:+14155238886';

  if (twilioSid && twilioToken) {
    try {
      const toNumber = deskPhone.startsWith('whatsapp:')
        ? deskPhone
        : `whatsapp:+${deskPhone.replace(/^\+/, '')}`;
      const fromNumber = twilioFrom.startsWith('whatsapp:')
        ? twilioFrom
        : `whatsapp:${twilioFrom}`;

      const formBody = new URLSearchParams({
        From: fromNumber,
        To: toNumber,
        Body: alertText,
      });

      const authHeader = Buffer.from(`${twilioSid}:${twilioToken}`).toString('base64');
      await fetch(
        `https://api.twilio.com/2010-04-01/Accounts/${encodeURIComponent(twilioSid)}/Messages.json`,
        {
          method: 'POST',
          headers: {
            Authorization: `Basic ${authHeader}`,
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: formBody.toString(),
        }
      );
    } catch {
      // Do not fail guest submission if Twilio is temporarily unreachable
    }
  } else if (process.env.CALLMEBOT_API_KEY) {
    try {
      const url = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(
        deskPhone
      )}&text=${encodeURIComponent(alertText)}&apikey=${encodeURIComponent(
        process.env.CALLMEBOT_API_KEY
      )}`;
      await fetch(url);
    } catch {
      // Do not fail guest submission if notification service is temporarily unreachable
    }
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
