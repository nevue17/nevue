import type { ReactNode } from "react";
import Navigation from "./Navigation";
import Footer from "./Footer";

export default function InfoPage({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-white text-[#111111]">
      <Navigation />
      <article>
        <header className="border-b border-[#e5e5e5]">
          <div className="mx-auto max-w-5xl px-6 py-16 lg:px-10 lg:py-24">
            <p className="font-[Inter,ui-sans-serif,system-ui,sans-serif] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1d4ed8]">{eyebrow}</p>
            <h1 className="font-display mt-6 max-w-4xl text-5xl font-medium leading-[0.98] tracking-[-0.05em] sm:text-6xl lg:text-8xl">{title}</h1>
          </div>
        </header>
        <div className="mx-auto max-w-3xl px-6 py-14 font-[Inter,ui-sans-serif,system-ui,sans-serif] text-base leading-8 text-[#555555] lg:px-10 lg:py-20">
          {children}
        </div>
      </article>
      <Footer />
    </main>
  );
}
