import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6 text-center text-[#111111]">
      <div className="max-w-md">
        <p className="font-[Inter,ui-sans-serif,system-ui,sans-serif] text-xs font-semibold uppercase tracking-[0.18em] text-[#1d4ed8]">Nevue</p>
        <h1 className="font-display mt-5 text-5xl tracking-[-0.04em]">Page not found</h1>
        <p className="mt-5 font-[Inter,ui-sans-serif,system-ui,sans-serif] leading-7 text-[#666666]">The requested briefing or page does not exist.</p>
        <Link href="/" className="mt-8 inline-block border border-[#111111] px-5 py-3 font-[Inter,ui-sans-serif,system-ui,sans-serif] text-sm font-semibold hover:bg-[#111111] hover:text-white">Return home</Link>
      </div>
    </main>
  );
}
