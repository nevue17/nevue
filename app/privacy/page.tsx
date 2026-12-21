import type { Metadata } from "next";
import InfoPage from "../components/InfoPage";

export const metadata: Metadata = {
  title: "Privacy Policy | Nevue",
  description:
    "Understand the data flows, third-party services, and privacy details currently identifiable in the Nevue application.",
};

export default function PrivacyPage() {
  return (
    <InfoPage eyebrow="Privacy" title="What this application currently does.">
      <div className="space-y-10">
        <section>
          <h2 className="text-xl font-semibold text-[#111111]">Application data flows</h2>
          <p className="mt-4">The application reads published article records from Supabase to render the homepage, category pages, article pages, and sitemap. The inspected application contains no forms, user accounts, comments, or visible analytics integration.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-[#111111]">Cookies and third parties</h2>
          <p className="mt-4">The application code inspected does not intentionally set cookies or include an analytics provider. External source links may take readers to third-party websites with their own privacy practices. Hosting, DNS, security, logs, and infrastructure processing may be provided by third parties, but the specific operational details are not defined in this application.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-[#111111]">Owner information required</h2>
          <p className="mt-4">Before launch, the owner should confirm the legal entity, privacy contact, hosting and log-retention practices, cookie or consent requirements, analytics decisions, data-subject request process, and applicable jurisdictional requirements. This page does not invent those details.</p>
        </section>
      </div>
    </InfoPage>
  );
}
