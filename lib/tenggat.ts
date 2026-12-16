import type { Kejadian, Tenggat } from "@/data/tenggat";

export type StatusBatas = "lewat" | "hariIni" | "mendesak" | "aman";

// Warna lencana tenggat. Status "selesai" dipakai saat urusannya sudah tuntas.
export const gayaBatas: Record<StatusBatas | "selesai", string> = {
  lewat: "bg-cap text-white",
  hariIni: "bg-cap text-white",
  mendesak: "bg-stabilo text-tinta",
  aman: "bg-mint text-tinta",
  selesai: "bg-daun text-tinta",
};

// "2026-12-03" -> Date lokal pukul 12:00 (menghindari geseran zona waktu)
export function bacaTanggal(iso: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return null;
  const tahun = Number(m[1]);
  const bulan = Number(m[2]) - 1;
  const hari = Number(m[3]);
  const tgl = new Date(tahun, bulan, hari, 12);
  // tolak tanggal yang "meluber", misalnya 31 Februari
  if (tgl.getMonth() !== bulan || tgl.getDate() !== hari) return null;
  return tgl;
}

function geser(tgl: Date, jumlah: number, hanyaHariKerja: boolean): Date {
  const hasil = new Date(tgl);
  const arah = jumlah >= 0 ? 1 : -1;
  let sisa = Math.abs(jumlah);
  while (sisa > 0) {
    hasil.setDate(hasil.getDate() + arah);
    const hariKe = hasil.getDay(); // 0 = Minggu, 6 = Sabtu
    if (!hanyaHariKerja || (hariKe !== 0 && hariKe !== 6)) sisa--;
  }
  return hasil;
}

export function hitungBatas(acuan: Date, t: Tenggat): Date {
  const tanda = t.arah === "sesudah" ? 1 : -1;
  return geser(acuan, tanda * t.hari, t.satuan === "hariKerja");
}

// Selisih hari kalender antara batas dan hari ini (negatif = sudah lewat)
export function selisihHari(batas: Date, sekarang: Date = new Date()): number {
  const a = Date.UTC(batas.getFullYear(), batas.getMonth(), batas.getDate());
  const b = Date.UTC(
    sekarang.getFullYear(),
    sekarang.getMonth(),
    sekarang.getDate()
  );
  return Math.round((a - b) / 86400000);
}

export function statusBatas(sisa: number): StatusBatas {
  if (sisa < 0) return "lewat";
  if (sisa === 0) return "hariIni";
  if (sisa <= 7) return "mendesak";
  return "aman";
}

export function teksSisa(sisa: number): string {
  if (sisa < 0) return `terlewat ${Math.abs(sisa)} hari`;
  if (sisa === 0) return "hari ini";
  if (sisa === 1) return "besok";
  return `${sisa} hari lagi`;
}

export function kapital(teks: string): string {
  return teks.charAt(0).toUpperCase() + teks.slice(1);
}

export function formatPanjang(tgl: Date): string {
  return tgl.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatPendek(tgl: Date): string {
  return tgl.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// Contoh: "Paling lambat 28 hari setelah tanggal lahir bayi"
export function aturanTeks(t: Tenggat, k: Kejadian): string {
  const satuan = t.satuan === "hari" ? "hari" : "hari kerja";
  const arah = t.arah === "sesudah" ? "setelah" : "sebelum";
  return `Paling lambat ${t.hari} ${satuan} ${arah} ${k.label.toLowerCase()}`;
}