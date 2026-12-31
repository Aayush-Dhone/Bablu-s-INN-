# Bablu's INN — Phase 1 Design Spec

**Date:** 2026-12-30
**Property:** Bablu's INN, Sawangi Meghe, Wardha (full street address to be added later)
**Phase:** 1 — Showcase + Booking Inquiry (structured for Phase 2 Full Online Booking)

## Goal
Build a fast, mobile-first, SEO-friendly website for **Bablu's INN** that showcases rooms, amenities, gallery, and location in Sawangi Meghe, Wardha, and lets guests submit booking inquiries.

## Tech Stack
- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS
- **Testing:** Vitest + React Testing Library (unit/component & API validation tests)

## Architecture & Pages
1. **Home (`/`)**
   - Hero section with Bablu's INN branding, Sawangi Meghe, Wardha tagline, and primary **Inquire / Book Now** CTA.
   - Quick highlights (location convenience, comfort, key amenities).
   - Featured rooms preview linking to `/rooms`.
2. **Rooms & Rates (`/rooms`)**
   - Typed room catalog (`src/data/rooms.ts`) with Standard, Deluxe, and Family room entries (name, capacity, nightly tariff, amenities, image placeholder).
   - Each room links to `/contact?room=<slug>` to pre-select the room in the inquiry form.
3. **Amenities & Gallery (`/gallery`)**
   - Key facilities list (Wi-Fi, AC, Parking, 24/7 Front Desk, etc.) and responsive photo grid.
4. **Location & Booking Inquiry (`/contact`)**
   - Sawangi Meghe, Wardha location card with placeholder for full street address and map embed.
   - Click-to-call / WhatsApp / Email links.
   - Booking Inquiry Form: guest name, phone/email, check-in date, check-out date, room type, guest count, and optional notes.
   - Submits to `POST /api/inquiries` with server-side validation.

## Phase 2 Readiness
- `Room` and `BookingInquiry` types live in `src/types/lodge.ts` so Phase 2 can add availability checking and payment gateways without rewriting UI or data contracts.
