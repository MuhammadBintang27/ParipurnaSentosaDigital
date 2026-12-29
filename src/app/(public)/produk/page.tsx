import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaSection, PageHeader } from "@/components/site/ui";
import { ArrowRightIcon, CheckIcon } from "@/components/site/icons";

export const metadata: Metadata = {
  title: "Produk: PointMedic SIMRS, Coreclinic & Corepotek",
  description:
    "Rangkaian produk Paripurna Sentosa Digital: PointMedic SIMRS untuk rumah sakit, Coreclinic untuk klinik, keduanya terintegrasi SATUSEHAT & BPJS, dan Corepotek untuk apotek.",
};

const products = [
  {
    href: "/produk/simrs",
    photo: "/images/produk/pointmedic-simrs.webp",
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
    cta: "Pelajari Selengkapnya",
    featured: true,
  },
  {
    href: "/produk/klinik",
    photo: "/images/produk/coreclinic.webp",
    name: "Coreclinic",
    tagline: "Klinik Pratama & Utama",
    description:
      "Kelola pendaftaran, rekam medis, farmasi, dan billing klinik dalam satu alur yang ringkas dan cepat.",
    features: [
      "Pendaftaran, SEP & antrean BPJS",
      "Rekam medis elektronik",
      "Kasir & billing",
      "Klaim BPJS & SATUSEHAT",
    ],
    cta: "Pelajari Selengkapnya",
  },
  {
    href: "/produk/apotek",
    photo: "/images/produk/corepotek.webp",
    name: "Corepotek",
    tagline: "Apotek & Instalasi Farmasi",
    description:
      "Kasir (POS), obat racikan, stok per batch, surat pesanan, konsinyasi, dan laba rugi dalam satu aplikasi apotek.",
    features: [
      "Kasir (POS), shift & racikan",
      "Surat pesanan & penerimaan",
      "Batch & kadaluarsa (FEFO)",
      "Konsinyasi & laba rugi",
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
        description="Satu ekosistem yang tumbuh bersama Anda, dari apotek dan klinik hingga rumah sakit tipe A. Modul di setiap produk saling terhubung dalam satu basis data."
      />

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-6 lg:grid-cols-3">
          {products.map((product) => {
            const featured = product.featured;
            return (
              <Link
                key={product.href}
                href={product.href}
                className={`group relative flex flex-col overflow-hidden rounded-2xl shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl ${
                  featured
                    ? "bg-brand-gradient border border-transparent text-white shadow-2xl"
                    : "border border-border bg-card hover:border-primary-300"
                }`}
              >
                {featured ? (
                  <div
                    aria-hidden="true"
                    className="bg-noise pointer-events-none absolute inset-0 opacity-[0.05]"
                  />
                ) : null}

                <div className="relative aspect-video w-full">
                  <Image
                    src={product.photo}
                    alt={`Tampilan aplikasi ${product.name}`}
                    fill
                    sizes="(min-width: 1024px) 352px, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="relative flex flex-1 flex-col p-8">
                  <span
                    className={`self-start rounded-full px-3 py-1 text-xs font-semibold ${
                      featured ? "bg-white/15 text-white" : "bg-primary-100 text-primary-700"
                    }`}
                  >
                    {product.tagline}
                  </span>

                  <h2 className={`mt-4 text-xl font-semibold ${featured ? "text-white" : "text-foreground"}`}>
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

                  <ul className="mb-8 space-y-2.5">
                    {product.features.map((f) => (
                      <li
                        key={f}
                        className={`flex items-center gap-2.5 text-sm ${
                          featured ? "text-white/90" : "text-foreground"
                        }`}
                      >
                        <CheckIcon
                          className={`h-4 w-4 shrink-0 ${featured ? "text-teal-200" : "text-primary-600"}`}
                        />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <span
                    className={`mt-auto inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition ${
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
