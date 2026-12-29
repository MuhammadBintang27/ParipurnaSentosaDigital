import type { Metadata } from "next";
import ProductPage from "@/components/site/ProductPage";
import { MockAntrean, MockPeriksa, MockStok, MockTagihan } from "@/components/site/mockups";

export const metadata: Metadata = {
  title: "Coreclinic: Software Manajemen Klinik",
  description:
    "Coreclinic dari Paripurna Sentosa Digital: pendaftaran pasien umum & BPJS, rekam medis elektronik, farmasi, kasir, klaim BPJS, dan integrasi SATUSEHAT untuk klinik pratama maupun utama.",
};

export default function KlinikPage() {
  return (
    <ProductPage
      name="Coreclinic"
      headline="Software klinik yang ringkas, cepat, dan patuh regulasi"
      tagline="Rapikan alur pelayanan klinik Anda, dari pendaftaran dan pemeriksaan hingga farmasi, kasir, dan klaim BPJS, dalam satu sistem yang mudah dipakai staf di lapangan."
      highlights={["Cocok untuk klinik pratama & utama", "Klaim BPJS", "Siap SATUSEHAT"]}
      screenshot="/images/produk/coreclinic.webp"
      featuresHeading="Fitur yang membuat pelayanan lebih cepat"
      features={[
        {
          title: "Rekam Medis Elektronik",
          visual: <MockPeriksa />,
          description:
            "Tanda vital, SOAP, diagnosa ICD-10, prosedur ICD-9, resep, dan tindak lanjut per poli, lengkap dengan odontogram untuk poli gigi.",
        },
        {
          title: "Pendaftaran & Antrean BPJS",
          visual: <MockAntrean />,
          description:
            "Daftarkan pasien umum dan BPJS dalam satu layar: cek kepesertaan, rujukan, surat kontrol, SEP, hingga kirim antrean ke BPJS.",
        },
        {
          title: "Kasir & Laporan",
          visual: <MockTagihan />,
          description:
            "Tagihan pasien, kas lain, dan laporan penjualan tercatat rapi dalam satu tempat.",
        },
        {
          title: "Farmasi & Penjualan Obat",
          visual: <MockStok />,
          description:
            "Resep masuk langsung dari poli, kartu stok, surat pesanan, penerimaan, stock opname, dan kasir penjualan apotek.",
        },
        {
          title: "Klaim BPJS",
          description:
            "Terhubung dengan layanan BPJS untuk verifikasi kepesertaan, penerbitan SEP, dan pengajuan klaim.",
        },
        {
          title: "Integrasi SATUSEHAT",
          description:
            "Data pelayanan klinik terkirim ke platform SATUSEHAT Kemenkes sesuai kewajiban regulasi.",
        },
      ]}
      modulesHeading="Dari pendaftaran sampai laporan, semuanya tersambung"
      moduleStages={[
        {
          stage: "Pendaftaran",
          modules: ["Halaman Publik Jadwal Dokter", "Pendaftaran Pasien Umum & BPJS", "SEP, Rujukan & Surat Kontrol"],
        },
        {
          stage: "Pemeriksaan",
          modules: ["Rekam Medis Elektronik (SOAP)", "Odontogram Poli Gigi"],
        },
        {
          stage: "Obat",
          modules: ["Farmasi & Stok Obat", "Penjualan Apotek (POS)"],
        },
        {
          stage: "Pembayaran",
          modules: ["Kasir & Billing", "Klaim BPJS"],
        },
        {
          stage: "Pelaporan",
          modules: ["Integrasi SATUSEHAT", "Laporan Penjualan"],
        },
      ]}
      baseModules={["Hak Akses Pengguna"]}
    />
  );
}
