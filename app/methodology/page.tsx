import type { Metadata } from "next";
import InfoPage from "../components/InfoPage";

export const metadata: Metadata = {
  title: "Methodology | How Nevue Researches Global Events",
  description:
    "See how Nevue structures briefings, distinguishes facts from analysis and scenarios, selects sources, and handles corrections.",
};

export default function MethodologyPage() {
  return (
    <InfoPage eyebrow="Methodology" title="How Nevue prepares a briefing.">
      <div className="space-y-10">
        <section>
          <h2 className="text-xl font-semibold text-[#111111]">Structure</h2>
          <p className="mt-4">Articles use a consistent structure: What Happened, Why It Happened, How It Works, Why It Matters, Financial Impact, Business Impact, Market Impact, and What Happens Next.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-[#111111]">Facts, analysis, and scenarios</h2>
          <p className="mt-4"><strong className="text-[#111111]">Verified facts</strong> are statements attributed to the cited material. <strong className="text-[#111111]">Analysis</strong> explains relationships or implications and should not be read as proof of causation. <strong className="text-[#111111]">Scenarios</strong> describe possible outcomes, not forecasts or guarantees.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-[#111111]">Sources and corrections</h2>
          <p className="mt-4">Sources are listed with the article and linked where available. Primary sources are preferred for official data, legal filings, policy decisions, and transaction terms. Nevue does not claim that every statement has been independently verified beyond the citations and review described in the article. Material errors should be corrected when identified.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-[#111111]">Historical briefings</h2>
          <p className="mt-4">A historical briefing preserves what was known at its stated publication date. Later developments may be shown in a clearly separated post-publication update and should not be read back into the original historical account.</p>
        </section>
      </div>
    </InfoPage>
  );
}
