import type { Metadata } from "next";
import type { ReactElement, SVGProps } from "react";
import Image from "next/image";
import { Eyebrow, IconTile, PageHeader } from "@/components/site/ui";
import {
  BadgeCheckIcon,
  DatabaseIcon,
  GaugeIcon,
  HeadsetIcon,
  LayersIcon,
  LockIcon,
  ScaleIcon,
  ShieldIcon,
} from "@/components/site/icons";

export const metadata: Metadata = {
  title: "Keamanan & Kepatuhan Data",
  description:
    "Bagaimana Paripurna Sentosa Digital melindungi data pasien: enkripsi, kontrol akses berbasis peran, jejak audit, cadangan berkala, dan kepatuhan regulasi.",
};

const measures = [
  {
    icon: ShieldIcon,
    title: "Enkripsi Data",
    description:
      "Data dienkripsi saat transit (TLS) dan saat disimpan, melindungi informasi pasien dari akses tidak sah.",
  },
  {
    icon: BadgeCheckIcon,
    title: "Kontrol Akses (RBAC)",
    description:
      "Hak akses berbasis peran memastikan setiap staf hanya melihat data yang relevan dengan tugasnya.",
  },
  {
    icon: LayersIcon,
    title: "Jejak Audit",
    description:
      "Setiap perubahan data tercatat lengkap dengan pengguna dan waktu, siap untuk keperluan audit.",
  },
  {
    icon: DatabaseIcon,
    title: "Cadangan Berkala",
    description:
      "Backup otomatis dan terjadwal dengan prosedur pemulihan untuk menjaga kelangsungan operasional.",
  },
  {
    icon: GaugeIcon,
    title: "Ketersediaan Tinggi",
    description:
      "Arsitektur andal dengan pemantauan berkelanjutan untuk menjaga sistem tetap tersedia 24 jam.",
  },
  {
    icon: HeadsetIcon,
    title: "Kepatuhan Regulasi",
    description:
      "Mengikuti standar Kemenkes dan kaidah perlindungan data pribadi (UU PDP) di Indonesia.",
  },
];

type ComplianceItem =
  | { label: string; logo: string }
  | { label: string; icon: (props: SVGProps<SVGSVGElement>) => ReactElement };

const complianceItems: ComplianceItem[] = [
  { label: "Standar Kemenkes", logo: "/images/integrations/kemenkes.png" },
  { label: "SATUSEHAT", logo: "/images/integrations/satusehat.png" },
  { label: "UU Pelindungan Data Pribadi", icon: ScaleIcon },
  { label: "Kaidah RME (Permenkes)", icon: DatabaseIcon },
  { label: "Enkripsi TLS", icon: LockIcon },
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
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {measures.map((m) => (
            <div
              key={m.title}
              className="rounded-2xl border border-border bg-card p-8 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary-300 hover:shadow-lg"
            >
              <IconTile icon={m.icon} className="h-11 w-11" />
              <h2 className="mt-5 text-lg font-semibold text-foreground">{m.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="rounded-2xl border border-border bg-card p-8 shadow-sm lg:p-12">
          <Eyebrow>Kepatuhan</Eyebrow>
          <h2 className="mt-4 text-2xl font-semibold text-foreground">
            Selaras dengan standar dan regulasi nasional
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {complianceItems.map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center gap-3 rounded-xl border border-border bg-background px-4 py-6 text-center transition-colors hover:border-primary-300"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-50 ring-1 ring-inset ring-primary-100">
                  {"logo" in item ? (
                    <Image
                      src={item.logo}
                      alt={item.label}
                      width={32}
                      height={32}
                      className="h-8 w-8 object-contain"
                    />
                  ) : (
                    <item.icon className="h-7 w-7 text-primary-600" />
                  )}
                </span>
                <p className="text-sm font-medium text-foreground">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
