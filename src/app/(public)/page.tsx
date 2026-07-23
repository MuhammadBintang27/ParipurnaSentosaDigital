import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HeroDashboard from "@/components/site/HeroDashboard";
import { CtaSection, Eyebrow, IconTile } from "@/components/site/ui";
import { clients } from "@/lib/clients";
import {
  ArrowRightIcon,
  BadgeCheckIcon,
  CheckIcon,
  GaugeIcon,
  PlugIcon,
  ShieldIcon,
} from "@/components/site/icons";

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
    photo: "/images/home/klinik.webp",
    tag: "Klinik Pratama & Utama",
    title: "PointMedic Klinik",
    description:
      "Pendaftaran, rekam medis elektronik, dan billing klinik dalam satu alur ringkas.",
    features: ["Antrian & pendaftaran online", "Rekam medis elektronik", "Klaim BPJS terintegrasi"],
  },
  {
    href: "/produk/apotek",
    photo: "/images/home/apotek.webp",
    tag: "Apotek & Instalasi Farmasi",
    title: "SIM Apotek",
    description:
      "Kelola stok obat, kasir (POS), resep, dan laporan keuangan apotek secara akurat.",
    features: ["Kartu stok real-time", "Kasir (POS) & resep", "Kontrol kadaluarsa (FEFO)"],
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
    icon: BadgeCheckIcon,
    title: "Patuh regulasi",
    description:
      "Dikembangkan mengikuti standar Kemenkes, siap SATUSEHAT dan verifikasi klaim BPJS Kesehatan.",
  },
  {
    icon: ShieldIcon,
    title: "Keamanan data",
    description:
      "Enkripsi, kontrol akses berbasis peran, dan jejak audit untuk melindungi data pasien.",
  },
  {
    icon: GaugeIcon,
    title: "Andal & cepat",
    description:
      "Arsitektur teruji untuk operasional 24 jam tanpa hambatan di jam sibuk pelayanan.",
  },
  {
    icon: PlugIcon,
    title: "Terintegrasi penuh",
    description:
      "Satu basis data untuk seluruh modul, dari pendaftaran hingga klaim BPJS, tanpa entri berulang antar unit.",
  },
];

const integrationRows = [
  {
    t: "SATUSEHAT Platform",
    d: "Pengiriman resource FHIR otomatis dengan antrean dan pemantauan status.",
    logo: "/images/integrations/satusehat.png",
  },
  {
    t: "BPJS Kesehatan",
    d: "Integrasi VClaim & Antrean Online untuk alur klaim yang mulus.",
    logo: "/images/integrations/bpjs-kesehatan.webp",
  },
  {
    t: "PACS / Lab",
    d: "Radiologi (PACS) dan perangkat laboratorium (LIS) terhubung otomatis ke sistem.",
    logo: "/images/integrations/pacs-lab.png",
  },
];

const integrations = [
  { name: "SATUSEHAT", logo: "/images/integrations/satusehat.png" },
  { name: "BPJS Kesehatan", logo: "/images/integrations/bpjs-kesehatan.webp" },
  { name: "Kemenkes", logo: "/images/integrations/kemenkes.png" },
  { name: "PACS / Lab", logo: "/images/integrations/pacs-lab.png" },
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

const heroTrust = ["Sesuai standar Kemenkes", "Data terenkripsi", "Tanpa biaya tersembunyi"];

const zigzagFeatures = [
  {
    title: "Satu Alur untuk Seluruh Operasional Rumah Sakit",
    description:
      "Dari pendaftaran, rekam medis elektronik, farmasi, hingga billing dan klaim BPJS, semua berjalan dari satu basis data yang sama, tanpa entri berulang antar unit.",
    image: "/images/home/fitur-rme.jpg",
  },
  {
    title: "Kontrol Stok & Kadaluarsa yang Akurat",
    description:
      "Kartu stok real-time dan prioritas keluar berbasis FEFO menekan obat terbuang, sementara laporan keuangan tersaji otomatis dan siap diaudit.",
    image: "/images/home/fitur-farmasi.webp",
  },
  {
    title: "Terhubung Otomatis ke SATUSEHAT & BPJS",
    description:
      "Pengiriman resource FHIR ke SATUSEHAT dan pengajuan klaim BPJS berjalan otomatis dari sistem, dengan pemantauan status real-time tanpa entri ganda.",
    image: "/images/home/fitur-integrasi.jpg",
  },
];

const testimonials = [
  {
    name: "dr. John Doe",
    role: "Direktur, RS Contoh",
    quote:
      "Sejak memakai sistem Paripurna Sentosa Digital, proses klaim BPJS kami jauh lebih cepat dan pelaporan SATUSEHAT berjalan otomatis.",
    photo: "/images/testimoni/john-doe.jpg",
  },
  {
    name: "apt. Jane Doe",
    role: "Apoteker Penanggung Jawab, Apotek Contoh",
    quote:
      "Kontrol stok dan kadaluarsa jadi jauh lebih rapi. Obat yang terbuang berkurang drastis sejak pakai SIM Apotek.",
    photo: "/images/testimoni/jane-doe.jpg",
  },
  {
    name: "Jane Smith",
    role: "Kepala Klinik, Klinik Contoh",
    quote:
      "Antrian online dan rekam medis elektronik membuat pelayanan kami jauh lebih cepat dan pasien tidak lagi menumpuk di loket.",
    photo: "/images/testimoni/jane-smith.jpg",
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
          className="bg-grid mask-fade-radial pointer-events-none absolute inset-0 opacity-[0.12]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 h-[36rem] w-[36rem] rounded-full bg-accent-teal/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-white/10 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 pb-12 pt-20 lg:grid-cols-[1.05fr_1fr] lg:pb-16 lg:pt-28">
          <div className="animate-rise">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-teal opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-teal" />
              </span>
              Terintegrasi SATUSEHAT &amp; BPJS Kesehatan
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
              Digitalisasi layanan kesehatan dalam{" "}
              <span className="text-white">satu ekosistem</span> terpadu
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
              Paripurna Sentosa Digital membangun sistem informasi rumah sakit,
              klinik, dan apotek yang patuh regulasi, aman, dan mudah dipakai,
              agar tim Anda fokus melayani pasien, bukan mengurus administrasi.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/kontak"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-primary-700 shadow-lg transition hover:bg-primary-50"
              >
                Minta Demo Gratis
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/produk"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Jelajahi Produk
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/80">
              {heroTrust.map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <CheckIcon className="h-4 w-4 text-accent-teal" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="animate-rise lg:pl-4" style={{ animationDelay: "120ms" }}>
            <HeroDashboard />
          </div>
        </div>

        {/* Logo klien — menyatu dengan gradient hero, bukan section terpisah */}
        <div className="relative mx-auto max-w-6xl px-6 pb-20 sm:pb-24">
          <p className="text-center text-xs font-medium uppercase tracking-[0.14em] text-white/60 lg:text-left">
            Dipercaya fasilitas kesehatan di berbagai daerah
          </p>
          <div className="mask-fade-x relative mt-5 overflow-hidden">
            <div className="animate-marquee flex w-max items-center gap-4">
              {[...clients, ...clients, ...clients, ...clients, ...clients, ...clients].map((c, i) => (
                <div
                  key={`${c.name}-${i}`}
                  className="flex h-12 w-28 shrink-0 items-center justify-center rounded-lg bg-white/95 px-3 opacity-90 shadow-sm transition hover:opacity-100"
                >
                  <Image
                    src={c.logo}
                    alt={c.name}
                    width={100}
                    height={36}
                    className="h-full w-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <WaveDivider edge="bottom" colorClassName="text-background" />
      </section>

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

            <div className="relative aspect-[1614/668] w-full">
              <Image
                src="/images/home/rs.webp"
                alt="Suasana rumah sakit yang menggunakan PointMedic SIMRS"
                fill
                sizes="(min-width: 1152px) 1104px, 100vw"
                className="object-cover"
              />
              <div className="from-primary-950/85 absolute inset-0 bg-gradient-to-t via-transparent to-transparent" />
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
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors group-hover:text-accent-teal">
                    Pelajari PointMedic SIMRS
                    <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>

              <div className="relative border-t border-white/15 p-8 md:border-l md:border-t-0 lg:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/70">
                  Modul inti
                </p>
                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {simrsModules.map((m) => (
                    <div
                      key={m}
                      className="flex items-center gap-2.5 rounded-lg border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm font-medium text-white backdrop-blur-sm"
                    >
                      <span className="text-accent-teal flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/15">
                        <CheckIcon className="h-3.5 w-3.5" />
                      </span>
                      {m}
                    </div>
                  ))}
                </div>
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

                <div className="relative aspect-[2/1] w-full overflow-hidden">
                  <Image
                    src={product.photo}
                    alt={product.title}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="from-primary-950/90 via-primary-950/10 absolute inset-0 bg-gradient-to-t to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <span className="bg-accent-teal/90 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
                      {product.tag}
                    </span>
                    <h3 className="mt-2 text-xl font-semibold text-white">{product.title}</h3>
                  </div>
                </div>

                <div className="relative flex flex-1 flex-col p-8">
                  <p className="leading-relaxed text-muted-foreground">{product.description}</p>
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
                        width={640}
                        height={480}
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
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 py-24 lg:grid-cols-2">
          <div>
            <Eyebrow dark>Integrasi &amp; Kepatuhan</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Siap terhubung dengan ekosistem kesehatan nasional
            </h2>
            <p className="mt-4 text-lg text-primary-100/80">
              Kirim data ke SATUSEHAT, verifikasi kepesertaan dan ajukan klaim
              BPJS, serta hubungkan perangkat penunjang, semuanya dari satu
              sistem, tanpa entri ganda.
            </p>
            <ul className="mt-8 space-y-4">
              {integrationRows.map((row) => {
                return (
                  <li key={row.t} className="flex gap-4">
                    <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/10 text-primary-200 ring-1 ring-inset ring-white/15">
                      <Image
                        src={row.logo}
                        alt={row.t}
                        width={28}
                        height={28}
                        className="h-7 w-7 rounded-full bg-white/90 object-contain p-1"
                      />
                    </span>
                    <div>
                      <p className="font-semibold text-white">{row.t}</p>
                      <p className="text-sm text-primary-100/70">{row.d}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Diagram hub */}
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
                  <linearGradient id="integrasi-line" x1="0" y1="0" x2="1" y2="1">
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
                      stroke="url(#integrasi-line)"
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

      {/* ========================= PILLARS ========================= */}
      <section className="bg-soft-background relative -mt-px">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="max-w-2xl">
            <Eyebrow>Kenapa Paripurna Sentosa Digital</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Dibangun untuk dipercaya fasilitas kesehatan
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p) => (
              <div
                key={p.title}
                className="rounded-2xl border border-border bg-card p-8 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary-300 hover:shadow-lg"
              >
                <IconTile icon={p.icon} className="h-11 w-11" />
                <h3 className="mt-5 font-semibold text-foreground">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
              </div>
            ))}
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

      {/* ======================= TESTIMONI ======================= */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="max-w-2xl">
          <Eyebrow>Testimoni</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Kisah nyata dari tim yang memakainya sehari-hari
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary-300 hover:shadow-lg"
            >
              <div className="relative h-48 w-full">
                <Image
                  src={t.photo}
                  alt={t.name}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-10">
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-white/80">{t.role}</p>
                </div>
              </div>
              <blockquote className="p-6 text-sm leading-relaxed text-muted-foreground">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          *Testimoni di atas masih ilustratif, akan diganti dengan testimoni klien sebenarnya.
        </p>
      </section>

      {/* ========================== CTA ========================== */}
      <CtaSection secondaryHref="/studi-kasus" secondaryLabel="Lihat Studi Kasus" />
    </div>
  );
}
