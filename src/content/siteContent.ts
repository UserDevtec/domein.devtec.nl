import type { Language, LocalizedText } from "../data/domains";

export const siteProfile = {
  brandName: "Devtec Domains",
  contactEmail: "info@devtec.nl",
  linkedinUrl: "https://www.linkedin.com/in/jonathan-van-der-gouwe/",
};

type Step = {
  title: LocalizedText;
  text: LocalizedText;
};

type FaqItem = {
  question: LocalizedText;
  answer: LocalizedText;
};

type SiteCopy = {
  languageLabel: string;
  languageOptions: Record<Language, string>;
  navLabel: string;
  heroEyebrow: string;
  heroTitle: string;
  heroText: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  startingFromLabel: string;
  trustItems: string[];
  stats: Array<{
    label: string;
    value: string;
  }>;
  featuredLabel: string;
  sectionTitle: string;
  sectionText: string;
  availableLabel: string;
  featuredStatusLabel: string;
  cardButtonPrimary: string;
  cardButtonSecondary: string;
  modalTitle: string;
  modalText: string;
  modalClose: string;
  bundleLabel: string;
  bundleTitle: string;
  bundleText: string;
  bundleIncludesLabel: string;
  bundleRegularLabel: string;
  bundlePriceLabel: string;
  bundleSavingsLabel: string;
  bundleButtonPrimary: string;
  bundleButtonSecondary: string;
  processTitle: string;
  processText: string;
  processSteps: Step[];
  faqTitle: string;
  faqText: string;
  faqs: FaqItem[];
  contactTitle: string;
  contactText: string;
  contactButton: string;
  contactLinkedInButton: string;
  footerText: string;
};

export const siteCopy: Record<Language, SiteCopy> = {
  nl: {
    languageLabel: "Taal",
    languageOptions: {
      nl: "Nederlands",
      en: "English",
    },
    navLabel: "Infrastructuur- en waterbouwdomeinen te koop",
    heroEyebrow: "Responsieve domeinverkoopsite",
    heroTitle: "Bied niche domeinnamen overzichtelijk aan, per stuk of als bundle.",
    heroText:
      "Deze Vite-site toont je domeinnamen in het Nederlands en Engels, met per domein een aanvraagknop, duidelijke voorbeeldprijzen en aparte bundles met korting voor kopers die meerdere namen tegelijk willen overnemen.",
    heroPrimaryCta: "Bekijk domeinen",
    heroSecondaryCta: "Mail direct",
    startingFromLabel: "Vanaf",
    trustItems: ["Per domein aanvragen", "Bundelkorting mogelijk", "Klaar voor GitHub Pages"],
    stats: [
      { label: "Domeinen", value: "11" },
      { label: "Bundles", value: "3" },
      { label: "Contact", value: "Mail + LinkedIn" },
    ],
    featuredLabel: "Selectie",
    sectionTitle: "Beschikbare domeinnamen",
    sectionText:
      "Klik op een domein om direct de contactopties te openen. De lijst toont alleen de naam, een korte omschrijving en de vraagprijs.",
    availableLabel: "Beschikbaar",
    featuredStatusLabel: "Uitgelicht",
    cardButtonPrimary: "Vraag dit domein aan",
    cardButtonSecondary: "Via LinkedIn",
    modalTitle: "Vraag dit domein aan",
    modalText: "Neem direct contact op via e-mail of LinkedIn.",
    modalClose: "Sluiten",
    bundleLabel: "Bundles",
    bundleTitle: "Bundles met korting",
    bundleText:
      "Bied gerelateerde domeinnamen samen aan tegen een lagere totaalprijs. Dat maakt je aanbod aantrekkelijker voor kopers die merkbescherming of meerdere markten tegelijk willen afdekken.",
    bundleIncludesLabel: "Inbegrepen domeinen",
    bundleRegularLabel: "Losse waarde",
    bundlePriceLabel: "Bundle prijs",
    bundleSavingsLabel: "Voordeel",
    bundleButtonPrimary: "Vraag deze bundle aan",
    bundleButtonSecondary: "Bespreek via LinkedIn",
    processTitle: "Zo verkoop je sneller en duidelijker",
    processText:
      "De pagina is gericht op vertrouwen: heldere structuur, directe contactopties en extra koopprikkels via bundles en sectorspecifieke uitleg.",
    processSteps: [
      {
        title: {
          nl: "Maak de niche direct duidelijk",
          en: "Make the niche obvious",
        },
        text: {
          nl: "De namen zijn gegroepeerd rond waterbeheer, ecologie en bruggenbouw zodat kopers snel relevant aanbod zien.",
          en: "The names are grouped around water management, ecology, and bridge construction so buyers quickly see relevant inventory.",
        },
      },
      {
        title: {
          nl: "Gebruik indicatieve prijzen",
          en: "Use indicative pricing",
        },
        text: {
          nl: "Bezoekers zien meteen de orde van grootte, terwijl je later de exacte verkoopprijzen nog kunt aanscherpen.",
          en: "Visitors immediately understand the price range, while you can refine exact sale prices later.",
        },
      },
      {
        title: {
          nl: "Verkoop in bundles waar logisch",
          en: "Sell in bundles where it makes sense",
        },
        text: {
          nl: "Gerelateerde extensies en thematische combinaties verhogen de totale orderwaarde en bieden kopers meer zekerheid.",
          en: "Related extensions and themed combinations increase total order value and give buyers stronger coverage.",
        },
      },
    ],
    faqTitle: "Veelgestelde vragen",
    faqText: "Een paar korte antwoorden voor kopers die snel willen begrijpen hoe het proces verloopt.",
    faqs: [
      {
        question: {
          nl: "Zijn de prijzen vast?",
          en: "Are the prices fixed?",
        },
        answer: {
          nl: "Voor nu zijn de prijzen indicatief. Je kunt ze later per domein of per bundle eenvoudig aanscherpen.",
          en: "For now the prices are indicative. You can later refine them easily per domain or per bundle.",
        },
      },
      {
        question: {
          nl: "Hoe verloopt de overdracht?",
          en: "How does the transfer work?",
        },
        answer: {
          nl: "Na akkoord wordt de domeinnaam overgezet via de registrar of een afgesproken escrow-proces.",
          en: "After agreement, the domain is transferred through the registrar or an agreed escrow process.",
        },
      },
      {
        question: {
          nl: "Kan ik meerdere domeinen tegelijk kopen?",
          en: "Can I buy multiple domains at once?",
        },
        answer: {
          nl: "Ja. Daarvoor is de bundelsectie toegevoegd, met voorbeeldkorting ten opzichte van losse aankoop.",
          en: "Yes. That is why the bundle section is included, with example discounts versus buying separately.",
        },
      },
    ],
    contactTitle: "Interesse in een domein?",
    contactText:
      "Gebruik per domein of per bundle de aanvraagknoppen, of neem direct contact op via e-mail of LinkedIn. Het e-mailadres is nu ingesteld op info@devtec.nl.",
    contactButton: "Mail naar info@devtec.nl",
    contactLinkedInButton: "Open LinkedIn",
    footerText: "Tweetalige domeinshowcase gebouwd met Vite, React en GitHub Pages deployment.",
  },
  en: {
    languageLabel: "Language",
    languageOptions: {
      nl: "Nederlands",
      en: "English",
    },
    navLabel: "Infrastructure and waterworks domains for sale",
    heroEyebrow: "Responsive domain sales site",
    heroTitle: "Present niche domains clearly, individually, or as discounted bundles.",
    heroText:
      "This Vite site presents your domains in Dutch and English, with per-domain inquiry buttons, clear placeholder pricing, and separate bundles with discounts for buyers who want multiple names at once.",
    heroPrimaryCta: "Browse domains",
    heroSecondaryCta: "Email now",
    startingFromLabel: "Starting at",
    trustItems: ["Per-domain inquiries", "Bundle discounts", "Ready for GitHub Pages"],
    stats: [
      { label: "Domains", value: "11" },
      { label: "Bundles", value: "3" },
      { label: "Contact", value: "Mail + LinkedIn" },
    ],
    featuredLabel: "Selection",
    sectionTitle: "Available domain names",
    sectionText:
      "Click a domain to open the contact options directly. The list shows only the name, a short description, and the asking price.",
    availableLabel: "Available",
    featuredStatusLabel: "Featured",
    cardButtonPrimary: "Inquire about this domain",
    cardButtonSecondary: "Via LinkedIn",
    modalTitle: "Inquire about this domain",
    modalText: "Get in touch directly by email or LinkedIn.",
    modalClose: "Close",
    bundleLabel: "Bundles",
    bundleTitle: "Discounted bundles",
    bundleText:
      "Offer related domain names together at a lower total price. That makes the offer more attractive for buyers who want brand protection or coverage across multiple markets.",
    bundleIncludesLabel: "Included domains",
    bundleRegularLabel: "Separate value",
    bundlePriceLabel: "Bundle price",
    bundleSavingsLabel: "Savings",
    bundleButtonPrimary: "Inquire about this bundle",
    bundleButtonSecondary: "Discuss on LinkedIn",
    processTitle: "How this helps you sell faster",
    processText:
      "The page is designed around buyer trust: clear structure, direct contact routes, and extra buying incentives through bundles and niche-specific positioning.",
    processSteps: [
      {
        title: {
          nl: "Maak de niche direct duidelijk",
          en: "Make the niche obvious",
        },
        text: {
          nl: "De namen zijn gegroepeerd rond waterbeheer, ecologie en bruggenbouw zodat kopers snel relevant aanbod zien.",
          en: "The names are grouped around water management, ecology, and bridge construction so buyers quickly see relevant inventory.",
        },
      },
      {
        title: {
          nl: "Gebruik indicatieve prijzen",
          en: "Use indicative pricing",
        },
        text: {
          nl: "Bezoekers zien meteen de orde van grootte, terwijl je later de exacte verkoopprijzen nog kunt aanscherpen.",
          en: "Visitors immediately understand the price range, while you can refine exact sale prices later.",
        },
      },
      {
        title: {
          nl: "Verkoop in bundles waar logisch",
          en: "Sell in bundles where it makes sense",
        },
        text: {
          nl: "Gerelateerde extensies en thematische combinaties verhogen de totale orderwaarde en bieden kopers meer zekerheid.",
          en: "Related extensions and themed combinations increase total order value and give buyers stronger coverage.",
        },
      },
    ],
    faqTitle: "Frequently asked questions",
    faqText: "A few short answers for buyers who want to understand the process quickly.",
    faqs: [
      {
        question: {
          nl: "Zijn de prijzen vast?",
          en: "Are the prices fixed?",
        },
        answer: {
          nl: "Voor nu zijn de prijzen indicatief. Je kunt ze later per domein of per bundle eenvoudig aanscherpen.",
          en: "For now the prices are indicative. You can later refine them easily per domain or per bundle.",
        },
      },
      {
        question: {
          nl: "Hoe verloopt de overdracht?",
          en: "How does the transfer work?",
        },
        answer: {
          nl: "Na akkoord wordt de domeinnaam overgezet via de registrar of een afgesproken escrow-proces.",
          en: "After agreement, the domain is transferred through the registrar or an agreed escrow process.",
        },
      },
      {
        question: {
          nl: "Kan ik meerdere domeinen tegelijk kopen?",
          en: "Can I buy multiple domains at once?",
        },
        answer: {
          nl: "Ja. Daarvoor is de bundelsectie toegevoegd, met voorbeeldkorting ten opzichte van losse aankoop.",
          en: "Yes. That is why the bundle section is included, with example discounts versus buying separately.",
        },
      },
    ],
    contactTitle: "Interested in a domain?",
    contactText:
      "Use the inquiry buttons per domain or per bundle, or contact directly by email or LinkedIn. The email address is currently set to info@devtec.nl.",
    contactButton: "Email info@devtec.nl",
    contactLinkedInButton: "Open LinkedIn",
    footerText: "Bilingual domain showcase built with Vite, React, and GitHub Pages deployment.",
  },
};
