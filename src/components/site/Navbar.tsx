"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import ThemeToggle from "./ThemeToggle";

type MenuItem = { href: string; label: string; desc: string };
type Menu = { label: string; items: MenuItem[] };

const menus: Menu[] = [
  {
    label: "Produk",
    items: [
      { href: "/produk/simrs", label: "PointMedic SIMRS", desc: "Sistem informasi rumah sakit" },
      { href: "/produk/klinik", label: "PointMedic Klinik", desc: "Untuk klinik pratama & utama" },
      { href: "/produk/apotek", label: "SIM Apotek", desc: "Untuk apotek & farmasi" },
    ],
  },
  {
    label: "Solusi",
    items: [
      { href: "/layanan", label: "Layanan", desc: "Implementasi hingga dukungan" },
      { href: "/cara-kerja", label: "Cara Kerja", desc: "Proses implementasi kami" },
      { href: "/integrasi", label: "Integrasi", desc: "SATUSEHAT, BPJS & lainnya" },
      { href: "/keamanan", label: "Keamanan", desc: "Perlindungan data pasien" },
    ],
  },
  {
    label: "Resource",
    items: [
      { href: "/studi-kasus", label: "Studi Kasus", desc: "Hasil nyata di lapangan" },
      { href: "/klien-mitra", label: "Klien & Mitra", desc: "Yang memercayai kami" },
      { href: "/blog", label: "Blog", desc: "Artikel & wawasan" },
      { href: "/faq", label: "FAQ", desc: "Pertanyaan umum" },
    ],
  },
];

const flatLinks = [
  { href: "/tentang-kami", label: "Tentang Kami" },
  { href: "/kontak", label: "Kontak" },
];

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 10 10"
      fill="none"
      aria-hidden="true"
      className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
    >
      <path
        d="M2 3.5L5 6.5L8 3.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" className="group flex items-center gap-2.5" onClick={onClick}>
      <Image
        src="/images/logo.png"
        alt="Paripurna Sentosa Digital"
        width={36}
        height={36}
        className="h-9 w-9 rounded-lg object-contain transition-transform duration-200 group-hover:scale-105"
        priority
      />
      <span className="text-base font-bold uppercase tracking-wide text-foreground sm:text-lg">
        Paripurna Sentosa Digital
      </span>
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function onPointerDown(e: PointerEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  // Kunci scroll body saat menu mobile terbuka.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  function isActive(href: string) {
    return href === "/" ? pathname === "/" : pathname.startsWith(href);
  }
  function menuActive(menu: Menu) {
    return menu.items.some((i) => pathname.startsWith(i.href));
  }
  function closeAll() {
    setOpenMenu(null);
    setMobileOpen(false);
  }

  return (
    <>
      <header
        ref={navRef}
        className="sticky top-0 z-50 border-b border-border bg-card/85 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3.5">
          <Logo onClick={closeAll} />

          {/* Desktop nav */}
          <nav className="hidden flex-1 items-center justify-center gap-0.5 lg:flex">
            <Link
              href="/"
              className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                isActive("/")
                  ? "bg-soft-background text-primary-700 dark:text-primary-300"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              Beranda
            </Link>

            {menus.map((menu) => {
              const open = openMenu === menu.label;
              const active = menuActive(menu);
              return (
                <div
                  key={menu.label}
                  className="relative"
                  onMouseEnter={() => setOpenMenu(menu.label)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenMenu(open ? null : menu.label)}
                    className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium outline-none transition focus-visible:ring-2 focus-visible:ring-primary-200 ${
                      active || open
                        ? "bg-soft-background text-primary-700 dark:text-primary-300"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    {menu.label}
                    <Chevron open={open} />
                  </button>
                  <div
                    className={`absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 transition ${
                      open
                        ? "visible translate-y-0 opacity-100"
                        : "invisible -translate-y-1 opacity-0"
                    }`}
                  >
                    <div className="w-64 rounded-xl border border-border bg-card p-1.5 shadow-xl shadow-primary-950/5">
                      {menu.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={closeAll}
                          className="group/item relative flex flex-col rounded-lg py-2 pl-4 pr-3 transition hover:bg-muted"
                        >
                          <span
                            aria-hidden="true"
                            className="from-primary-600 to-accent-teal absolute inset-y-1.5 left-1.5 w-0.5 origin-top scale-y-0 rounded-full bg-gradient-to-b transition-transform duration-200 group-hover/item:scale-y-100"
                          />
                          <span
                            className={`text-sm font-medium ${
                              isActive(item.href) ? "text-primary-600 dark:text-primary-300" : "text-foreground"
                            }`}
                          >
                            {item.label}
                          </span>
                          <span className="text-xs text-muted-foreground">{item.desc}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}

            {flatLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive(link.href)
                    ? "bg-soft-background text-primary-700 dark:text-primary-300"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/kontak"
              onClick={closeAll}
              className="bg-brand-gradient hidden rounded-lg px-4 py-2 text-sm font-semibold text-white shadow-md shadow-primary-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg sm:inline-flex"
            >
              Minta Demo
            </Link>

            <button
              type="button"
              aria-label="Buka menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-foreground transition hover:bg-muted lg:hidden"
            >
              <span className="relative block h-4 w-5">
                <span className="absolute left-0 top-0 block h-0.5 w-5 bg-current" />
                <span className="absolute left-0 top-1.5 block h-0.5 w-5 bg-current" />
                <span className="absolute left-0 top-3 block h-0.5 w-5 bg-current" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Menu mobile full-screen — gaya susunan mengikuti referensi, warna brand terang */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-[60] flex flex-col bg-background lg:hidden">
          <div className="flex items-center justify-between border-b border-border px-6 py-3.5">
            <Logo onClick={closeAll} />
            <button
              type="button"
              aria-label="Tutup menu"
              onClick={() => setMobileOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-foreground transition hover:bg-muted"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path
                  d="M4 4l10 10M14 4L4 14"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-6 py-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-600 dark:text-primary-300">Menu</p>

            <div className="mt-4 border-l border-border pl-4">
              <Link
                href="/"
                onClick={closeAll}
                className={`block py-2.5 text-lg font-semibold ${
                  isActive("/") ? "text-primary-600 dark:text-primary-300" : "text-foreground"
                }`}
              >
                Beranda
              </Link>

              {menus.map((menu) => (
                <div key={menu.label} className="mt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-600 dark:text-primary-300">
                    {menu.label}
                  </p>
                  <div className="mt-1">
                    {menu.items.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={closeAll}
                        className={`block py-2 pl-3 text-base ${
                          isActive(item.href)
                            ? "text-primary-600 dark:text-primary-300"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}

              {flatLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeAll}
                  className={`mt-5 block py-2.5 text-lg font-semibold ${
                    isActive(link.href) ? "text-primary-600 dark:text-primary-300" : "text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <Link
              href="/kontak"
              onClick={closeAll}
              className="bg-brand-gradient mt-8 block rounded-lg px-4 py-3.5 text-center text-sm font-semibold text-white shadow-md shadow-primary-600/25 transition hover:shadow-lg"
            >
              Minta Demo
            </Link>
          </nav>
        </div>
      ) : null}
    </>
  );
}
