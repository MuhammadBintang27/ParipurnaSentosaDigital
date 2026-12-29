/*
 * Data studi kasus (placeholder). Untuk sekarang disimpan statis agar mudah
 * diedit; bisa dipindah ke database/CMS di kemudian hari bila diperlukan.
 * Logo yang dipakai adalah logo klien nyata (lihat src/lib/clients.ts), tetapi
 * narasi, statistik, dan kutipan di bawah ini masih ilustratif — lihat catatan
 * di halaman studi kasus.
 */

export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  logo?: string;
  sector: "Rumah Sakit" | "Klinik" | "Apotek";
  summary: string;
  challenge: string;
  solution: string;
  results: { value: string; label: string }[];
  quote?: { text: string; author: string; role: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "rsud-nagan-raya-efisiensi-klaim-bpjs",
    title: "Mempercepat proses klaim BPJS di rumah sakit tipe C",
    client: "RSUD Nagan Raya",
    logo: "/images/clients/rsud-nagan-raya.png",
    sector: "Rumah Sakit",
    summary:
      "Dengan PointMedic SIMRS terintegrasi, proses grouping dan pengajuan klaim INA-CBG menjadi jauh lebih cepat dan minim koreksi.",
    challenge:
      "Proses klaim manual memakan waktu, sering terjadi berkas tidak lengkap, dan pelaporan SATUSEHAT dikerjakan terpisah.",
    solution:
      "Implementasi PointMedic SIMRS menyeluruh dengan modul billing, klaim INA-CBG, dan pengiriman SATUSEHAT otomatis dari satu basis data.",
    results: [
      { value: "-40%", label: "Waktu proses klaim" },
      { value: "99%", label: "Kelengkapan berkas" },
      { value: "Otomatis", label: "Pelaporan SATUSEHAT" },
    ],
    quote: {
      text: "Proses klaim yang dulu melelahkan kini jauh lebih ringkas, dan pelaporan berjalan otomatis.",
      author: "Tim Manajemen",
      role: "RSUD Nagan Raya",
    },
  },
  {
    slug: "klinik-permata-medika-antrian-online",
    title: "Memangkas waktu tunggu pasien di klinik pratama",
    client: "Klinik Utama Permata Medika",
    logo: "/images/clients/klinik-permata-medika.jpg",
    sector: "Klinik",
    summary:
      "Pendaftaran terpadu dan rekam medis elektronik membuat alur pelayanan lebih cepat dan teratur.",
    challenge:
      "Antrian menumpuk di loket dan pencarian rekam medis manual memperlambat pelayanan.",
    solution:
      "Penerapan Coreclinic dengan pendaftaran pasien umum & BPJS serta RME yang mudah ditelusuri.",
    results: [
      { value: "-50%", label: "Waktu tunggu di loket" },
      { value: "3x", label: "Lebih cepat cari rekam medis" },
      { value: "+30%", label: "Kepuasan pasien" },
    ],
  },
  {
    slug: "rs-harapan-sehat-kontrol-stok-farmasi",
    title: "Menekan obat kadaluarsa di instalasi farmasi rumah sakit",
    client: "RS Harapan Sehat Meulaboh",
    logo: "/images/clients/rs-harapan-sehat.png",
    sector: "Rumah Sakit",
    summary:
      "Kartu stok real-time dan kontrol FEFO pada modul farmasi menekan kerugian akibat obat kadaluarsa.",
    challenge:
      "Stok multi-depo tidak akurat dan banyak obat terbuang karena kadaluarsa tidak terpantau.",
    solution:
      "Implementasi modul Farmasi & Depo PointMedic SIMRS dengan kartu stok real-time, notifikasi restock, dan prioritas FEFO.",
    results: [
      { value: "-70%", label: "Obat terbuang" },
      { value: "Real-time", label: "Akurasi stok" },
      { value: "+20%", label: "Perputaran stok" },
    ],
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
