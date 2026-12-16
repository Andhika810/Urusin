import { useCallback } from "react";
import { buatPenyimpanan } from "./penyimpanan";

// id rencana -> tanggal kejadian (format yyyy-mm-dd)
export type TanggalKejadian = Record<string, string>;

const penyimpanan = buatPenyimpanan<TanggalKejadian>(
  "urusin:tanggal-kejadian",
  {}
);

export function useTanggalKejadian() {
  const tanggal = penyimpanan.useNilai();

  const atur = useCallback((idRencana: string, nilai: string) => {
    penyimpanan.ubah((sekarang) => ({ ...sekarang, [idRencana]: nilai }));
  }, []);

  const hapus = useCallback((idRencana: string) => {
    penyimpanan.ubah((sekarang) => {
      const baru = { ...sekarang };
      delete baru[idRencana];
      return baru;
    });
  }, []);

  // Isi hanya jika belum ada tanggal tersimpan (dipakai untuk tanggal dari link)
  const aturJikaKosong = useCallback((idRencana: string, nilai: string) => {
    penyimpanan.ubah((sekarang) =>
      sekarang[idRencana] ? sekarang : { ...sekarang, [idRencana]: nilai }
    );
  }, []);

  return { tanggal, atur, hapus, aturJikaKosong };
}