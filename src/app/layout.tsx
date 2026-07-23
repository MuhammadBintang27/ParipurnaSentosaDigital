import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";

// Body & judul — satu keluarga font grotesque bersih di seluruh situs (ala Qiscus).
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-mono-src",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://paripurnasentosadigital.com"),
  title: {
    default: "Paripurna Sentosa Digital: Software SIMRS & Apotek",
    template: "%s | Paripurna Sentosa Digital",
  },
  description:
    "Paripurna Sentosa Digital menyediakan solusi manajemen digital untuk rumah sakit (SIMRS), apotek, dan klinik di Indonesia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Anti-flash: set data-theme sebelum paint. Default mengikuti preferensi
            sistem bila belum ada pilihan tersimpan. Harus inline & sinkron. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
