// Kunci = nama baku dokumen, isi = nama lain yang artinya sama
const kamus: Record<string, string[]> = {
  "e-KTP": ["e-KTP asli", "KTP", "e-KTP", "NIK / KTP"],
  "KTP alamat baru": ["KTP alamat baru", "e-KTP terbaru"],
  "Fotokopi KTP": ["Fotokopi e-KTP"],
  "Fotokopi Kartu Keluarga": ["Fotokopi KK"],
  "Surat kehilangan kepolisian": [
    "Surat kehilangan",
    "Surat tanda penerimaan laporan kehilangan",
    "STPLK",
    "SKTLK",
  ],
  "Fotokopi buku nikah atau akta perkawinan": [
    "Fotokopi buku nikah",
    "Fotokopi akta perkawinan",
    "Fotokopi buku nikah/akta perkawinan",
  ],
  "Fotokopi surat keterangan lahir": ["Fotokopi SKL"],
};

export function normalisasi(nama: string): string {
  const kecil = nama.trim().toLowerCase();

  for (const [baku, alias] of Object.entries(kamus)) {
    const cocok =
      baku.toLowerCase() === kecil ||
      alias.some((a) => a.toLowerCase() === kecil);
    if (cocok) return baku;
  }

  return nama.trim();
}