import Link from 'next/link';
import { ROOMS } from '@/data/rooms';

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#E6DFD3] bg-[#F3EDE2]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-12 md:py-24">
          <div className="md:col-span-7">
            <p className="inline-flex items-center rounded-full border border-[#D8CFC0] bg-[#FAF7F2] px-3.5 py-1 text-xs font-medium uppercase tracking-[0.16em] text-[#8C4A19]">
              Sawangi Meghe · Wardha
            </p>
            <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-[#1C2B25] sm:text-5xl">
              A peaceful stay and delicious food, all under one roof welcome to Bablu&apos;s INN.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#46554F] sm:text-lg">
              Located near the hospital in Sawangi Meghe, Wardha, Bablu’s INN offers clean, peaceful rooms thoughtfully prepared for students, families, and travelers. Experience homely comfort, caring local hospitality, and great food right downstairs.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="rounded-full bg-[#B45309] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#92400E]"
              >
                Inquire / Book Now
              </Link>
              <Link
                href="/rooms"
                className="rounded-full border border-[#1C2B25] px-7 py-3 text-sm font-semibold text-[#1C2B25] transition-colors hover:bg-[#1C2B25] hover:text-[#FAF7F2]"
              >
                Explore Rooms
              </Link>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="rounded-2xl border border-[#DFD6C7] bg-[#FAF7F2] p-6 shadow-sm">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#1C2B25]">
                <img
                  src="/images/Double%20Bed.jpeg"
                  alt="Bablu's INN, Sawangi Meghe, Wardha"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C2B25]/85 via-[#1C2B25]/20 to-transparent p-6 flex flex-col justify-end text-[#FAF7F2]">
                  <span className="text-xs uppercase tracking-[0.18em] text-[#D9A05B]">
                    Bablu&apos;s INN
                  </span>
                  <p className="mt-1 font-serif text-2xl font-medium">
                    Restful Rooms &amp; 24/7 Care
                  </p>
                  <p className="mt-1 text-xs text-[#C8D0CC]">
                    Single Bed &amp; Double Bed Rooms
                  </p>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-lg bg-[#F3EDE2] p-3">
                  <p className="font-serif text-lg font-semibold text-[#1C2B25]">Multicuisine Restaurant</p>
                  <p className="text-[8px] text-[#5B6963]"></p>
                </div>
                <div className="rounded-lg bg-[#F3EDE2] p-3">
                  <p className="font-serif text-lg font-semibold text-[#1C2B25]">Wi-Fi</p>
                  <p className="text-[11px] text-[#5B6963]"></p>
                </div>
                <div className="rounded-lg bg-[#F3EDE2] p-3">
                  <p className="font-serif text-lg font-semibold text-[#1C2B25]">Parking</p>
                  <p className="text-[11px] text-[#5B6963]"></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B45309]">
              Accommodations
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#1C2B25]">
              Rooms Designed for Rest
            </h2>
          </div>
          <Link
            href="/rooms"
            className="text-sm font-semibold text-[#1C2B25] underline decoration-[#B45309] underline-offset-4 hover:text-[#B45309]"
          >
            View all rooms &amp; rates →
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {ROOMS.map((room) => (
            <article
              key={room.slug}
              className="flex flex-col justify-between rounded-2xl border border-[#E6DFD3] bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-serif text-xl font-semibold text-[#1C2B25]">
                    {room.name}
                  </h3>
                  <span className="text-sm font-semibold text-[#B45309]">
                    ₹{room.tariffPerNight.toLocaleString('en-IN')}/night
                  </span>
                </div>
                <p className="mt-2 text-sm text-[#5B6963]">{room.tagline}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {room.amenities.slice(0, 4).map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-[#F3EDE2] px-3 py-1 text-xs font-medium text-[#3B4A44]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F0EAE0] flex items-center justify-between">
                <span className="text-xs text-[#6B726E]">
                  Up to {room.capacity} guests
                </span>
                <Link
                  href={`/contact?room=${room.slug}`}
                  className="text-sm font-semibold text-[#1C2B25] hover:text-[#B45309]"
                >
                  Inquire →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
