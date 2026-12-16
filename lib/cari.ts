import type { Urusan } from "@/data/urusan";

// Data ringan untuk pencarian di navbar
export type ItemCari = {
  id: string;
  judul: string;
  kategori: string; // label kategori
  teks: string; // gabungan judul, ringkasan, dokumen (huruf kecil)
};

export function teksCari(u: Urusan): string {
  return [u.judul, u.ringkasan, ...u.dokumen].join(" ").toLowerCase();
}

// Semua kata yang diketik harus ada di teks. "ganti sim" cocok dengan
// "Ganti SIM yang Hilang".
export function cocok(teks: string, kata: string): boolean {
  const kunci = kata.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return kunci.length === 0 || kunci.every((k) => teks.includes(k));
}