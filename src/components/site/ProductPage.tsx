import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "./icons";
import { CtaSection, Eyebrow, FeatureGrid, PageHeader, type Feature } from "./ui";

export type ProductPageProps = {
  name: string;
  headline: React.ReactNode;
  tagline: string;
  highlights: string[];
  screenshot?: string;
  screenshotWidth?: number;
  screenshotHeight?: number;
  featuresHeading: string;
  features: Feature[];
  modulesHeading: string;
  /* Lima tahap berurutan sesuai alur kerja; ditampilkan tersambung kiri ke kanan. */
  moduleStages: { stage: string; modules: string[] }[];
  /* Modul dasar yang dipakai semua tahap. */
  baseModules: string[];
};

const stageColors = ["bg-primary-900", "bg-primary-800", "bg-primary-700", "bg-teal-800", "bg-teal-700"];

export default function ProductPage({
  name,
  headline,
  tagline,
  highlights,
  screenshot,
  screenshotWidth = 1920,
  screenshotHeight = 1080,
  featuresHeading,
  features,
  modulesHeading,
  moduleStages,
  baseModules,
}: ProductPageProps) {
  return (
    <div>
      <PageHeader eyebrow={`Produk · ${name}`} title={headline} description={tagline}>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/kontak"
            className="group inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-primary-700 shadow-lg transition hover:bg-primary-50"
          >
            Minta Demo Gratis
            <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/produk"
            className="inline-flex items-center justify-center rounded-lg border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Semua Produk
          </Link>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/80">
          {highlights.map((h) => (
            <span key={h} className="inline-flex items-center gap-2">
              <CheckIcon className="h-4 w-4 text-teal-200" />
              {h}
            </span>
          ))}
        </div>
      </PageHeader>

      {screenshot ? (
        <section className="relative mx-auto -mt-14 max-w-5xl px-6 sm:-mt-20">
          <div
            aria-hidden="true"
            className="bg-accent-teal/20 pointer-events-none absolute inset-x-0 -inset-y-8 -z-10 rounded-[2.5rem] blur-3xl"
          />
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-primary-900/10">
            <Image
              src={screenshot}
              alt={`Tampilan aplikasi ${name} di laptop, tablet, dan ponsel`}
              width={screenshotWidth}
              height={screenshotHeight}
              className="h-auto w-full"
              priority
            />
          </div>
        </section>
      ) : null}

      {/* Fitur */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="max-w-2xl">
          <Eyebrow>Fitur Utama</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {featuresHeading}
          </h2>
        </div>
        <div className="mt-12">
          <FeatureGrid items={features} />
        </div>
      </section>

      {/* Modul */}
      <section className="bg-soft-background">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <Eyebrow>Cakupan</Eyebrow>
          <h2 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {modulesHeading}
          </h2>

          <ol className="mt-12 grid lg:grid-cols-5 lg:gap-x-4">
            {moduleStages.map(({ stage, modules }, i) => (
              <li key={stage} className="flex flex-col">
                <h3
                  className={`rounded-xl px-6 py-4 text-center text-lg font-bold text-white lg:rounded-none lg:px-7 ${stageColors[i]} ${
                    i === 0
                      ? "lg:-mr-3 lg:rounded-l-xl lg:[clip-path:polygon(0_0,calc(100%_-_16px)_0,100%_50%,calc(100%_-_16px)_100%,0_100%)]"
                      : i === moduleStages.length - 1
                        ? "lg:rounded-r-xl lg:[clip-path:polygon(0_0,100%_0,100%_100%,0_100%,16px_50%)]"
                        : "lg:-mr-3 lg:[clip-path:polygon(0_0,calc(100%_-_16px)_0,100%_50%,calc(100%_-_16px)_100%,0_100%,16px_50%)]"
                  }`}
                >
                  {stage}
                </h3>
                <ul>
                  {modules.map((m) => (
                    <li key={m}>
                      <span aria-hidden="true" className="mx-auto block h-4 w-0.5 bg-primary-300" />
                      <span className="flex min-h-14 items-center justify-center rounded-xl border border-border bg-card px-3 py-2.5 text-center text-sm font-semibold text-foreground shadow-sm">
                        {m}
                      </span>
                    </li>
                  ))}
                </ul>
                <span aria-hidden="true" className="mx-auto block min-h-6 w-0.5 flex-1 bg-primary-300" />
              </li>
            ))}
          </ol>

          <div className="bg-brand-gradient rounded-2xl px-6 py-7 text-white sm:px-8 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div>
              <p className="text-xl font-bold">Satu basis data</p>
              <p className="mt-1 text-white/85">Dicatat sekali, langsung terbaca di semua tahap.</p>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2.5 lg:mt-0 lg:justify-end">
              {baseModules.map((m) => (
                <li key={m} className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-primary-900">
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaSection secondaryHref="/produk" secondaryLabel="Lihat Produk Lain" />
    </div>
  );
}
