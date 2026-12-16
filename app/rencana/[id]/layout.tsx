import type { Metadata } from "next";
import { daftarPeristiwa } from "@/data/urusan";
import { buatMeta } from "@/lib/meta";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const p = daftarPeristiwa.find((x) => x.id === id);
  if (!p) return { title: "Rencana tidak ditemukan | Urusin" };

  return buatMeta({
    judul: `Rencana ${p.judul}`,
    deskripsi: `${p.deskripsi} ${p.urusan.length} urusan, lengkap dengan urutan, dokumen, dan biaya.`,
    path: `/rencana/${p.id}`,
  });
}

export default function LayoutRencana({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}