import { ImageResponse } from "next/og";
import { daftarPeristiwa } from "@/data/urusan";
import { KartuOg, ambilFont, hexUntukPeristiwa } from "@/lib/og";

export const alt = "Rencana urusan di Urusin";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const p = daftarPeristiwa.find((x) => x.id === id);
  const fonts = await ambilFont();

  return new ImageResponse(
    (
      <KartuOg
        label="Rencana"
        judul={p?.judul ?? "Rencana urusan"}
        deskripsi={
          p
            ? `${p.urusan.length} urusan dengan urutan, dokumen, dan biaya yang sudah disusun.`
            : "Urutan, dokumen, dan biaya yang sudah disusun."
        }
        aksen={hexUntukPeristiwa(id)}
        stempel={p?.darurat ? "Segera" : undefined}
      />
    ),
    { ...size, fonts }
  );
}