import type { Metadata } from "next";
import { CtaSection, Eyebrow, PageHeader } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "FAQ: Pertanyaan yang Sering Diajukan",
  description:
    "Jawaban atas pertanyaan umum seputar produk, implementasi, integrasi SATUSEHAT & BPJS, keamanan data, dan dukungan Paripurna Sentosa Digital.",
};

const groups = [
  {
    title: "Umum",
    items: [
      {
        q: "Apa saja produk yang ditawarkan?",
        a: "Kami menyediakan PointMedic SIMRS untuk rumah sakit, Coreclinic untuk klinik pratama/utama, dan Corepotek untuk apotek. Masing-masing dapat dipakai secara terpisah.",
      },
      {
        q: "Apakah sistem bisa dipakai oleh fasilitas kecil?",
        a: "Bisa. Modul dapat disesuaikan dengan skala dan kebutuhan, sehingga cocok mulai dari apotek kecil hingga rumah sakit besar.",
      },
    ],
  },
  {
    title: "Implementasi",
    items: [
      {
        q: "Berapa lama proses implementasi?",
        a: "Untuk klinik dan apotek umumnya 2–4 minggu. Untuk rumah sakit, tergantung cakupan modul, biasanya 1–3 bulan.",
      },
      {
        q: "Apakah data dari sistem lama bisa dipindahkan?",
        a: "Bisa. Kami menyediakan layanan migrasi data yang aman dan tervalidasi sebelum sistem baru dipakai.",
      },
      {
        q: "Apakah staf kami akan dilatih?",
        a: "Ya. Kami mengadakan pelatihan hands-on per peran dan menyediakan materi panduan agar staf cepat mahir.",
      },
    ],
  },
  {
    title: "Integrasi & Kepatuhan",
    items: [
      {
        q: "Apakah sudah terintegrasi dengan SATUSEHAT?",
        a: "Ya. PointMedic SIMRS dan Coreclinic terintegrasi dengan SATUSEHAT. Di SIMRS, status pengiriman dapat dipantau per kunjungan.",
      },
      {
        q: "Apakah mendukung klaim BPJS?",
        a: "Ya. PointMedic SIMRS dan Coreclinic terintegrasi dengan layanan BPJS (VClaim & Antrean Online) untuk verifikasi kepesertaan dan pengajuan klaim.",
      },
    ],
  },
  {
    title: "Keamanan & Dukungan",
    items: [
      {
        q: "Bagaimana data pasien dilindungi?",
        a: "Data dienkripsi saat transit dan penyimpanan, dengan kontrol akses berbasis peran serta jejak audit lengkap.",
      },
      {
        q: "Apakah ada dukungan setelah go-live?",
        a: "Ada. Kami menyediakan dukungan teknis 24/7 serta pembaruan dan pemeliharaan berkala.",
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <div>
      <PageHeader
        eyebrow="FAQ"
        title="Pertanyaan yang sering diajukan"
        description="Belum menemukan jawaban yang Anda cari? Hubungi tim kami dan kami akan dengan senang hati membantu."
      />

      <section className="mx-auto max-w-3xl px-6 py-20">
        <div className="space-y-12">
          {groups.map((group) => (
            <div key={group.title}>
              <Eyebrow>{group.title}</Eyebrow>
              <div className="mt-5 space-y-3">
                {group.items.map((item) => (
                  <details
                    key={item.q}
                    className="group rounded-2xl border border-border bg-card px-6 py-5 shadow-sm transition open:shadow-md [&_summary]:list-none"
                  >
                    <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold text-foreground">
                      {item.q}
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition group-open:rotate-45 group-open:border-primary-300 group-open:text-primary-600">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                          <path d="M6 1.5v9M1.5 6h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </span>
                    </summary>
                    <p className="mt-3 leading-relaxed text-muted-foreground">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaSection
        title="Masih punya pertanyaan?"
        description="Tim kami siap menjawab dan menunjukkan bagaimana sistem bekerja untuk fasilitas Anda."
        secondaryHref="/produk"
        secondaryLabel="Lihat Produk"
      />
    </div>
  );
}
