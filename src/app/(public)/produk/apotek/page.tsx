import type { Metadata } from "next";
import ProductPage from "@/components/site/ProductPage";
import {
  BadgeCheckIcon,
  DatabaseIcon,
  GaugeIcon,
  LayersIcon,
  PillIcon,
  ShieldIcon,
} from "@/components/site/icons";

export const metadata: Metadata = {
  title: "SIM Apotek: Software Manajemen Apotek",
  description:
    "SIM Apotek Paripurna Sentosa Digital: manajemen stok obat, kasir (POS), resep, kontrol kadaluarsa FEFO, pembelian supplier, dan laporan keuangan yang akurat.",
};

export default function ApotekPage() {
  return (
    <ProductPage
      name="SIM Apotek"
      headline="Kelola apotek dengan stok dan keuangan yang akurat"
      tagline="Dari kartu stok real-time hingga kontrol kadaluarsa, SIM Apotek membantu apotek Anda berjalan efisien dan minim kerugian."
      highlights={["Kartu stok real-time", "Kontrol kadaluarsa (FEFO)", "Laporan keuangan akurat"]}
      screenshot="/images/home/apotek.webp"
      screenshotWidth={1423}
      screenshotHeight={711}
      featuresHeading="Fitur untuk operasional apotek yang rapi"
      features={[
        {
          icon: DatabaseIcon,
          title: "Manajemen Stok",
          description:
            "Kartu stok real-time hingga tingkat batch, dengan stok minimum dan notifikasi restock.",
        },
        {
          icon: GaugeIcon,
          title: "Kasir (POS)",
          description:
            "Transaksi cepat dengan barcode, multi-pembayaran, dan cetak struk otomatis.",
        },
        {
          icon: PillIcon,
          title: "Resep & Racikan",
          description:
            "Layani resep dokter dan obat racikan dengan perhitungan komponen yang akurat.",
        },
        {
          icon: ShieldIcon,
          title: "Kontrol Kadaluarsa (FEFO)",
          description:
            "Prioritas keluar berdasarkan tanggal kadaluarsa untuk menekan obat terbuang.",
        },
        {
          icon: LayersIcon,
          title: "Pembelian & Supplier",
          description:
            "Purchase order, penerimaan barang, dan rekap hutang supplier dalam satu alur.",
        },
        {
          icon: BadgeCheckIcon,
          title: "Laporan Keuangan",
          description:
            "Laba rugi, penjualan, dan pergerakan stok tersaji otomatis dan siap diaudit.",
        },
      ]}
      modulesHeading="Modul yang tersedia"
      modules={[
        "Master Obat & Barang",
        "Kartu Stok Real-time",
        "Kasir (POS)",
        "Pelayanan Resep & Racikan",
        "Kontrol Kadaluarsa (FEFO)",
        "Pembelian & Supplier",
        "Retur Pembelian & Penjualan",
        "Laporan Penjualan & Keuangan",
        "Multi-Outlet",
      ]}
    />
  );
}
