import type { Metadata } from "next";
import Image from "next/image";
import { Eyebrow, IconTile, PageHeader } from "@/components/site/ui";
import { HospitalIcon, PillIcon, StethoscopeIcon } from "@/components/site/icons";
import { clients } from "@/lib/clients";

export const metadata: Metadata = {
  title: "Klien & Mitra",
  description:
    "Fasilitas kesehatan yang memercayai Paripurna Sentosa Digital, serta mitra teknologi dan integrasi yang mendukung ekosistem kami.",
};

const segments = [
  {
    icon: HospitalIcon,
    title: "Rumah Sakit",
    description: "Tipe A hingga D, negeri maupun swasta.",
  },
  {
    icon: StethoscopeIcon,
    title: "Klinik",
    description: "Klinik pratama dan utama, termasuk jaringan multi-cabang.",
  },
  {
    icon: PillIcon,
    title: "Apotek",
    description: "Apotek mandiri hingga jaringan multi-outlet.",
  },
];

const partnerCategories = [
  "Payment Gateway",
  "Perangkat Lab (LIS)",
  "Radiologi (PACS)",
  "Infrastruktur Cloud",
  "WhatsApp Gateway",
];

export default function KlienMitraPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Klien & Mitra"
        title="Dipercaya fasilitas kesehatan di berbagai daerah"
        description="Kami bangga mendampingi rumah sakit, klinik, dan apotek dalam perjalanan digitalisasi mereka, didukung mitra teknologi yang tepercaya."
      />

      {/* Klien */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Eyebrow>Klien Kami</Eyebrow>
          <h2 className="mt-4 text-2xl font-semibold text-foreground sm:text-3xl">
            Sebagian fasilitas yang telah bergabung
          </h2>
        </div>

        <div className="mx-auto mt-10 grid max-w-6xl gap-6 px-6 sm:grid-cols-2 lg:grid-cols-4">
          {clients.map((c) => (
            <div
              key={c.name}
              className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-card p-6 text-center shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary-300 hover:shadow-lg"
            >
              <div className="flex h-16 w-full items-center justify-center">
                <Image
                  src={c.logo}
                  alt={c.name}
                  width={140}
                  height={56}
                  className="max-h-16 w-auto object-contain"
                />
              </div>
              <p className="text-sm font-semibold text-foreground">{c.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Segmen */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-6 sm:grid-cols-3">
          {segments.map((s) => (
            <div
              key={s.title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary-300 hover:shadow-xl"
            >
              <div
                aria-hidden="true"
                className="bg-accent-teal/15 pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
              />
              <div className="relative">
                <IconTile icon={s.icon} className="h-12 w-12" />
              </div>
              <h3 className="relative mt-5 font-semibold text-foreground">{s.title}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Mitra */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="bg-brand-gradient relative overflow-hidden rounded-2xl p-8 text-white shadow-xl lg:p-12">
          <div
            aria-hidden="true"
            className="bg-noise pointer-events-none absolute inset-0 opacity-[0.05]"
          />
          <div
            aria-hidden="true"
            className="bg-accent-teal/25 pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full blur-3xl"
          />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <Eyebrow dark>Mitra Teknologi</Eyebrow>
              <h2 className="mt-4 text-2xl font-semibold text-white sm:text-3xl">
                Tumbuh bersama mitra integrasi
              </h2>
              <p className="mt-3 leading-relaxed text-white/80">
                Kami terbuka bekerja sama dengan penyedia perangkat medis, layanan
                pembayaran, dan sistem pihak ketiga untuk memperkaya ekosistem.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 lg:max-w-xs lg:justify-end">
              {partnerCategories.map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-sm font-medium text-white backdrop-blur-sm"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
