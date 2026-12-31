'use client';

import { useState, type FormEvent } from 'react';
import { ROOMS } from '@/data/rooms';
import { validateInquiry } from '@/lib/validateInquiry';

interface InquiryFormProps {
  initialRoomSlug?: string;
}

export function InquiryForm({ initialRoomSlug }: InquiryFormProps) {
  const validInitialSlug = ROOMS.some((r) => r.slug === initialRoomSlug)
    ? (initialRoomSlug as string)
    : ROOMS[0].slug;

  const [guestName, setGuestName] = useState('');
  const [contact, setContact] = useState('');
  const [roomSlug, setRoomSlug] = useState(validInitialSlug);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<{
    inquiryId: string;
    message: string;
    whatsappUrl: string;
  } | null>(null);
  const [serverError, setServerError] = useState('');

  async function submitInquiry() {
    setServerError('');
    setConfirmation(null);

    const payload = {
      guestName,
      contact,
      roomSlug,
      checkIn,
      checkOut,
      guests,
      notes,
    };

    const validation = validateInquiry(payload);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        setServerError(data.error || 'Unable to submit inquiry.');
        return;
      }

      const roomName =
        ROOMS.find((r) => r.slug === roomSlug)?.name ?? roomSlug;
      const waText = [
        `Hello Bablu's INN, I have a booking inquiry (${data.inquiryId}):`,
        `Name: ${guestName}`,
        `Contact: ${contact}`,
        `Room: ${roomName}`,
        `Check-in: ${checkIn}`,
        `Check-out: ${checkOut}`,
        `Guests: ${guests}`,
        notes ? `Notes: ${notes}` : '',
      ]
        .filter(Boolean)
        .join('\n');
      const whatsappUrl = `https://wa.me/919284897997?text=${encodeURIComponent(waText)}`;

      setConfirmation({
        inquiryId: data.inquiryId,
        message: data.message,
        whatsappUrl,
      });
      setGuestName('');
      setContact('');
      setNotes('');
    } catch {
      setServerError('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmation) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-[#B7D7C5] bg-white p-8 shadow-xs text-center"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B45309]">
          Reference ID: {confirmation.inquiryId}
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-[#1C2B25]">
          Thank You for Your Inquiry!
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#46554F]">
          {confirmation.message}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={confirmation.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full bg-[#1C2B25] px-6 py-2.5 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#2B3F37]"
          >
            Send Details on WhatsApp →
          </a>
          <button
            type="button"
            onClick={() => setConfirmation(null)}
            className="inline-flex items-center rounded-full border border-[#D8CFC0] px-5 py-2.5 text-sm font-medium text-[#1C2B25] transition-colors hover:bg-[#F3EDE2]"
          >
            Submit Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void submitInquiry();
      }}
      noValidate
      className="rounded-2xl border border-[#E6DFD3] bg-white p-6 shadow-xs sm:p-8"
    >
      <h2 className="font-serif text-2xl font-semibold text-[#1C2B25]">
        Booking Inquiry
      </h2>
      <p className="mt-1 text-sm text-[#5B6963]">
        Send your preferred dates and room type. We&apos;ll confirm availability
        shortly.
      </p>

      {serverError && (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          {serverError}
        </div>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="guestName" className="block text-sm font-medium text-[#1C2B25]">
            Full Name *
          </label>
          <input
            id="guestName"
            name="guestName"
            type="text"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            placeholder="e.g. Aarav Sharma"
            className="mt-1.5 w-full rounded-lg border border-[#D8CFC0] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1C2B25] focus:border-[#B45309] focus:outline-none"
          />
          {errors.guestName && (
            <p className="mt-1 text-xs text-red-700">{errors.guestName}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact" className="block text-sm font-medium text-[#1C2B25]">
            Phone Number or Email *
          </label>
          <input
            id="contact"
            name="contact"
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="+91 98765 43210 or name@example.com"
            className="mt-1.5 w-full rounded-lg border border-[#D8CFC0] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1C2B25] focus:border-[#B45309] focus:outline-none"
          />
          {errors.contact && (
            <p className="mt-1 text-xs text-red-700">{errors.contact}</p>
          )}
        </div>

        <div>
          <label htmlFor="roomSlug" className="block text-sm font-medium text-[#1C2B25]">
            Room Type
          </label>
          <select
            id="roomSlug"
            name="roomSlug"
            value={roomSlug}
            onChange={(e) => setRoomSlug(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[#D8CFC0] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1C2B25] focus:border-[#B45309] focus:outline-none"
          >
            {ROOMS.map((room) => (
              <option key={room.slug} value={room.slug}>
                {room.name} (₹{room.tariffPerNight}/night)
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="guests" className="block text-sm font-medium text-[#1C2B25]">
            Guests
          </label>
          <input
            id="guests"
            name="guests"
            type="number"
            min={1}
            max={10}
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="mt-1.5 w-full rounded-lg border border-[#D8CFC0] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1C2B25] focus:border-[#B45309] focus:outline-none"
          />
          {errors.guests && (
            <p className="mt-1 text-xs text-red-700">{errors.guests}</p>
          )}
        </div>

        <div>
          <label htmlFor="checkIn" className="block text-sm font-medium text-[#1C2B25]">
            Check-in Date *
          </label>
          <input
            id="checkIn"
            name="checkIn"
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[#D8CFC0] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1C2B25] focus:border-[#B45309] focus:outline-none"
          />
          {errors.checkIn && (
            <p className="mt-1 text-xs text-red-700">{errors.checkIn}</p>
          )}
        </div>

        <div>
          <label htmlFor="checkOut" className="block text-sm font-medium text-[#1C2B25]">
            Check-out Date *
          </label>
          <input
            id="checkOut"
            name="checkOut"
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[#D8CFC0] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1C2B25] focus:border-[#B45309] focus:outline-none"
          />
          {errors.checkOut && (
            <p className="mt-1 text-xs text-red-700">{errors.checkOut}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="notes" className="block text-sm font-medium text-[#1C2B25]">
            Special Requests (Optional)
          </label>
          <textarea
            id="notes"
            name="notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Early check-in, extra bedding, etc."
            className="mt-1.5 w-full rounded-lg border border-[#D8CFC0] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1C2B25] focus:border-[#B45309] focus:outline-none"
          />
        </div>
      </div>

      <button
        type="button"
        onClick={() => void submitInquiry()}
        disabled={submitting}
        className="mt-6 w-full rounded-full bg-[#B45309] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#92400E] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? 'Submitting Inquiry...' : 'Submit Booking Inquiry'}
      </button>
    </form>
  );
}
