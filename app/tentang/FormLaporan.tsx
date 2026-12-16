"use client";

import { useState } from "react";
import { Copy, Mail } from "lucide-react";
import { emailLaporan } from "@/data/kontak";

type Opsi = { id: string; judul: string };

const kolom =
  "w-full rounded-xl border-2 border-tinta bg-white px-4 py-3 placeholder:text-redup";

export default function FormLaporan({
  daftar,
  urusanAwal,
}: {
  daftar: Opsi[];
  urusanAwal: string;
}) {
  const [urusan, setUrusan] = useState(urusanAwal);
  const [masalah, setMasalah] = useState("");
  const [sumber, setSumber] = useState("");
  const [daerah, setDaerah] = useState("");
  const [pesan, setPesan] = useState<string | null>(null);

  const judul =
    daftar.find((d) => d.id === urusan)?.judul ??
    "Umum (bukan satu panduan tertentu)";
  const siap = masalah.trim().length >= 10;

  const subjek = `Laporan data Urusin: ${judul}`;
  const isi = [
    `Panduan: ${judul}`,
    urusan ? `ID panduan: ${urusan}` : null,
    `Yang keliru atau sudah berubah:\n${masalah.trim()}`,
    sumber.trim() ? `Sumber yang benar: ${sumber.trim()}` : null,
    daerah.trim() ? `Daerah: ${daerah.trim()}` : null,
  ]
    .filter(Boolean)
    .join("\n\n");

  const linkEmail = `mailto:${emailLaporan}?subject=${encodeURIComponent(
    subjek
  )}&body=${encodeURIComponent(isi)}`;

  async function salin() {
    try {
      await navigator.clipboard.writeText(`${subjek}\n\n${isi}`);
      setPesan("Laporan tersalin.");
    } catch {
      setPesan("Gagal menyalin. Salin manual dari kolom di atas.");
    }
    setTimeout(() => setPesan(null), 2500);
  }

  const tombol =
    "tebal tebal-hover inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-bold";
  const nonaktif = "cursor-not-allowed opacity-50";

  return (
    <div className="tebal rounded-3xl bg-white p-5 sm:p-7">
      {!emailLaporan && process.env.NODE_ENV !== "production" && (
        <p className="mb-5 rounded-xl bg-madu p-3 text-sm font-bold">
          Catatan pengembang: alamat email tujuan belum diisi. Isi di
          data/kontak.ts sebelum dipublikasikan. Pesan ini hanya tampil saat
          pengembangan.
        </p>
      )}

      <div className="grid gap-5">
        <div>
          <label htmlFor="lap-urusan" className="font-bold">
            Panduan yang keliru
          </label>
          <select
            id="lap-urusan"
            value={urusan}
            onChange={(e) => setUrusan(e.target.value)}
            className={`${kolom} mt-2`}
          >
            <option value="">Umum (bukan satu panduan tertentu)</option>
            {daftar.map((d) => (
              <option key={d.id} value={d.id}>
                {d.judul}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="lap-masalah" className="font-bold">
            Apa yang keliru atau sudah berubah?
          </label>
          <textarea
            id="lap-masalah"
            value={masalah}
            onChange={(e) => setMasalah(e.target.value)}
            maxLength={800}
            rows={5}
            placeholder="Contoh: Biaya ganti SIM hilang sekarang berbeda, dan syarat surat sehat tidak lagi diminta di Satpas kotaku."
            className={`${kolom} mt-2`}
          />
          <p className="mt-1 text-right text-xs text-redup">
            {masalah.length}/800
            {!siap && masalah.length > 0 && " · tulis minimal 10 karakter"}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="lap-sumber" className="font-bold">
              Sumber yang benar{" "}
              <span className="font-normal text-redup">(opsional)</span>
            </label>
            <input
              id="lap-sumber"
              type="text"
              value={sumber}
              onChange={(e) => setSumber(e.target.value)}
              maxLength={200}
              placeholder="Tautan atau nama dokumen"
              className={`${kolom} mt-2`}
            />
          </div>
          <div>
            <label htmlFor="lap-daerah" className="font-bold">
              Daerah{" "}
              <span className="font-normal text-redup">(opsional)</span>
            </label>
            <input
              id="lap-daerah"
              type="text"
              value={daerah}
              onChange={(e) => setDaerah(e.target.value)}
              maxLength={100}
              placeholder="Contoh: Kota Bandung"
              className={`${kolom} mt-2`}
            />
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {emailLaporan &&
          (siap ? (
            <a href={linkEmail} className={`${tombol} bg-tinta text-white`}>
              <Mail className="h-5 w-5" aria-hidden="true" />
              Kirim lewat email
            </a>
          ) : (
            <span
              aria-disabled="true"
              className={`${tombol} bg-tinta text-white ${nonaktif}`}
            >
              <Mail className="h-5 w-5" aria-hidden="true" />
              Kirim lewat email
            </span>
          ))}
        <button
          type="button"
          onClick={salin}
          disabled={!siap}
          className={`${tombol} bg-stabilo ${!siap ? nonaktif : ""}`}
        >
          <Copy className="h-5 w-5" aria-hidden="true" />
          Salin laporan
        </button>
        <span aria-live="polite" className="text-sm font-bold">
          {pesan}
        </span>
      </div>
    </div>
  );
}