"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

const links = [
  { label: "Markets", href: "/markets" },
  { label: "Business", href: "/business" },
  { label: "Economy", href: "/economy" },
  { label: "Global", href: "/global" },
];

export default function Navigation() {
  const mobileMenuRef = useRef<HTMLDetailsElement>(null);

  function closeMobileMenu() {
    if (mobileMenuRef.current) {
      mobileMenuRef.current.open = false;
    }
  }

  return (
    <nav className="border-b border-[#e5e5e5] bg-white font-[Inter,ui-sans-serif,system-ui,sans-serif]" aria-label="Main navigation">
      <div className="mx-auto flex min-h-[72px] max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">
        <Link href="/#top" className="shrink-0" onClick={closeMobileMenu}>
          <Image src="/nevue-logo.png" alt="Nevue" width={2172} height={724} className="h-8 w-auto object-contain" />
        </Link>
        <div className="hidden items-center gap-8 md:flex">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeMobileMenu}
              className="text-sm font-medium text-[#666666] transition-colors hover:text-[#111111]"
            >
              {item.label}
            </Link>
          ))}
        </div>
        <Link href="/about" onClick={closeMobileMenu} className="hidden text-sm font-medium text-[#111111] transition-colors hover:text-[#1d4ed8] md:block">
          About
        </Link>
        <details ref={mobileMenuRef} className="relative md:hidden">
          <summary
            className="flex h-11 w-11 cursor-pointer list-none items-center justify-center text-[#111111] [&::-webkit-details-marker]:hidden"
            aria-label="Open navigation"
          >
            <span className="sr-only">Open navigation</span>
            <span className="flex w-5 flex-col gap-1.5" aria-hidden="true">
              <span className="h-px w-full bg-current" />
              <span className="h-px w-full bg-current" />
              <span className="h-px w-full bg-current" />
            </span>
          </summary>

          <div className="absolute right-0 top-12 z-10 w-48 border border-[#e5e5e5] bg-white p-2">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMobileMenu}
                className="block px-3 py-2.5 text-sm font-medium text-[#666666] transition-colors hover:bg-slate-50 hover:text-[#111111]"
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/about"
              onClick={closeMobileMenu}
              className="block border-t border-[#e5e5e5] px-3 py-2.5 text-sm font-medium text-[#111111] transition-colors hover:bg-slate-50"
            >
              About
            </Link>
          </div>
        </details>
      </div>
    </nav>
  );
}
