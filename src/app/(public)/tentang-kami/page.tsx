import type { Metadata } from "next";
import Image from "next/image";
import { CtaSection, Eyebrow, IconTile, PageHeader } from "@/components/site/ui";
import { BadgeCheckIcon, GaugeIcon, ShieldIcon, StethoscopeIcon } from "@/components/site/icons";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Paripurna Sentosa Digital adalah software house yang fokus pada solusi manajemen digital untuk rumah sakit, klinik, dan apotek di Indonesia.",
};

const values = [
  {
    icon: StethoscopeIcon,
    title: "Fokus Kesehatan",
    description: "Kami hanya membangun untuk sektor kesehatan, sehingga memahami betul alur kerja faskes.",
  },
  {
    icon: ShieldIcon,
    title: "Amanah & Terpercaya",
    description: "Menjaga keamanan dan privasi data pasien adalah komitmen yang tidak bisa ditawar.",
  },
  {
    icon: BadgeCheckIcon,
    title: "Integritas Regulasi",
    description: "Produk kami dibangun patuh standar Kemenkes dan siap diaudit kapan pun diperlukan.",
  },
  {
    icon: GaugeIcon,
    title: "Terus Berkembang",
    description: "Produk kami terus disempurnakan mengikuti kebutuhan faskes dan regulasi terbaru.",
  },
];

export default function TentangKamiPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Tentang Kami"
        title="Membangun teknologi kesehatan yang benar-benar dipakai"
        description="Paripurna Sentosa Digital adalah software house yang berfokus pada solusi manajemen digital untuk rumah sakit, klinik, dan apotek di Indonesia."
      />

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <Eyebrow>Cerita Kami</Eyebrow>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>
                Kami memulai dengan keyakinan sederhana: fasilitas kesehatan seharusnya
                bisa fokus melayani pasien, bukan terbebani administrasi yang rumit.
                Sayangnya, banyak sistem yang ada terasa kaku, sulit dipakai, atau tidak
                mengikuti regulasi terbaru.
              </p>
              <p>
                Karena itu kami membangun rangkaian produk, PointMedic SIMRS, PointMedic
                Klinik, dan SIM Apotek, yang mudah dipakai, patuh regulasi, dan terhubung dengan
                ekosistem kesehatan nasional seperti SATUSEHAT dan BPJS.
              </p>
              <p>
                Yang membedakan kami bukan hanya perangkat lunaknya, tetapi juga
                pendampingan: dari analisis kebutuhan, implementasi, hingga dukungan
                berkelanjutan setelah sistem berjalan.
              </p>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-border shadow-xl">
            <Image
              src="/images/tentang-kami/tim-kami.jpg"
              alt="Tim Paripurna Sentosa Digital"
              width={800}
              height={640}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <Eyebrow>Nilai Kami</Eyebrow>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div
              key={v.title}
              className="rounded-2xl border border-border bg-card p-8 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary-300 hover:shadow-lg"
            >
              <IconTile icon={v.icon} className="h-11 w-11" />
              <h3 className="mt-5 font-semibold text-foreground">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.description}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaSection secondaryHref="/klien-mitra" secondaryLabel="Klien & Mitra" />
    </div>
  );
}
