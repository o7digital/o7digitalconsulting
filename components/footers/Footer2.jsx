import Link from "next/link";
import { socialLinks } from "@/data/footerLinks";
import { footerSeoKeywords } from "@/data/seoKeywords";
import { getHomeHref } from "@/utlis/locale";
import O7Brand from "@/components/o7/common/O7Brand";

const footerLabels = {
  fr: {
    followUs: "Suivez-nous",
    legalNotice: "Mentions légales",
  },
  en: {
    followUs: "Follow us",
    legalNotice: "Legal Notice",
  },
  es: {
    followUs: "Síguenos",
    legalNotice: "Aviso Legal",
  },
  de: {
    followUs: "Folgen Sie uns",
    legalNotice: "Impressum",
  },
  it: {
    followUs: "Seguici",
    legalNotice: "Note legali",
  },
};

export default function Footer2({ lang = "fr" }) {
  const labels = footerLabels[lang] || footerLabels.fr;
  const keywordRows = footerSeoKeywords[lang];
  const prefix = lang === "fr" ? "" : `/${lang}`;

  return (
    <footer className="o7-site-footer">
      <div className="o7-shell o7-footer-bar">
        <O7Brand href={getHomeHref(lang)} />
        <div className="o7-footer-links">
          <span>© o7 Digital</span>
          <Link href={`${prefix}/privacy-policy`}>{labels.legalNotice}</Link>
          <nav className="o7-footer-social" aria-label={labels.followUs}>
            {socialLinks.map(({ href, iconClass }) => {
              const name = iconClass === "feather-facebook" ? "Facebook" : "LinkedIn";
              return <a key={href} href={href}>{name}</a>;
            })}
          </nav>
        </div>
      </div>
      {keywordRows && (
        <div className="o7-shell o7-footer-keywords">
          {keywordRows.map((keywords) => (
            <p key={keywords[0]}>{keywords.join(" · ")}</p>
          ))}
        </div>
      )}
    </footer>
  );
}
