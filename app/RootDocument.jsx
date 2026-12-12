import "bootstrap/dist/css/bootstrap.min.css";
import "../public/assets/css/plugins/feature.css";
import "../public/assets/scss/main.scss";
import "../public/assets/css/fonts-optimized.css";
import "./custom-styles.css";
import "./o7-theme.css";
import { Manrope } from "next/font/google";
import Script from "next/script";
import ClientLayout from "./ClientLayout";
import { homeSeo } from "@/data/home-seo";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  preload: true,
  variable: "--font-manrope",
  fallback: ["Arial", "sans-serif"],
});

export const metadata = {
  metadataBase: new URL('https://www.o7digital.com'),
  title: {
    default: `${homeSeo.fr.title} | O7 Digital Consulting`,
    template: '%s | O7 Digital Consulting'
  },
  description: homeSeo.fr.description,
  authors: [{ name: 'O7 Digital Consulting' }],
  creator: 'O7 Digital Consulting',
  publisher: 'O7 Digital Consulting',
  manifest: '/manifest.json',
  alternates: {
    canonical: '/',
    languages: {
      'x-default': '/',
      'fr': '/',
      'en': '/en',
      'es': '/es',
      'de': '/de',
      'it': '/it',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    alternateLocale: ['en_US', 'es_ES', 'de_DE', 'it_IT'],
    url: 'https://www.o7digital.com',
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
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'google2942c8bf8c7f17a1',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootDocument({ children, language }) {
  return (
    <html lang={language} className={manrope.variable}>
      <head>
        {/* Preconnect pour accélérer le chargement */}
        <link rel="preconnect" href="https://consent.cookiebot.com" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.google-analytics.com" />
        <link rel="dns-prefetch" href="https://consent.cookiebot.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        
        <Script
          id="Cookiebot"
          src="https://consent.cookiebot.com/uc.js"
          data-cbid="9dbb2cde-b0c4-4148-82f7-15519c23b141"
          data-blockingmode="auto"
          strategy="afterInteractive"
        />
        <Script
          id="google-analytics-loader"
          src="https://www.googletagmanager.com/gtag/js?id=G-N5GR2L6P8T"
          strategy="lazyOnload"
        />
        <Script
          id="google-analytics-config"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          
            gtag('config', 'G-N5GR2L6P8T');
          `,
          }}
        />
      </head>
      <body className="active-dark-mode">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
