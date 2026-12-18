import { Suspense } from "react";
import { PageIntro } from "@/components/ui/page-intro";
import { EnquiryEntry } from "@/components/contact/enquiry-form";
import { siteConfig } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import "../internal.css";

export const metadata = pageMetadata("Enquire", "Prepare and review a photography enquiry locally. No booking is confirmed; WhatsApp handoff requires a verified studio number.", "/contact/");

export default function ContactPage() {
  return (
    <main id="main-content" className="inner-page internal-page contact-page shell">
      <PageIntro title="Book a Shoot"
        description="Tell us what you have in mind. You can review a draft before sharing it." />
      <div className="contact-layout">
        <Suspense fallback={<p className="content-note" role="status">Preparing the enquiry form. JavaScript is required for local validation and draft review; nothing can be submitted from this loading state.</p>}>
          <EnquiryEntry studioNumber={siteConfig.whatsappNumber} />
        </Suspense>
      </div>
    </main>
  );
}
