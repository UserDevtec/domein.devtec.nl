export type Language = "nl" | "en";

export type LocalizedText = Record<Language, string>;

export type DomainOffer = {
  name: string;
  priceValue: number;
  priceLabel?: string;
  category: LocalizedText;
  audience: LocalizedText;
  description: LocalizedText;
  benefits: LocalizedText[];
  status: "featured" | "available";
};

export type BundleOffer = {
  name: string;
  domains: string[];
  priceValue: number;
  description: LocalizedText;
  highlight: LocalizedText;
};

export const domainOffers: DomainOffer[] = [
  {
    name: "kademuren.nl",
    priceValue: 1850,
    category: {
      nl: "Waterbouw en civiele techniek",
      en: "Waterworks and civil engineering",
    },
    audience: {
      nl: "Sterk voor aannemers, ingenieursbureaus en projectpagina's rond kadeconstructies.",
      en: "A strong fit for contractors, engineering firms, and quay-wall project pages.",
    },
    description: {
      nl: "Een direct herkenbare Nederlandse domeinnaam voor waterfront, oeververdediging en renovatieprojecten.",
      en: "A direct and recognizable Dutch domain name for waterfront, embankment, and renovation projects.",
    },
    benefits: [
      {
        nl: "Zeer sectorspecifiek",
        en: "Highly sector-specific",
      },
      {
        nl: "Sterk voor Nederlandse vindbaarheid",
        en: "Strong for Dutch discoverability",
      },
    ],
    status: "featured",
  },
  {
    name: "poldergemaal.com",
    priceValue: 2400,
    category: {
      nl: "Waterbeheer en pompsystemen",
      en: "Water management and pumping systems",
    },
    audience: {
      nl: "Geschikt voor internationale zichtbaarheid rond bemaling, pompen en gemalen.",
      en: "Suitable for international visibility around drainage, pumps, and pumping stations.",
    },
    description: {
      nl: "Sterke .com-variant met een technische niche en duidelijke commerciele relevantie.",
      en: "A strong .com variant with a technical niche and clear commercial relevance.",
    },
    benefits: [
      {
        nl: "Internationale extensie",
        en: "International extension",
      },
      {
        nl: "Ideaal naast de .nl-versie",
        en: "Ideal alongside the .nl version",
      },
    ],
    status: "available",
  },
  {
    name: "poldergemaal.nl",
    priceValue: 2100,
    category: {
      nl: "Waterbeheer en pompsystemen",
      en: "Water management and pumping systems",
    },
    audience: {
      nl: "Past goed bij Nederlandse projecten, servicebedrijven en technische content over gemalen.",
      en: "A strong fit for Dutch projects, service companies, and technical content about pumping stations.",
    },
    description: {
      nl: "Gerichte .nl-naam voor lokale autoriteit in waterbeheer en polderinfrastructuur.",
      en: "A focused .nl name for local authority in water management and polder infrastructure.",
    },
    benefits: [
      {
        nl: "Sterke Nederlandse marktmatch",
        en: "Strong Dutch-market fit",
      },
      {
        nl: "Uitstekend combineerbaar met .com",
        en: "Excellent when paired with the .com",
      },
    ],
    status: "featured",
  },
  {
    name: "vispassage.com",
    priceValue: 2950,
    category: {
      nl: "Ecologie en waterbouw",
      en: "Ecology and water engineering",
    },
    audience: {
      nl: "Geschikt voor vismigratieprojecten, ecologische bureaus en internationale communicatie.",
      en: "Suitable for fish migration projects, ecological consultancies, and international communication.",
    },
    description: {
      nl: "Niche .com-domein met een duidelijke link naar ecologie, waterveiligheid en infrastructuur.",
      en: "A niche .com domain with a clear link to ecology, water safety, and infrastructure.",
    },
    benefits: [
      {
        nl: "Technische niche met internationale reikwijdte",
        en: "Technical niche with international reach",
      },
      {
        nl: "Goed te bundelen met vispassage.nl",
        en: "Pairs well with vispassage.nl",
      },
    ],
    status: "featured",
  },
  {
    name: "vispassage.nl",
    priceValue: 2850,
    category: {
      nl: "Ecologie en waterbouw",
      en: "Ecology and water engineering",
    },
    audience: {
      nl: "Ideaal voor Nederlandse informatie- of projectsites over vistrappen en doorstroming.",
      en: "Ideal for Dutch information or project sites about fish passages and flow solutions.",
    },
    description: {
      nl: "Sterke .nl-variant voor ecologische waterprojecten en specialistische content.",
      en: "A strong .nl variant for ecological water projects and specialist content.",
    },
    benefits: [
      {
        nl: "Duidelijke Nederlandse zoekintentie",
        en: "Clear Dutch search intent",
      },
      {
        nl: "Samen aantrekkelijk met .com",
        en: "More valuable together with the .com",
      },
    ],
    status: "featured",
  },
  {
    name: "stalenbrug.com",
    priceValue: 3200,
    category: {
      nl: "Bruggenbouw en staalconstructies",
      en: "Bridge building and steel structures",
    },
    audience: {
      nl: "Sterk voor internationale bruggenbouw, staalconstructies en technische leveranciers.",
      en: "Strong for international bridge construction, steel structures, and technical suppliers.",
    },
    description: {
      nl: "Krachtige .com met directe sectorherkenning voor bruggenbouw en staaltoepassingen.",
      en: "A strong .com with immediate sector recognition for bridge building and steel applications.",
    },
    benefits: [
      {
        nl: "Premium .com voor internationale acquisitie",
        en: "Premium .com for international acquisition",
      },
      {
        nl: "Goed inzetbaar als hoofdmerk",
        en: "Well suited as a primary brand",
      },
    ],
    status: "featured",
  },
  {
    name: "stalenbrug.net",
    priceValue: 1350,
    category: {
      nl: "Bruggenbouw en staalconstructies",
      en: "Bridge building and steel structures",
    },
    audience: {
      nl: "Interessant als aanvullend defensief domein of technisch netwerklabel.",
      en: "Useful as a defensive add-on domain or technical network label.",
    },
    description: {
      nl: "Logische aanvullende extensie voor dezelfde merkterm in een technische markt.",
      en: "A logical supporting extension for the same brand term in a technical market.",
    },
    benefits: [
      {
        nl: "Handig als extra merkbescherming",
        en: "Useful for added brand protection",
      },
      {
        nl: "Voordelige aanvulling op .com of .eu",
        en: "Affordable add-on to the .com or .eu",
      },
    ],
    status: "available",
  },
  {
    name: "betonbrug.nl",
    priceValue: 3000,
    category: {
      nl: "Bruggenbouw en betonconstructies",
      en: "Bridge building and concrete structures",
    },
    audience: {
      nl: "Sterk voor Nederlandse aannemers, producenten en projectsites rond betonbruggen.",
      en: "A strong fit for Dutch contractors, manufacturers, and project sites around concrete bridges.",
    },
    description: {
      nl: "Gerichte .nl-domeinnaam met duidelijke technische betekenis en sterke lokale merkwaarde.",
      en: "A focused .nl domain with clear technical meaning and strong local brand value.",
    },
    benefits: [
      {
        nl: "Sterke Nederlandse marktmatch",
        en: "Strong Dutch-market fit",
      },
      {
        nl: "Waardevolle aanvulling op .com en .eu",
        en: "A valuable addition to the .com and .eu",
      },
    ],
    status: "featured",
  },
  {
    name: "betonbrug.eu",
    priceValue: 1650,
    category: {
      nl: "Bruggenbouw en betonconstructies",
      en: "Bridge building and concrete structures",
    },
    audience: {
      nl: "Past bij Europese projectcommunicatie rond betonbruggen en infrastructuur.",
      en: "Fits European project communication around concrete bridges and infrastructure.",
    },
    description: {
      nl: "Specifieke .eu-domeinnaam voor betonconstructies en grensoverschrijdende zichtbaarheid.",
      en: "A specific .eu domain for concrete structures and cross-border visibility.",
    },
    benefits: [
      {
        nl: "Europese positionering",
        en: "European positioning",
      },
      {
        nl: "Sterk aanvullend in een bundle",
        en: "Strong supporting asset in a bundle",
      },
    ],
    status: "available",
  },
  {
    name: "stalenbrug.eu",
    priceValue: 1500,
    category: {
      nl: "Bruggenbouw en staalconstructies",
      en: "Bridge building and steel structures",
    },
    audience: {
      nl: "Interessant voor Europese zichtbaarheid van staalbrugprojecten en leveranciers.",
      en: "Useful for European visibility around steel bridge projects and suppliers.",
    },
    description: {
      nl: "Goede uitbreiding naast de .com en .net voor meer merkafdekking in Europa.",
      en: "A strong extension next to the .com and .net for broader brand coverage in Europe.",
    },
    benefits: [
      {
        nl: "Versterkt internationale dekking",
        en: "Strengthens international coverage",
      },
      {
        nl: "Logische aanvulling in bruggenbundle",
        en: "A logical add-on in a bridge bundle",
      },
    ],
    status: "available",
  },
  {
    name: "betonbrug.net",
    priceValue: 1250,
    category: {
      nl: "Bruggenbouw en betonconstructies",
      en: "Bridge building and concrete structures",
    },
    audience: {
      nl: "Handig als extra merkbescherming of aanvullend domein voor technische netwerken.",
      en: "Useful for added brand protection or as a supporting domain for technical networks.",
    },
    description: {
      nl: "Compact aanvullend domein voor wie de betonbrug-term breder wil afdekken.",
      en: "A compact supporting domain for anyone wanting broader coverage around the betonbrug term.",
    },
    benefits: [
      {
        nl: "Lage instapprijs",
        en: "Lower entry price",
      },
      {
        nl: "Sterke bundelwaarde",
        en: "Strong bundle value",
      },
    ],
    status: "available",
  },
  {
    name: "betonbrug.com",
    priceValue: 3100,
    category: {
      nl: "Bruggenbouw en betonconstructies",
      en: "Bridge building and concrete structures",
    },
    audience: {
      nl: "Past bij internationale aannemers, producenten en projecten rond betonbruggen.",
      en: "Fits international contractors, manufacturers, and projects around concrete bridges.",
    },
    description: {
      nl: "Sterke .com-naam met directe technische betekenis en commerciele toepasbaarheid.",
      en: "A strong .com name with immediate technical meaning and commercial usability.",
    },
    benefits: [
      {
        nl: "Premium internationale extensie",
        en: "Premium international extension",
      },
      {
        nl: "Kernstuk voor een bruggenportfolio",
        en: "A core asset for a bridge domain portfolio",
      },
    ],
    status: "featured",
  },
];

export const bundleOffers: BundleOffer[] = [
  {
    name: "Waterbeheer Bundle",
    domains: ["poldergemaal.nl", "poldergemaal.com", "vispassage.nl", "vispassage.com"],
    priceValue: 7900,
    description: {
      nl: "Vier sectorgerichte domeinen voor waterbeheer, ecologie en projectcommunicatie in een voordelig pakket.",
      en: "Four sector-specific domains for water management, ecology, and project communication in one discounted package.",
    },
    highlight: {
      nl: "Sterk voor bureaus, aannemers en niche marketing in de waterbouw.",
      en: "A strong fit for consultancies, contractors, and niche waterworks marketing.",
    },
  },
  {
    name: "Bruggen Portfolio Bundle",
    domains: [
      "stalenbrug.com",
      "stalenbrug.net",
      "stalenbrug.eu",
      "betonbrug.com",
      "betonbrug.net",
      "betonbrug.eu",
    ],
    priceValue: 9950,
    description: {
      nl: "Een complete set rond stalen en betonnen bruggen, ideaal voor merkafdekking en internationale acquisitie.",
      en: "A complete set around steel and concrete bridges, ideal for brand coverage and international acquisition.",
    },
    highlight: {
      nl: "Bundelvoordeel ten opzichte van losse aankoop en direct inzetbaar als portfolio.",
      en: "Discounted against separate purchase and ready to use as a portfolio.",
    },
  },
  {
    name: "Infra NL Starter",
    domains: ["kademuren.nl", "poldergemaal.nl", "vispassage.nl"],
    priceValue: 5400,
    description: {
      nl: "Drie sterke .nl-domeinen voor een Nederlandstalige focus op civiel, waterbeheer en ecologie.",
      en: "Three strong .nl domains for a Dutch-language focus on civil engineering, water management, and ecology.",
    },
    highlight: {
      nl: "Interessant voor lokale SEO, sectorspecialisatie en leadgeneratie.",
      en: "A good fit for local SEO, sector specialization, and lead generation.",
    },
  },
];
