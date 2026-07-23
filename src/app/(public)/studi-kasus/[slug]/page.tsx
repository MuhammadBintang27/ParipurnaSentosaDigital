import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaSection, Eyebrow, IconTile } from "@/components/site/ui";
import { AlertIcon, ArrowRightIcon, BadgeCheckIcon } from "@/components/site/icons";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";
import CaseStudyCard from "../CaseStudyCard";

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return { title: "Studi Kasus" };
  return {
    title: `${cs.title}: Studi Kasus`,
    description: cs.summary,
  };
}

export default async function CaseStudyDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();

  const otherCaseStudies = caseStudies.filter((c) => c.slug !== cs.slug).slice(0, 2);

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
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 h-[26rem] w-[26rem] rounded-full bg-accent-teal/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-white/10 blur-3xl"
        />
        <div className="relative mx-auto max-w-4xl px-6 py-20 lg:py-24">
          <Link
            href="/studi-kasus"
            className="animate-rise inline-flex items-center gap-1.5 text-sm font-medium text-white/80 transition hover:text-white"
          >
            <ArrowRightIcon className="h-4 w-4 rotate-180" />
            Semua Studi Kasus
          </Link>

          <div className="animate-rise mt-6 flex items-center gap-3" style={{ animationDelay: "60ms" }}>
            {cs.logo ? (
              <Image
                src={cs.logo}
                alt={cs.client}
                width={32}
                height={32}
                className="h-8 w-8 rounded-md bg-white object-contain p-1"
              />
            ) : null}
            <span className="text-sm font-semibold text-white">{cs.client}</span>
            <span className="rounded-full border border-white/25 bg-white/10 px-2.5 py-0.5 text-xs font-medium text-white/80">
              {cs.sector}
            </span>
          </div>

          <h1
            className="animate-rise mt-4 text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl"
            style={{ animationDelay: "120ms" }}
          >
            {cs.title}
          </h1>
          <p
            className="animate-rise mt-5 max-w-2xl text-lg leading-relaxed text-white/80"
            style={{ animationDelay: "180ms" }}
          >
            {cs.summary}
          </p>

          <div
            className="animate-rise mt-10 flex flex-wrap border-t border-white/15 pt-7"
            style={{ animationDelay: "240ms" }}
          >
            {cs.results.map((r, i) => (
              <div
                key={r.label}
                className={i > 0 ? "border-white/15 pl-8 sm:border-l sm:pl-10" : "pr-8 sm:pr-10"}
              >
                <p className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {r.value}
                </p>
                <p className="mt-1 text-xs text-white/70">{r.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
        {/* Tantangan → Solusi, disandingkan sebagai transformasi before/after */}
        <div className="relative grid gap-6 sm:grid-cols-2">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 z-10 hidden h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card shadow-md sm:flex"
          >
            <ArrowRightIcon className="h-5 w-5 text-primary-600" />
          </div>
          <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
            <IconTile icon={AlertIcon} className="h-11 w-11" />
            <div className="mt-5">
              <Eyebrow>Tantangan</Eyebrow>
            </div>
            <p className="mt-4 leading-relaxed text-muted-foreground">{cs.challenge}</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
            <IconTile icon={BadgeCheckIcon} className="h-11 w-11" />
            <div className="mt-5">
              <Eyebrow>Solusi</Eyebrow>
            </div>
            <p className="mt-4 leading-relaxed text-muted-foreground">{cs.solution}</p>
          </div>
        </div>

        {/* Kutipan */}
        {cs.quote ? (
          <div className="relative mt-14 overflow-hidden rounded-2xl border border-border bg-card p-8 shadow-sm sm:p-10">
            <span
              aria-hidden="true"
              className="text-gradient absolute -left-1 -top-8 font-serif text-8xl leading-none opacity-25 select-none"
            >
              &ldquo;
            </span>
            <blockquote className="relative">
              <p className="text-xl font-medium leading-relaxed text-foreground sm:text-2xl">
                {cs.quote.text}
              </p>
              <footer className="mt-6 flex items-center gap-3">
                {cs.logo ? (
                  <Image
                    src={cs.logo}
                    alt={cs.client}
                    width={40}
                    height={40}
                    className="bg-soft-background h-10 w-10 rounded-full object-contain p-1.5"
                  />
                ) : null}
                <div>
                  <p className="font-semibold text-foreground">{cs.quote.author}</p>
                  <p className="text-sm text-muted-foreground">{cs.quote.role}</p>
                </div>
              </footer>
            </blockquote>
          </div>
        ) : null}

        <p className="mt-8 text-xs text-muted-foreground">
          *Studi kasus ini masih ilustratif. Logo menampilkan klien nyata kami, namun narasi
          dan statistik akan diperbarui dengan data resmi setelah dikonfirmasi bersama klien.
        </p>
      </section>

      {otherCaseStudies.length > 0 ? (
        <section className="bg-soft-background relative">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <Eyebrow>Studi Kasus Lainnya</Eyebrow>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Kisah lain dari klien kami
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {otherCaseStudies.map((c) => (
                <CaseStudyCard key={c.slug} cs={c} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaSection secondaryHref="/studi-kasus" secondaryLabel="Studi Kasus Lainnya" />
    </div>
  );
}
