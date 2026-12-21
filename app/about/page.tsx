import type { Metadata } from "next";
import InfoPage from "../components/InfoPage";

export const metadata: Metadata = {
  title: "About Nevue | Our Mission",
  description:
    "Learn how Nevue explains global events and their effects on finance, businesses, economies, and markets.",
};

export default function AboutPage() {
  return (
    <InfoPage eyebrow="About Nevue" title="Clarity for a changing world.">
      <div className="space-y-10">
        <section>
          <h2 className="text-xl font-semibold text-[#111111]">What Nevue does</h2>
          <p className="mt-4">Nevue explains important global events and their effects on finance, businesses, economies, and markets. Each briefing is organized around what happened, why it happened, how it works, and why the consequences matter.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-[#111111]">A reader-first approach</h2>
          <p className="mt-4">The aim is to make complex developments understandable without removing the uncertainty that comes with them. Articles distinguish reported information from interpretation and possible future outcomes.</p>
        </section>
      </div>
    </InfoPage>
  );
}
