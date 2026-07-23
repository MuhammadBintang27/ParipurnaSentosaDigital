import type { Metadata } from "next";
import Image from "next/image";
import { Eyebrow, IconTile, PageHeader } from "@/components/site/ui";
import { HeadsetIcon, HospitalIcon } from "@/components/site/icons";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Kontak: Minta Demo & Konsultasi",
  description:
    "Hubungi Paripurna Sentosa Digital untuk demo gratis atau konsultasi kebutuhan PointMedic SIMRS, PointMedic Klinik, dan SIM Apotek. Tim kami siap membantu.",
};

const contactInfo = [
  { icon: HeadsetIcon, label: "Telepon / WhatsApp", value: "+62 812-1529-4399" },
  { icon: HospitalIcon, label: "Kantor", value: "Aceh Barat, Aceh, Indonesia" },
];

export default function KontakPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Kontak"
        title="Mari diskusikan kebutuhan fasilitas Anda"
        description="Isi formulir di bawah untuk meminta demo gratis atau berkonsultasi. Tim kami akan menghubungi Anda secepatnya."
      />

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          {/* Info kontak */}
          <div>
            <Eyebrow>Hubungi Kami</Eyebrow>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Punya pertanyaan atau ingin melihat sistem bekerja langsung? Kami
              senang mendengar dari Anda. Konsultasi awal gratis, tanpa komitmen.
            </p>

            <div className="mt-6 overflow-hidden rounded-2xl border border-border shadow-sm">
              <Image
                src="/images/tentang-kami/tim-kami.jpg"
                alt="Tim Paripurna Sentosa Digital"
                width={640}
                height={360}
                className="h-44 w-full object-cover"
              />
            </div>

            <div className="mt-8 space-y-5">
              {contactInfo.map((info) => (
                <div key={info.label} className="flex items-center gap-4">
                  <IconTile icon={info.icon} className="h-11 w-11 shrink-0" />
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      {info.label}
                    </p>
                    <p className="font-semibold text-foreground">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="rounded-2xl border border-border bg-card p-8 shadow-sm lg:p-10">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
