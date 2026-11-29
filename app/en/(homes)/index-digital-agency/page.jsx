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
  o7HomeIntro as o7HomeIntroEn,
  o7HomeServices as o7HomeServicesEn,
  o7CtaBlock as o7CtaEn,
} from "@/data/o7.en";

export const metadata = {
  title: homeSeo.en.title,
  description: homeSeo.en.description,
  alternates: {
    canonical: 'https://www.o7digital.com/en/index-digital-agency',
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
    title: homeSeo.en.title,
    description: homeSeo.en.description,
    images: ["/images/o7digital-social-card.jpg"],
  },
  openGraph: {
    type: "website",
    url: `https://www.o7digital.com${homeSeo.en.path}`,
    title: homeSeo.en.title,
    description: homeSeo.en.description,
    images: ["/images/o7digital-social-card.jpg"],
    locale: 'en_US',
    alternateLocale: ['fr_FR', 'es_ES', 'de_DE', 'it_IT'],
  },
};

export default function HomeEn() {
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
      <HomeStructuredData locale="en" />
      <Hero
        title={homeSeo.en.heading}
        description={homeSeo.en.description}
        ctaLabel="Talk to an expert →"
        ctaHref="/en/contact"
      />
      <HomeIntro
        data={o7HomeIntroEn}
        approachTitle="Our approach"
        approachText="We build modern, fast, scalable solutions based on reliable technologies and tailored to your objectives. Each project relies on clean, secure architecture focused on performance."
        expertiseTitle="Areas of expertise"
        expertiseText="Digital strategy, web development (React, Next.js, Astro), headless CMS, AI and automation, technical SEO, managed services and support. End-to-end support from diagnosis to production."
      />
      <HomeServices
        services={o7HomeServicesEn}
        eyebrow="Key services"
        title="9 core services"
        description="Strategy, development, AI, SEO, managed services, graphic design, motion design and 3D to cover your digital needs."
      />
      <CtaSection anchorId="cta-en" cta={o7CtaEn} contactHref="/en/contact" />
      <Footer2 lang="en" />
    </>
  );
}
