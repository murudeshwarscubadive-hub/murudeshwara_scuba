import { businessFacts } from "@/data/business-facts";

export const BUSINESS_ID = "https://www.murudeshwarscubadive.in/#business";
export const BUSINESS_REF = { "@id": BUSINESS_ID } as const;

export function getBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "SportsActivityLocation"],
    "@id": BUSINESS_ID,
    name: "Murudeshwar Scuba Dive",
    url: "https://www.murudeshwarscubadive.in",
    image: "https://www.murudeshwarscubadive.in/hero.webp",
    logo: "https://www.murudeshwarscubadive.in/favicon-32x32.png",
    telephone: "+917829975777",
    email: "murudeshwar.scuba.dive@gmail.com",
    priceRange: "₹3,500 - ₹4,500",
    sameAs: ["https://www.instagram.com/murudeshwar_scuba_dive/"],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Temple Main Road, Murudeshwar Beach",
      addressLocality: "Murudeshwar",
      addressRegion: "Karnataka",
      postalCode: "581350",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 14.0945,
      longitude: 74.4844,
    },
    areaServed: [
      { "@type": "City", name: "Murudeshwar" },
      { "@type": "City", name: "Bhatkal" },
      { "@type": "City", name: "Gokarna" },
      { "@type": "City", name: "Honnavar" },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+917829975777",
      contactType: "customer service",
      email: "murudeshwar.scuba.dive@gmail.com",
      areaServed: "IN",
      availableLanguage: ["English", "Kannada", "Hindi"],
    },
    ...(businessFacts.officeHours
      ? { openingHours: businessFacts.officeHours }
      : {}),
  };
}
