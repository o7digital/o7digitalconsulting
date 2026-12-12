import Link from "next/link";
import { socialLinks } from "@/data/footerLinks";
import { getHomeHref } from "@/utlis/locale";
import O7Brand from "@/components/o7/common/O7Brand";

const editorialContent = {
  fr: {
    editorial:
      "O7 Digital Consulting accompagne les entreprises en France, au Mexique, en Europe, en Amérique du Nord et en Amérique Latine avec des sites Astro, React et CMS headless optimisés pour le SEO technique, la performance web et le positionnement Google.",
    followUs: "Suivez-nous",
    legalNotice: "Mentions Légales"
  },
  en: {
    editorial:
      "O7 Digital Consulting supports companies in France, Mexico, Europe, North America, and Latin America with Astro, React, and headless CMS websites optimized for technical SEO, web performance, and Google ranking.",
    followUs: "Follow us",
    legalNotice: "Legal Notice"
  },
  es: {
    editorial:
      "O7 Digital Consulting acompaña a empresas en Francia, México, Europa, América del Norte y América Latina con sitios Astro, React y CMS headless optimizados para SEO técnico, rendimiento web y posicionamiento en Google.",
    followUs: "Síguenos",
    legalNotice: "Aviso Legal"
  },
  de: {
    editorial:
      "Von Paris aus und in der Île-de-France führen wir eine digitalisierte Leitung für internationale Unternehmen mit CTO as a Service, individueller Webentwicklung, DevOps- und Cloud-Beratung, KI-Integration und fortgeschrittener SEO. In Savoie setzt dasselbe Team diese markenzentrierte, unaufdringliche Begleitung fort.",
    followUs: "Folgen Sie uns",
    legalNotice: "Impressum"
  },
  it: {
    editorial:
      "O7 Digital Consulting accompagna aziende in Italia, Europa, Nord America e America Latina con siti Astro, React e CMS headless ottimizzati per SEO tecnica, performance web e posizionamento Google.",
    followUs: "Seguici",
    legalNotice: "Note legali"
  }
};

export default function Footer2({ lang = "fr" }) {
  const content = editorialContent[lang] || editorialContent.fr;
  const prefix = lang === "fr" ? "" : `/${lang}`;

  return (
    <footer className="o7-site-footer">
      <div className="o7-shell">
        <div className="o7-footer-main">
          <O7Brand href={getHomeHref(lang)} />
          <p>{content.editorial}</p>
        </div>
        <div className="o7-footer-links">
          <span>© o7 Digital</span>
          <Link href={`${prefix}/privacy-policy`}>{content.legalNotice}</Link>
          <div className="o7-footer-social" aria-label={content.followUs}>
            {socialLinks.map(({ href, iconClass }) => {
              const name = iconClass === "feather-facebook" ? "Facebook" : "LinkedIn";
              return <a key={href} href={href}>{name}</a>;
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
