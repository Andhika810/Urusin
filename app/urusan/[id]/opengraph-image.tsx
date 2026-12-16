import { ImageResponse } from "next/og";
import { daftarUrusan } from "@/data/urusan";
import { labelKategori } from "@/data/kategori";
import { KartuOg, ambilFont, hexKategori } from "@/lib/og";

export const alt = "Panduan urusan dokumen di Urusin";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const u = daftarUrusan.find((x) => x.id === id);
  const fonts = await ambilFont();

  return new ImageResponse(
    (
      <KartuOg
        label={u ? `Panduan · ${labelKategori[u.kategori]}` : "Panduan"}
        judul={u?.judul ?? "Panduan urusan"}
        deskripsi={u?.ringkasan ?? "Langkah, dokumen, biaya, dan sumber resmi."}
        aksen={u ? hexKategori[u.kategori] : "#ff9b54"}
        stempel={u?.segera ? "Segera" : undefined}
      />
    ),
    { ...size, fonts }
  );
}