import type { Metadata } from "next";
import ProductPage from "@/components/site/ProductPage";
import {
  BadgeCheckIcon,
  GaugeIcon,
  HeadsetIcon,
  HospitalIcon,
  LayersIcon,
  StethoscopeIcon,
} from "@/components/site/icons";

export const metadata: Metadata = {
  title: "PointMedic Klinik: Software Manajemen Klinik",
  description:
    "PointMedic Klinik dari Paripurna Sentosa Digital: antrian & pendaftaran online, rekam medis elektronik, kasir, klaim BPJS, dan laporan untuk klinik pratama maupun utama.",
};

export default function KlinikPage() {
  return (
    <ProductPage
      name="PointMedic Klinik"
      headline="Software klinik yang ringkas, cepat, dan patuh regulasi"
      tagline="Rapikan alur pelayanan klinik Anda, dari antrian online hingga klaim BPJS, dalam satu sistem yang mudah dipakai staf di lapangan."
      highlights={["Cocok untuk klinik pratama & utama", "Klaim BPJS", "Siap SATUSEHAT"]}
      screenshot="/images/home/klinik.webp"
      screenshotWidth={1459}
      screenshotHeight={729}
      featuresHeading="Fitur yang membuat pelayanan lebih cepat"
      features={[
        {
          icon: GaugeIcon,
          title: "Antrian & Pendaftaran Online",
          description:
            "Pasien mendaftar dari rumah, antrian tertata rapi, dan waktu tunggu di loket berkurang.",
        },
        {
          icon: StethoscopeIcon,
          title: "Rekam Medis Elektronik",
          description:
            "Riwayat pasien, diagnosis (ICD-10), dan resep tercatat rapi dan mudah ditelusuri.",
        },
        {
          icon: BadgeCheckIcon,
          title: "Kasir & Billing",
          description:
            "Transaksi cepat dengan tarif fleksibel, diskon, dan cetak struk atau kuitansi.",
        },
        {
          icon: HospitalIcon,
          title: "Klaim BPJS",
          description:
            "Terhubung dengan layanan BPJS untuk verifikasi kepesertaan dan pengajuan klaim.",
        },
        {
          icon: LayersIcon,
          title: "Multi-Cabang",
          description:
            "Kelola beberapa cabang klinik dalam satu dashboard dengan laporan terpusat.",
        },
        {
          icon: HeadsetIcon,
          title: "Dukungan & Pelatihan",
          description:
            "Tim kami mendampingi implementasi dan melatih staf hingga sistem siap dipakai.",
        },
      ]}
      modulesHeading="Modul yang tersedia"
      modules={[
        "Pendaftaran & Antrian Online",
        "Rekam Medis Elektronik",
        "Poliklinik & Tindakan",
        "Farmasi & Stok Obat",
        "Kasir & Billing",
        "Klaim BPJS",
        "Laporan Kunjungan",
        "Manajemen Multi-Cabang",
        "Integrasi SATUSEHAT",
      ]}
    />
  );
}
