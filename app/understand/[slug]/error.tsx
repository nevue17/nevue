"use client";

export default function ArticleError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6 text-center text-[#111111]">
      <div className="max-w-md">
        <p className="font-[Inter,ui-sans-serif,system-ui,sans-serif] text-xs font-semibold uppercase tracking-[0.18em] text-[#1d4ed8]">Nevue briefing</p>
        <h1 className="font-display mt-5 text-4xl tracking-[-0.04em]">This briefing is temporarily unavailable.</h1>
        <p className="mt-5 font-[Inter,ui-sans-serif,system-ui,sans-serif] leading-7 text-[#666666]">Please try again shortly.</p>
        <button type="button" onClick={reset} className="mt-8 border border-[#111111] px-5 py-3 font-[Inter,ui-sans-serif,system-ui,sans-serif] text-sm font-semibold hover:bg-[#111111] hover:text-white">Try again</button>
      </div>
    </main>
  );
}
