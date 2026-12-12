import Link from "next/link";

const markets = [
  {
    href: "/usa",
    city: "San Francisco",
    landmark: "M3 51h58M10 51Q15 35 13 20M13 20Q4 13 2 23M13 20Q4 20 5 30M13 20Q12 11 5 10M13 20Q13 8 21 8M13 20Q21 12 24 21M13 20Q20 21 20 28M20 51V34h8v17M28 51V22l10-8v37M32 27v17M35 24v20M41 51V31h8v20M44 31v-5h3v5M52 51V39h7v12M5 56h13m4 2h16m6-2h14",
  },
  {
    href: "/canada",
    city: "Montréal",
    landmark: "M3 55h58M6 55V36h8v19M9 36v-7h3v7M18 55V41h6v14M25 55l5-28-5-4v-4h14v4l-5 4 5 28M30 19l2-17 2 17M26 23h12M32 35v20M41 55V35h9v20M44 35v-8h3v8M54 55V44h5v11M45 40v9",
  },
  {
    href: "/mexique",
    city: "Ciudad de México",
    landmark: "M4 55h56M9 55V37h7v18M47 55V33h8v22M51 33v-9M20 55v-4h24v4M23 51v-5h18v5M26 46l3-23h6l3 23M26 23v-4h12v4zM32 19v-7m0 5-5-7-7-3 4 7 8 3 9-4 3-7-7 4-5 7M31 7h2v3h-2zM31 27v14M12 37v-8M58 55V42",
  },
  {
    href: "/france",
    city: "Paris",
    landmark: "M5 55h15c0-12 24-12 24 0h15M10 55Q25 38 29 12h6q4 26 19 43M32 12V3M27 17h10M22 31h20M21 34h22M15 43h34M28 24l10 7m-2-7-10 7M24 35l15 7m1-7-15 7M28 31l4-11 4 11M23 42l4-8m14 8-4-8",
  },
];

const copy = {
  fr: { heading: "Marchés internationaux", names: ["États-Unis", "Canada", "Mexique", "France"] },
  en: { heading: "International markets", names: ["United States", "Canada", "Mexico", "France"] },
  es: { heading: "Mercados internacionales", names: ["Estados Unidos", "Canadá", "México", "Francia"] },
  de: { heading: "Internationale Märkte", names: ["USA", "Kanada", "Mexiko", "Frankreich"] },
  it: { heading: "Mercati internazionali", names: ["Stati Uniti", "Canada", "Messico", "Francia"] },
};

export default function HomeMarkets({ locale = "fr" }) {
  const labels = copy[locale];

  return (
    <nav className="o7-markets" aria-label={labels.heading}>
      <div className="o7-shell o7-market-links">
        {markets.map(({ href, city, landmark }, index) => (
          <Link href={href} key={href}>
            <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={landmark} />
            </svg>
            <span>
              <strong>{labels.names[index]}</strong>
              <small>{city}</small>
            </span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
