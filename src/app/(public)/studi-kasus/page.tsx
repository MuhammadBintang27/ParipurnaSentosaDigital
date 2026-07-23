import type { Metadata } from "next";
import { CtaSection, PageHeader } from "@/components/site/ui";
import { caseStudies } from "@/lib/case-studies";
import CaseStudyCard from "./CaseStudyCard";

export const metadata: Metadata = {
  title: "Studi Kasus",
  description:
    "Kisah nyata bagaimana rumah sakit, klinik, dan apotek meningkatkan efisiensi dengan solusi Paripurna Sentosa Digital.",
};

export default function StudiKasusPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Studi Kasus"
        title="Hasil nyata di fasilitas kesehatan"
        description="Lihat bagaimana klien kami menyelesaikan tantangan operasional mereka, dari klaim BPJS hingga kontrol stok obat."
      />

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((cs) => (
            <CaseStudyCard key={cs.slug} cs={cs} />
          ))}
        </div>
        <p className="mt-6 text-xs text-muted-foreground">
          *Studi kasus di atas masih ilustratif. Logo menampilkan klien nyata kami, namun narasi
          dan statistik akan diperbarui dengan data resmi setelah dikonfirmasi bersama klien.
        </p>
      </section>

      <CtaSection secondaryHref="/produk" secondaryLabel="Lihat Produk" />
    </div>
  );
}
