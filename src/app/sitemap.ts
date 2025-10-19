import type { MetadataRoute } from "next";

const baseUrl = "https://www.sicko-media.de";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/leistungen",
    "/portfolio",
    "/ueber-uns",
    "/kontakt",
    "/login",
    "/impressum",
    "/datenschutz",
  ];

  return staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.6,
  }));
}
