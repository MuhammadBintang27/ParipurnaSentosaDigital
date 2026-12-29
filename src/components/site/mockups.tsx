/*
 * Ilustrasi antarmuka untuk blok fitur. Digambar dari elemen biasa (bukan
 * tangkapan layar aplikasi) dan semua isinya contoh. Warnanya sengaja tetap
 * terang di kedua tema supaya terbaca seperti lembar kertas di atas blok.
 */

function Panel({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={`absolute rounded-2xl bg-white p-5 text-slate-900 shadow-xl ring-1 ring-black/5 ${className}`}>
      {children}
    </div>
  );
}

export function MockRekamMedis() {
  const notes = [
    ["08.10", "Kajian awal perawat"],
    ["09.25", "Diagnosa I10 oleh dokter"],
    ["09.40", "Resep masuk ke farmasi"],
    ["10.05", "Kontrol ulang dijadwalkan"],
  ];
  return (
    <>
      <Panel className="inset-x-7 top-2 h-80 sm:left-8 sm:right-auto sm:w-[25rem]">
        <p className="text-lg font-bold">Siti Rahmawati</p>
        <p className="text-sm text-slate-500">32 tahun, Poli Penyakit Dalam</p>
        <div className="mt-4 flex gap-7">
          {[["Tensi", "120/80"], ["Nadi", "82"], ["Suhu", "36,7"]].map(([label, value]) => (
            <div key={label}>
              <p className="text-xs text-slate-500">{label}</p>
              <p className="text-xl font-bold tabular-nums">{value}</p>
            </div>
          ))}
        </div>
        <svg viewBox="0 0 360 110" className="mt-4 w-full" fill="none">
          {[20, 55, 90].map((y) => (
            <path key={y} d={`M0 ${y}H360`} stroke="#e2e8f0" />
          ))}
          <path d="M0 62C40 58 50 30 90 34S150 66 190 52 250 18 290 26 340 40 360 32V110H0Z" fill="#2563eb" opacity=".1" />
          <path d="M0 62C40 58 50 30 90 34S150 66 190 52 250 18 290 26 340 40 360 32" stroke="#2563eb" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M0 88C50 84 70 72 110 78S180 92 220 80 300 66 360 74" stroke="#14b8a6" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      </Panel>
      <Panel className="right-8 top-14 hidden h-72 w-64 sm:block">
        <p className="font-bold">Riwayat hari ini</p>
        <ol className="mt-3 border-l-2 border-primary-200">
          {notes.map(([time, text]) => (
            <li key={time} className="pb-3 pl-4">
              <p className="text-xs font-semibold tabular-nums text-blue-700">{time}</p>
              <p className="text-sm leading-snug">{text}</p>
            </li>
          ))}
        </ol>
      </Panel>
    </>
  );
}

export function MockTriase() {
  const levels = [
    ["Merah", "3", "w-[38%] bg-red-600"],
    ["Kuning", "12", "w-[68%] bg-amber-600"],
    ["Hijau", "19", "w-[92%] bg-green-700"],
  ];
  return (
    <div className="absolute inset-x-0 top-1 space-y-3">
      {levels.map(([label, count, look]) => (
        <div key={label} className={`flex h-[4.5rem] items-center justify-between rounded-r-2xl pl-7 pr-5 text-white sm:pl-8 ${look}`}>
          <span className="font-semibold">{label}</span>
          <span className="text-3xl font-bold tabular-nums">{count}</span>
        </div>
      ))}
    </div>
  );
}

export function MockSatusehat() {
  const rows = [
    ["Kunjungan", 100],
    ["Diagnosa", 96],
    ["Tanda vital", 92],
    ["Resep obat", 88],
  ] as const;
  return (
    <>
      <Panel className="inset-x-7 top-2 h-80 sm:left-8 sm:right-auto sm:w-[27rem]">
        <p className="text-lg font-bold">Pengiriman hari ini</p>
        <div className="mt-4 space-y-4">
          {rows.map(([label, percent]) => (
            <div key={label}>
              <div className="flex justify-between text-sm">
                <span className="font-medium">{label}</span>
                <span className="font-semibold tabular-nums text-teal-700">{percent}%</span>
              </div>
              <div className="mt-1.5 h-2.5 rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-teal-500" style={{ width: `${percent}%` }} />
              </div>
            </div>
          ))}
        </div>
      </Panel>
      <Panel className="right-8 top-16 hidden w-48 text-center sm:block">
        <svg viewBox="0 0 120 120" className="mx-auto w-32">
          <circle cx="60" cy="60" r="48" fill="none" stroke="#e2e8f0" strokeWidth="13" />
          <circle cx="60" cy="60" r="48" fill="none" stroke="#14b8a6" strokeWidth="13" strokeLinecap="round" pathLength="100" strokeDasharray="94 100" transform="rotate(-90 60 60)" />
          <text x="60" y="69" textAnchor="middle" fontSize="26" fontWeight="700" fill="#0f172a">94%</text>
        </svg>
        <p className="mt-2 text-sm font-semibold">Terkirim ke SATUSEHAT</p>
      </Panel>
    </>
  );
}

export function MockPeriksa() {
  const soap = [
    ["S", "Pusing sejak dua hari, sulit tidur"],
    ["O", "Tensi 150/90, nadi 82, suhu 36,7"],
    ["A", "I10, hipertensi primer"],
    ["P", "Amlodipine 10 mg, kontrol 7 hari"],
  ];
  return (
    <>
      <Panel className="inset-x-7 top-2 h-80 sm:left-8 sm:right-auto sm:w-[27rem]">
        <div className="divide-y divide-slate-200">
          {soap.map(([letter, text]) => (
            <div key={letter} className="flex items-center gap-5 py-3 first:pt-0">
              <span className="w-7 text-3xl font-bold text-teal-700">{letter}</span>
              <span className="text-[15px] font-medium">{text}</span>
            </div>
          ))}
        </div>
      </Panel>
      <Panel className="right-8 top-24 hidden w-56 rotate-3 sm:block">
        <p className="font-serif text-3xl italic text-teal-700">R/</p>
        <p className="mt-2 font-semibold">Amlodipine 10 mg</p>
        <p className="text-sm text-slate-500">1 x 1 tablet, pagi</p>
        <p className="mt-3 border-t border-dashed border-slate-300 pt-3 text-sm font-medium text-teal-700">Diterima farmasi</p>
      </Panel>
    </>
  );
}

export function MockAntrean() {
  return (
    <>
      <Panel className="inset-x-7 top-2 text-center sm:inset-x-8">
        <p className="text-sm font-medium text-slate-500">Sedang dilayani</p>
        <p className="mt-1 text-6xl font-bold tracking-tight tabular-nums text-teal-700">A-012</p>
        <p className="mt-2 font-semibold">Poli Umum</p>
        <div className="mt-4 border-t-2 border-dashed border-slate-200 pt-4 text-sm">
          <p className="text-slate-500">Berikutnya</p>
          <p className="mt-1 flex justify-center gap-4 text-lg font-bold tabular-nums">
            <span>A-013</span>
            <span className="text-slate-500">A-014</span>
          </p>
        </div>
      </Panel>
    </>
  );
}

export function MockStok() {
  const items = [
    ["Amoxicillin 500 mg", "860", "w-[86%] bg-teal-500"],
    ["Paracetamol 500 mg", "640", "w-[64%] bg-teal-500"],
    ["Amlodipine 10 mg", "410", "w-[41%] bg-teal-500"],
    ["Cetirizine 10 mg", "95", "w-[10%] bg-red-600"],
  ];
  return (
    <>
      <Panel className="inset-x-7 top-2 h-80 sm:left-8 sm:right-auto sm:w-[27rem]">
        <div className="space-y-4">
          {items.map(([name, qty, look]) => (
            <div key={name}>
              <div className="flex justify-between text-sm">
                <span className="font-medium">{name}</span>
                <span className="font-bold tabular-nums">{qty}</span>
              </div>
              <div className="mt-1.5 h-4 rounded bg-slate-100">
                <div className={`h-full rounded ${look}`} />
              </div>
            </div>
          ))}
        </div>
      </Panel>
      <Panel className="right-8 top-28 hidden w-56 sm:block">
        <p className="text-sm font-semibold text-red-700">Di bawah stok minimum</p>
        <p className="mt-1 text-lg font-bold">Cetirizine 10 mg</p>
        <p className="mt-3 rounded-lg bg-teal-700 py-2 text-center text-sm font-semibold text-white">Buat surat pesanan</p>
      </Panel>
    </>
  );
}

export function MockKasir() {
  const shelf = [
    ["Paracetamol", "5.000"],
    ["Vitamin C", "12.000"],
    ["Amoxicillin", "8.500"],
    ["Antasida", "7.000"],
    ["Cetirizine", "6.000"],
    ["Oralit", "3.000"],
  ];
  const receipt = [
    ["2 Paracetamol", "10.000"],
    ["1 Vitamin C", "12.000"],
    ["1 Amoxicillin", "8.500"],
  ];
  return (
    <>
      <div className="absolute left-8 top-4 hidden w-[24rem] grid-cols-3 gap-3 sm:grid">
        {shelf.map(([name, price], i) => (
          <div key={name} className={`rounded-xl p-4 ${i < 3 ? "bg-white text-slate-900 shadow-lg" : "bg-white/75 text-slate-700"}`}>
            <p className="text-sm font-semibold">{name}</p>
            <p className="mt-7 font-bold tabular-nums">{price}</p>
          </div>
        ))}
      </div>
      <Panel className="left-7 right-7 top-2 h-80 rounded-b-none sm:left-auto sm:right-8 sm:w-64">
        <p className="text-center font-bold">Struk penjualan</p>
        <div className="mt-3 space-y-2 border-y border-dashed border-slate-300 py-3 text-sm">
          {receipt.map(([name, price]) => (
            <p key={name} className="flex justify-between">
              <span>{name}</span>
              <span className="tabular-nums">{price}</span>
            </p>
          ))}
        </div>
        <p className="mt-3 flex items-baseline justify-between">
          <span className="font-semibold">Total</span>
          <span className="text-2xl font-bold tabular-nums text-blue-700">30.500</span>
        </p>
        <p className="mt-4 rounded-lg bg-blue-700 py-2.5 text-center text-sm font-semibold text-white">Bayar</p>
      </Panel>
    </>
  );
}

export function MockLaba() {
  const bars = ["h-[38%]", "h-[52%]", "h-[46%]", "h-[64%]", "h-[78%]", "h-full"];
  return (
    <Panel className="inset-x-7 bottom-0 top-2 flex flex-col rounded-b-none pb-0 sm:inset-x-8">
      <p className="text-sm font-medium text-slate-500">Laba bersih bulan ini</p>
      <p className="mt-1 text-3xl font-bold tabular-nums">Rp 48,2 jt</p>
      <div className="mt-5 flex min-h-0 flex-1 items-end gap-2.5">
        {bars.map((height, i) => (
          <div key={height} className={`flex-1 rounded-t-lg ${height} ${i === 5 ? "bg-blue-700" : "bg-blue-200"}`} />
        ))}
      </div>
    </Panel>
  );
}

export function MockBatch() {
  const batches = [
    ["Batch A1", "Maret 2027", "120 strip", "left-7 top-2 sm:left-8"],
    ["Batch B4", "Agustus 2027", "300 strip", "left-14 top-[7.25rem] sm:left-[15.5rem] sm:top-14"],
    ["Batch C2", "Januari 2028", "450 strip", "left-20 top-[14rem] sm:left-[29rem] sm:top-[6.5rem]"],
  ];
  return (
    <>
      {batches.map(([name, expiry, qty, place], i) => (
        <Panel key={name} className={`w-56 sm:w-52 ${place}`}>
          <p className="flex items-center justify-between font-bold">
            {name}
            {i === 0 ? (
              <span className="rounded-md bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-900">Keluar dulu</span>
            ) : null}
          </p>
          <p className="mt-3 text-xs text-slate-500">Kadaluarsa</p>
          <p className="font-semibold">{expiry}</p>
          <p className="mt-2 text-sm tabular-nums text-slate-600">{qty}</p>
        </Panel>
      ))}
    </>
  );
}

export function MockAkses() {
  const roles = [
    ["Dokter", "Rekam medis", true],
    ["Farmasi", "Resep dan stok", true],
    ["Kasir", "Rekam medis", false],
  ] as const;
  return (
    <Panel className="inset-x-7 top-2 h-80 sm:inset-x-8">
      <p className="font-bold">Hak akses</p>
      <div className="mt-2 divide-y divide-slate-200">
        {roles.map(([role, area, allowed]) => (
          <div key={role} className="flex items-center justify-between py-3">
            <div>
              <p className="text-sm font-semibold">{role}</p>
              <p className="text-xs text-slate-500">{area}</p>
            </div>
            <span className={`flex h-6 w-11 rounded-full p-0.5 ${allowed ? "justify-end bg-teal-600" : "bg-slate-300"}`}>
              <span className="h-5 w-5 rounded-full bg-white shadow" />
            </span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

export function MockAudit() {
  const logs = [
    ["09.41", "Resep diubah", "dr. Rani"],
    ["09.32", "Diagnosa ditambah", "dr. Rani"],
    ["09.10", "Tanda vital diisi", "Perawat Dewi"],
  ];
  return (
    <Panel className="inset-x-7 top-2 h-80 sm:inset-x-8">
      <ol className="border-l-2 border-blue-200">
        {logs.map(([time, action, user]) => (
          <li key={time} className="pb-4 pl-4">
            <p className="text-xs font-semibold tabular-nums text-blue-700">{time}</p>
            <p className="font-semibold leading-snug">{action}</p>
            <p className="text-sm text-slate-500">{user}</p>
          </li>
        ))}
      </ol>
    </Panel>
  );
}

export function MockMigrasi() {
  return (
    <>
      <Panel className="left-7 right-16 top-3 h-40 -rotate-3 bg-slate-50 sm:left-8">
        <p className="text-sm font-semibold text-slate-500">Data lama.xlsx</p>
        <div className="mt-3 grid grid-cols-3 gap-1">
          {Array.from({ length: 9 }, (_, i) => (
            <span key={i} className="h-4 rounded-sm bg-slate-200" />
          ))}
        </div>
      </Panel>
      <Panel className="left-12 right-7 top-28 sm:right-8">
        <p className="text-sm font-semibold text-teal-700">Sudah pindah</p>
        <p className="mt-1 text-3xl font-bold tabular-nums">12.480</p>
        <p className="text-sm text-slate-500">pasien, 0 data ganda</p>
      </Panel>
    </>
  );
}

export function MockPelatihan() {
  const sessions = [
    ["Sen", "Pendaftaran", "bg-blue-100 text-blue-900"],
    ["Sel", "Perawat", "bg-teal-100 text-teal-900"],
    ["Rab", "Dokter", "bg-amber-100 text-amber-900"],
    ["Kam", "Farmasi, kasir", "bg-blue-100 text-blue-900"],
  ];
  return (
    <Panel className="inset-x-7 top-2 h-80 sm:inset-x-8">
      <p className="font-bold">Jadwal pelatihan</p>
      <div className="mt-3 space-y-2">
        {sessions.map(([day, role, look]) => (
          <div key={day} className="flex items-center gap-3 text-sm">
            <span className="w-8 font-medium text-slate-500">{day}</span>
            <span className={`flex-1 rounded-lg px-3 py-2 font-semibold ${look}`}>{role}</span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

export function MockBpjs() {
  return (
    <>
      <div className="absolute inset-x-7 top-2 rounded-2xl bg-green-700 p-5 text-white shadow-xl sm:inset-x-8">
        <p className="text-sm text-white/85">Kepesertaan</p>
        <p className="text-3xl font-bold">Aktif</p>
        <p className="mt-5 font-semibold tabular-nums tracking-wider">0001 •••• •••• 4</p>
        <p className="text-sm text-white/85">Kelas 2</p>
      </div>
      <Panel className="inset-x-12 top-44 py-4 text-center">
        <p className="text-sm text-slate-500">SEP</p>
        <p className="font-bold text-green-700">Berhasil terbit</p>
      </Panel>
    </>
  );
}

export function MockLab() {
  const results = [
    ["Hemoglobin", "13,2", "left-[52%] bg-teal-600"],
    ["Gula darah", "96", "left-[44%] bg-teal-600"],
    ["Kolesterol", "231", "left-[88%] bg-red-600"],
  ];
  return (
    <Panel className="inset-x-7 top-2 h-80 sm:inset-x-8">
      <p className="font-bold">Hasil laboratorium</p>
      <div className="mt-4 space-y-5">
        {results.map(([name, value, marker]) => (
          <div key={name}>
            <p className="flex justify-between text-sm">
              <span className="font-medium">{name}</span>
              <span className="font-bold tabular-nums">{value}</span>
            </p>
            <div className="relative mt-2 h-2 rounded-full bg-slate-100">
              <span className="absolute inset-y-0 left-1/4 right-1/4 rounded-full bg-teal-200" />
              <span className={`absolute -top-1 h-4 w-1.5 rounded-full ${marker}`} />
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

export function MockJamSibuk() {
  const hours = [
    ["07", "h-[30%]"],
    ["08", "h-[72%]"],
    ["09", "h-full"],
    ["10", "h-[86%]"],
    ["11", "h-[58%]"],
    ["12", "h-[34%]"],
  ];
  return (
    <Panel className="inset-x-7 top-2 h-[15.5rem] sm:inset-x-8">
      <p className="text-sm font-medium text-slate-500">Pasien per jam</p>
      <div className="mt-4 flex h-32 items-end gap-2.5">
        {hours.map(([hour, height]) => (
          <div key={hour} className={`flex-1 rounded-t-md ${height} ${hour === "09" ? "bg-teal-600" : "bg-teal-200"}`} />
        ))}
      </div>
      <div className="mt-2 flex gap-2.5 text-center text-xs tabular-nums text-slate-500">
        {hours.map(([hour]) => (
          <span key={hour} className="flex-1">{hour}</span>
        ))}
      </div>
    </Panel>
  );
}

export function MockResep() {
  const queue = [
    ["Siti Rahmawati", "Diserahkan", "bg-teal-100 text-teal-900"],
    ["Ahmad Fauzi", "Disiapkan", "bg-amber-100 text-amber-900"],
    ["Maya Sari", "Baru masuk", "bg-blue-100 text-blue-900"],
  ];
  return (
    <Panel className="inset-x-7 top-2 h-80 sm:inset-x-8">
      <p className="font-bold">Resep masuk</p>
      <div className="mt-2 divide-y divide-slate-200">
        {queue.map(([name, status, look]) => (
          <div key={name} className="py-3">
            <p className="text-sm font-semibold">{name}</p>
            <span className={`mt-1 inline-block rounded-md px-2 py-0.5 text-xs font-semibold ${look}`}>{status}</span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

export function MockTagihan() {
  const lines = [
    ["Konsultasi", "50.000"],
    ["Tindakan", "75.000"],
    ["Obat", "32.000"],
  ];
  return (
    <Panel className="inset-x-7 top-2 h-80 sm:inset-x-8">
      <p className="font-bold">Tagihan pasien</p>
      <div className="mt-3 space-y-2 border-b border-dashed border-slate-300 pb-3 text-sm">
        {lines.map(([name, price]) => (
          <p key={name} className="flex justify-between">
            <span>{name}</span>
            <span className="tabular-nums">{price}</span>
          </p>
        ))}
      </div>
      <p className="mt-3 text-right text-2xl font-bold tabular-nums">157.000</p>
      <p className="mt-2 inline-block -rotate-6 rounded-md border-2 border-teal-700 px-3 py-1 font-bold text-teal-700">LUNAS</p>
    </Panel>
  );
}

export function MockRacikan() {
  const ingredients = [
    ["Paracetamol", "125 mg", "2,5 tablet"],
    ["CTM", "1 mg", "2,5 tablet"],
  ];
  return (
    <Panel className="inset-x-7 top-2 h-80 sm:inset-x-8">
      <p className="text-4xl font-bold tabular-nums text-blue-700">10</p>
      <p className="text-sm font-medium text-slate-500">bungkus puyer</p>
      <div className="mt-4 divide-y divide-slate-200 border-t border-slate-200">
        {ingredients.map(([name, dose, need]) => (
          <div key={name} className="flex items-center justify-between py-3">
            <div>
              <p className="text-sm font-semibold">{name}</p>
              <p className="text-xs text-slate-500">{dose} per bungkus</p>
            </div>
            <span className="text-sm font-bold tabular-nums">{need}</span>
          </div>
        ))}
      </div>
    </Panel>
  );
}
