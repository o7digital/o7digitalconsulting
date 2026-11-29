"use client";
import Link from "next/link";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { homeSeo } from "@/data/home-seo";

const NEW_PHOTOS = [
  "/assets/images/hero/digital-studio.webp",
  "/assets/images/hero/web-development.webp",
  "/assets/images/hero/connected-architecture.webp",
];

// Keep the original slides available while hiding positions 1 and 3.
const HIDDEN_SLIDES = new Set([0, 2]);

const SLIDES = [
  "/assets/images/hero/hero-1.webp",
  NEW_PHOTOS[0],
  "/assets/images/hero/hero-2.webp",
  NEW_PHOTOS[1],
  "/assets/images/hero/hero-3.webp",
  NEW_PHOTOS[2],
  "/assets/images/hero/hero-4.webp",
].filter((_, slideIndex) => !HIDDEN_SLIDES.has(slideIndex));

const INTERVAL_MS = 5000; // 5s entre slides

const DEFAULT_FR_SLIDES = [
  {
    title: "Sites Astro & React conçus pour Google",
    subtitle:
      "SEO technique, performance web et architecture moderne pour positionner votre site plus rapidement.",
    ctaLabel: "Demander un audit SEO",
    ctaHref: "/contact#contact-form",
  },
  {
    title: homeSeo.fr.heading,
    subtitle:
      "Design, développement et identité digitale : nous donnons vie à des sites qui reflètent votre marque et vos ambitions.",
    ctaLabel: "Découvrir nos réalisations",
    ctaHref: "/portfolio",
  },
  {
    title: "SEO technique & performance web",
    subtitle:
      "Un site rapide, propre et bien structuré donne à Google de meilleures conditions pour comprendre, indexer et positionner vos pages.",
    ctaLabel: "Voir notre méthode SEO",
    ctaHref: "/contact#contact-form",
  },
  {
    title: "Du code à la performance",
    subtitle:
      "React, Next.js et Astro pour créer des expériences web rapides, fiables et adaptées aux besoins de votre entreprise.",
    ctaLabel: "Découvrir notre expertise",
    ctaHref: "/developpement-web",
  },
  {
    title: "Migration WordPress vers Astro",
    subtitle:
      "Nous transformons les sites WordPress lents ou surchargés en plateformes rapides, modernes et optimisées pour le référencement naturel.",
    ctaLabel: "Migrer mon site",
    ctaHref: "/contact#contact-form",
  },
  {
    title: "Un partenaire pour votre transformation digitale",
    subtitle:
      "Conseil, automatisation et accompagnement technologique pour faire avancer vos projets, de la stratégie à la mise en ligne.",
    ctaLabel: "Échangeons sur votre projet",
    ctaHref: "/contact#contact-form",
  },
  {
    title: "Une progression SEO durable",
    subtitle:
      "Une architecture technique solide et une stratégie SEO claire créent les conditions d'une visibilité durable sur les marchés ciblés.",
    ctaLabel: "Parler de mon projet",
    ctaHref: "/contact#contact-form",
  },
].filter((_, slideIndex) => !HIDDEN_SLIDES.has(slideIndex));

const NAV_LABELS = {
  fr: { carousel: "À la une", previous: "Photo précédente", next: "Photo suivante", goTo: "Afficher la photo", pause: "Mettre le défilement en pause", play: "Reprendre le défilement", manual: "Défilement manuel", slide: "diapositive" },
  en: { carousel: "Highlights", previous: "Previous photo", next: "Next photo", goTo: "Show photo", pause: "Pause slideshow", play: "Resume slideshow", manual: "Manual slideshow", slide: "slide" },
  es: { carousel: "Destacados", previous: "Foto anterior", next: "Foto siguiente", goTo: "Mostrar foto", pause: "Pausar presentación", play: "Reanudar presentación", manual: "Presentación manual", slide: "diapositiva" },
  de: { carousel: "Im Fokus", previous: "Vorheriges Foto", next: "Nächstes Foto", goTo: "Foto anzeigen", pause: "Diashow pausieren", play: "Diashow fortsetzen", manual: "Manuelle Diashow", slide: "Folie" },
  it: { carousel: "In evidenza", previous: "Foto precedente", next: "Foto successiva", goTo: "Mostra foto", pause: "Mettere in pausa", play: "Riprendere la presentazione", manual: "Presentazione manuale", slide: "diapositiva" },
};

export default function Hero({
  title,
  description,
  ctaLabel,
  ctaHref,
}) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [allowsMotion, setAllowsMotion] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const touchStartRef = useRef(null);
  const labels = NAV_LABELS[ctaHref?.split("/")[1]] || NAV_LABELS.fr;
  const useLegacySingleSlide =
    typeof title !== "undefined" ||
    typeof description !== "undefined" ||
    typeof ctaLabel !== "undefined" ||
    typeof ctaHref !== "undefined";
  const slideContents = useLegacySingleSlide
    ? SLIDES.map(() => ({
        title:
          title ||
          "Sites Astro & React conçus pour Google",
        subtitle:
          description ||
          "SEO technique, performance web et architecture moderne pour positionner votre site plus rapidement.",
        ctaLabel: ctaLabel || "Demander un audit SEO",
        ctaHref: ctaHref || "/contact#contact-form",
      }))
    : DEFAULT_FR_SLIDES;

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotionChange = () => setAllowsMotion(!motionQuery.matches);
    const onVisibilityChange = () => setIsVisible(!document.hidden);
    onMotionChange();
    onVisibilityChange();
    motionQuery.addEventListener("change", onMotionChange);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      motionQuery.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  const isPlaying = allowsMotion && !isPaused && !isHovered && isVisible;
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const goTo = (nextIndex) => {
    setIsPaused(true);
    setIndex((nextIndex + SLIDES.length) % SLIDES.length);
  };
  const goPrev = () => goTo(index - 1);
  const goNext = () => goTo(index + 1);
  const activeContent = slideContents[index] || slideContents[0];
  const activeImage = SLIDES[index] || SLIDES[0];

  return (
    <div
      className="slider-area slider-style-1 variation-default height-850 hero-slider"
      style={{ position: "relative", overflow: "hidden" }}
      role="region"
      aria-label={labels.carousel}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setIsHovered(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setIsHovered(false);
      }}
      onFocusCapture={(event) => {
        if (!event.target.closest(".hero-playback")) setIsPaused(true);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          if (event.key === "ArrowLeft") goPrev();
          else goNext();
        }
      }}
      onTouchStart={(event) => {
        const touch = event.touches[0];
        touchStartRef.current = { x: touch.clientX, y: touch.clientY };
      }}
      onTouchEnd={(event) => {
        const start = touchStartRef.current;
        touchStartRef.current = null;
        if (!start) return;
        const touch = event.changedTouches[0];
        const deltaX = touch.clientX - start.x;
        const deltaY = touch.clientY - start.y;
        if (Math.abs(deltaX) > 60 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
          if (deltaX < 0) goNext();
          else goPrev();
        }
      }}
      onTouchCancel={() => { touchStartRef.current = null; }}
    >
      {/* Slides */}
      <div className="hero-slides">
        <div
          key={activeImage}
          id="o7-hero-slide"
          className={`slide hero-slide ${index === 0 ? "is-first" : ""}`}
          role="group"
          aria-roledescription={labels.slide}
          aria-label={`${index + 1} / ${SLIDES.length}`}
        >
          <Image
            src={activeImage}
            unoptimized={NEW_PHOTOS.includes(activeImage)}
            alt=""
            fill
            priority={index === 0}
            fetchPriority={index === 0 ? "high" : "auto"}
            loading="eager"
            decoding={index === 0 ? "sync" : "async"}
            quality={60}
            sizes="100vw"
            style={{ objectFit: "cover" }}
          />
          <div className="container" style={{ position: "relative", zIndex: 2 }}>
            <div className="row">
              <div className="col-lg-12">
                <div className="inner text-center hero-content hero-content-white">
                  <h1 className="title display-one">{activeContent.title}</h1>
                  <p className="description">{activeContent.subtitle}</p>
                  <div className="button-group">
                    <Link className="btn-default btn-medium btn-icon btn-border btn-hero" href={activeContent.ctaHref}>
                      {activeContent.ctaLabel}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-preload" aria-hidden="true">
          <Image
            src={SLIDES[(index + 1) % SLIDES.length]}
            unoptimized={NEW_PHOTOS.includes(SLIDES[(index + 1) % SLIDES.length])}
            alt=""
            fill
            loading="eager"
            quality={60}
            sizes="100vw"
          />
        </div>
      </div>

      {/* Overlay pour lisibilité */}
      <div className="overlay" aria-hidden="true" />

      {/* Nav */}
      <button type="button" className="hero-nav prev" aria-label={labels.previous} aria-controls="o7-hero-slide" onClick={goPrev}>
        <i className="feather-chevron-left" aria-hidden="true" />
      </button>
      <button type="button" className="hero-nav next" aria-label={labels.next} aria-controls="o7-hero-slide" onClick={goNext}>
        <i className="feather-chevron-right" aria-hidden="true" />
      </button>

      {/* Dots */}
      <div className="hero-controls">
        <button
          type="button"
          className="hero-playback"
          aria-label={!allowsMotion ? labels.manual : isPaused ? labels.play : labels.pause}
          aria-pressed={isPaused}
          disabled={!allowsMotion}
          onClick={() => setIsPaused((paused) => !paused)}
        >
          <i className={isPaused || !allowsMotion ? "feather-play" : "feather-pause"} aria-hidden="true" />
        </button>
        <div className="dots">
          {SLIDES.map((image, i) => (
            <button
              type="button"
              key={image}
              aria-label={`${labels.goTo} ${i + 1}`}
              aria-controls="o7-hero-slide"
              aria-current={i === index ? "true" : undefined}
              className={i === index ? "active" : ""}
              onClick={() => goTo(i)}
            >
              <span />
            </button>
          ))}
        </div>
        <span className="hero-count" aria-live={isPlaying ? "off" : "polite"} aria-atomic="true">
          {index + 1} / {SLIDES.length}
        </span>
      </div>

      <style jsx>{`
        .hero-slider { touch-action: pan-y; }
        .hero-slides {
          position: absolute;
          inset: 0;
          z-index: 0;
        }
        .slide {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          animation: hero-fade-in 450ms ease-out;
        }
        .slide.is-first {
          animation: none;
        }
        .hero-preload {
          position: absolute;
          inset: 0;
          visibility: hidden;
          pointer-events: none;
        }
        .hero-slide::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            90deg,
            rgba(0, 0, 0, 0.78) 0%,
            rgba(0, 0, 0, 0.62) 45%,
            rgba(0, 0, 0, 0.38) 100%
          );
          z-index: 1;
          pointer-events: none;
        }
        @keyframes hero-fade-in {
          from { opacity: 0.72; }
          to { opacity: 1; }
        }
        .overlay { display: none; }
        .hero-content,
        .hero-slider-content,
        .slider-content {
          position: relative;
          z-index: 2;
        }
        .hero-content-white .title,
        .hero-content-white .description {
          color: #fff !important;
        }
        .hero-content h1,
        .hero-content h2,
        .hero-content p,
        .hero-slider h1,
        .hero-slider h2,
        .hero-slider p {
          text-shadow: 0 2px 12px rgba(0, 0, 0, 0.65);
        }
        .hero-content-white .description {
          color: #f3f4f6 !important;
        }
        .hero-content :global(.btn-hero) {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          max-width: 100%;
          min-height: 65px;
          height: auto;
          padding: 18px 24px;
          line-height: 1.4;
          white-space: normal;
          text-align: center;
          color: #fff !important;
          border: 1px solid rgba(255, 255, 255, 0.85) !important;
          background: linear-gradient(135deg, #7b61ff 0%, #e95f7b 100%) !important;
          box-shadow: 0 10px 26px rgba(0, 0, 0, 0.35);
        }
        .hero-nav {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 3;
          background: rgba(0, 0, 0, 0.45);
          border: 0;
          color: #fff;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }
        .hero-nav.prev {
          left: 16px;
        }
        .hero-nav.next {
          right: 16px;
        }
        .hero-nav i {
          font-size: 18px;
          line-height: 1;
        }
        .hero-controls {
          position: absolute;
          bottom: 20px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 3;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 6px 12px;
          border: 1px solid rgba(255, 255, 255, 0.25);
          border-radius: 32px;
          background: rgba(0, 0, 0, 0.5);
        }
        .dots { display: flex; gap: 0; }
        .dots button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 40px;
          padding: 0;
          background: transparent;
          border: 0;
          cursor: pointer;
        }
        .dots button span {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.5);
        }
        .dots button.active span { background: #fff; }
        .hero-playback {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          width: 40px;
          height: 40px;
          border: 0;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.12);
          color: #fff;
          cursor: pointer;
        }
        .hero-playback:disabled { opacity: 0.5; cursor: default; }
        .hero-count { min-width: 32px; color: #fff; font-size: 14px; white-space: nowrap; }
        .hero-slider button:focus-visible {
          outline: 2px solid #fff;
          outline-offset: 3px;
        }
        @media (max-width: 991px) {
          .hero-slider { height: max(700px, 90svh); padding: 0; }
        }
        @media (max-width: 767px) {
          .hero-slider { height: max(740px, 90svh); }
          .hero-content { padding: 0 38px; }
          .hero-slider .hero-content { padding-top: 80px; padding-bottom: 80px; }
          .hero-slider .hero-controls { bottom: 96px; }
          .hero-nav.prev { left: 6px; }
          .hero-nav.next { right: 6px; }
          .hero-nav { width: 36px; height: 44px; }
          .hero-controls { gap: 4px; padding: 4px 8px; }
          .dots button { width: 28px; }
        }
        @media (max-width: 359px) {
          .hero-content { padding: 0 30px; }
          .hero-slider .hero-content { padding-bottom: 264px; }
          .hero-slider .hero-controls { bottom: 156px; }
          .hero-controls { padding: 4px; gap: 2px; }
          .dots button { width: 25px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .slide { animation: none; }
        }
      `}</style>
    </div>
  );
}
