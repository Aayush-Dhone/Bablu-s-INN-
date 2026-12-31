import { Suspense } from 'react';
import { InquiryForm } from '@/components/InquiryForm';

export const metadata = {
  title: "Location & Contact | Bablu's INN, Sawangi Meghe, Wardha",
};

interface ContactPageProps {
  searchParams: Promise<{ room?: string }>;
}

async function InquiryFormWithParams({ searchParams }: ContactPageProps) {
  const { room } = await searchParams;
  return <InquiryForm initialRoomSlug={room} />;
}

export default function ContactPage({ searchParams }: ContactPageProps) {

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B45309]">
          Location &amp; Reservations
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-[#1C2B25]">
          Contact Bablu&apos;s INN
        </h1>
        <p className="mt-3 text-base text-[#46554F]">
          Located in Sawangi Meghe, Wardha. Reach out for room availability,
          family stays, or group inquiries.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-[#E6DFD3] bg-white p-6 shadow-xs">
            <h2 className="font-serif text-xl font-semibold text-[#1C2B25]">
              Our Address
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#46554F]">
              <strong className="text-[#1C2B25]">Bablu&apos;s INN</strong>
              <br />
              Gate No. 3, Bablus Burritos Restaurant,
              <br />
              near AVBRH Hospital, Meghe, Sawangi,
              <br />
              Wardha, Maharashtra 442107
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href="tel:+919284897997"
                className="inline-flex items-center rounded-full bg-[#1C2B25] px-5 py-2 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#2B3F37]"
              >
                Call: +91 92848 97997
              </a>
              <a
                href="https://wa.me/919284897997"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full border border-[#1C2B25] px-5 py-2 text-sm font-semibold text-[#1C2B25] transition-colors hover:bg-[#1C2B25] hover:text-[#FAF7F2]"
              >
                WhatsApp Inquiry
              </a>
            </div>
            <div className="mt-4 overflow-hidden rounded-xl border border-[#E6DFD3]">
              <iframe
                title="Bablu's INN Location Map"
                src="https://maps.google.com/maps?q=Bablu's%20INN%20Sawangi%20Meghe%20Wardha%20442107&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="h-52 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-[#E6DFD3] bg-white p-6 shadow-xs">
            <h2 className="font-serif text-xl font-semibold text-[#1C2B25]">
              Check-in &amp; Check-out
            </h2>
            <dl className="mt-3 space-y-2 text-sm text-[#46554F]">
              <div className="flex justify-between">
                <dt>Check-in</dt>
                <dd className="font-medium text-[#1C2B25]">12:00 PM onwards</dd>
              </div>
              <div className="flex justify-between">
                <dt>Check-out</dt>
                <dd className="font-medium text-[#1C2B25]">11:00 AM</dd>
              </div>
              <div className="flex justify-between">
                <dt>Front Desk</dt>
                <dd className="font-medium text-[#1C2B25]">Till 11:30 PM</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>Late-Night Access</dt>
                <dd className="text-right font-medium text-[#1C2B25]">
                  Prior intimation appreciated
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="lg:col-span-7">
          <Suspense fallback={<div className="h-96 rounded-2xl border border-[#E6DFD3] bg-white p-8" />}>
            <InquiryFormWithParams searchParams={searchParams} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
