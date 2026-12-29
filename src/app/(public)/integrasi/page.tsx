import type { Metadata } from "next";
import IntegrationMap from "@/components/site/IntegrationMap";
import { CtaSection, Eyebrow, FeatureGrid, PageHeader } from "@/components/site/ui";
import { MockBpjs, MockKasir, MockLab, MockSatusehat } from "@/components/site/mockups";

export const metadata: Metadata = {
  title: "Integrasi: SATUSEHAT, BPJS & Ekosistem Kesehatan",
  description:
    "Integrasi Paripurna Sentosa Digital dengan SATUSEHAT, BPJS Kesehatan, laboratorium (LIS), dan payment gateway, tanpa entri ganda.",
};

const categories = [
  {
    title: "SATUSEHAT Platform",
    visual: <MockSatusehat />,
    description:
      "Pengiriman resource FHIR otomatis dengan antrean, retry, dan pemantauan status real-time.",
  },
  {
    title: "BPJS Kesehatan",
    visual: <MockBpjs />,
    description:
      "Integrasi VClaim dan Antrean Online untuk verifikasi kepesertaan dan pengajuan klaim.",
  },
  {
    title: "Laboratorium",
    visual: <MockLab />,
    description:
      "Hasil pemeriksaan dari LIS disinkronkan ke modul laboratorium PointMedic SIMRS.",
  },
  {
    title: "Pembayaran & Pihak Ketiga",
    visual: <MockKasir />,
    description:
      "Payment gateway, mesin EDC, dan layanan lain untuk melengkapi alur transaksi.",
  },
];

export default function IntegrasiPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Integrasi & Kepatuhan"
        title="Terhubung dengan ekosistem kesehatan nasional"
        description="Satu sistem, banyak koneksi. Kirim data ke SATUSEHAT, ajukan klaim BPJS, dan sinkronkan hasil laboratorium tanpa entri ganda."
      />

      <section className="mx-auto max-w-6xl px-6 py-20">
        <FeatureGrid items={categories} heading="h2" />
      </section>

      {/* Peta aliran data */}
      <section className="bg-brand-gradient relative overflow-hidden text-white">
        <div
          aria-hidden="true"
          className="bg-noise pointer-events-none absolute inset-0 opacity-[0.05]"
        />
        <div
          aria-hidden="true"
          className="bg-grid mask-fade-radial pointer-events-none absolute inset-0 opacity-[0.12]"
        />
        <div className="relative mx-auto max-w-6xl px-6 py-24">
          <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
            <div>
              <Eyebrow dark>Satu Hub</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Semua terhubung ke satu platform
              </h2>
            </div>
            <p className="text-lg leading-relaxed text-white/85">
              Data pasien cukup dicatat sekali. Sistem kami yang mendistribusikannya
              ke seluruh koneksi secara otomatis, mengurangi pekerjaan manual dan
              risiko kesalahan.
            </p>
          </div>
          <div className="mt-14">
            <IntegrationMap />
          </div>
        </div>
      </section>

      <div className="pt-12">
        <CtaSection secondaryHref="/keamanan" secondaryLabel="Keamanan Data" />
      </div>
    </div>
  );
}
