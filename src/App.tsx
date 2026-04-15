import { useEffect, useState } from "react";
import { domainOffers, type DomainOffer, type Language } from "./data/domains";
import { siteCopy, siteProfile } from "./content/siteContent";

function getInitialLanguage(): Language {
  if (typeof window === "undefined") {
    return "nl";
  }

  const browserLanguages = window.navigator.languages ?? [window.navigator.language];
  const preferredLanguage = browserLanguages.find((language) => {
    const normalized = language.toLowerCase();
    return normalized.startsWith("nl") || normalized.startsWith("en");
  });

  return preferredLanguage?.toLowerCase().startsWith("nl") ? "nl" : "en";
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
  onOpen,
}: {
  domain: DomainOffer;
  language: Language;
  onOpen: (domain: DomainOffer) => void;
}) {
  const { label, extension } = splitDomainName(domain.name);

  return (
    <button type="button" className="domain-card domain-card--button" onClick={() => onOpen(domain)}>
      <div className="domain-card__main">
        <div className="domain-card__header">
          <h3>
            <span>{label}</span>
            {extension ? <span className="domain-card__extension">{extension}</span> : null}
          </h3>
          <p>{domain.description[language]}</p>
        </div>
      </div>

      <div className="domain-card__price-block">
        <strong>{domain.priceLabel ?? formatCurrency(domain.priceValue, language)}</strong>
      </div>
    </button>
  );
}

export default function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [selectedDomain, setSelectedDomain] = useState<DomainOffer | null>(null);
  const copy = siteCopy[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    if (!selectedDomain) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedDomain(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedDomain]);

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
            <h2>{copy.sectionTitle}</h2>
            <p>{copy.sectionText}</p>
          </div>

          <div className="domain-grid">
            {domainOffers.map((domain) => (
              <DomainCard
                key={domain.name}
                domain={domain}
                language={language}
                onOpen={setSelectedDomain}
              />
            ))}
          </div>
        </section>
      </main>

      {selectedDomain ? (
        <div className="domain-modal" role="presentation" onClick={() => setSelectedDomain(null)}>
          <div
            className="domain-modal__dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="domain-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="domain-modal__close"
              aria-label={copy.modalClose}
              onClick={() => setSelectedDomain(null)}
            >
              ×
            </button>
            <span className="section-heading__eyebrow">{selectedDomain.name}</span>
            <h2 id="domain-modal-title">{copy.modalTitle}</h2>
            <p>{copy.modalText}</p>
            <div className="domain-modal__price">
              {selectedDomain.priceLabel ?? formatCurrency(selectedDomain.priceValue, language)}
            </div>
            <div className="domain-modal__actions">
              <a
                className="button button--primary"
                href={buildMailto(selectedDomain.name, language)}
              >
                {copy.cardButtonPrimary}
              </a>
              <a
                className="button button--ghost"
                href={siteProfile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
              >
                {copy.cardButtonSecondary}
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
