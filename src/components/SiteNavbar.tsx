import { useRouterState } from "@tanstack/react-router";
import { CV_URLS, useLang } from "../lib/lang";

const labels = {
  en: {
    experience: "Experience",
    builder: "Builder",
    cases: "Case Studies",
    productDesign: "Product Design",
    profile: "Profile",
    capabilities: "Capabilities",
    contact: "Contact",
    cv: "Download CV",
  },
  es: {
    experience: "Experiencia",
    builder: "Builder",
    cases: "Casos de Estudio",
    productDesign: "Product Design",
    profile: "Perfil",
    capabilities: "Capacidades",
    contact: "Contacto",
    cv: "Descargar CV",
  },
} as const;

export function SiteNavbar() {
  const [lang, setLanguage] = useLang();
  const t = labels[lang];
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <header className="navbar">
      <div className="nav-container">
        <a href="/" className="brand-logo">
          Luis Monroy
        </a>

        <ul className="nav-menu">
          <li>
            <a href="/#cases" className="nav-link">
              {t.cases}
            </a>
          </li>
          <li>
            <a
              href="/product-design"
              className={`nav-link${pathname === "/product-design" ? " active" : ""}`}
            >
              {t.productDesign}
            </a>
          </li>
          <li>
            <a href="/#builder" className="nav-link">
              {t.builder}
            </a>
          </li>
          <li>
            <a href="/#experience" className="nav-link">
              {t.experience}
            </a>
          </li>
          <li>
            <a href="/#profile" className="nav-link">
              {t.profile}
            </a>
          </li>
          <li>
            <a href="/#capabilities" className="nav-link">
              {t.capabilities}
            </a>
          </li>
          <li>
            <a href="/#contact" className="nav-link">
              {t.contact}
            </a>
          </li>
        </ul>

        <div className="nav-actions">
          <a href={CV_URLS[lang]} download className="btn-primary cv-btn nav-cv-btn">
            {t.cv}
          </a>
          <div className="lang-switcher">
            <button
              type="button"
              className={`lang-btn${lang === "en" ? " active" : ""}`}
              onClick={() => setLanguage("en")}
              aria-pressed={lang === "en"}
            >
              EN
            </button>
            <button
              type="button"
              className={`lang-btn${lang === "es" ? " active" : ""}`}
              onClick={() => setLanguage("es")}
              aria-pressed={lang === "es"}
            >
              ES
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
