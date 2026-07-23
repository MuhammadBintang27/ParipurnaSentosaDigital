import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CardLink, CtaSection, PageHeader } from "@/components/site/ui";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Artikel dan wawasan seputar SIMRS, digitalisasi fasilitas kesehatan, SATUSEHAT, BPJS, dan manajemen klinik & apotek.",
};

// Selalu render terbaru dari database.
export const dynamic = "force-dynamic";

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

async function getPosts() {
  try {
    return await prisma.post.findMany({
      where: { status: "PUBLISHED" },
      orderBy: { publishedAt: "desc" },
      select: {
        slug: true,
        title: true,
        excerpt: true,
        coverImage: true,
        publishedAt: true,
        updatedAt: true,
      },
    });
  } catch {
    // Database belum tersedia — tampilkan status kosong daripada crash.
    return [];
  }
}

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div>
      <PageHeader
        eyebrow="Blog"
        title="Wawasan seputar teknologi kesehatan"
        description="Artikel, panduan, dan pembaruan seputar digitalisasi fasilitas kesehatan, regulasi, dan praktik terbaik operasional."
      />

      <section className="mx-auto max-w-5xl px-6 py-20">
        {posts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-card p-12 text-center">
            <p className="text-lg font-medium text-foreground">Belum ada artikel</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Artikel akan tampil di sini setelah dipublikasikan dari panel admin.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary-300 hover:shadow-xl"
              >
                {post.coverImage ? (
                  <div className="relative h-40 w-full overflow-hidden">
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-200 group-hover:scale-105"
                    />
                  </div>
                ) : null}
                <div className="flex flex-1 flex-col p-8">
                  <time className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    {formatDate(post.publishedAt ?? post.updatedAt)}
                  </time>
                  <h2 className="mt-3 text-xl font-semibold leading-snug text-foreground">
                    {post.title}
                  </h2>
                  {post.excerpt ? (
                    <p className="mt-2 flex-1 leading-relaxed text-muted-foreground">
                      {post.excerpt}
                    </p>
                  ) : (
                    <div className="flex-1" />
                  )}
                  <div className="mt-6">
                    <CardLink>Baca selengkapnya</CardLink>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <CtaSection secondaryHref="/produk" secondaryLabel="Lihat Produk" />
    </div>
  );
}
