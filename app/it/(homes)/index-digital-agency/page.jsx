import React from "react";
import HomeStructuredData from "@/components/o7/seo/HomeStructuredData";
import { homeSeo } from "@/data/home-seo";
import Footer2 from "@/components/footers/Footer2";
import Header2 from "@/components/headers/Header2";
import Hero from "@/components/homes/index-international-consulting/Hero";
import CtaSection from "@/components/o7/common/CtaSection";
import HomeIntro from "@/components/o7/home/HomeIntro";
import HomeMarkets from "@/components/o7/home/HomeMarkets";
import HomeServices from "@/components/o7/home/HomeServices";
import {
  o7HomeIntro as o7HomeIntroIt,
  o7HomeServices as o7HomeServicesIt,
  o7CtaBlock as o7CtaIt,
} from "@/data/o7.it";

export const metadata = {
  title: { absolute: homeSeo.it.title },
  description: homeSeo.it.description,
  alternates: {
    canonical: 'https://www.o7digital.com/it/index-digital-agency',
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
    title: homeSeo.it.title,
    description: homeSeo.it.description,
    images: ["/images/o7digital-social-card.jpg"],
  },
  openGraph: {
    type: "website",
    url: `https://www.o7digital.com${homeSeo.it.path}`,
    title: homeSeo.it.title,
    description: homeSeo.it.description,
    images: ["/images/o7digital-social-card.jpg"],
    locale: 'it_IT',
    alternateLocale: ['fr_FR', 'en_US', 'es_ES', 'de_DE'],
  },
};

export default function HomeIt() {
  return (
    <>
      <Header2 />
      <HomeStructuredData locale="it" />
      <Hero
        locale="it"
        ctaLabel="Parlare con un esperto"
        ctaHref="/it/contact"
      />
      <HomeMarkets locale="it" />
      <HomeIntro
        data={o7HomeIntroIt}
        approachTitle="Il nostro approccio"
        approachText="Sviluppiamo soluzioni moderne, veloci e scalabili, basate su tecnologie affidabili e adattate ai vostri obiettivi. Ogni progetto si basa su un'architettura pulita, sicura e orientata alle prestazioni."
        expertiseTitle="Aree di competenza"
        expertiseText="Strategia digitale, sviluppo web (React, Next.js, Astro), CMS headless, IA e automazione, SEO tecnico, managed services e supporto. Accompagnamento completo, dalla diagnosi alla produzione."
      />
      <HomeServices
        services={o7HomeServicesIt}
        eyebrow="Servizi chiave"
        title="9 servizi principali"
        description="Strategia, sviluppo, IA, SEO, managed services, design grafico, motion design e 3D per coprire le vostre esigenze digitali."
      />
      <CtaSection anchorId="cta-home-it" cta={o7CtaIt} contactHref="/it/contact" />
      <Footer2 lang="it" />
    </>
  );
}
