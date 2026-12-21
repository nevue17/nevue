import type { MetadataRoute } from "next";
import { supabase } from "../lib/supabase";

const siteUrl = "https://nevues.com";
const categoryRoutes = ["markets", "business", "economy", "global"];
const legalRoutes = ["about", "methodology", "privacy", "terms"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { data: events } = await supabase
    .from("events")
    .select("slug, date, created_at")
    .eq("publication_status", "published")
    .not("slug", "is", null)
    .not("date", "is", null)
    .order("date", { ascending: false });

  return [
    { url: siteUrl },
    ...categoryRoutes.map((route) => ({ url: `${siteUrl}/${route}` })),
    ...legalRoutes.map((route) => ({ url: `${siteUrl}/${route}` })),
    ...(events ?? []).map((event) => ({
      url: `${siteUrl}/understand/${event.slug}`,
      ...(event.date || event.created_at
        ? { lastModified: event.date ?? event.created_at }
        : {}),
    })),
  ];
}
