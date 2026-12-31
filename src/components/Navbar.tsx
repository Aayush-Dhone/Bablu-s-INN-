'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Logo } from '@/components/Logo';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/rooms', label: 'Rooms & Gallery' },
  { href: '/contact', label: 'Location & Contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#2C3E37] bg-[#1C2B25] text-[#FAF7F2] shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <Logo className="h-9 w-9 shrink-0" />
          <div className="flex flex-col">
            <span className="font-serif text-xl font-semibold tracking-tight text-[#FAF7F2]">
              Bablu&apos;s INN
            </span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-[#D9A05B]">
              Sawangi Meghe, Wardha
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  active
                    ? 'text-[#F59E0B]'
                    : 'text-[#E6DFD3] hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="rounded-full bg-[#B45309] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#92400E]"
          >
            Inquire Now
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-md border border-[#3B4A44] p-2 text-[#FAF7F2] md:hidden"
          aria-expanded={open}
          aria-label="Toggle navigation menu"
        >
          <span className="text-sm font-medium">{open ? 'Close' : 'Menu'}</span>
        </button>
      </div>

      {open && (
        <nav className="border-t border-[#2C3E37] bg-[#1C2B25] px-4 py-4 md:hidden" aria-label="Mobile navigation">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-md px-2 py-1.5 text-sm font-medium ${
                  pathname === link.href
                    ? 'bg-[#2B3F37] text-[#F59E0B]'
                    : 'text-[#E6DFD3]'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-full bg-[#B45309] px-4 py-2.5 text-center text-sm font-semibold text-white"
            >
              Inquire Now
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
