import { SITE_NAME, SITE_URL } from "@/lib/seo";

// Données structurées schema.org.
// N'inclure que ce qui est réellement confirmé par le corpus de préparation
// du rallye (lib/data/*). Ne jamais inventer prix, inscription, disponibilité
// ou organisateur non attesté.

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description:
      "Archives de la randonnée vélo Louis Guilloux du 20 septembre 2026 à Saint-Brieuc.",
    inLanguage: "fr-FR",
  };
}

export function archiveJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${SITE_NAME} — Archives 2026`,
    description: "Parcours, programme et livret de la randonnée littéraire du 20 septembre 2026 à Saint-Brieuc.",
    inLanguage: "fr-FR",
    url: SITE_URL,
    hasPart: [
      { "@type": "WebPage", name: "Les parcours", url: `${SITE_URL}/parcours` },
      { "@type": "WebPage", name: "Le programme", url: `${SITE_URL}/programme` },
      { "@type": "WebPage", name: "Le livret", url: `${SITE_URL}/livret` },
    ],
  };
}

export type BreadcrumbItem = { name: string; path: string };

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  const withHome: BreadcrumbItem[] = [{ name: "Accueil", path: "/" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: withHome.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
