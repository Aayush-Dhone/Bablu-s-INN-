import { AMENITIES } from '@/data/rooms';

export const metadata = {
  title: "Amenities & Gallery | Bablu's INN, Sawangi Meghe, Wardha",
};

const GALLERY_ITEMS = [
  { title: 'Reception & Lobby', subtitle: 'Warm 24/7 welcome desk' },
  { title: 'Standard Room', subtitle: 'Clean linens & natural light' },
  { title: 'Deluxe Suite', subtitle: 'Spacious seating & work desk' },
  { title: 'Family Suite', subtitle: 'Two double beds for groups' },
  { title: 'Parking Area', subtitle: 'Dedicated on-site parking' },
  { title: 'Quiet Courtyard', subtitle: 'Peaceful surroundings in Sawangi Meghe' },
];

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B45309]">
          Facilities &amp; Spaces
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-[#1C2B25]">
          Amenities &amp; Gallery
        </h1>
        <p className="mt-3 text-base text-[#46554F]">
          Thoughtful essentials to make your stay in Sawangi Meghe, Wardha
          effortless and comfortable.
        </p>
      </div>

      <section className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {AMENITIES.map((amenity) => (
          <div
            key={amenity.id}
            className="rounded-2xl border border-[#E6DFD3] bg-white p-6 shadow-xs"
          >
            <h2 className="font-serif text-lg font-semibold text-[#1C2B25]">
              {amenity.name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5B6963]">
              {amenity.description}
            </p>
          </div>
        ))}
      </section>

      <section className="mt-16">
        <h2 className="font-serif text-2xl font-semibold text-[#1C2B25]">
          Property Preview
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.map((item) => (
            <div
              key={item.title}
              className="aspect-[4/3] rounded-2xl border border-[#DFD6C7] bg-gradient-to-br from-[#2B3F37] to-[#1C2B25] p-6 flex flex-col justify-end text-[#FAF7F2]"
            >
              <p className="font-serif text-lg font-medium">{item.title}</p>
              <p className="text-xs text-[#C8D0CC]">{item.subtitle}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
