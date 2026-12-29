import type { Metadata } from "next";
import { MockAkses, MockAudit } from "@/components/site/mockups";
import { Eyebrow, FeatureGrid, PageHeader } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Keamanan & Kepatuhan Data",
  description:
    "Bagaimana Paripurna Sentosa Digital melindungi data pasien: enkripsi, kontrol akses berbasis peran, jejak audit, cadangan berkala, dan kepatuhan regulasi.",
};

const measures = [
  {
    title: "Enkripsi Data",
    image: "/images/home/fitur-rme.jpg",
    description:
      "Data dienkripsi saat transit (TLS) dan saat disimpan, melindungi informasi pasien dari akses tidak sah.",
  },
  {
    title: "Kontrol Akses (RBAC)",
    visual: <MockAkses />,
    description:
      "Hak akses berbasis peran memastikan setiap staf hanya melihat data yang relevan dengan tugasnya.",
  },
  {
    title: "Jejak Audit",
    visual: <MockAudit />,
    description:
      "Setiap perubahan data tercatat lengkap dengan pengguna dan waktu, siap untuk keperluan audit.",
  },
  {
    title: "Cadangan Berkala",
    image: "/images/home/rs.webp",
    description:
      "Backup otomatis dan terjadwal dengan prosedur pemulihan untuk menjaga kelangsungan operasional.",
  },
  {
    title: "Ketersediaan Tinggi",
    description:
      "Arsitektur andal dengan pemantauan berkelanjutan untuk menjaga sistem tetap tersedia 24 jam.",
  },
  {
    title: "Kepatuhan Regulasi",
    description:
      "Mengikuti standar Kemenkes dan kaidah perlindungan data pribadi (UU PDP) di Indonesia.",
  },
];

const complianceItems = [
  "Standar Kemenkes",
  "SATUSEHAT",
  "UU Pelindungan Data Pribadi",
  "Kaidah RME (Permenkes)",
  "Enkripsi TLS",
];

export default function KeamananPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Keamanan & Kepatuhan"
        title="Data pasien adalah amanah, dan kami menjaganya sepenuh hati"
        description="Keamanan bukan fitur tambahan, melainkan fondasi. Sistem kami dirancang dengan lapisan perlindungan menyeluruh dan mengikuti regulasi yang berlaku."
      />

      <section className="mx-auto max-w-6xl px-6 py-20">
        <FeatureGrid items={measures} heading="h2" />
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="rounded-2xl border border-border bg-card p-8 shadow-sm lg:p-12">
          <Eyebrow>Kepatuhan</Eyebrow>
          <h2 className="mt-4 text-2xl font-semibold text-foreground">
            Selaras dengan standar dan regulasi nasional
          </h2>
          <ul className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {complianceItems.map((item) => (
              <li key={item} className="border-t border-border py-4 font-medium text-foreground">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
