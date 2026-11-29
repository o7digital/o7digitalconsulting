export function getMarketMetadata(page, slug) {
  const url = `https://www.o7digital.com/${slug}`;
  const locale = { en: "en_US", es: "es_MX", de: "de_DE", it: "it_IT" }[page.locale];
  return {
    title: page.metaTitle,
    description: page.description,
    alternates: { canonical: url, languages: {} },
    openGraph: {
      type: "website",
      url,
      locale,
      siteName: "O7 Digital Consulting",
      title: page.metaTitle,
      description: page.description,
      images: ["/images/o7digital-social-card.jpg"],
    },
    twitter: {
      card: "summary_large_image",
      title: page.metaTitle,
      description: page.description,
      images: ["/images/o7digital-social-card.jpg"],
    },
  };
}
