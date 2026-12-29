import type { Metadata } from "next";
import Image from "next/image";
import { CtaSection, Eyebrow, PageHeader } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Paripurna Sentosa Digital adalah software house yang fokus pada solusi manajemen digital untuk rumah sakit, klinik, dan apotek di Indonesia.",
};

const values = [
  {
    title: "Fokus Kesehatan",
    description: "Kami hanya membangun untuk sektor kesehatan, sehingga memahami betul alur kerja faskes.",
  },
  {
    title: "Amanah & Terpercaya",
    description: "Menjaga keamanan dan privasi data pasien adalah komitmen yang tidak bisa ditawar.",
  },
  {
    title: "Integritas Regulasi",
    description: "Produk kami dibangun patuh standar Kemenkes dan siap diaudit kapan pun diperlukan.",
  },
  {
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
                Karena itu kami membangun rangkaian produk, PointMedic SIMRS,
                Coreclinic, dan Corepotek, yang mudah dipakai, patuh regulasi, dan terhubung dengan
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
        <div className="grid overflow-hidden rounded-3xl bg-primary-100 dark:bg-card lg:grid-cols-[1fr_1.35fr]">
          <div className="relative min-h-72">
            <Image
              src="/images/home/fitur-farmasi.webp"
              alt="Petugas farmasi mengambil obat dari rak"
              fill
              sizes="(min-width: 1024px) 470px, 100vw"
              className="object-cover object-right"
            />
          </div>
          <div className="p-7 sm:p-10 lg:p-12">
            <Eyebrow>Nilai Kami</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground">
              Yang kami pegang di setiap proyek
            </h2>
            <div className="mt-9 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {values.map((v) => (
                <div key={v.title}>
                  <h3 className="text-lg font-bold text-foreground">{v.title}</h3>
                  <p className="mt-2 leading-relaxed text-foreground/75">{v.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaSection secondaryHref="/klien-mitra" secondaryLabel="Klien & Mitra" />
    </div>
  );
}
