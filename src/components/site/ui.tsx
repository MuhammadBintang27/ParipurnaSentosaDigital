import Link from "next/link";
import { ArrowRightIcon } from "./icons";

/*
 * Kit UI bersama untuk seluruh situs publik. Menjaga bahasa visual (eyebrow,
 * icon tile, link kartu, hero halaman, band CTA) tetap seragam antar halaman.
 */

export function Eyebrow({
  children,
  dark = false,
}: {
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={
          dark ? "h-px w-8 bg-primary-400" : "h-px w-8 bg-primary-500 dark:bg-primary-400"
        }
      />
      <span
        className={`text-xs font-semibold uppercase tracking-[0.14em] ${
          dark ? "text-primary-300" : "text-primary-600 dark:text-primary-300"
        }`}
      >
        {children}
      </span>
    </div>
  );
}

export function IconTile({
  icon: Icon,
  className = "",
}: {
  icon: React.ComponentType<{ className?: string }>;
  className?: string;
}) {
  return (
    <div
      className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-accent-teal text-white shadow-lg shadow-primary-600/25 ${className}`}
    >
      <Icon className="h-6 w-6" />
    </div>
  );
}

export function CardLink({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 transition-colors group-hover:text-primary-700 dark:text-primary-400 dark:group-hover:text-primary-300">
      {children}
      <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </span>
  );
}

/* Hero standar untuk halaman interior — senada dengan hero homepage. */
export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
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
        className="pointer-events-none absolute -right-24 top-0 h-[30rem] w-[30rem] rounded-full bg-accent-teal/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-white/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-6 py-20 lg:py-24">
        <Eyebrow dark>{eyebrow}</Eyebrow>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">{description}</p>
        ) : null}
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </section>
  );
}

/* Band CTA penutup — dipakai di hampir semua halaman. */
export function CtaSection({
  title = "Siap mendigitalisasi fasilitas kesehatan Anda?",
  description = "Jadwalkan demo gratis. Kami akan menunjukkan bagaimana sistem bekerja langsung untuk alur kerja Anda.",
  primaryHref = "/kontak",
  primaryLabel = "Minta Demo Gratis",
  secondaryHref,
  secondaryLabel,
}: {
  title?: string;
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="px-6 pb-24">
      <div className="bg-brand-gradient relative mx-auto max-w-6xl overflow-hidden rounded-3xl px-8 py-16 text-center sm:px-16">
        <div
          aria-hidden="true"
          className="bg-noise pointer-events-none absolute inset-0 opacity-[0.06]"
        />
        <div
          aria-hidden="true"
          className="bg-grid mask-fade-radial pointer-events-none absolute inset-0 opacity-[0.12]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-accent-teal/30 blur-3xl"
        />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">{description}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href={primaryHref}
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-primary-700 shadow-lg transition hover:bg-primary-50"
            >
              {primaryLabel}
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            {secondaryHref && secondaryLabel ? (
              <Link
                href={secondaryHref}
                className="inline-flex items-center justify-center rounded-lg border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                {secondaryLabel}
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
