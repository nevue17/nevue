import type { Metadata } from "next";
import InfoPage from "../components/InfoPage";

export const metadata: Metadata = {
  title: "Terms of Service | Nevue",
  description:
    "Read the terms for Nevue's general informational and educational content, including its limits as financial or trading advice.",
};

export default function TermsPage() {
  return (
    <InfoPage eyebrow="Terms" title="Information for general education.">
      <div className="space-y-10">
        <section>
          <h2 className="text-xl font-semibold text-[#111111]">Informational content</h2>
          <p className="mt-4">Nevue provides general informational and educational content about global events and their possible financial, business, economic, and market effects.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-[#111111]">Not personal advice</h2>
          <p className="mt-4">Nevue articles are not personalised investment, financial, legal, tax, trading, or other professional advice. They do not consider a reader&apos;s objectives, circumstances, risk tolerance, or financial position. Readers should obtain qualified professional advice before making decisions.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-[#111111]">Owner review required</h2>
          <p className="mt-4">The owner should obtain qualified legal review for governing-law, liability, intellectual-property, third-party-content, user-conduct, dispute-resolution, accessibility, and jurisdiction-specific provisions before publication. No legal review is claimed here.</p>
        </section>
      </div>
    </InfoPage>
  );
}
