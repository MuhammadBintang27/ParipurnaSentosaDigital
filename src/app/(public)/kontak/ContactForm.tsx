"use client";

import { useState, type SubmitEvent } from "react";

const WHATSAPP_NUMBER = "6281215294399";

const inputClass =
  "w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground shadow-sm outline-none transition placeholder:text-muted-foreground focus:border-primary-400 focus:ring-2 focus:ring-primary-100";

function buildWhatsappMessage(data: {
  name: string;
  phone: string;
  organization: string;
  product: string;
  message: string;
}) {
  const lines = [`Halo, saya ${data.name}${data.organization ? ` dari ${data.organization}` : ""}.`];
  if (data.phone) lines.push(`No. Telepon: ${data.phone}`);
  if (data.product) lines.push(`Produk yang diminati: ${data.product}`);
  lines.push("", "Pesan:", data.message);
  return lines.join("\n");
}

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      name: String(formData.get("name") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      organization: String(formData.get("organization") ?? "").trim(),
      product: String(formData.get("product") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    };

    const text = buildWhatsappMessage(data);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    setSent(true);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  if (sent) {
    return (
      <div className="rounded-2xl border border-success/30 bg-success/5 p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-success/10 text-success">
          <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
            <path
              d="m5 12 4.5 4.5L19 7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <p className="mt-4 font-semibold text-foreground">Terbuka di WhatsApp</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Pesan Anda sudah kami siapkan di WhatsApp, silakan tekan kirim di sana untuk
          menghubungi tim kami.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-4 text-sm font-semibold text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
        >
          Kirim pesan lain
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-foreground">
            Nama <span className="text-danger">*</span>
          </label>
          <input id="name" name="name" required className={inputClass} placeholder="Nama lengkap" />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-foreground">
            No. Telepon / WhatsApp
          </label>
          <input id="phone" name="phone" className={inputClass} placeholder="08xxxxxxxxxx" />
        </div>
        <div>
          <label htmlFor="organization" className="mb-1.5 block text-sm font-medium text-foreground">
            Instansi
          </label>
          <input
            id="organization"
            name="organization"
            className={inputClass}
            placeholder="Nama RS / klinik / apotek"
          />
        </div>
        <div>
          <label htmlFor="product" className="mb-1.5 block text-sm font-medium text-foreground">
            Produk yang diminati
          </label>
          <select id="product" name="product" className={inputClass} defaultValue="">
            <option value="">Pilih produk (opsional)</option>
            <option value="PointMedic SIMRS">PointMedic SIMRS</option>
            <option value="PointMedic Klinik">PointMedic Klinik</option>
            <option value="SIM Apotek">SIM Apotek</option>
            <option value="Belum yakin">Belum yakin / konsultasi</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-foreground">
          Pesan <span className="text-danger">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={`${inputClass} resize-y`}
          placeholder="Ceritakan kebutuhan fasilitas Anda..."
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary-600/25 transition hover:bg-primary-hover sm:w-auto"
      >
        Kirim via WhatsApp
      </button>
    </form>
  );
}
