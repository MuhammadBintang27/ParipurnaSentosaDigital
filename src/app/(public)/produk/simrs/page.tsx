import type { Metadata } from "next";
import ProductPage from "@/components/site/ProductPage";
import { MockRekamMedis, MockResep, MockSatusehat, MockTriase } from "@/components/site/mockups";

export const metadata: Metadata = {
  title: "PointMedic SIMRS: Sistem Informasi Manajemen Rumah Sakit",
  description:
    "PointMedic SIMRS dari Paripurna Sentosa Digital: rekam medis elektronik, rawat inap & jalan, farmasi, lab, radiologi, billing, klaim BPJS INA-CBG, dan integrasi SATUSEHAT.",
};

export default function SimrsPage() {
  return (
    <ProductPage
      name="PointMedic SIMRS"
      headline="Sistem Informasi Manajemen Rumah Sakit yang menyeluruh"
      tagline="Satu platform untuk seluruh operasional rumah sakit, dari pendaftaran pasien hingga klaim BPJS, terhubung penuh dengan SATUSEHAT."
      highlights={["Sesuai standar Kemenkes", "Klaim INA-CBG", "Terintegrasi SATUSEHAT & BPJS"]}
      screenshot="/images/produk/pointmedic-simrs.webp"
      featuresHeading="Semua fungsi rumah sakit dalam satu sistem"
      features={[
        {
          title: "Rekam Medis Elektronik",
          visual: <MockRekamMedis />,
          description:
            "CPPT, kajian awal, konsultasi dokter, dan riwayat pasien dalam satu RME, lengkap dengan pemantauan kelengkapan berkas.",
        },
        {
          title: "IGD, Rawat Jalan & Rawat Inap",
          visual: <MockTriase />,
          description:
            "Triase IGD, form khusus tiap poli (gigi, anak, obgyn, jantung, paru, jiwa), rawat inap, hingga kamar operasi.",
        },
        {
          title: "Farmasi & Persediaan",
          visual: <MockResep />,
          description:
            "Resep, permintaan dan transfer antar unit, retur, pemesanan, penerimaan, serta stock opname.",
        },
        {
          title: "Integrasi SATUSEHAT",
          visual: <MockSatusehat />,
          description:
            "Kirim data per batch, pantau status tiap resource per kunjungan, dan kirim ulang yang gagal.",
        },
        {
          title: "Laboratorium & Radiologi",
          description:
            "Order penunjang dari poli dan ruangan, sinkron hasil dari LIS, tanda tangan elektronik, dan pemetaan LOINC.",
        },
        {
          title: "Billing & Klaim BPJS",
          description:
            "Kasir terpusat, klaim INA-CBG dan alur iDRG, Apotek Online BPJS, serta pengelolaan klaim pending.",
        },
      ]}
      modulesHeading="Dari pasien datang sampai laporan, semuanya tersambung"
      moduleStages={[
        {
          stage: "Pasien datang",
          modules: ["Pendaftaran, SEP & Antrian", "IGD & Triase"],
        },
        {
          stage: "Pelayanan",
          modules: ["Poliklinik", "Rawat Inap", "Kamar Operasi (OK)", "Partograf & Odontogram"],
        },
        {
          stage: "Penunjang",
          modules: ["Laboratorium & Sinkron LIS", "Permintaan Radiologi", "Farmasi & Persediaan", "Gizi, Imunisasi & UTD"],
        },
        {
          stage: "Pembayaran",
          modules: ["Kasir & Billing", "Klaim BPJS (INA-CBG)"],
        },
        {
          stage: "Pelaporan",
          modules: ["Integrasi SATUSEHAT", "Dashboard Rujukan", "Laporan BOR & Kunjungan"],
        },
      ]}
      baseModules={["Rekam Medis Elektronik"]}
    />
  );
}
