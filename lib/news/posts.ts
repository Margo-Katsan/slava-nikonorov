import { unstable_noStore as noStore } from "next/cache";
import "server-only";

import { prisma } from "@/lib/prisma";

export type PublicNewsPost = {
  id: string;
  title: string;
  excerpt: string;
  body: string;
  publishedAt: Date | null;
  coverUrl: string | null;
  coverAlt: string;
};

export function formatNewsDate(date: Date | null): string {
  if (!date) return "";
  return new Intl.DateTimeFormat("uk-UA", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Kyiv",
  }).format(date);
}

// Never expose drafts to the public. The media relation supplies Cloudinary's URL.
export async function getPublishedNews(limit = 3): Promise<PublicNewsPost[]> {
  noStore();
  const safeLimit = Math.min(Math.max(Math.trunc(limit), 1), 48);
  const rows = await prisma.newsPost.findMany({
    where: { published: true, publishedAt: { not: null } },
    orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
    take: safeLimit,
    include: {
      coverAsset: { select: { title: true, url: true, resourceType: true } },
    },
  });
  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    excerpt: row.excerpt,
    body: row.body,
    publishedAt: row.publishedAt,
    coverUrl: row.coverAsset?.resourceType === "image" ? row.coverAsset.url : null,
    coverAlt: row.coverAsset?.title || row.title,
  }));
}

export async function getPublishedNewsById(id: string): Promise<PublicNewsPost | null> {
  noStore();
  if (typeof id !== "string" || !id || id.length > 128) return null;
  const row = await prisma.newsPost.findFirst({
    where: { id, published: true, publishedAt: { not: null } },
    include: {
      coverAsset: { select: { title: true, url: true, resourceType: true } },
    },
  });
  if (!row) return null;
  return {
    id: row.id,
    title: row.title,
    excerpt: row.excerpt,
    body: row.body,
    publishedAt: row.publishedAt,
    coverUrl: row.coverAsset?.resourceType === "image" ? row.coverAsset.url : null,
    coverAlt: row.coverAsset?.title || row.title,
  };
}
