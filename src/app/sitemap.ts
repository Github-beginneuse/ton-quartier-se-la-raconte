import type { MetadataRoute } from "next";
import { eq } from "drizzle-orm";

import { db } from "~/server/db";
import { walks } from "~/server/db/schema";

// Lecture en base : rafraîchie au plus toutes les 10 min (quota Neon).
export const revalidate = 600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  // Add every public page here as it's created. Exclude noindex pages (e.g. admin, preferences).
  const pages = [
    { path: "", changeFrequency: "weekly" as const, priority: 1.0 },
    { path: "/recevoir-une-balade", changeFrequency: "monthly" as const, priority: 0.9 },
    { path: "/mentions-legales", changeFrequency: "yearly" as const, priority: 0.2 },
    { path: "/politique-de-confidentialite", changeFrequency: "yearly" as const, priority: 0.2 },
  ];

  // Balades publiées uniquement : un brouillon n'est jamais référencé.
  const published = await db
    .select({ slug: walks.slug, updatedAt: walks.updatedAt, createdAt: walks.createdAt })
    .from(walks)
    .where(eq(walks.status, "published"))
    .limit(500);

  return [
    ...pages.map((page) => ({
      url: `${baseUrl}${page.path}`,
      lastModified: new Date(),
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    })),
    ...published.map((w) => ({
      url: `${baseUrl}/balades/${w.slug}`,
      lastModified: w.updatedAt ?? w.createdAt,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
