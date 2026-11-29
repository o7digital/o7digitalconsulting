const MARKET_LOCALES = new Map([
  ["uk", "en"],
  ["usa", "en"],
  ["mexique", "es"],
  ["allemagne", "de"],
  ["italie", "it"],
]);
const TRANSLATED_ROUTES = new Set(["/about", "/contact", "/portfolio", "/privacy-policy"]);

export function getLocale(pathname = "/") {
  const segment = pathname?.split("/").filter(Boolean)[0];
  return MARKET_LOCALES.get(segment) || (["en", "es", "de", "it"].includes(segment) ? segment : "fr");
}

export function getHomeHref(locale) {
  return locale === "fr" ? "/" : `/${locale}/index-digital-agency`;
}

export function getLocaleHref(pathname = "/", locale) {
  const current = pathname || "/";
  const segment = current.split("/").filter(Boolean)[0];
  // Country pages have no translated equivalent: offer the chosen language's home.
  if (MARKET_LOCALES.has(segment)) {
    return getLocale(current) === locale ? current : getHomeHref(locale);
  }
  const stripped = current.replace(/^\/(en|es|de|it)(?=\/|$)/, "");
  if (!stripped || stripped === "/" || stripped === "/index-digital-agency") {
    return getHomeHref(locale);
  }
  if (locale !== "fr" && !TRANSLATED_ROUTES.has(stripped)) return getHomeHref(locale);
  return `${locale === "fr" ? "" : `/${locale}`}${stripped}`;
}
