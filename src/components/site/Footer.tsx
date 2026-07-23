import Image from "next/image";
import Link from "next/link";

function ColumnHeading({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
      <span className="from-primary-500 to-accent-teal h-3 w-0.5 rounded-full bg-gradient-to-b" />
      {children}
    </p>
  );
}

export default function Footer() {
  return (
    <footer className="bg-soft-background relative border-t border-border">
      <div
        aria-hidden="true"
        className="from-accent-teal/50 absolute inset-x-0 top-0 h-px bg-gradient-to-r via-primary-500/50 to-transparent"
      />
      <div className="mx-auto max-w-6xl px-6 py-12 text-sm text-muted-foreground">
        <div className="grid gap-10 md:grid-cols-5">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5">
              <Image
                src="/images/logo.png"
                alt="Paripurna Sentosa Digital"
                width={32}
                height={32}
                className="h-8 w-8 rounded-lg object-contain"
              />
              <span className="text-sm font-semibold text-foreground">
                Paripurna Sentosa Digital
              </span>
            </Link>
            <p className="mt-3">
              Solusi manajemen digital untuk rumah sakit, klinik, dan apotek di Indonesia.
            </p>
          </div>
          <div>
            <ColumnHeading>Produk</ColumnHeading>
            <ul className="mt-3 space-y-1.5">
              <li><Link href="/produk/simrs" className="hover:text-foreground transition-colors">PointMedic SIMRS</Link></li>
              <li><Link href="/produk/klinik" className="hover:text-foreground transition-colors">PointMedic Klinik</Link></li>
              <li><Link href="/produk/apotek" className="hover:text-foreground transition-colors">SIM Apotek</Link></li>
            </ul>
          </div>
          <div>
            <ColumnHeading>Solusi</ColumnHeading>
            <ul className="mt-3 space-y-1.5">
              <li><Link href="/layanan" className="hover:text-foreground transition-colors">Layanan</Link></li>
              <li><Link href="/cara-kerja" className="hover:text-foreground transition-colors">Cara Kerja</Link></li>
              <li><Link href="/integrasi" className="hover:text-foreground transition-colors">Integrasi</Link></li>
              <li><Link href="/keamanan" className="hover:text-foreground transition-colors">Keamanan</Link></li>
            </ul>
          </div>
          <div>
            <ColumnHeading>Resource</ColumnHeading>
            <ul className="mt-3 space-y-1.5">
              <li><Link href="/studi-kasus" className="hover:text-foreground transition-colors">Studi Kasus</Link></li>
              <li><Link href="/klien-mitra" className="hover:text-foreground transition-colors">Klien & Mitra</Link></li>
              <li><Link href="/blog" className="hover:text-foreground transition-colors">Blog</Link></li>
              <li><Link href="/faq" className="hover:text-foreground transition-colors">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <ColumnHeading>Perusahaan</ColumnHeading>
            <ul className="mt-3 space-y-1.5">
              <li><Link href="/tentang-kami" className="hover:text-foreground transition-colors">Tentang Kami</Link></li>
              <li><Link href="/kontak" className="hover:text-foreground transition-colors">Kontak</Link></li>
              <li><Link href="/privasi" className="hover:text-foreground transition-colors">Kebijakan Privasi</Link></li>
              <li><Link href="/syarat-ketentuan" className="hover:text-foreground transition-colors">Syarat & Ketentuan</Link></li>
            </ul>
          </div>
        </div>
        <p className="mt-10 border-t border-border pt-6 text-xs">
          © {new Date().getFullYear()} Paripurna Sentosa Digital. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
