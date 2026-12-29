import Image from "next/image";

/*
 * Peta aliran data: modul di kiri, sistem PSD di tengah, layanan luar di kanan.
 * Tiap baris kolom berbagi tinggi yang sama rata sehingga titik temu garis SVG
 * bisa dihitung dari jumlah item saja.
 */

const modules = ["Pendaftaran", "Rekam medis", "Farmasi", "Kasir & klaim"];

const targets = [
  {
    name: "SATUSEHAT",
    owner: "Kementerian Kesehatan",
    logo: "/images/integrations/satusehat.png",
    data: ["Kunjungan", "Diagnosa", "Tanda vital", "Resep"],
  },
  {
    name: "BPJS Kesehatan",
    owner: "VClaim & Antrean Online",
    logo: "/images/integrations/bpjs-kesehatan-putih.webp",
    data: ["Kepesertaan", "SEP", "Antrean", "Klaim"],
  },
  {
    name: "Laboratorium",
    owner: "Sistem LIS rumah sakit",
    data: ["Hasil pemeriksaan"],
    incoming: true,
  },
];

const center = (i: number, count: number) => ((i + 0.5) / count) * 100;

function Lines({ paths }: { paths: string[] }) {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" className="hidden h-full w-full lg:block">
      {paths.map((d) => (
        <g key={d}>
          <path d={d} stroke="#ffffff" strokeOpacity="0.3" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          <path
            d={d}
            stroke="#99f6e4"
            strokeWidth="4"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="animate-data-flow"
          />
        </g>
      ))}
    </svg>
  );
}

function MobileLine() {
  return <span className="mx-auto block h-9 w-0.5 bg-white/50 lg:hidden" />;
}

export default function IntegrationMap() {
  return (
    <div className="lg:grid lg:h-[27rem] lg:grid-cols-[11rem_1fr_12rem_1fr_25rem]">
      <ul className="grid grid-cols-2 gap-3 lg:flex lg:flex-col lg:gap-0">
        {modules.map((m) => (
          <li key={m} className="lg:flex lg:flex-1 lg:items-center">
            <span className="block w-full rounded-xl border border-white/30 bg-white/15 px-4 py-3.5 text-center font-semibold text-white">
              {m}
            </span>
          </li>
        ))}
      </ul>

      <div aria-hidden="true">
        <Lines paths={modules.map((_, i) => `M0 ${center(i, modules.length)}C55 ${center(i, modules.length)} 45 50 100 50`)} />
        <MobileLine />
      </div>

      <div className="flex items-center justify-center">
        <div className="w-full max-w-56 rounded-3xl bg-white px-6 py-8 text-center shadow-2xl shadow-primary-950/40 ring-8 ring-white/15">
          <Image src="/images/logo.png" alt="Paripurna Sentosa Digital" width={707} height={353} className="mx-auto h-auto w-32" />
          <p className="mt-4 text-sm font-semibold leading-snug text-slate-700">Dicatat sekali di sini</p>
        </div>
      </div>

      <div aria-hidden="true">
        <Lines
          paths={targets.map((t, i) => {
            const y = center(i, targets.length);
            // Titik bergerak searah path: data masuk digambar dari kanan ke kiri.
            return t.incoming ? `M100 ${y}C45 ${y} 55 50 0 50` : `M0 50C55 50 45 ${y} 100 ${y}`;
          })}
        />
        <MobileLine />
      </div>

      <ul className="space-y-4 lg:flex lg:flex-col lg:space-y-0">
        {targets.map((t) => (
          <li key={t.name} className="lg:flex lg:flex-1 lg:items-center">
            <div className="flex w-full items-center gap-5 rounded-2xl bg-white p-4 text-slate-900 shadow-xl shadow-primary-950/20">
              <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-slate-50">
                {t.logo ? (
                  <Image src={t.logo} alt="" width={128} height={128} className="h-16 w-16 object-contain mix-blend-multiply" />
                ) : (
                  <span className="text-2xl font-bold text-primary-700">LIS</span>
                )}
              </span>
              <div className="min-w-0">
                <h3 className="text-lg font-bold leading-tight">{t.name}</h3>
                <p className="text-sm text-slate-600">{t.owner}</p>
                <p className="mt-1.5 text-sm font-medium text-teal-700">{t.data.join(", ")}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
