import {
  AlertIcon,
  BadgeCheckIcon,
  CheckIcon,
  ClockIcon,
  DatabaseIcon,
  HospitalIcon,
  PulseIcon,
  RefreshIcon,
  SearchIcon,
  StethoscopeIcon,
  UserIcon,
} from "./icons";

/*
 * Mockup dashboard SIMRS untuk hero. Dibangun murni dari elemen + token warna
 * (bukan gambar) supaya tajam di layar retina dan ikut menyesuaikan tema.
 * Layout mengikuti alur monitoring IGD pada produk asli: bar aplikasi,
 * sidebar modul, kartu triase, filter, dan daftar pasien berjalan.
 */

const stats = [
  { label: "Total Pasien", value: "34", icon: UserIcon, iconClass: "text-primary-600" },
  { label: "Triase Merah", value: "3", icon: AlertIcon, iconClass: "text-danger" },
  { label: "Triase Kuning", value: "12", icon: ClockIcon, iconClass: "text-warning" },
  { label: "Triase Hijau", value: "19", icon: CheckIcon, iconClass: "text-success" },
];

const queue = [
  { name: "Ahmad Sudrajat", meta: "Nyeri dada akut", status: "Merah", tone: "danger" },
  { name: "Siti Rahayu", meta: "Demam tinggi", status: "Kuning", tone: "warning" },
  { name: "Budi Santoso", meta: "Luka ringan", status: "Hijau", tone: "success" },
];

const toneClass: Record<string, string> = {
  danger: "bg-danger/10 text-danger",
  warning: "bg-warning/10 text-warning",
  success: "bg-success/10 text-success",
};

export default function HeroDashboard() {
  return (
    <div className="relative">
      {/* Glow lembut di belakang panel — dwi-warna mengikuti brand gradient */}
      <div
        aria-hidden="true"
        className="from-primary-400/30 to-accent-teal/30 absolute -inset-6 rounded-[2rem] bg-gradient-to-br blur-3xl"
      />

      <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-primary-900/10">
        {/* Bar aplikasi */}
        <div className="flex items-center gap-2.5 border-b border-border bg-muted/60 px-4 py-3">
          <div className="from-primary-600 to-accent-teal flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-white shadow-sm">
            <HospitalIcon className="h-4 w-4" />
          </div>
          <span className="bg-accent-teal font-display truncate rounded-full px-2.5 py-1 text-[10px] font-semibold text-white">
            PointMedic SIMRS
          </span>
          <span className="ml-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <SearchIcon className="h-3.5 w-3.5" />
          </span>
          <span className="bg-success inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold text-white">
            <UserIcon className="h-3 w-3" />
            <span className="hidden sm:inline">Admin</span>
          </span>
        </div>

        <div className="grid grid-cols-[56px_1fr] sm:grid-cols-[64px_1fr]">
          {/* Sidebar */}
          <div className="flex flex-col items-center gap-4 border-r border-border bg-muted/40 py-5">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-primary-50 text-primary-700">
              <PulseIcon className="h-5 w-5" />
              <span className="bg-primary-600 ring-card absolute -right-1 -top-1 h-2 w-2 rounded-full ring-2" />
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground">
              <StethoscopeIcon className="h-5 w-5" />
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground">
              <DatabaseIcon className="h-5 w-5" />
            </div>
            <div className="mt-auto flex items-center gap-1">
              <span className="bg-success h-1.5 w-1.5 rounded-full" />
              <span className="hidden text-[9px] text-muted-foreground sm:inline">Online</span>
            </div>
          </div>

          {/* Konten */}
          <div className="space-y-3 p-4 sm:p-5">
            {/* Judul halaman */}
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="font-display text-xs font-semibold text-foreground">
                  Monitoring Pasien IGD
                </p>
                <p className="text-[10px] text-muted-foreground">Instalasi Gawat Darurat</p>
              </div>
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-border text-muted-foreground">
                <RefreshIcon className="h-3.5 w-3.5" />
              </span>
            </div>

            {/* Kartu triase */}
            <div className="grid grid-cols-4 gap-2">
              {stats.map((s) => (
                <div key={s.label} className="rounded-lg border border-border bg-background/60 p-2">
                  <s.icon className={`h-3.5 w-3.5 ${s.iconClass}`} />
                  <p className="font-display mt-1 text-sm font-bold tabular-nums text-foreground">
                    {s.value}
                  </p>
                  <p className="truncate text-[8px] font-medium uppercase tracking-wide text-muted-foreground">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Filter */}
            <div className="flex items-center gap-2 rounded-lg border border-border bg-background/60 px-3 py-2">
              <SearchIcon className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
              <span className="truncate text-[10px] text-muted-foreground">Nama / NOMR / Keluhan</span>
              <span className="ml-auto shrink-0 rounded-md bg-muted px-2 py-1 text-[9px] font-medium text-muted-foreground">
                Semua Triase
              </span>
            </div>

            {/* Daftar pasien IGD */}
            <div className="overflow-hidden rounded-lg border border-border">
              <div className="divide-y divide-border">
                {queue.map((q) => (
                  <div
                    key={q.name}
                    className="flex items-center justify-between gap-2 px-3 py-2 hover:bg-muted"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="from-primary-500 to-accent-teal flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-[9px] font-semibold text-white">
                        {q.name.charAt(0)}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-[11px] font-medium text-foreground">{q.name}</p>
                        <p className="truncate text-[9px] text-muted-foreground">{q.meta}</p>
                      </div>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ${toneClass[q.tone]}`}
                    >
                      {q.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Kartu badge mengambang — sinkron SATUSEHAT */}
      <div className="absolute -bottom-5 -left-4 hidden items-center gap-3 rounded-xl border border-border bg-card p-3 shadow-xl sm:flex">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-success/10 text-success">
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
            <path
              d="m5 12 4.5 4.5L19 7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <div>
          <p className="font-display text-xs font-semibold text-foreground">Tersinkron SATUSEHAT</p>
          <p className="text-[10px] text-muted-foreground">Real-time · 0 antre gagal</p>
        </div>
      </div>

      {/* Kartu badge mengambang — klaim BPJS otomatis */}
      <div className="from-primary-600 to-accent-teal absolute -right-4 -top-5 hidden items-center gap-3 rounded-xl bg-gradient-to-br p-3 text-white shadow-xl sm:flex">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15">
          <BadgeCheckIcon className="h-5 w-5" />
        </span>
        <div>
          <p className="font-display text-xs font-semibold">Klaim BPJS Otomatis</p>
          <p className="text-[10px] text-white/80">INA-CBG · Real-time</p>
        </div>
      </div>
    </div>
  );
}
