import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[#e5e5e5] bg-white font-[Inter,ui-sans-serif,system-ui,sans-serif]">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-10 text-sm text-[#666666] lg:px-10 lg:py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Link href="/#top" aria-label="Nevue home" className="inline-block">
              <Image src="/nevue-logo.png" alt="Nevue" width={2172} height={724} className="h-7 w-auto object-contain" />
            </Link>
            <p className="mt-4 leading-6">Clarity for a changing world.</p>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-[#111111]">
            <Link href="/about" className="transition-colors hover:text-[#1d4ed8]">About</Link>
            <Link href="/methodology" className="transition-colors hover:text-[#1d4ed8]">Methodology</Link>
            <Link href="/privacy" className="transition-colors hover:text-[#1d4ed8]">Privacy</Link>
            <Link href="/terms" className="transition-colors hover:text-[#1d4ed8]">Terms</Link>
          </nav>
        </div>
        <div className="border-t border-[#e5e5e5] pt-5 text-xs text-[#666666]">&copy; 2026 Nevue. All rights reserved.</div>
      </div>
    </footer>
  );
}
