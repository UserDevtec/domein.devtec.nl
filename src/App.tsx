import { useEffect, useState } from "react";
import { domainOffers, type DomainOffer, type Language } from "./data/domains";
import { siteCopy, siteProfile } from "./content/siteContent";

const languageStorageKey = "devtec-domain-language";

function getInitialLanguage(): Language {
  if (typeof window === "undefined") {
    return "nl";
  }

  const storedLanguage = window.localStorage.getItem(languageStorageKey);
  if (storedLanguage === "nl" || storedLanguage === "en") {
    return storedLanguage;
  }

  return window.navigator.language.toLowerCase().startsWith("nl") ? "nl" : "en";
}

function formatCurrency(value: number, language: Language) {
  return new Intl.NumberFormat(language === "nl" ? "nl-NL" : "en-US", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);
}

function splitDomainName(domainName: string) {
  const lastDotIndex = domainName.lastIndexOf(".");
  if (lastDotIndex === -1) {
    return { label: domainName, extension: "" };
  }

  return {
    label: domainName.slice(0, lastDotIndex),
    extension: domainName.slice(lastDotIndex),
  };
}

function buildMailto(itemName: string, language: Language) {
  const subject =
    language === "nl" ? `Interesse in domeinnaam ${itemName}` : `Interest in domain ${itemName}`;

  const body =
    language === "nl"
      ? `Beste,\n\nIk heb interesse in de domeinnaam ${itemName}.\n\nKun je meer informatie sturen?\n\nMet vriendelijke groet,`
      : `Hello,\n\nI am interested in the domain name ${itemName}.\n\nCould you share more information?\n\nKind regards,`;

  return `mailto:${siteProfile.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function DomainCard({
  domain,
  language,
  priceLabel,
  cardButtonPrimary,
  cardButtonSecondary,
  cardActionHint,
}: {
  domain: DomainOffer;
  language: Language;
  priceLabel: string;
  cardButtonPrimary: string;
  cardButtonSecondary: string;
  cardActionHint: string;
}) {
  const { label, extension } = splitDomainName(domain.name);

  return (
    <article className="domain-card">
      <div className="domain-card__main">
        <div className="domain-card__identity">
          <div className="domain-card__header">
            <h3>
              <span>{label}</span>
              {extension ? <span className="domain-card__extension">{extension}</span> : null}
            </h3>
            <p>{domain.description[language]}</p>
          </div>

          <div className="domain-card__price-block">
            <span>{priceLabel}</span>
            <strong>{domain.priceLabel ?? formatCurrency(domain.priceValue, language)}</strong>
          </div>
        </div>
      </div>

      <div className="domain-card__cta">
        <a
          className="button button--primary"
          href={buildMailto(domain.name, language)}
        >
          {cardButtonPrimary}
        </a>
        <span className="domain-card__cta-hint">{cardActionHint}</span>
        <a
          className="domain-card__secondary-link"
          href={siteProfile.linkedinUrl}
          target="_blank"
          rel="noreferrer"
        >
          {cardButtonSecondary}
        </a>
      </div>
    </article>
  );
}

export default function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const copy = siteCopy[language];

  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem(languageStorageKey, language);
  }, [language]);

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#top">
          <img
            className="brand__logo"
            src="https://devtec.nl/wp-content/uploads/2022/10/Devtec.svg"
            alt={siteProfile.brandName}
          />
        </a>

        <div className="language-switch" aria-label={copy.languageLabel}>
          {(["nl", "en"] as Language[]).map((option) => (
            <button
              key={option}
              type="button"
              className={option === language ? "is-active" : undefined}
              onClick={() => setLanguage(option)}
            >
              {copy.languageOptions[option]}
            </button>
          ))}
        </div>
      </header>

      <main id="top">
        <section className="section section--primary" id="domains">
          <div className="section-heading">
            <span className="section-heading__eyebrow">{copy.featuredLabel}</span>
            <h2>{copy.sectionTitle}</h2>
            <p>{copy.sectionText}</p>
          </div>

          <div className="domain-grid">
            {domainOffers.map((domain) => (
              <DomainCard
                key={domain.name}
                domain={domain}
                language={language}
                priceLabel={copy.domainPriceLabel}
                cardButtonPrimary={copy.cardButtonPrimary}
                cardButtonSecondary={copy.cardButtonSecondary}
                cardActionHint={copy.cardActionHint}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
