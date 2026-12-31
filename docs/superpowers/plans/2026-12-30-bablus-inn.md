# Bablu's INN Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the Phase 1 Showcase + Booking Inquiry website for Bablu's INN (Sawangi Meghe, Wardha) using Next.js, TypeScript, and Tailwind CSS.

**Architecture:** Next.js App Router application with typed room/amenity data in `src/data/`, shared domain types in `src/types/lodge.ts`, a validated `POST /api/inquiries` route handler, and responsive pages (`/`, `/rooms`, `/gallery`, `/contact`).

**Tech Stack:** Next.js (App Router), TypeScript, Tailwind CSS, Vitest, React Testing Library

**Spec:** `docs/superpowers/specs/2026-12-30-bablus-inn-design.md`

## Global Constraints
- Property name must always appear as **Bablu's INN**.
- Location must reference **Sawangi Meghe, Wardha** (with a clearly marked placeholder for the full street address).
- All interactive forms and API routes must validate inputs server-side and client-side.
- Mobile-first responsive layout; no horizontal overflow on 375px viewports.

## Review Focus
- **Check-out date before or equal to check-in date:** `POST /api/inquiries` and the inquiry form must reject `checkOut <= checkIn` with a clear validation error.
- **Missing or invalid contact info:** Inquiry submission must require a valid phone number or email address and return HTTP 400 on invalid payloads.
- **Unknown `?room=` query parameter on `/contact`:** If a user visits `/contact?room=invalid`, the form must gracefully fall back to the default room selection without crashing.
- **Empty/whitespace-only guest name:** Validation must trim strings and reject blank names.
- **Double-submit on slow networks:** The inquiry submit button must disable while submitting to prevent duplicate requests.

---

### Task 1: Scaffold Next.js + TypeScript + Tailwind + Vitest Project

**Files:**
- Create: `package.json`, `tsconfig.json`, `vitest.config.ts`, `src/app/layout.tsx`, `src/app/globals.css`

- [ ] **Step 1: Initialize Next.js project**
  Run `npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --yes` in `e:\Lodge web`.
- [ ] **Step 2: Install Vitest & React Testing Library**
  Run `npm install -D vitest @vitejs/plugin-react @testing-library/react @testing-library/jest-dom jsdom`.
- [ ] **Step 3: Configure `vitest.config.ts`**
  Create `vitest.config.ts` with `jsdom` environment and `@/` path alias.
- [ ] **Step 4: Verify setup**
  Run `npm run build` and `npx vitest run` (expect 0 tests, clean exit).
- [ ] **Step 5: Commit**
  `git init && git add . && git commit -m "chore: scaffold Next.js + TypeScript + Tailwind + Vitest"`

---

### Task 2: Domain Types, Room Data & Inquiry Validation

**Files:**
- Create: `src/types/lodge.ts`
- Create: `src/data/rooms.ts`
- Create: `src/lib/validateInquiry.ts`
- Test: `src/lib/__tests__/validateInquiry.test.ts`

- [ ] **Step 1: Write failing validation tests**
  Test valid inquiry, `checkOut <= checkIn`, blank guest name, missing phone/email, and guest count `< 1`.
- [ ] **Step 2: Run tests to verify failure**
  Run `npx vitest run src/lib/__tests__/validateInquiry.test.ts`.
- [ ] **Step 3: Implement `src/types/lodge.ts`, `src/data/rooms.ts`, and `src/lib/validateInquiry.ts`**
  Define `Room`, `Amenity`, and `BookingInquiry` types; populate Standard, Deluxe, and Family rooms; implement `validateInquiry()`.
- [ ] **Step 4: Run tests to verify pass**
  Run `npx vitest run src/lib/__tests__/validateInquiry.test.ts`.
- [ ] **Step 5: Commit**
  `git add src/types src/data src/lib && git commit -m "feat: add lodge types, room catalog, and inquiry validation"`

---

### Task 3: Booking Inquiry API Route (`POST /api/inquiries`)

**Files:**
- Create: `src/app/api/inquiries/route.ts`
- Test: `src/app/api/inquiries/__tests__/route.test.ts`

- [ ] **Step 1: Write failing API route tests**
  Test 201 Created for valid payload and 400 Bad Request for invalid dates/missing fields.
- [ ] **Step 2: Run tests to verify failure**
  Run `npx vitest run src/app/api/inquiries/__tests__/route.test.ts`.
- [ ] **Step 3: Implement `POST /api/inquiries`**
  Parse JSON, run `validateInquiry()`, return 400 with field errors or 201 with confirmation ID.
- [ ] **Step 4: Run tests to verify pass**
  Run `npx vitest run src/app/api/inquiries/__tests__/route.test.ts`.
- [ ] **Step 5: Commit**
  `git add src/app/api/inquiries && git commit -m "feat: add POST /api/inquiries endpoint"`

---

### Task 4: Shared Layout, Navbar, Footer & Home Page (`/`)

**Files:**
- Modify: `src/app/layout.tsx`
- Create: `src/components/Navbar.tsx`
- Create: `src/components/Footer.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Build `Navbar` and `Footer`**
  Include links to `/`, `/rooms`, `/gallery`, `/contact`, and Bablu's INN Sawangi Meghe, Wardha branding.
- [ ] **Step 2: Build Home Page (`/`)**
  Hero section with primary **Inquire / Book Now** CTA, key highlights, and featured rooms preview.
- [ ] **Step 3: Verify build**
  Run `npm run build`.
- [ ] **Step 4: Commit**
  `git add src/app/layout.tsx src/app/page.tsx src/components && git commit -m "feat: add layout, navbar, footer, and home page"`

---

### Task 5: Rooms (`/rooms`) & Gallery/Amenities (`/gallery`) Pages

**Files:**
- Create: `src/app/rooms/page.tsx`
- Create: `src/app/gallery/page.tsx`

- [ ] **Step 1: Build `/rooms` page**
  Render room cards from `src/data/rooms.ts` with tariff, capacity, amenities, and **Inquire for this Room** link to `/contact?room=<slug>`.
- [ ] **Step 2: Build `/gallery` page**
  Render amenities grid and responsive photo gallery placeholders.
- [ ] **Step 3: Verify build**
  Run `npm run build`.
- [ ] **Step 4: Commit**
  `git add src/app/rooms src/app/gallery && git commit -m "feat: add rooms and gallery pages"`

---

### Task 6: Contact & Booking Inquiry Page (`/contact`)

**Files:**
- Create: `src/components/InquiryForm.tsx`
- Create: `src/app/contact/page.tsx`
- Test: `src/components/__tests__/InquiryForm.test.tsx`

- [ ] **Step 1: Write failing `InquiryForm` tests**
  Test pre-selecting `?room=` (and fallback on unknown slug), client-side date validation, and submit button disabled state while submitting.
- [ ] **Step 2: Run tests to verify failure**
  Run `npx vitest run src/components/__tests__/InquiryForm.test.tsx`.
- [ ] **Step 3: Implement `InquiryForm.tsx` and `/contact/page.tsx`**
  Include Sawangi Meghe, Wardha location card (with full-address placeholder) and the validated inquiry form.
- [ ] **Step 4: Run all tests & production build**
  Run `npx vitest run && npm run build`.
- [ ] **Step 5: Commit**
  `git add src/components src/app/contact && git commit -m "feat: add contact page and booking inquiry form"`
