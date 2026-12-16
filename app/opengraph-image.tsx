import { ImageResponse } from "next/og";
import { KartuOg, ambilFont } from "@/lib/og";

export const alt = "Urusin: urus dokumen tanpa bolak-balik";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const fonts = await ambilFont();
  return new ImageResponse(
    (
      <KartuOg
        label="Panduan urusan dokumen di Indonesia"
        judul="Urus dokumen tanpa bolak-balik."
        deskripsi="Urutan, dokumen, biaya, dan tenggat untuk pindah kota, menikah, punya anak, sampai dompet hilang."
        aksen="#ff8fb7"
      />
    ),
    { ...size, fonts }
  );
}