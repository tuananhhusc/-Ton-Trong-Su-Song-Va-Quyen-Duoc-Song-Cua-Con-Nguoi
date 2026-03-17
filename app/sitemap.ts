import { stat } from "node:fs/promises";
import path from "node:path";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const CONTENT_PATH = path.join(process.cwd(), "content", "report.txt");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let lastModified = new Date();

  try {
    const fileStat = await stat(CONTENT_PATH);
    lastModified = fileStat.mtime;
  } catch {
    lastModified = new Date();
  }

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
