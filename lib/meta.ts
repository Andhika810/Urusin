import type { Metadata } from "next";
import { namaSitus } from "./situs";

export function potong(teks: string, maks: number): string {
  const bersih = teks.replace(/\s+/g, " ").trim();
  if (bersih.length <= maks) return bersih;
  return bersih.slice(0, maks - 1).trimEnd() + "…";
}

// Metadata seragam untuk satu halaman: judul tab, deskripsi, tautan kanonik,
// dan data pratinjau link (Open Graph). Gambar pratinjau diambil otomatis
// dari file opengraph-image di folder halamannya.
export function buatMeta({
  judul,
  deskripsi,
  path,
}: {
  judul: string;
  deskripsi: string;
  path: string;
}): Metadata {
  const judulPenuh = `${judul} | ${namaSitus}`;
  const ringkas = potong(deskripsi, 160);
  return {
    title: judulPenuh,
    description: ringkas,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "id_ID",
      siteName: namaSitus,
      title: judulPenuh,
      description: ringkas,
      url: path,
    },
  };
}