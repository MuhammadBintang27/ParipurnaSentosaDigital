import type { Metadata } from "next";
import Link from "next/link";
import { CtaSection, IconTile, PageHeader } from "@/components/site/ui";
import { ArrowRightIcon, CheckIcon, HospitalIcon, PillIcon, StethoscopeIcon } from "@/components/site/icons";

export const metadata: Metadata = {
  title: "Produk: PointMedic SIMRS, PointMedic Klinik & SIM Apotek",
  description:
    "Rangkaian produk Paripurna Sentosa Digital: PointMedic SIMRS untuk rumah sakit, PointMedic Klinik, dan SIM Apotek. Terintegrasi SATUSEHAT & BPJS, patuh regulasi Kemenkes.",
};

const products = [
  {
    href: "/produk/simrs",
    icon: HospitalIcon,
    name: "PointMedic SIMRS",
    tagline: "Rumah Sakit",
    description:
      "Platform end-to-end untuk rumah sakit: rawat inap & jalan, rekam medis elektronik, farmasi, laboratorium, radiologi, billing, hingga klaim BPJS dan SATUSEHAT.",
    features: [
      "Rekam Medis Elektronik",
      "Rawat Inap & Rawat Jalan",
      "Billing & Klaim INA-CBG",
      "Integrasi SATUSEHAT & BPJS",
    ],
    cta: "Minta Demo Gratis",
    featured: true,
  },
  {
    href: "/produk/klinik",
    icon: StethoscopeIcon,
    name: "PointMedic Klinik",
    tagline: "Klinik Pratama & Utama",
    description:
      "Kelola pendaftaran, antrian online, rekam medis, dan billing klinik dalam satu alur yang ringkas dan cepat.",
    features: [
      "Antrian & pendaftaran online",
      "Rekam medis elektronik",
      "Kasir & billing",
      "Klaim BPJS terintegrasi",
    ],
    cta: "Pelajari Selengkapnya",
  },
  {
    href: "/produk/apotek",
    icon: PillIcon,
    name: "SIM Apotek",
    tagline: "Apotek & Instalasi Farmasi",
    description:
      "Manajemen stok obat, kasir (POS), resep, dan laporan keuangan dengan kontrol kadaluarsa yang akurat.",
    features: [
      "Kartu stok real-time",
      "Kasir (POS) & resep",
      "Kontrol kadaluarsa (FEFO)",
      "Laporan keuangan",
    ],
    cta: "Pelajari Selengkapnya",
  },
];

export default function ProdukPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Produk"
        title="Rangkaian produk untuk setiap fasilitas kesehatan"
        description="Satu ekosistem yang tumbuh bersama Anda, dari apotek dan klinik hingga rumah sakit tipe A. Semua modul saling terhubung dan patuh regulasi nasional."
      />

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-6 lg:grid-cols-3 lg:items-start">
          {products.map((product) => {
            const featured = product.featured;
            return (
              <Link
                key={product.href}
                href={product.href}
                className={`group relative flex flex-col overflow-hidden rounded-2xl p-8 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl lg:p-10 ${
                  featured
                    ? "bg-brand-gradient lg:scale-[1.02] border border-transparent text-white shadow-2xl"
                    : "border border-border bg-card hover:border-primary-300"
                }`}
              >
                {featured ? (
                  <div
                    aria-hidden="true"
                    className="bg-noise pointer-events-none absolute inset-0 opacity-[0.05]"
                  />
                ) : null}

                <span
                  className={`absolute right-6 top-6 rounded-full px-3 py-1 text-xs font-semibold sm:right-8 sm:top-8 ${
                    featured ? "bg-white/15 text-white" : "bg-primary-100 text-primary-700"
                  }`}
                >
                  {featured ? "Paling Populer" : product.tagline}
                </span>

                <div className="relative flex flex-1 flex-col">
                  {featured ? (
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-white">
                      <product.icon className="h-6 w-6" />
                    </div>
                  ) : (
                    <IconTile icon={product.icon} />
                  )}

                  <h2 className={`mt-6 text-xl font-semibold ${featured ? "text-white" : "text-foreground"}`}>
                    {product.name}
                  </h2>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      featured ? "text-white/80" : "text-muted-foreground"
                    }`}
                  >
                    {product.description}
                  </p>

                  <div className={`my-6 h-px ${featured ? "bg-white/15" : "bg-border"}`} />

                  <ul className="space-y-2.5">
                    {product.features.map((f) => (
                      <li
                        key={f}
                        className={`flex items-center gap-2.5 text-sm ${
                          featured ? "text-white/90" : "text-foreground"
                        }`}
                      >
                        <CheckIcon
                          className={`h-4 w-4 shrink-0 ${featured ? "text-accent-teal" : "text-primary-600"}`}
                        />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <span
                    className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition ${
                      featured
                        ? "bg-white text-primary-700 group-hover:bg-primary-50"
                        : "border border-border text-foreground group-hover:border-primary-300 group-hover:bg-muted"
                    }`}
                  >
                    {product.cta}
                    <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <CtaSection secondaryHref="/kontak" secondaryLabel="Konsultasi Kebutuhan" />
    </div>
  );
}
