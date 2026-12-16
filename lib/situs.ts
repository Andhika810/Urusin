export const namaSitus = "Urusin";

export const deskripsiSitus =
  "Urusin menyusun urutan, dokumen, biaya, dan tenggat untuk urusan hidupmu: pindah kota, menikah, punya anak, sampai dompet hilang. Tanpa bolak-balik.";

// Alamat situs. Urutan: SITE_URL buatanmu, lalu domain produksi Vercel, lalu localhost.
export function urlSitus(): string {
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const kandidat =
    process.env.SITE_URL?.trim() || (vercel ? `https://${vercel}` : "");

  if (kandidat) {
    const lengkap = /^https?:\/\//.test(kandidat)
      ? kandidat
      : `https://${kandidat}`;
    try {
      return new URL(lengkap).origin;
    } catch {
      // alamat tidak valid, lanjut ke localhost
    }
  }
  return `http://localhost:${process.env.PORT ?? 3000}`;
}