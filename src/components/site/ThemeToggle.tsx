"use client";

import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "./icons";

type Theme = "light" | "dark";

/*
 * Tombol ganti mode terang/gelap. Sumber kebenaran adalah atribut data-theme di
 * <html> (di-set lebih dulu oleh script anti-flash di layout). Komponen ini
 * hanya membaca/menulis atribut itu + menyimpan pilihan ke localStorage.
 */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    setTheme(current === "dark" ? "dark" : "light");
    setMounted(true);
  }, []);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* localStorage bisa gagal (mode privat) — abaikan, tema tetap berganti */
    }
    setTheme(next);
  }

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Ganti ke mode terang" : "Ganti ke mode gelap"}
      title={isDark ? "Mode terang" : "Mode gelap"}
      className={`flex h-10 w-10 items-center justify-center rounded-lg border border-border text-foreground transition hover:bg-muted ${className}`}
    >
      {/* Sebelum mount, sembunyikan ikon agar tidak salah-tebak tema saat hidrasi */}
      {mounted ? (
        isDark ? (
          <SunIcon className="h-5 w-5" />
        ) : (
          <MoonIcon className="h-5 w-5" />
        )
      ) : (
        <span className="h-5 w-5" />
      )}
    </button>
  );
}
