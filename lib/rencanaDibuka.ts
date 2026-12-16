import { buatPenyimpanan } from "./penyimpanan";

// id rencana -> waktu terakhir dibuka (milidetik)
export type CatatanRencana = Record<string, number>;

const penyimpanan = buatPenyimpanan<CatatanRencana>(
  "urusin:rencana-dibuka",
  {}
);

export function useRencanaDibuka(): CatatanRencana {
  return penyimpanan.useNilai();
}

export function catatRencanaDibuka(id: string) {
  penyimpanan.ubah((sekarang) => ({ ...sekarang, [id]: Date.now() }));
}