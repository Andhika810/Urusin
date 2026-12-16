"use client";

import { useState } from "react";
import { Link2, MessageCircle, Printer } from "lucide-react";
import { useTanggalKejadian } from "@/lib/tanggalKejadian";

export default function AksiRencana({
  idRencana,
  judul,
}: {
  idRencana: string;
  judul: string;
}) {
  const { tanggal } = useTanggalKejadian();
  const [pesan, setPesan] = useState<string | null>(null);
  const nilai = tanggal[idRencana];

  // Link ke rencana ini, membawa tanggal kejadian jika sudah diisi
  function buatLink(): string {
    const url = new URL(`/rencana/${idRencana}`, window.location.origin);
    if (nilai) url.searchParams.set("tgl", nilai);
    return url.toString();
  }

  async function salin() {
    try {
      await navigator.clipboard.writeText(buatLink());
      setPesan("Link tersalin.");
    } catch {
      setPesan("Gagal menyalin. Salin dari kolom alamat browser.");
    }
    setTimeout(() => setPesan(null), 2500);
  }

  function kirimWhatsApp() {
    const teks = `Rencana ${judul} di Urusin: ${buatLink()}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(teks)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  const tombol =
    "tebal tebal-hover inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-bold text-tinta";

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" onClick={() => window.print()} className={tombol}>
        <Printer className="h-4 w-4" aria-hidden="true" />
        Cetak / simpan PDF
      </button>
      <button type="button" onClick={salin} className={tombol}>
        <Link2 className="h-4 w-4" aria-hidden="true" />
        Salin link
      </button>
      <button type="button" onClick={kirimWhatsApp} className={tombol}>
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        WhatsApp
      </button>
      <span
        aria-live="polite"
        className={
          pesan
            ? "rounded-full bg-white px-3 py-1 text-sm font-bold text-tinta"
            : "sr-only"
        }
      >
        {pesan}
      </span>
    </div>
  );
}