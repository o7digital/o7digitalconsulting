"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import O7Brand from "@/components/o7/common/O7Brand";
import { officialSiteLabels } from "@/data/home-seo";
import { menuItems } from "@/data/menu";
import { menuItemsEn } from "@/data/menu-en";
import { menuItemsEs } from "@/data/menu-es";
import { menuItemsDe } from "@/data/menu-de";
import { menuItemsIt } from "@/data/menu-it";
import { getHomeHref, getLocale, getLocaleHref } from "@/utlis/locale";
import ModeSwitcher from "../common/ModeSwitcher";

const menus = {
  fr: { name: "Français", language: "Langue", navigation: "Navigation principale", services: "Expertises", items: menuItems },
  en: { name: "English", language: "Language", navigation: "Main navigation", services: "Expertise", items: menuItemsEn },
  es: { name: "Español", language: "Idioma", navigation: "Navegación principal", services: "Servicios", items: menuItemsEs },
  de: { name: "Deutsch", language: "Sprache", navigation: "Hauptnavigation", services: "Leistungen", items: menuItemsDe },
  it: { name: "Italiano", language: "Lingua", navigation: "Navigazione principale", services: "Servizi", items: menuItemsIt },
};

function dismissMenu(event) {
  const menu = event.currentTarget;
  if (event.type === "blur" && !menu.contains(event.relatedTarget)) menu.open = false;
  if (event.type === "keydown" && event.key === "Escape" && menu.open) {
    menu.open = false;
    menu.querySelector("summary").focus();
  }
}

export default function Header2() {
  const pathname = usePathname();
  const locale = getLocale(pathname);
  const menu = menus[locale];
  const home = getHomeHref(locale);
  const [homeItem, aboutItem, portfolioItem, contactItem] = menu.items;
  const navigation = [
    homeItem,
    aboutItem,
    { title: menu.services, href: home + "#services" },
    portfolioItem,
  ];

  const navigationLinks = navigation.map(({ title, href }) => (
    <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
      {title}
    </Link>
  ));

  return (
    <header className="o7-site-header">
      <div className="o7-shell o7-header-bar">
        <div className="o7-header-brand">
          <O7Brand href={home} />
          <span className="o7-official-site">{officialSiteLabels[locale]}</span>
        </div>
        <nav className="o7-desktop-nav" aria-label={menu.navigation}>
          {navigationLinks}
        </nav>
        <div className="o7-header-actions" key={pathname}>
          <details className="o7-language-menu" name="o7-header" onBlur={dismissMenu} onKeyDown={dismissMenu}>
            <summary aria-label={menu.language}>
              {locale.toUpperCase()}
              <i className="feather-chevron-down" aria-hidden="true" />
            </summary>
            <div className="o7-nav-panel">
              {Object.entries(menus).map(([code, { name }]) => (
                <Link
                  key={code}
                  href={getLocaleHref(pathname, code)}
                  lang={code}
                  hrefLang={code}
                  aria-current={code === locale ? "page" : undefined}
                  onClick={(event) => { event.currentTarget.closest("details").open = false; }}
                >
                  {name}
                </Link>
              ))}
              <ModeSwitcher />
            </div>
          </details>
          <Link className="o7-button" href={contactItem.href} aria-current={pathname === contactItem.href ? "page" : undefined}>
            {contactItem.title}
          </Link>
          <details className="o7-mobile-nav" name="o7-header" onBlur={dismissMenu} onKeyDown={dismissMenu}>
            <summary aria-label={menu.navigation}>
              <i className="feather-menu" aria-hidden="true" />
            </summary>
            <nav
              className="o7-nav-panel"
              aria-label={menu.navigation}
              onClick={(event) => {
                if (event.target.closest("a")) event.currentTarget.closest("details").open = false;
              }}
            >
              {navigationLinks}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
