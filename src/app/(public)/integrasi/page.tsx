import type { Metadata } from "next";
import Image from "next/image";
import { CtaSection, Eyebrow, IconTile, PageHeader } from "@/components/site/ui";
import {
  BadgeCheckIcon,
  DatabaseIcon,
  LayersIcon,
  PlugIcon,
} from "@/components/site/icons";

export const metadata: Metadata = {
  title: "Integrasi: SATUSEHAT, BPJS & Ekosistem Kesehatan",
  description:
    "Integrasi Paripurna Sentosa Digital dengan SATUSEHAT, BPJS Kesehatan, perangkat lab/radiologi (LIS/PACS), dan payment gateway, tanpa entri ganda.",
};

const categories = [
  {
    icon: PlugIcon,
    title: "SATUSEHAT Platform",
    description:
      "Pengiriman resource FHIR otomatis dengan antrean, retry, dan pemantauan status real-time.",
  },
  {
    icon: BadgeCheckIcon,
    title: "BPJS Kesehatan",
    description:
      "Integrasi VClaim dan Antrean Online untuk verifikasi kepesertaan dan pengajuan klaim.",
  },
  {
    icon: DatabaseIcon,
    title: "Perangkat Penunjang",
    description:
      "Terhubung dengan laboratorium (LIS), radiologi (PACS), dan alat medis lainnya.",
  },
  {
    icon: LayersIcon,
    title: "Pembayaran & Pihak Ketiga",
    description:
      "Payment gateway, mesin EDC, dan layanan lain untuk melengkapi alur transaksi.",
  },
];

const integrations = [
  { name: "SATUSEHAT", logo: "/images/integrations/satusehat.png" },
  { name: "BPJS Kesehatan", logo: "/images/integrations/bpjs-kesehatan.webp" },
  { name: "Kemenkes", logo: "/images/integrations/kemenkes.png" },
  { name: "PACS / Lab", logo: "/images/integrations/pacs-lab.png" },
];

export default function IntegrasiPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Integrasi & Kepatuhan"
        title="Terhubung dengan ekosistem kesehatan nasional"
        description="Satu sistem, banyak koneksi. Kirim data ke SATUSEHAT, ajukan klaim BPJS, dan hubungkan perangkat penunjang tanpa entri ganda."
      />

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-6 sm:grid-cols-2">
          {categories.map((c) => (
            <div
              key={c.title}
              className="flex gap-5 rounded-2xl border border-border bg-card p-8 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary-300 hover:shadow-lg"
            >
              <IconTile icon={c.icon} className="h-11 w-11 shrink-0" />
              <div>
                <h2 className="text-lg font-semibold text-foreground">{c.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {c.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Dark anchor — orbit diagram */}
      <section className="bg-brand-gradient relative overflow-hidden text-white">
        <div
          aria-hidden="true"
          className="bg-noise pointer-events-none absolute inset-0 opacity-[0.05]"
        />
        <div
          aria-hidden="true"
          className="bg-grid mask-fade-radial pointer-events-none absolute inset-0 opacity-[0.12]"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 py-24 lg:grid-cols-2">
          <div>
            <Eyebrow dark>Satu Hub</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Semua terhubung ke satu platform
            </h2>
            <p className="mt-4 text-lg text-primary-100/80">
              Data pasien cukup dicatat sekali. Sistem kami yang mendistribusikannya
              ke seluruh koneksi secara otomatis, mengurangi pekerjaan manual dan
              risiko kesalahan.
            </p>
          </div>
          <div className="relative">
            <div className="relative mx-auto flex aspect-square max-w-md items-center justify-center">
              {/* Cincin statis + cincin putus-putus yang berputar pelan */}
              <div aria-hidden="true" className="absolute inset-20 rounded-full border border-white/10" />
              <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                className="animate-spin-slow absolute inset-8 text-white/15"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.6"
                  strokeDasharray="1 5"
                  strokeLinecap="round"
                />
              </svg>

              {/* Garis data dari hub ke setiap integrasi, dengan efek mengalir */}
              <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              >
                <defs>
                  <linearGradient id="integrasi-page-line" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#5eead4" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#5eead4" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {integrations.map((item, i) => {
                  const angle = (i / integrations.length) * 2 * Math.PI - Math.PI / 2;
                  const radius = 44;
                  const x = 50 + radius * Math.cos(angle);
                  const y = 50 + radius * Math.sin(angle);
                  return (
                    <line
                      key={item.name}
                      x1="50"
                      y1="50"
                      x2={x}
                      y2={y}
                      stroke="url(#integrasi-page-line)"
                      strokeWidth="0.6"
                      className="animate-dash-flow"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  );
                })}
              </svg>

              {/* Glow + denyut di belakang hub */}
              <div
                aria-hidden="true"
                className="bg-accent-teal/40 absolute h-28 w-28 animate-pulse rounded-full blur-2xl"
              />
              <div
                aria-hidden="true"
                className="absolute h-24 w-24 animate-ping rounded-2xl bg-white/10"
                style={{ animationDuration: "3s" }}
              />

              <div className="from-primary-500 to-accent-teal relative z-10 flex h-24 w-24 flex-col items-center justify-center rounded-2xl bg-gradient-to-br text-center shadow-xl shadow-primary-950/60 ring-1 ring-inset ring-white/20">
                <Image
                  src="/images/logo.png"
                  alt="Paripurna Sentosa Digital"
                  width={44}
                  height={44}
                  className="h-11 w-11 rounded-full bg-white object-contain p-0.5"
                />
                <span className="mt-1.5 text-[11px] font-semibold leading-tight text-white">
                  Platform
                </span>
              </div>

              {integrations.map((item, i) => {
                const angle = (i / integrations.length) * 2 * Math.PI - Math.PI / 2;
                const radius = 44;
                const x = 50 + radius * Math.cos(angle);
                const y = 50 + radius * Math.sin(angle);
                return (
                  <div
                    key={item.name}
                    className="animate-float absolute z-10"
                    style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * 0.3}s` }}
                  >
                    <div className="flex items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-medium text-white shadow-sm backdrop-blur-sm">
                      <Image
                        src={item.logo}
                        alt={item.name}
                        width={24}
                        height={24}
                        className="h-6 w-6 shrink-0 rounded-full bg-white/90 object-contain p-1"
                      />
                      {item.name}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <div className="pt-12">
        <CtaSection secondaryHref="/keamanan" secondaryLabel="Keamanan Data" />
      </div>
    </div>
  );
}
