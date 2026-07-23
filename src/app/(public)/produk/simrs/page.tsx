import type { Metadata } from "next";
import ProductPage from "@/components/site/ProductPage";
import {
  BadgeCheckIcon,
  DatabaseIcon,
  HospitalIcon,
  LayersIcon,
  PillIcon,
  PlugIcon,
} from "@/components/site/icons";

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
      screenshot="/images/home/rs.webp"
      screenshotWidth={1614}
      screenshotHeight={668}
      featuresHeading="Semua fungsi rumah sakit dalam satu sistem"
      features={[
        {
          icon: HospitalIcon,
          title: "Rekam Medis Elektronik",
          description:
            "RME lengkap sesuai kaidah klinis, terenkripsi, dengan jejak audit setiap perubahan data pasien.",
        },
        {
          icon: LayersIcon,
          title: "Rawat Inap & Rawat Jalan",
          description:
            "Manajemen bed, poliklinik, IGD, hingga tindakan medis dalam alur kerja yang terintegrasi.",
        },
        {
          icon: PillIcon,
          title: "Farmasi & Depo",
          description:
            "Resep elektronik, stok multi-depo, dan kontrol obat yang akurat hingga tingkat batch.",
        },
        {
          icon: DatabaseIcon,
          title: "Laboratorium & Radiologi",
          description:
            "Order penunjang, integrasi LIS/PACS, dan hasil pemeriksaan yang langsung masuk ke RME.",
        },
        {
          icon: BadgeCheckIcon,
          title: "Billing & Klaim BPJS",
          description:
            "Kasir terpusat, tarif fleksibel, serta grouping dan pengajuan klaim INA-CBG yang efisien.",
        },
        {
          icon: PlugIcon,
          title: "Integrasi SATUSEHAT",
          description:
            "Pengiriman resource FHIR otomatis dengan antrean, retry, dan pemantauan status real-time.",
        },
      ]}
      modulesHeading="Modul yang tersedia"
      modules={[
        "Pendaftaran & Antrian",
        "Rekam Medis Elektronik",
        "IGD & Rawat Jalan",
        "Rawat Inap & Manajemen Bed",
        "Kamar Operasi (OK)",
        "Farmasi & Gudang Obat",
        "Laboratorium (LIS)",
        "Radiologi (PACS)",
        "Kasir & Billing",
        "Klaim BPJS (INA-CBG)",
        "Keuangan & Akuntansi",
        "Manajemen SDM & Jadwal",
        "Laporan Manajemen",
        "Integrasi SATUSEHAT",
      ]}
    />
  );
}
