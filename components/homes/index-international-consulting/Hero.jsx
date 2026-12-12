"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { homeSeo } from "@/data/home-seo";

const slides = [
  { image: "hero-2", position: "70% 54%" },
  { image: "digital-studio", position: "70% 54%" },
  { image: "hero-3", position: "54% 50%" },
  { image: "web-development", position: "65% 52%" },
  { image: "connected-architecture", position: "68% 54%" },
];

const frenchSlides = [
  {
    title: ["Création de sites", "web & ", "SEO technique"],
    subtitle: "Design, développement et identité digitale : nous donnons vie à des sites qui reflètent votre marque et vos ambitions.",
    ctaLabel: "Découvrir nos réalisations",
    ctaHref: "/portfolio",
  },
  {
    title: ["Du code à la", "", "performance"],
    subtitle: "React, Next.js et Astro pour créer des expériences web rapides, fiables et adaptées aux besoins de votre entreprise.",
    ctaLabel: "Découvrir notre expertise",
    ctaHref: "/developpement-web",
  },
  {
    title: ["Migration WordPress", "vers ", "Astro"],
    subtitle: "Nous transformons les sites WordPress lents ou surchargés en plateformes rapides, modernes et optimisées pour le référencement naturel.",
    ctaLabel: "Migrer mon site",
    ctaHref: "/migration-wordpress-astro",
  },
  {
    title: ["Transformation", "", "digitale"],
    subtitle: "Conseil, automatisation et accompagnement technologique pour faire avancer vos projets, de la stratégie à la mise en ligne.",
    ctaLabel: "Échangeons sur votre projet",
    ctaHref: "/contact#contact-form",
  },
  {
    title: ["Une progression", "SEO ", "durable"],
    subtitle: "Une architecture technique solide et une stratégie SEO claire créent les conditions d’une visibilité durable sur les marchés ciblés.",
    ctaLabel: "Parler de mon projet",
    ctaHref: "/contact#contact-form",
  },
];

const translations = {
  fr: {
    sections: ["Création web", "Développement", "Migration Astro", "Conseil digital", "Performance SEO"],
    carousel: "À la une", previous: "Photo précédente", next: "Photo suivante",
    pause: "Mettre le défilement en pause", play: "Reprendre le défilement", manual: "Défilement manuel",
  },
  en: {
    title: ["Web development", "& ", "technical SEO"],
    subtitle: "O7 Digital builds and optimizes Next.js, React and Astro websites: technical SEO, Core Web Vitals, web architecture, headless CMS and digital consulting.",
    sections: ["Web development", "Web performance", "Next.js & Astro", "Headless CMS", "Consulting"],
    carousel: "Highlights", previous: "Previous photo", next: "Next photo",
    pause: "Pause slideshow", play: "Resume slideshow", manual: "Manual slideshow",
  },
  es: {
    title: ["Desarrollo web", "y ", "SEO técnico"],
    subtitle: "O7 Digital crea y optimiza sitios Next.js, React y Astro: SEO técnico, Core Web Vitals, arquitectura web, CMS headless y consultoría digital.",
    sections: ["Desarrollo web", "Rendimiento web", "Next.js y Astro", "CMS headless", "Consultoría"],
    carousel: "Destacados", previous: "Foto anterior", next: "Foto siguiente",
    pause: "Pausar presentación", play: "Reanudar presentación", manual: "Presentación manual",
  },
  de: {
    title: ["Webentwicklung", "& ", "technische SEO"],
    subtitle: "O7 Digital entwickelt und optimiert Websites mit Next.js, React und Astro: technische SEO, Core Web Vitals, Webarchitektur, Headless CMS und Digitalberatung.",
    sections: ["Webentwicklung", "Web-Performance", "Next.js & Astro", "Headless CMS", "Beratung"],
    carousel: "Im Fokus", previous: "Vorheriges Foto", next: "Nächstes Foto",
    pause: "Diashow pausieren", play: "Diashow fortsetzen", manual: "Manuelle Diashow",
  },
  it: {
    title: ["Sviluppo web", "e ", "SEO tecnica"],
    subtitle: "O7 Digital crea e ottimizza siti Next.js, React e Astro: SEO tecnica, Core Web Vitals, architettura web, CMS headless e consulenza digitale.",
    sections: ["Sviluppo web", "Prestazioni web", "Next.js e Astro", "CMS headless", "Consulenza"],
    carousel: "In evidenza", previous: "Foto precedente", next: "Foto successiva",
    pause: "Mettere in pausa", play: "Riprendere la presentazione", manual: "Presentazione manuale",
  },
};

const interval = 9600;

function SlideImage({ slide, first = false, hidden = false }) {
  return (
    <Image
      className={hidden ? "o7-slide-preload" : "o7-slide-image"}
      src={`/assets/images/hero/${slide.image}.webp`}
      alt=""
      fill
      sizes="100vw"
      unoptimized
      priority={first}
      loading={first ? undefined : "eager"}
      style={{ objectPosition: slide.position }}
    />
  );
}

export default function Hero({ locale = "fr", ctaLabel, ctaHref }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [allowsMotion, setAllowsMotion] = useState(false);
  const [visible, setVisible] = useState(true);
  const touchStart = useRef(null);
  const labels = translations[locale];
  const nextIndex = (index + 1) % slides.length;
  const playing = allowsMotion && !paused && !hovered && visible;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setAllowsMotion(!media.matches);
    const updateVisibility = () => setVisible(!document.hidden);
    updateMotion();
    updateVisibility();
    media.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      media.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, interval);
    return () => window.clearInterval(timer);
  }, [playing]);

  function goTo(target) {
    setPaused(true);
    setIndex((target + slides.length) % slides.length);
  }

  function handleKeys(event) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      goTo(event.key === "ArrowLeft" ? index - 1 : index + 1);
    }
  }

  function handleTouchEnd(event) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.clientX;
    const dy = touch.clientY - start.clientY;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      goTo(dx < 0 ? index + 1 : index - 1);
    }
  }

  const content = locale === "fr" ? frenchSlides[index] : {
    title: index === 0 ? labels.title : [null, "", homeSeo[locale].services[index - 1]],
    subtitle: labels.subtitle,
    ctaLabel,
    ctaHref,
  };
  const [firstLine, secondLine, accent] = content.title;
  const playLabel = !allowsMotion ? labels.manual : paused ? labels.play : labels.pause;

  return (
    <section
      className="o7-hero"
      aria-label={labels.carousel}
      onKeyDown={handleKeys}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={(event) => { if (event.pointerType === "mouse") setHovered(false); }}
      onFocusCapture={(event) => { if (!event.target.closest(".o7-hero-playback")) setPaused(true); }}
      onTouchStart={(event) => { touchStart.current = event.touches[0]; }}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={() => { touchStart.current = null; }}
      style={{ "--o7-slide-duration": interval + "ms" }}
    >
      <div id="o7-hero-slide" className="o7-slide" aria-live={playing ? "off" : "polite"}>
        <SlideImage key={slides[index].image} slide={slides[index]} first={index === 0} />
        <SlideImage slide={slides[nextIndex]} hidden />
        <div className="o7-shell o7-slide-copy">
          <p className="o7-eyebrow">{index === 0 ? "O7 Digital Consulting" : labels.sections[index]}</p>
          <h1 className={index === 0 ? "o7-slide-title o7-slide-title-main" : "o7-slide-title"}>
            {firstLine && <span>{firstLine} </span>}
            {secondLine}<em>{accent}</em>
          </h1>
          <p className="o7-slide-description">{content.subtitle}</p>
          <Link className="o7-button" href={content.ctaHref}>{content.ctaLabel}</Link>
        </div>
      </div>
      <div className="o7-shell o7-hero-controls">
        <div className="o7-hero-steps">
          {labels.sections.map((label, step) => (
            <button
              type="button"
              key={label}
              aria-label={label}
              aria-controls="o7-hero-slide"
              aria-pressed={step === index}
              className={playing && step === index ? "o7-step-playing" : undefined}
              onClick={() => goTo(step)}
            >
              <span aria-hidden="true" />
              <span className="o7-step-label">{label}</span>
            </button>
          ))}
        </div>
        <div className="o7-hero-transport">
          <button type="button" aria-label={labels.previous} aria-controls="o7-hero-slide" onClick={() => goTo(index - 1)}>
            <i className="feather-chevron-left" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="o7-hero-playback"
            aria-label={playLabel}
            aria-controls="o7-hero-slide"
            disabled={!allowsMotion}
            onClick={() => setPaused((value) => !value)}
          >
            <i className={paused || !allowsMotion ? "feather-play" : "feather-pause"} aria-hidden="true" />
          </button>
          <button type="button" aria-label={labels.next} aria-controls="o7-hero-slide" onClick={() => goTo(nextIndex)}>
            <i className="feather-chevron-right" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
