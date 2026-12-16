import type { Metadata } from "next";
import { daftarUrusan } from "@/data/urusan";
import { buatMeta } from "@/lib/meta";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const u = daftarUrusan.find((x) => x.id === id);
  if (!u) return { title: "Panduan tidak ditemukan | Urusin" };

  return buatMeta({
    judul: u.judul,
    deskripsi: `${u.ringkasan} ${u.langkah.length} langkah, ${u.dokumen.length} dokumen.`,
    path: `/urusan/${u.id}`,
  });
}

export default function LayoutUrusan({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}