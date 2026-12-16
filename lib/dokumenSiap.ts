import { useCallback } from "react";
import { buatPenyimpanan } from "./penyimpanan";

// Bentuk data: { "pindah-kota": ["e-KTP", "Fotokopi Kartu Keluarga"], ... }
export type DokumenSiap = Record<string, string[]>;

const penyimpanan = buatPenyimpanan<DokumenSiap>("urusin:dokumen-siap", {});

export function useDokumenSiap() {
  const dokumenSiap = penyimpanan.useNilai();

  const toggle = useCallback((idRencana: string, nama: string) => {
    penyimpanan.ubah((sekarang) => {
      const lama = sekarang[idRencana] ?? [];
      const baru = lama.includes(nama)
        ? lama.filter((n) => n !== nama)
        : [...lama, nama];
      return { ...sekarang, [idRencana]: baru };
    });
  }, []);

  // Hapus semua status "siap" untuk satu rencana
  const kosongkan = useCallback((idRencana: string) => {
    penyimpanan.ubah((sekarang) => {
      const baru = { ...sekarang };
      delete baru[idRencana];
      return baru;
    });
  }, []);

  return { dokumenSiap, toggle, kosongkan };
}