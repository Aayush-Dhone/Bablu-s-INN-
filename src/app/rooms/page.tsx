import Link from 'next/link';
import { AMENITIES, ROOMS } from '@/data/rooms';

export const metadata = {
  title: "Rooms, Amenities & Gallery | Bablu's INN, Sawangi Meghe, Wardha",
};

const GALLERY_ITEMS = [
  {
    src: '/images/Single%20Bed.jpeg',
    alt: "Bablu's INN Single Bed Room",
  },
  {
    src: '/images/Double%20Bed.jpeg',
    alt: "Bablu's INN Double Bed Room",
  },
  {
    src: '/images/WhatsApp%20Image%202026-12-30%20at%2011.45.28%20AM.jpeg',
    alt: "Bablu's INN Property View 1",
  },
  {
    src: '/images/WhatsApp%20Image%202026-12-30%20at%2011.45.28%20AM%20(1).jpeg',
    alt: "Bablu's INN Property View 2",
  },
  {
    src: '/images/WhatsApp%20Image%202026-12-30%20at%2011.45.29%20AM.jpeg',
    alt: "Bablu's INN Property View 3",
  },
];

const ROOM_IMAGES: Record<string, string> = {
  'single-bed': '/images/Single%20Bed.jpeg',
  'double-bed': '/images/Double%20Bed.jpeg',
};

export default function RoomsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B45309]">
          Accommodations &amp; Facilities
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-[#1C2B25]">
          Rooms, Amenities &amp; Gallery
        </h1>
        <p className="mt-3 text-base text-[#46554F]">
          Every room at Bablu&apos;s INN in Sawangi Meghe, Wardha is kept spotless
          and quiet for a comfortable stay.
        </p>
      </div>

      {/* Rooms & Rates */}
      <section className="mt-10 space-y-6">
        {ROOMS.map((room) => (
          <article
            key={room.slug}
            className="grid gap-6 rounded-2xl border border-[#E6DFD3] bg-white p-6 shadow-xs md:grid-cols-12"
          >
            <div className="md:col-span-4 overflow-hidden rounded-xl bg-[#1C2B25] min-h-[200px]">
              <img
                src={ROOM_IMAGES[room.slug] ?? GALLERY_ITEMS[0].src}
                alt={room.name}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="md:col-span-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-serif text-2xl font-semibold text-[#1C2B25]">
                    {room.name}
                  </h2>
                  <p className="text-lg font-semibold text-[#B45309]">
                    ₹{room.tariffPerNight.toLocaleString('en-IN')}{' '}
                    <span className="text-xs font-normal text-[#6B726E]">/ night</span>
                  </p>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#46554F]">
                  {room.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {room.amenities.map((amenity) => (
                    <span
                      key={amenity}
                      className="rounded-full bg-[#F3EDE2] px-3 py-1 text-xs font-medium text-[#3B4A44]"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#F0EAE0] pt-4">
                <span className="text-sm text-[#5B6963]">
                  Max capacity: <strong className="text-[#1C2B25]">{room.capacity} guests</strong>
                </span>
                <Link
                  href={`/contact?room=${room.slug}`}
                  className="rounded-full bg-[#1C2B25] px-6 py-2.5 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#2B3F37]"
                >
                  Inquire for this Room
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Amenities */}
      <section className="mt-16">
        <h2 className="font-serif text-2xl font-semibold text-[#1C2B25]">
          Amenities
        </h2>
        <div className="mt-6 flex flex-wrap justify-center gap-5">
          {AMENITIES.map((amenity) => (
            <div
              key={amenity.id}
              className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)] rounded-2xl border border-[#E6DFD3] bg-white p-6 shadow-xs"
            >
              <h3 className="font-serif text-lg font-semibold text-[#1C2B25]">
                {amenity.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5B6963]">
                {amenity.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="mt-16">
        <h2 className="font-serif text-2xl font-semibold text-[#1C2B25]">
          Property Gallery
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.map((item) => (
            <div
              key={item.src}
              className="aspect-[4/3] overflow-hidden rounded-2xl border border-[#DFD6C7] bg-[#1C2B25]"
            >
              <img
                src={item.src}
                alt={item.alt}
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
