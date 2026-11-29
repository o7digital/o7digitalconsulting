import { homeSeo } from "@/data/home-seo";
import JsonLd from "./JsonLd";

export default function HomeStructuredData({ locale = "fr" }) {
  const seo = homeSeo[locale];
  const origin = "https://www.o7digital.com";
  const url = `${origin}${seo.path}`;
  const organizationId = `${origin}/#organization`;
  const websiteId = `${url}#website`;

  return (
    <JsonLd id={`ld-home-${locale}`} data={{
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": organizationId,
          name: "O7 Digital Consulting",
          url: `${origin}/`,
          logo: `${origin}/assets/images/o7digital-logo.png`,
          description: seo.description,
          sameAs: ["https://www.linkedin.com/company/o7-digital-consulting"],
          founder: { "@type": "Person", name: "Olivier Steineur" },
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: seo.heading,
            itemListElement: seo.services.map(name => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name },
            })),
          },
        },
        {
          "@type": "WebSite",
          "@id": websiteId,
          name: "O7 Digital Consulting",
          url,
          inLanguage: locale,
          publisher: { "@id": organizationId },
        },
        {
          "@type": "WebPage",
          "@id": `${url}#webpage`,
          url,
          name: `${seo.title} | O7 Digital Consulting`,
          description: seo.description,
          inLanguage: locale,
          isPartOf: { "@id": websiteId },
          about: { "@id": organizationId },
          breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: [{ "@type": "ListItem", position: 1, name: seo.homeLabel, item: url }],
          },
        },
      ],
    }} />
  );
}
