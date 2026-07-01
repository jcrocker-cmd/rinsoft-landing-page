import { SITE, TIERS, FAQS } from "@/lib/site";

// Server component: emits JSON-LD structured data so Google can render rich
// results (pricing, FAQ, org). Built from the same config as the UI.
export default function JsonLd() {
  const graph = [
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: SITE.legalName,
      url: SITE.url,
      logo: `${SITE.url}/rinsoft-logo.png`,
      email: SITE.email,
      description: SITE.description,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: SITE.email,
        telephone: SITE.phone,
        areaServed: "PH",
        availableLanguage: ["en", "fil"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      description: SITE.description,
      publisher: { "@id": `${SITE.url}/#organization` },
      inLanguage: "en-PH",
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE.url}/#software`,
      name: SITE.name,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "ERP Software",
      operatingSystem: "Web, Windows, macOS, Android, iOS",
      description: SITE.description,
      url: SITE.url,
      publisher: { "@id": `${SITE.url}/#organization` },
      offers: TIERS.map((t) => ({
        "@type": "Offer",
        name: `${SITE.name} ${t.name}`,
        price: t.basePrice,
        priceCurrency: "PHP",
        url: `${SITE.url}/#pricing`,
        description: t.blurb,
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE.url}/#faq`,
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  const data = { "@context": "https://schema.org", "@graph": graph };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
