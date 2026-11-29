import React from "react";
import HomeStructuredData from "@/components/o7/seo/HomeStructuredData";
import { homeSeo } from "@/data/home-seo";
import Footer2 from "@/components/footers/Footer2";
import Header2 from "@/components/headers/Header2";
import Hero from "@/components/homes/index-international-consulting/Hero";
import CtaSection from "@/components/o7/common/CtaSection";
import HomeIntro from "@/components/o7/home/HomeIntro";
import HomeServices from "@/components/o7/home/HomeServices";
import LocalCoverage from "@/components/o7/home/LocalCoverage";

export const metadata = {
  title: homeSeo.fr.title,
  description: homeSeo.fr.description,
  alternates: {
    canonical: 'https://www.o7digital.com/',
    languages: {
      'x-default': 'https://www.o7digital.com/',
      'fr': 'https://www.o7digital.com/',
      'en': 'https://www.o7digital.com/en/index-digital-agency',
      'es': 'https://www.o7digital.com/es/index-digital-agency',
      'de': 'https://www.o7digital.com/de/index-digital-agency',
      'it': 'https://www.o7digital.com/it/index-digital-agency',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    alternateLocale: ['en_US', 'es_ES', 'de_DE', 'it_IT'],
    url: 'https://www.o7digital.com/',
    siteName: 'O7 Digital Consulting',
    title: homeSeo.fr.title,
    description: homeSeo.fr.description,
    images: [
      {
        url: '/images/o7digital-social-card.jpg',
        width: 1200,
        height: 630,
        alt: 'O7 Digital Consulting',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: homeSeo.fr.title,
    description: homeSeo.fr.description,
    images: ['/images/o7digital-social-card.jpg'],
  },
};

export default function Home() {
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
      <HomeStructuredData locale="fr" />
      <Hero />
      <HomeIntro />
      <HomeServices />
      <LocalCoverage />
      <CtaSection anchorId="cta" />
      <Footer2 />
    </>
  );
}
