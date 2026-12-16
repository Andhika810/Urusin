import { useCallback } from "react";
import { buatPenyimpanan } from "./penyimpanan";

// Bentuk data: { "surat-pindah": [true, false, false], ... }
export type Progres = Record<string, boolean[]>;

const penyimpanan = buatPenyimpanan<Progres>("urusin:progres", {});

export function useProgres() {
  const progres = penyimpanan.useNilai();

  const toggle = useCallback(
    (idUrusan: string, index: number, total: number) => {
      penyimpanan.ubah((sekarang) => {
        const lama = sekarang[idUrusan] ?? [];
        const baru = Array.from({ length: total }, (_, i) =>
          i === index ? !lama[i] : (lama[i] ?? false)
        );
        return { ...sekarang, [idUrusan]: baru };
      });
    },
    []
  );

  // Hapus centangan untuk daftar urusan tertentu
  const kosongkan = useCallback((idUrusan: string[]) => {
    penyimpanan.ubah((sekarang) => {
      const baru = { ...sekarang };
      for (const id of idUrusan) delete baru[id];
      return baru;
    });
  }, []);

  return { progres, toggle, kosongkan };
}