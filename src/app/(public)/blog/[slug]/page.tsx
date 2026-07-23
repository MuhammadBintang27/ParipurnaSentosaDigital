import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaSection } from "@/components/site/ui";
import { ArrowRightIcon } from "@/components/site/icons";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

async function getPost(slug: string) {
  try {
    return await prisma.post.findFirst({
      where: { slug, status: "PUBLISHED" },
    });
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Artikel tidak ditemukan" };
  return {
    title: post.metaTitle ?? post.title,
    description: post.metaDescription ?? post.excerpt ?? undefined,
  };
}

export default async function BlogDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <div>
      <section className="bg-brand-gradient relative overflow-hidden">
        <div
          aria-hidden="true"
          className="bg-noise pointer-events-none absolute inset-0 opacity-[0.05]"
        />
        <div
          aria-hidden="true"
          className="bg-grid mask-fade-radial pointer-events-none absolute inset-0 opacity-[0.12]"
        />
        <div className="relative mx-auto max-w-3xl px-6 py-20 lg:py-24">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-white/80 transition hover:text-white"
          >
            <ArrowRightIcon className="h-4 w-4 rotate-180" />
            Semua Artikel
          </Link>
          <time className="text-accent-teal mt-6 block text-xs font-medium uppercase tracking-wide">
            {formatDate(post.publishedAt ?? post.updatedAt)}
          </time>
          <h1 className="mt-3 text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl">
            {post.title}
          </h1>
          {post.excerpt ? (
            <p className="mt-5 text-lg leading-relaxed text-white/80">{post.excerpt}</p>
          ) : null}
        </div>
      </section>

      {post.coverImage ? (
        <div className="mx-auto -mt-10 max-w-3xl px-6 sm:-mt-14">
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
            <Image
              src={post.coverImage}
              alt={post.title}
              width={1200}
              height={675}
              className="h-auto w-full"
              priority
            />
          </div>
        </div>
      ) : null}

      <article className="mx-auto max-w-3xl px-6 py-16">
        <div className="article" dangerouslySetInnerHTML={{ __html: post.content }} />
      </article>

      <CtaSection secondaryHref="/blog" secondaryLabel="Artikel Lainnya" />
    </div>
  );
}
