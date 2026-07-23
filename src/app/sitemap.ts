import type { MetadataRoute } from "next";
import { caseStudies } from "@/lib/case-studies";
import { prisma } from "@/lib/prisma";

const BASE_URL = "https://paripurnasentosadigital.com";

const staticRoutes = [
  "",
  "/produk",
  "/produk/simrs",
  "/produk/klinik",
  "/produk/apotek",
  "/layanan",
  "/cara-kerja",
  "/integrasi",
  "/keamanan",
  "/studi-kasus",
  "/klien-mitra",
  "/blog",
  "/faq",
  "/tentang-kami",
  "/kontak",
  "/privasi",
  "/syarat-ketentuan",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));

  const caseStudyEntries: MetadataRoute.Sitemap = caseStudies.map((cs) => ({
    url: `${BASE_URL}/studi-kasus/${cs.slug}`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  let postEntries: MetadataRoute.Sitemap = [];
  try {
    const posts = await prisma.post.findMany({
      where: { status: "PUBLISHED" },
      select: { slug: true, updatedAt: true },
    });
    postEntries = posts.map((post) => ({
      url: `${BASE_URL}/blog/${post.slug}`,
      lastModified: post.updatedAt,
      changeFrequency: "monthly",
      priority: 0.6,
    }));
  } catch {
    postEntries = [];
  }

  return [...staticEntries, ...caseStudyEntries, ...postEntries];
}
