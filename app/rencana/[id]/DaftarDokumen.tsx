"use client";

import { useState } from "react";
import { Copy, MessageCircle } from "lucide-react";
import { useDokumenSiap } from "@/lib/dokumenSiap";
import type { DokumenGabungan } from "@/lib/rencana";

export default function DaftarDokumen({
  idRencana,
  judulRencana,
  dokumen,
}: {
  idRencana: string;
  judulRencana: string;
  dokumen: DokumenGabungan[];
}) {
  const { dokumenSiap, toggle } = useDokumenSiap();
  const [pesan, setPesan] = useState<string | null>(null);

  const siap = dokumenSiap[idRencana] ?? [];
  const jumlahSiap = dokumen.filter((d) => siap.includes(d.nama)).length;
  const lengkap = dokumen.length > 0 && jumlahSiap === dokumen.length;
  const persen = dokumen.length
    ? Math.round((jumlahSiap / dokumen.length) * 100)
    : 0;

  function susunTeks() {
    const baris = dokumen.map(
      (d) => `${siap.includes(d.nama) ? "✅" : "⬜"} ${d.nama}`
    );
    return [`Dokumen untuk rencana ${judulRencana}:`, ...baris].join("\n");
  }

  async function salin() {
    try {
      await navigator.clipboard.writeText(susunTeks());
      setPesan("Daftar tersalin.");
    } catch {
      setPesan("Gagal menyalin. Coba lagi.");
    }
    setTimeout(() => setPesan(null), 2500);
  }

  const linkWhatsApp = `https://wa.me/?text=${encodeURIComponent(susunTeks())}`;

  const tombol =
    "inline-flex items-center gap-2 rounded-full border border-tinta px-4 py-2 text-sm font-bold transition-colors hover:bg-tinta hover:text-white";

  return (
    <section className="rounded-3xl border border-garis bg-panel p-5">
      <h2 className="text-xl font-bold">Dokumen yang perlu disiapkan</h2>
      <p className="mt-1 text-sm text-redup">
        Satu daftar untuk semua urusan di rencana ini. Centang yang sudah siap.
      </p>

      {dokumen.length === 0 ? (
        <p className="mt-4 text-redup">Tidak ada dokumen khusus.</p>
      ) : (
        <>
          <p className={`mt-4 text-sm font-bold ${lengkap ? "text-hijau" : ""}`}>
            {lengkap
              ? "Semua dokumen sudah siap"
              : `${jumlahSiap} dari ${dokumen.length} siap`}
          </p>
          <div
            className="mt-2 h-1.5 overflow-hidden rounded-full bg-garis"
            role="progressbar"
            aria-label="Dokumen siap"
            aria-valuenow={persen}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full rounded-full bg-hijau transition-all"
              style={{ width: `${persen}%` }}
            />
          </div>

          <ul className="mt-2 divide-y divide-garis">
            {dokumen.map((d) => {
              const sudah = siap.includes(d.nama);
              return (
                <li key={d.nama}>
                  <label className="flex cursor-pointer items-start gap-3 py-3">
                    <input
                      type="checkbox"
                      checked={sudah}
                      onChange={() => toggle(idRencana, d.nama)}
                      className="mt-1 h-5 w-5 shrink-0 accent-hijau"
                    />
                    <span className="min-w-0">
                      <span
                        className={`block font-bold ${
                          sudah ? "text-redup line-through" : ""
                        }`}
                      >
                        {d.nama}
                      </span>
                      <span className="block text-sm text-redup">
                        Dipakai di: {d.dipakaiDi.join(", ")}
                      </span>
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button type="button" onClick={salin} className={tombol}>
              <Copy className="h-4 w-4" aria-hidden="true" />
              Salin daftar
            </button>
            <a
              href={linkWhatsApp}
              target="_blank"
              rel="noreferrer"
              className={tombol}
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Kirim lewat WhatsApp
            </a>
          </div>
          <p aria-live="polite" className="mt-2 min-h-5 text-sm text-redup">
            {pesan}
          </p>
        </>
      )}
    </section>
  );
}