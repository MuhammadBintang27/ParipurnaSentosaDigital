import type { Metadata } from "next";
import ProductPage from "@/components/site/ProductPage";
import { MockBatch, MockKasir, MockLaba, MockRacikan } from "@/components/site/mockups";

export const metadata: Metadata = {
  title: "Corepotek: Software Manajemen Apotek",
  description:
    "Corepotek dari Paripurna Sentosa Digital: software apotek dengan kasir (POS), obat racikan, stok per batch & kadaluarsa (FEFO), surat pesanan, konsinyasi, dan laporan laba rugi.",
};

export default function ApotekPage() {
  return (
    <ProductPage
      name="Corepotek"
      headline="Kelola apotek dengan stok dan keuangan yang akurat"
      tagline="Dari surat pesanan, penerimaan barang, hingga shift kasir dan laba rugi, Corepotek membantu apotek Anda berjalan rapi dan minim kerugian."
      highlights={["Kartu stok real-time", "Kontrol kadaluarsa (FEFO)", "Laba rugi otomatis"]}
      screenshot="/images/produk/corepotek.webp"
      featuresHeading="Fitur untuk operasional apotek yang rapi"
      features={[
        {
          title: "Kasir (POS) & Shift",
          visual: <MockKasir />,
          description:
            "Scan barcode, buka-tutup shift, diskon per item dan per struk, promo, serta cetak struk ke printer thermal Bluetooth.",
        },
        {
          title: "Laporan Keuangan",
          visual: <MockLaba />,
          description:
            "Penjualan, buku kas, piutang, dan laba rugi tersaji otomatis, dengan dashboard omzet, margin, dan stok kritis.",
        },
        {
          title: "Obat Racikan",
          visual: <MockRacikan />,
          description:
            "Atur dosis per bungkus; jumlah bahan dihitung otomatis lengkap dengan jasa racik.",
        },
        {
          title: "Stok per Batch & Kadaluarsa",
          visual: <MockBatch />,
          description:
            "Kartu stok, stok minimum, lokasi rak, dan stock opname, dengan batch keluar mengikuti urutan kadaluarsa (FEFO).",
        },
        {
          title: "Surat Pesanan & Penerimaan",
          description:
            "SP umum, prekursor, psikotropika, dan narkotika dengan otorisasi apoteker, lanjut ke penerimaan dan hutang supplier.",
        },
        {
          title: "Konsinyasi",
          description:
            "Catat barang titipan PBF, settlement hasil penjualan, dan retur titipan yang belum terjual.",
        },
      ]}
      modulesHeading="Dari pesan barang sampai laba rugi, semuanya tersambung"
      moduleStages={[
        {
          stage: "Pesan",
          modules: ["Surat Pesanan & Otorisasi APJ"],
        },
        {
          stage: "Terima",
          modules: ["Penerimaan & Hutang Supplier", "Konsinyasi"],
        },
        {
          stage: "Simpan",
          modules: ["Kartu Stok & Stock Opname", "Batch & Kadaluarsa (FEFO)"],
        },
        {
          stage: "Jual",
          modules: ["Kasir (POS) & Shift", "Obat Racikan", "Pelanggan & Piutang"],
        },
        {
          stage: "Laporan",
          modules: ["Laporan Penjualan & Laba Rugi"],
        },
      ]}
      baseModules={["Master Obat & Barang", "Migrasi Data dari Excel", "Hak Akses Pengguna"]}
    />
  );
}
