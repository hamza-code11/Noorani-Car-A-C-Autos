import { BRAND } from "@/config/brand";

type PageSchema = {
  type: "AboutPage" | "ContactPage" | "CollectionPage" | "WebPage";
  path: string;
  name: string;
  description: string;
};

export function getPageSchema({ type, path, name, description }: PageSchema) {
  const url = `${BRAND.url}${path}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": `${url}#webpage`,
        url,
        name: `${name} | ${BRAND.name}`,
        description,
        isPartOf: { "@id": `${BRAND.url}/#website` },
        about: { "@id": `${BRAND.url}/#business` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BRAND.url },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
    ],
  };
}