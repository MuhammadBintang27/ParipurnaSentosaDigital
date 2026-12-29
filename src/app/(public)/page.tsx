import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HeroDashboard from "@/components/site/HeroDashboard";
import IntegrationMap from "@/components/site/IntegrationMap";
import { CtaSection, Eyebrow, FeatureGrid } from "@/components/site/ui";
import { clients } from "@/lib/clients";
import { ArrowRightIcon, CheckIcon } from "@/components/site/icons";
import { MockAkses, MockJamSibuk, MockRekamMedis, MockSatusehat } from "@/components/site/mockups";

export const metadata: Metadata = {
  title: "Software SIMRS, Klinik & Apotek Terintegrasi SATUSEHAT",
  description:
    "Paripurna Sentosa Digital membangun sistem informasi rumah sakit (SIMRS), klinik, dan apotek yang patuh regulasi Kemenkes, terintegrasi SATUSEHAT & BPJS, serta didukung tim lokal.",
};

/* ------------------------------------------------------------------ *
 * Data
 * ------------------------------------------------------------------ */

const subProducts = [
  {
    href: "/produk/klinik",
    photo: "/images/produk/coreclinic.webp",
    tag: "Klinik Pratama & Utama",
    title: "Coreclinic",
    description:
      "Pendaftaran, rekam medis elektronik, dan billing klinik dalam satu alur ringkas.",
    features: ["Pendaftaran, SEP & antrean BPJS", "Rekam medis elektronik", "Klaim BPJS & SATUSEHAT"],
  },
  {
    href: "/produk/apotek",
    photo: "/images/produk/corepotek.webp",
    tag: "Apotek & Instalasi Farmasi",
    title: "Corepotek",
    description:
      "Kelola kasir (POS), racikan, stok per batch, surat pesanan, dan laba rugi apotek.",
    features: ["Kasir (POS), shift & racikan", "Batch & kadaluarsa (FEFO)", "Surat pesanan & konsinyasi"],
  },
];

const simrsModules = [
  "Pendaftaran & Antrian",
  "Rekam Medis Elektronik",
  "IGD & Rawat Inap",
  "Farmasi & Laboratorium",
  "Radiologi & Kamar Operasi",
  "Kasir & Billing",
  "Klaim BPJS (INA-CBG)",
  "Integrasi SATUSEHAT",
];

const pillars = [
  {
    title: "Patuh regulasi",
    visual: <MockSatusehat />,
    description:
      "Dikembangkan mengikuti standar Kemenkes, siap SATUSEHAT dan verifikasi klaim BPJS Kesehatan.",
  },
  {
    title: "Keamanan data",
    visual: <MockAkses />,
    description:
      "Enkripsi, kontrol akses berbasis peran, dan jejak audit untuk melindungi data pasien.",
  },
  {
    title: "Andal & cepat",
    visual: <MockJamSibuk />,
    description:
      "Arsitektur teruji untuk operasional 24 jam tanpa hambatan di jam sibuk pelayanan.",
  },
  {
    title: "Terintegrasi penuh",
    visual: <MockRekamMedis />,
    description:
      "Satu basis data untuk seluruh modul, dari pendaftaran hingga klaim BPJS, tanpa entri berulang antar unit.",
  },
];

const steps = [
  {
    n: "01",
    title: "Konsultasi & analisis",
    description:
      "Kami memetakan alur kerja faskes Anda dan menyusun rencana implementasi yang terukur.",
  },
  {
    n: "02",
    title: "Konfigurasi sistem",
    description:
      "Modul, tarif, poli, dan hak akses dikonfigurasi sesuai kebutuhan operasional Anda.",
  },
  {
    n: "03",
    title: "Migrasi & pelatihan",
    description:
      "Data lama dipindahkan dengan aman dan staf dilatih hingga siap memakai sistem.",
  },
  {
    n: "04",
    title: "Go-live & dukungan",
    description:
      "Pendampingan penuh saat go-live dan dukungan berkelanjutan setelah sistem berjalan.",
  },
];

const zigzagFeatures = [
  {
    title: "Satu Alur untuk Seluruh Operasional Rumah Sakit",
    description:
      "Dari pendaftaran, rekam medis elektronik, farmasi, hingga billing dan klaim BPJS, semua berjalan dari satu basis data yang sama, tanpa entri berulang antar unit.",
    image: "/images/home/beranda-konsultasi.webp",
  },
  {
    title: "Kontrol Stok & Kadaluarsa yang Akurat",
    description:
      "Kartu stok real-time dan prioritas keluar berbasis FEFO menekan obat terbuang, sementara laporan keuangan tersaji otomatis dan siap diaudit.",
    image: "/images/home/beranda-farmasi.webp",
  },
  {
    title: "Terhubung Otomatis ke SATUSEHAT & BPJS",
    description:
      "Pengiriman resource FHIR ke SATUSEHAT dan pengajuan klaim BPJS berjalan otomatis dari sistem, dengan pemantauan status real-time tanpa entri ganda.",
    image: "/images/home/beranda-administrasi.webp",
  },
];

/* ------------------------------------------------------------------ *
 * Wave divider — sambungan antar section berupa lengkung, bukan garis
 * lurus. `colorClassName` menentukan warna isi kurva (warna section di
 * seberang sambungan), "top" dibalik vertikal dari bentuk dasarnya.
 * ------------------------------------------------------------------ */
function WaveDivider({
  edge,
  colorClassName,
}: {
  edge: "top" | "bottom";
  colorClassName: string;
}) {
  // Wave dibuat "bleed" 1px melewati tepi section (via -top-px / -bottom-px +
  // tinggi ekstra 1px). Warna isi wave selalu sama dengan section tetangganya,
  // sehingga overshoot ini tak terlihat tetapi menutup celah/garis sub-pixel
  // yang muncul saat SVG di-scale (preserveAspectRatio="none") di layar mobile.
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 100"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-x-0 block h-[calc(3.5rem_+_1px)] w-full sm:h-[calc(5rem_+_1px)] ${
        edge === "top" ? "-top-px -scale-y-100" : "-bottom-px"
      } ${colorClassName}`}
    >
      <path
        fill="currentColor"
        d="M-10,102 L-10,65 Q720,-15 1450,65 L1450,102 Z"
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ *
 * Halaman
 * ------------------------------------------------------------------ */

export default function HomePage() {
  return (
    <div>
      {/* ============================ HERO ============================ */}
      <section className="bg-brand-gradient relative overflow-hidden">
        <div
          aria-hidden="true"
          className="bg-noise pointer-events-none absolute inset-0 opacity-[0.05]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 h-[36rem] w-[36rem] rounded-full bg-accent-teal/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-white/10 blur-3xl"
        />
        <div className="relative mx-auto max-w-6xl px-6 pt-14 text-center lg:pt-16">
          <div className="animate-rise">
            <h1 className="mx-auto max-w-4xl text-balance text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
              Digitalisasi layanan kesehatan dalam satu ekosistem terpadu
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/85">
              Sistem informasi rumah sakit, klinik, dan apotek yang patuh regulasi,
              aman, dan mudah dipakai.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/kontak"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3.5 font-semibold text-primary-700 shadow-lg transition hover:bg-primary-50"
              >
                Minta Demo Gratis
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/produk"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/40 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                Jelajahi Produk
              </Link>
            </div>
          </div>
          <div className="mt-12">
            <HeroDashboard />
          </div>
        </div>

        <WaveDivider edge="bottom" colorClassName="text-background" />
      </section>

      {/* ========================= LOGO KLIEN =========================== */}
      <div className="relative -mt-px bg-background pt-10">
        <p className="text-center text-sm font-medium text-muted-foreground">Dipercaya fasilitas kesehatan di Aceh</p>
        <div className="mx-auto mt-6 max-w-6xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="animate-marquee flex w-max">
            {Array.from({ length: 6 }, () => clients).flat().map((c, i) => (
              <div key={i} className="mr-8 flex h-20 w-32 shrink-0 items-center justify-center rounded-xl bg-white px-4 py-2">
                <Image src={c.logo} alt={i < clients.length ? c.name : ""} width={128} height={80} className="h-full w-full object-contain" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ============================ PRODUK ============================ */}
      <section className="relative -mt-px bg-background">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="max-w-2xl">
            <Eyebrow>Produk</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Satu platform untuk setiap skala fasilitas kesehatan
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Dari klinik pratama hingga rumah sakit tipe A, modul kami dirancang
              saling terhubung sehingga data mengalir mulus antar unit.
            </p>
          </div>

          {/* SIMRS — kartu unggulan */}
          <Link
            href="/produk/simrs"
            className="bg-brand-gradient group relative mt-12 block overflow-hidden rounded-2xl border border-transparent text-white shadow-xl transition-all duration-200 hover:-translate-y-1 hover:shadow-2xl"
          >
            <div
              aria-hidden="true"
              className="bg-noise pointer-events-none absolute inset-0 opacity-[0.05]"
            />
            <div
              aria-hidden="true"
              className="bg-accent-teal/25 pointer-events-none absolute -right-28 -top-28 h-72 w-72 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
            />

            <div className="relative aspect-video w-full">
              <Image
                src="/images/produk/pointmedic-simrs.webp"
                alt="Tampilan aplikasi PointMedic SIMRS"
                fill
                sizes="(min-width: 1152px) 1104px, 100vw"
                className="object-cover"
              />
            </div>

            <div className="relative grid md:grid-cols-2">
              <div className="flex flex-col justify-between p-8 lg:p-10">
                <div>
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-2xl font-semibold text-white">PointMedic SIMRS</h3>
                    <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-semibold text-white">
                      Produk Unggulan
                    </span>
                  </div>
                  <p className="mt-3 max-w-md leading-relaxed text-white/80">
                    Menghubungkan setiap unit rumah sakit, dari pendaftaran,
                    IGD, rawat inap, farmasi, laboratorium, radiologi, hingga
                    kamar operasi, dalam satu basis data yang sama secara
                    real-time, dan siap terintegrasi BPJS &amp; SATUSEHAT.
                  </p>
                </div>
                <div className="mt-8">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors group-hover:text-teal-200">
                    Pelajari PointMedic SIMRS
                    <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>

              <div className="relative border-t border-white/15 p-8 md:border-l md:border-t-0 lg:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/70">
                  Modul inti
                </p>
                <ul className="mt-3 grid gap-x-10 sm:grid-cols-2">
                  {simrsModules.map((m) => (
                    <li key={m} className="border-b border-white/20 py-3 text-sm font-medium text-white">
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Link>

          {/* Klinik & Apotek */}
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {subProducts.map((product) => (
              <Link
                key={product.href}
                href={product.href}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary-300 hover:shadow-2xl"
              >
                <div
                  aria-hidden="true"
                  className="bg-accent-teal/20 pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="relative aspect-video w-full overflow-hidden">
                  <Image
                    src={product.photo}
                    alt={`Tampilan aplikasi ${product.title}`}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="relative flex flex-1 flex-col p-8">
                  <span className="self-start rounded-full bg-primary-100 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-primary-700">
                    {product.tag}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-foreground">{product.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{product.description}</p>
                  <ul className="mt-6 space-y-2.5">
                    {product.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5 text-sm text-foreground">
                        <span className="text-accent-teal bg-accent-teal/10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full">
                          <CheckIcon className="h-3.5 w-3.5" />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-2">
                    <span className="border-border text-foreground group-hover:border-primary-300 group-hover:bg-muted inline-flex items-center gap-1.5 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors">
                      Selengkapnya
                      <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========================= FITUR (zigzag) ========================= */}
      <section className="bg-soft-background relative -mt-px">
        <WaveDivider edge="top" colorClassName="text-background" />
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="max-w-2xl">
            <Eyebrow>Fitur Unggulan</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Dirancang mengikuti alur kerja faskes sesungguhnya
            </h2>
          </div>

          <div className="mt-16 space-y-20">
            {zigzagFeatures.map((feature, i) => {
              const imageRight = i % 2 === 0;
              return (
                <div key={feature.title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                  <div className={imageRight ? "lg:order-2" : ""}>
                    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
                      <Image
                        src={feature.image}
                        alt={feature.title}
                        width={1536}
                        height={1024}
                        sizes="(min-width: 1024px) 600px, 100vw"
                        className="h-auto w-full"
                      />
                    </div>
                  </div>
                  <div className={imageRight ? "lg:order-1" : ""}>
                    <h3 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                      {feature.title}
                    </h3>
                    <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ======================= INTEGRASI (dark anchor) ======================= */}
      <section className="bg-brand-gradient relative -mt-px overflow-hidden text-white">
        <div
          aria-hidden="true"
          className="bg-noise pointer-events-none absolute inset-0 opacity-[0.05]"
        />
        <div
          aria-hidden="true"
          className="bg-grid mask-fade-radial pointer-events-none absolute inset-0 opacity-[0.12]"
        />
        <div
          aria-hidden="true"
          className="bg-accent-cyan/20 pointer-events-none absolute right-1/3 top-0 h-96 w-96 rounded-full blur-3xl"
        />
        <WaveDivider edge="top" colorClassName="text-soft-background" />
        <WaveDivider edge="bottom" colorClassName="text-soft-background" />
        {/* Cap 1px soft-bg di tepi atas: menjamin baris teratas section ini
            benar-benar solid soft-bg (sewarna Fitur di atasnya), menutup garis
            biru dari tepi anti-alias SVG wave yang tidak bisa ditutup overlap
            section karena Fitur berada di ATAS Integrasi. */}
        <div
          aria-hidden="true"
          className="bg-soft-background pointer-events-none absolute inset-x-0 top-0 h-1"
        />
        <div className="relative mx-auto max-w-6xl px-6 py-28 lg:py-36">
          <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
            <div>
              <Eyebrow dark>Integrasi &amp; Kepatuhan</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Siap terhubung dengan ekosistem kesehatan nasional
              </h2>
            </div>
            <p className="text-lg leading-relaxed text-white/85">
              Kirim data ke SATUSEHAT, verifikasi kepesertaan dan ajukan klaim
              BPJS, serta tarik hasil laboratorium dari LIS, semuanya dari satu
              sistem, tanpa entri ganda.
            </p>
          </div>
          <div className="mt-14">
            <IntegrationMap />
          </div>
        </div>
      </section>

      {/* ========================= PILLARS ========================= */}
      <section className="bg-soft-background relative -mt-px">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="max-w-2xl">
            <Eyebrow>Kenapa Paripurna Sentosa Digital</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Dibangun untuk dipercaya fasilitas kesehatan
            </h2>
          </div>
          <div className="mt-12">
            <FeatureGrid items={pillars} />
          </div>
        </div>
        <WaveDivider edge="bottom" colorClassName="text-background" />
      </section>

      {/* ========================= PROSES ========================= */}
      <section className="relative -mt-px bg-background">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="max-w-2xl">
            <Eyebrow>Cara Kerja</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Implementasi terpandu, minim risiko
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Kami mendampingi setiap tahap, dari analisis kebutuhan hingga
              sistem berjalan penuh di fasilitas Anda.
            </p>
          </div>

          <div className="relative mt-14 grid gap-8 md:grid-cols-4">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-6 hidden h-px bg-gradient-to-r from-primary-200 via-primary-300 to-primary-200 md:block"
            />
            {steps.map((step) => (
              <div key={step.n} className="relative">
                <div className="from-primary-600 to-accent-teal ring-background flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br text-sm font-bold text-white shadow-lg shadow-primary-600/25 ring-4">
                  {step.n}
                </div>
                <h3 className="mt-5 font-semibold text-foreground">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================= KLIEN ======================= */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="max-w-2xl">
          <Eyebrow>Klien Kami</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Dipakai rumah sakit dan klinik
          </h2>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {clients.map((c) => (
            <li
              key={c.name}
              className="flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center shadow-sm"
            >
              <span className="flex h-24 w-24 items-center justify-center rounded-xl bg-white p-2">
                <Image src={c.logo} alt="" width={96} height={96} className="h-full w-full object-contain" />
              </span>
              <span className="mt-4 text-sm font-semibold text-foreground">{c.name}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ========================== CTA ========================== */}
      <CtaSection secondaryHref="/studi-kasus" secondaryLabel="Lihat Studi Kasus" />
    </div>
  );
}
