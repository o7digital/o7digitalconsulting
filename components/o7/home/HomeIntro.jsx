import Image from "next/image";
import Link from "next/link";
import SectionHeader from "../common/SectionHeader";
import { o7HomeIntro } from "@/data/o7";

export default function HomeIntro({
  data = o7HomeIntro,
  approachTitle = "Notre approche",
  approachText = "Nous développons des solutions modernes, rapides et évolutives, basées sur des technologies fiables et adaptées à vos objectifs. Chaque projet s'appuie sur une architecture propre, sécurisée et orientée performance.",
  expertiseTitle = "Domaines d'expertise",
  expertiseText = "Stratégie digitale, développement web (React, Next.js, Astro), CMS headless, IA et automatisation, SEO technique, infogérance et support. Un accompagnement complet, du diagnostic à la mise en production.",
}) {
  return (
    <section className="o7-home-intro">
      <div className="o7-shell">
        <div className="o7-home-intro-grid">
          <SectionHeader
            align="left"
            eyebrow={data.eyebrow}
            title={data.title}
            description={data.description}
          >
            {data.bullets.map((bullet) => (
              <p key={bullet} className="b1 mt--15 mb--0">{bullet}</p>
            ))}
            {data.links?.length > 0 && (
              <ul className="list-style--1 mt--20 mb--0">
                {data.links.map((link) => (
                  <li key={link.href}><Link href={link.href}>{link.label}</Link></li>
                ))}
              </ul>
            )}
          </SectionHeader>
          <Image
            src="/assets/images/hero/hero-1.webp"
            alt=""
            width={1200}
            height={774}
            sizes="(max-width: 990px) 90vw, 44vw"
          />
        </div>
        <div className="o7-home-intro-details">
          <article>
            <h3>{approachTitle}</h3>
            <p>{approachText}</p>
          </article>
          <article>
            <h3>{expertiseTitle}</h3>
            <p>{expertiseText}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
