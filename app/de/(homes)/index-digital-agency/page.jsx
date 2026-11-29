import React from "react";
import HomeStructuredData from "@/components/o7/seo/HomeStructuredData";
import { homeSeo } from "@/data/home-seo";
import Footer2 from "@/components/footers/Footer2";
import Header2 from "@/components/headers/Header2";
import Hero from "@/components/homes/index-international-consulting/Hero";
import CtaSection from "@/components/o7/common/CtaSection";
import HomeIntro from "@/components/o7/home/HomeIntro";
import HomeServices from "@/components/o7/home/HomeServices";
import {
  o7HomeIntro as o7HomeIntroDe,
  o7HomeServices as o7HomeServicesDe,
  o7CtaBlock as o7CtaDe,
} from "@/data/o7.de";

export const metadata = {
  title: homeSeo.de.title,
  description: homeSeo.de.description,
  alternates: {
    canonical: 'https://www.o7digital.com/de/index-digital-agency',
    languages: {
      'fr': 'https://www.o7digital.com/',
      'en': 'https://www.o7digital.com/en/index-digital-agency',
      'es': 'https://www.o7digital.com/es/index-digital-agency',
      'de': 'https://www.o7digital.com/de/index-digital-agency',
      'it': 'https://www.o7digital.com/it/index-digital-agency',
    },
  },
  twitter: {
    card: "summary_large_image",
    title: homeSeo.de.title,
    description: homeSeo.de.description,
    images: ["/images/o7digital-social-card.jpg"],
  },
  openGraph: {
    type: "website",
    url: `https://www.o7digital.com${homeSeo.de.path}`,
    title: homeSeo.de.title,
    description: homeSeo.de.description,
    images: ["/images/o7digital-social-card.jpg"],
    locale: 'de_DE',
    alternateLocale: ['fr_FR', 'en_US', 'es_ES', 'it_IT'],
  },
};

export default function HomeDe() {
  return (
    <>
      <Header2
        btnClass="btn-default btn-small "
        parentClass="rainbow-header header-default header-left-align header-transparent header-sticky"
      />
      <div>
        <div className="rainbow-gradient-circle" />
        <div className="rainbow-gradient-circle theme-pink" />
      </div>
      <HomeStructuredData locale="de" />
      <Hero
        title={homeSeo.de.heading}
        description={homeSeo.de.description}
        ctaLabel="Mit einem Experten sprechen →"
        ctaHref="/de/contact"
      />
      <HomeIntro
        data={o7HomeIntroDe}
        approachTitle="Unser Ansatz"
        approachText="Wir entwickeln moderne, schnelle und skalierbare Lösungen auf Basis verlässlicher Technologien, abgestimmt auf Ihre Ziele. Jedes Projekt ruht auf einer sauberen, sicheren, performanceorientierten Architektur."
        expertiseTitle="Expertise-Bereiche"
        expertiseText="Digitale Strategie, Webentwicklung (React, Next.js, Astro), Headless CMS, KI und Automatisierung, technisches SEO, Managed Services und Support. Ganzheitliche Begleitung vom Assessment bis zum Go-live."
      />
      <HomeServices
        services={o7HomeServicesDe}
        eyebrow="Kernleistungen"
        title="9 zentrale Services"
        description="Strategie, Entwicklung, KI, SEO, Managed Services, Grafikdesign, Motion Design und 3D für Ihre digitalen Anforderungen."
      />
      <CtaSection anchorId="cta-de" cta={o7CtaDe} contactHref="/de/contact" />
      <Footer2 lang="de" />
    </>
  );
}
