import Link from 'next/link';
import { Logo } from '@/components/Logo';

export function Footer() {
  return (
    <footer className="border-t border-[#E6DFD3] bg-[#1C2B25] text-[#E6DFD3]">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <Logo className="h-9 w-9 shrink-0" />
            <h2 className="font-serif text-xl font-semibold text-[#FAF7F2]">
              Bablu&apos;s INN
            </h2>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[#B9C2BE]">
            Warm, clean, and peaceful lodging in Sawangi Meghe, Wardha.
            Designed for families, visiting guests, and professionals.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D9A05B]">
            Quick Links
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/rooms" className="hover:text-white transition-colors">
                Rooms &amp; Gallery
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white transition-colors">
                Booking Inquiry
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D9A05B]">
            Location
          </h3>
          <p className="mt-3 text-sm text-[#B9C2BE]">
            Gate No. 3, Bablus Burritos Restaurant, near AVBRH Hospital,
            Meghe, Sawangi, Wardha, Maharashtra 442107
          </p>
          <p className="mt-2 text-sm">
            <a
              href="tel:+919284897997"
              className="font-medium text-[#FAF7F2] hover:text-[#D9A05B] transition-colors"
            >
              +91 92848 97997
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-[#2C3E37] py-4 text-center text-xs text-[#8D9994]">
        © 2026 Bablu&apos;s INN, Sawangi Meghe, Wardha. All rights reserved.
      </div>
    </footer>
  );
}
