import type { Metadata } from "next";
import { CtaSection, Eyebrow, IconTile, PageHeader } from "@/components/site/ui";
import { CheckIcon, HospitalIcon, StethoscopeIcon } from "@/components/site/icons";

export const metadata: Metadata = {
  title: "Cara Kerja: Proses Implementasi",
  description:
    "Proses implementasi Paripurna Sentosa Digital: konsultasi, konfigurasi, migrasi & pelatihan, go-live, hingga dukungan berkelanjutan yang terpandu dan minim risiko.",
};

const steps = [
  {
    n: "01",
    title: "Konsultasi & Analisis",
    description:
      "Kami memetakan alur kerja, kebutuhan modul, dan target fasilitas Anda, lalu menyusun rencana implementasi yang terukur.",
    points: ["Pemetaan proses bisnis", "Analisis kebutuhan modul", "Rencana kerja & timeline"],
  },
  {
    n: "02",
    title: "Konfigurasi Sistem",
    description:
      "Modul, tarif, poli, unit, dan hak akses dikonfigurasi sesuai kebutuhan operasional Anda.",
    points: ["Setup modul & master data", "Konfigurasi tarif & hak akses", "Penyesuaian formulir & laporan"],
  },
  {
    n: "03",
    title: "Migrasi & Pelatihan",
    description:
      "Data lama dipindahkan dengan aman dan tervalidasi, sementara staf dilatih hingga siap memakai sistem.",
    points: ["Migrasi data tervalidasi", "Pelatihan per peran", "Uji coba menyeluruh (UAT)"],
  },
  {
    n: "04",
    title: "Go-Live & Dukungan",
    description:
      "Pendampingan penuh saat go-live, dilanjutkan dukungan berkelanjutan dan pembaruan berkala.",
    points: ["Pendampingan go-live", "Dukungan 24/7", "Pembaruan & optimasi"],
  },
];

const timelineEstimates = [
  {
    icon: StethoscopeIcon,
    value: "2–4 Minggu",
    label: "Klinik & Apotek",
    description: "Implementasi cepat untuk skala klinik pratama, klinik utama, dan apotek.",
  },
  {
    icon: HospitalIcon,
    value: "1–3 Bulan",
    label: "Rumah Sakit",
    description: "Menyesuaikan cakupan modul dan kompleksitas operasional rumah sakit.",
  },
];

export default function CaraKerjaPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Cara Kerja"
        title="Implementasi terpandu, minim risiko"
        description="Kami mendampingi setiap tahap, dari analisis kebutuhan hingga sistem berjalan penuh, sehingga transisi ke sistem baru terasa mulus bagi seluruh tim Anda."
      />

      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="relative">
          {/* Jalur tengah — spina yang menghubungkan setiap tahap */}
          <div
            aria-hidden="true"
            className="from-primary-200 via-primary-300 to-primary-200 absolute left-1/2 top-0 hidden h-full w-0.5 -translate-x-1/2 bg-gradient-to-b lg:block"
          />

          <div className="space-y-8 lg:space-y-4">
            {steps.map((step, i) => {
              const isRight = i % 2 === 1;
              return (
                <div
                  key={step.n}
                  className="relative lg:grid lg:grid-cols-2 lg:items-center lg:gap-x-16 lg:py-8"
                >
                  {/* Node bernomor di atas jalur */}
                  <div
                    aria-hidden="true"
                    className="from-primary-600 to-accent-teal ring-background absolute left-1/2 top-1/2 z-10 hidden h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br text-sm font-bold text-white shadow-lg shadow-primary-600/25 ring-[6px] lg:flex"
                  >
                    {step.n}
                  </div>
                  {/* Stub penghubung node ke kartu */}
                  <div
                    aria-hidden="true"
                    className={`bg-primary-200 absolute top-1/2 hidden h-0.5 w-8 -translate-y-1/2 lg:block ${
                      isRight ? "left-1/2" : "right-1/2"
                    }`}
                  />

                  <div className={isRight ? "lg:col-start-2" : ""}>
                    <div className="rounded-2xl border border-border bg-card p-8 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary-300 hover:shadow-lg lg:p-10">
                      <div className="flex items-center gap-4 lg:hidden">
                        <div className="from-primary-600 to-accent-teal flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-lg font-bold text-white shadow-lg shadow-primary-600/25">
                          {step.n}
                        </div>
                        <h2 className="text-xl font-semibold text-foreground">{step.title}</h2>
                      </div>
                      <h2 className="hidden text-xl font-semibold text-foreground lg:block">
                        {step.title}
                      </h2>
                      <p className="mt-2 leading-relaxed text-muted-foreground">
                        {step.description}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                        {step.points.map((p) => (
                          <li
                            key={p}
                            className="inline-flex items-center gap-2 text-sm text-foreground"
                          >
                            <CheckIcon className="h-4 w-4 text-primary-600" />
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="rounded-2xl border border-border bg-card p-8 shadow-sm lg:p-12">
          <div className="flex justify-center">
            <Eyebrow>Estimasi Waktu</Eyebrow>
          </div>
          <h2 className="mt-4 text-center text-2xl font-semibold text-foreground">
            Berapa lama sistem bisa berjalan?
          </h2>
          <div className="mx-auto mt-10 grid max-w-2xl gap-6 sm:grid-cols-2">
            {timelineEstimates.map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center rounded-xl border border-border bg-background p-8 text-center"
              >
                <IconTile icon={item.icon} className="h-12 w-12" />
                <p className="mt-5 bg-gradient-to-br from-primary-600 to-primary-800 bg-clip-text text-3xl font-bold tracking-tight text-transparent">
                  {item.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground">{item.label}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection secondaryHref="/layanan" secondaryLabel="Lihat Layanan" />
    </div>
  );
}
