import type { Metadata } from "next";
import { CtaSection, FeatureGrid, PageHeader } from "@/components/site/ui";
import { MockMigrasi, MockPelatihan, MockSatusehat } from "@/components/site/mockups";

export const metadata: Metadata = {
  title: "Layanan: Implementasi, Migrasi & Dukungan",
  description:
    "Layanan Paripurna Sentosa Digital: implementasi terpandu, migrasi data, pelatihan staf, integrasi, kustomisasi, serta dukungan teknis 24/7.",
};

const services = [
  {
    title: "Implementasi Terpandu",
    image: "/images/tentang-kami/tim-kami.jpg",
    description:
      "Analisis kebutuhan, konfigurasi sistem, hingga go-live dengan rencana kerja yang jelas dan terukur.",
  },
  {
    title: "Migrasi Data",
    visual: <MockMigrasi />,
    description:
      "Pemindahan data dari sistem lama secara aman, tervalidasi, dan tanpa mengganggu operasional.",
  },
  {
    title: "Pelatihan Staf",
    visual: <MockPelatihan />,
    description:
      "Pelatihan hands-on untuk setiap peran, plus materi panduan agar staf cepat mahir.",
  },
  {
    title: "Integrasi Sistem",
    visual: <MockSatusehat />,
    description:
      "Menghubungkan SATUSEHAT, BPJS, perangkat lab/radiologi, dan layanan pihak ketiga.",
  },
  {
    title: "Kustomisasi",
    description:
      "Penyesuaian alur kerja, formulir, dan laporan sesuai kebutuhan spesifik fasilitas Anda.",
  },
  {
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
        <FeatureGrid items={services} heading="h2" />
      </section>

      <CtaSection secondaryHref="/cara-kerja" secondaryLabel="Lihat Cara Kerja" />
    </div>
  );
}
