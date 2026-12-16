"use client";

import { Trash2 } from "lucide-react";

export default function HapusData() {
  function hapus() {
    const yakin = window.confirm(
      "Hapus semua data Urusin di perangkat ini? Centangan langkah, dokumen siap, tanggal kejadian, dan riwayat rencana akan hilang. Tindakan ini tidak bisa dibatalkan."
    );
    if (!yakin) return;

    try {
      // Hapus semua kunci milik Urusin, termasuk yang ditambah di masa depan
      const kunci: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith("urusin:")) kunci.push(k);
      }
      kunci.forEach((k) => localStorage.removeItem(k));
    } catch {
      // penyimpanan diblokir: tidak ada yang bisa dihapus
    }
    window.location.reload();
  }

  return (
    <button
      type="button"
      onClick={hapus}
      className="tebal tebal-hover inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-bold text-cap"
    >
      <Trash2 className="h-5 w-5" aria-hidden="true" />
      Hapus semua data saya di perangkat ini
    </button>
  );
}