import { WHATSAPP_NUMBER } from "@/lib/contact";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "./icons";

/*
 * Kit UI bersama untuk seluruh situs publik. Menjaga bahasa visual (eyebrow,
 * daftar fitur, link kartu, hero halaman, band CTA) tetap seragam antar halaman.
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

export type Feature = { title: string; description: string; image?: string; visual?: React.ReactNode };

const featureSpans: Record<number, string[]> = {
  3: ["lg:col-span-2", "lg:col-span-2", "lg:col-span-2"],
  4: ["lg:col-span-4", "lg:col-span-2", "lg:col-span-2", "lg:col-span-4"],
  6: ["lg:col-span-4", "lg:col-span-2", "lg:col-span-2", "lg:col-span-4", "lg:col-span-3", "lg:col-span-3"],
};

/* Blok fitur berukuran selang-seling. Urutan item menentukan ukurannya: untuk
   4 atau 6 item, item ke-1 dan ke-4 lebar sehingga paling cocok diberi gambar. */
export function FeatureGrid({
  items,
  heading: Heading = "h3",
}: {
  items: Feature[];
  heading?: "h2" | "h3";
}) {
  return (
    <div className="grid gap-5 lg:grid-cols-6">
      {items.map((item, i) => {
        const tone =
          items.length === 3 ? "" : i === 0 ? "bg-brand-gradient" : i === 2 ? "bg-primary-700" : i === 5 ? "bg-teal-700" : "";
        return (
          <div
            key={item.title}
            className={`relative flex flex-col overflow-hidden rounded-3xl ${
              tone ? `${tone} text-white` : `border border-border text-foreground ${item.visual ? "bg-primary-100 dark:bg-card" : "bg-card"}`
            } ${featureSpans[items.length]?.[i] ?? "lg:col-span-2"}`}
          >
            {tone ? (
              <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 opacity-[0.12]" />
            ) : null}
            <div className={`relative p-7 sm:p-8 ${item.image || item.visual ? "" : "mt-auto"}`}>
              <Heading className="text-2xl font-bold leading-tight tracking-tight">{item.title}</Heading>
              <p className={`mt-3 max-w-lg leading-relaxed ${tone ? "text-white/85" : item.visual ? "text-foreground/75" : "text-muted-foreground"}`}>
                {item.description}
              </p>
            </div>
            {item.visual ? (
              <div aria-hidden="true" className="relative mt-auto h-64 overflow-hidden sm:h-72">
                {item.visual}
              </div>
            ) : null}
            {item.image ? (
              <div className="relative ml-7 mt-auto h-56 overflow-hidden rounded-tl-2xl border-l border-t border-black/10 bg-white shadow-2xl sm:ml-8 sm:h-72">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 720px, 100vw"
                  className="object-cover object-left-top"
                />
              </div>
            ) : null}
          </div>
        );
      })}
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

const facilities = [
  { name: "Rumah sakit", product: "PointMedic SIMRS" },
  { name: "Klinik", product: "Coreclinic" },
  { name: "Apotek", product: "Corepotek" },
];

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
      <div className="bg-brand-gradient relative mx-auto grid max-w-6xl items-center gap-6 overflow-hidden rounded-3xl p-6 sm:p-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12 lg:px-10">
        <div
          aria-hidden="true"
          className="bg-grid mask-fade-radial pointer-events-none absolute inset-0 opacity-[0.12]"
        />
        <div className="relative">
          <h2 className="text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {title}
          </h2>
          <p className="mt-2 max-w-lg text-white/85">{description}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href={primaryHref}
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-blue-700 shadow-lg transition hover:bg-blue-50"
            >
              {primaryLabel}
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            {secondaryHref && secondaryLabel ? (
              <Link
                href={secondaryHref}
                className="inline-flex items-center justify-center rounded-lg border border-white/40 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                {secondaryLabel}
              </Link>
            ) : null}
          </div>
        </div>
        <div className="relative rounded-2xl bg-white px-5 py-4 text-slate-900 shadow-lg shadow-primary-950/20">
          <p className="text-sm text-slate-600">Tanya lewat WhatsApp, Anda mengelola:</p>
          <ul className="mt-2 divide-y divide-slate-200">
            {facilities.map(({ name, product }) => (
              <li key={name}>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Halo, saya mengelola ${name.toLowerCase()} dan ingin minta demo ${product}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2 py-2.5 sm:gap-4 transition hover:text-blue-700"
                >
                  <span className="whitespace-nowrap font-bold">{name}</span>
                  <span className="ml-auto whitespace-nowrap text-sm text-slate-600">{product}</span>
                  <ArrowRightIcon className="h-4 w-4 shrink-0 text-blue-700 transition-transform group-hover:translate-x-1" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
