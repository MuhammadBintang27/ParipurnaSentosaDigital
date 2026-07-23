import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "./icons";
import { Eyebrow, IconTile, PageHeader } from "./ui";

type IconType = React.ComponentType<{ className?: string }>;

export type ProductFeature = {
  icon: IconType;
  title: string;
  description: string;
};

export type ProductPageProps = {
  name: string;
  headline: React.ReactNode;
  tagline: string;
  highlights: string[];
  screenshot?: string;
  screenshotWidth?: number;
  screenshotHeight?: number;
  featuresHeading: string;
  features: ProductFeature[];
  modulesHeading: string;
  modules: string[];
};

export default function ProductPage({
  name,
  headline,
  tagline,
  highlights,
  screenshot,
  screenshotWidth = 1600,
  screenshotHeight = 900,
  featuresHeading,
  features,
  modulesHeading,
  modules,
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
              <CheckIcon className="h-4 w-4 text-accent-teal" />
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
              alt={`Ilustrasi alur kerja ${name}`}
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
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-border bg-card p-8 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary-300 hover:shadow-lg"
            >
              <IconTile icon={f.icon} className="h-11 w-11" />
              <h3 className="mt-5 font-semibold text-foreground">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Modul */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <div className="grid md:grid-cols-[1fr_1.4fr]">
            <div className="bg-soft-background border-b border-border p-8 lg:p-10">
              <Eyebrow>Cakupan</Eyebrow>
              <h2 className="mt-4 text-2xl font-semibold text-foreground">{modulesHeading}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Semua modul saling terhubung dalam satu basis data, sehingga
                tidak ada entri ganda dan laporan selalu konsisten.
              </p>
            </div>
            <div className="p-8 lg:p-10">
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {modules.map((m) => (
                  <div
                    key={m}
                    className="flex items-center gap-2.5 rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm font-medium text-foreground"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-700">
                      <CheckIcon className="h-3.5 w-3.5" />
                    </span>
                    {m}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
