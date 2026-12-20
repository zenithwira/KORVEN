import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms that apply to using the KORVEN website, the garment configurator and the enquiry process.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      intro="These terms apply to your use of this website, the garment configurator and the enquiry process."
      updated="January 2026"
      sections={[
        {
          id: "use",
          title: "Using this website",
          body: <p>You may use this website to learn about KORVEN, browse garments and send project enquiries. You agree not to misuse it, attempt to disrupt it, or submit unlawful, harmful or misleading content.</p>,
        },
        {
          id: "enquiries",
          title: "Enquiries are not orders",
          body: (
            <p>
              Sending an enquiry — by form, configurator, email or WhatsApp — starts a conversation. It is not an order, and it does not create a binding agreement. Production, pricing, quantities and timelines are only agreed in writing after we have reviewed your brief.
            </p>
          ),
        },
        {
          id: "information",
          title: "Product and specification information",
          body: (
            <p>
              Garment descriptions, reference specifications, fabric options and fit information are provided as guidance for development. They are not guarantees of availability or final specification, which are confirmed with you during sampling.
            </p>
          ),
        },
        {
          id: "configurator",
          title: "Configurator previews",
          body: (
            <p>
              The configurator shows an illustrative two-dimensional preview of garment colour and branding placement. It is not a simulation of printing, embroidery, fabric, stitching or production accuracy. Final artwork sizing, methods and placement are confirmed during development.
            </p>
          ),
        },
        {
          id: "artwork",
          title: "Your artwork and content",
          body: (
            <>
              <p>You keep ownership of the artwork, logos and materials you send us. By submitting them you confirm that:</p>
              <ul>
                <li>You own them or have permission to use them for your project.</li>
                <li>They do not infringe the rights of others or contain unlawful content.</li>
              </ul>
              <p>We use submitted materials only to review and develop your project.</p>
            </>
          ),
        },
        {
          id: "ip",
          title: "Our content",
          body: <p>The KORVEN name, wordmark, website design, text and imagery are protected. You may not copy or reuse them without permission.</p>,
        },
        {
          id: "liability",
          title: "Liability",
          body: (
            <p>
              The website is provided on an &ldquo;as available&rdquo; basis. To the extent permitted by law, we are not liable for indirect or consequential loss arising from the use of the website or reliance on indicative information. Nothing in these terms limits liability that cannot be limited by law.
            </p>
          ),
        },
        {
          id: "links",
          title: "Third-party services",
          body: <p>Links to services such as WhatsApp lead to third-party platforms that have their own terms and policies.</p>,
        },
        {
          id: "changes",
          title: "Changes and contact",
          body: (
            <p>
              We may update these terms from time to time; the date above shows the latest revision. To ask a question, <Link href="/contact">contact us</Link>.
            </p>
          ),
        },
      ]}
    />
  );
}
