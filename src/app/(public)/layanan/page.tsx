import type { Metadata } from "next";
import { CtaSection, IconTile, PageHeader } from "@/components/site/ui";
import {
  DatabaseIcon,
  GaugeIcon,
  HeadsetIcon,
  LayersIcon,
  PlugIcon,
  ShieldIcon,
} from "@/components/site/icons";

export const metadata: Metadata = {
  title: "Layanan: Implementasi, Migrasi & Dukungan",
  description:
    "Layanan Paripurna Sentosa Digital: implementasi terpandu, migrasi data, pelatihan staf, integrasi, kustomisasi, serta dukungan teknis 24/7.",
};

const services = [
  {
    icon: GaugeIcon,
    title: "Implementasi Terpandu",
    description:
      "Analisis kebutuhan, konfigurasi sistem, hingga go-live dengan rencana kerja yang jelas dan terukur.",
  },
  {
    icon: DatabaseIcon,
    title: "Migrasi Data",
    description:
      "Pemindahan data dari sistem lama secara aman, tervalidasi, dan tanpa mengganggu operasional.",
  },
  {
    icon: HeadsetIcon,
    title: "Pelatihan Staf",
    description:
      "Pelatihan hands-on untuk setiap peran, plus materi panduan agar staf cepat mahir.",
  },
  {
    icon: PlugIcon,
    title: "Integrasi Sistem",
    description:
      "Menghubungkan SATUSEHAT, BPJS, perangkat lab/radiologi, dan layanan pihak ketiga.",
  },
  {
    icon: LayersIcon,
    title: "Kustomisasi",
    description:
      "Penyesuaian alur kerja, formulir, dan laporan sesuai kebutuhan spesifik fasilitas Anda.",
  },
  {
    icon: ShieldIcon,
    title: "Dukungan & Pemeliharaan",
    description:
      "Dukungan teknis 24/7, pembaruan berkala, dan pemantauan untuk menjaga sistem tetap andal.",
  },
];

export default function LayananPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Layanan"
        title="Bukan sekadar software, kami dampingi sampai berhasil"
        description="Kesuksesan digitalisasi bukan hanya soal aplikasi, tapi juga proses. Kami menyediakan layanan penuh agar transisi Anda mulus dan berkelanjutan."
      />

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.title}
              className="rounded-2xl border border-border bg-card p-8 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary-300 hover:shadow-lg"
            >
              <IconTile icon={s.icon} className="h-11 w-11" />
              <h2 className="mt-5 text-lg font-semibold text-foreground">{s.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaSection secondaryHref="/cara-kerja" secondaryLabel="Lihat Cara Kerja" />
    </div>
  );
}
