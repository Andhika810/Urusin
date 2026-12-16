import type { Metadata } from "next";
import { daftarUrusan } from "@/data/urusan";
import { labelKategori, type Kategori } from "@/data/kategori";
import DaftarUrusan from "@/app/DaftarUrusan";

export const metadata: Metadata = { title: "Semua panduan | Urusin" };

export default async function SemuaUrusan({
  searchParams,
}: {
  searchParams: Promise<{ [kunci: string]: string | string[] | undefined }>;
}) {
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q : "";
  const kategoriParam = typeof sp.kategori === "string" ? sp.kategori : "";
  const kategoriAwal: Kategori | "semua" =
    kategoriParam in labelKategori ? (kategoriParam as Kategori) : "semua";

  const jumlahKategori = new Set(daftarUrusan.map((u) => u.kategori)).size;

  return (
    <main>
      <section className="relative overflow-hidden border-b-2 border-tinta bg-oranye">
        <div aria-hidden="true" className="pola-titik-gelap absolute inset-0" />
        <div
          aria-hidden="true"
          className="absolute -right-10 -top-10 hidden h-48 w-48 rounded-full bg-stabilo lg:block"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-12 right-44 hidden h-32 w-32 rotate-12 rounded-3xl bg-pink lg:block"
        />
        <div className="relative mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
          <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Semua panduan
          </h1>
          <p className="mt-3 max-w-xl text-lg text-tinta/80">
            Cari berdasarkan kata kunci atau pilih kategori. Tiap panduan
            memuat langkah, dokumen, biaya, dan sumber resminya.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2 text-sm font-bold">
            <li className="rounded-full border-2 border-tinta bg-white px-3.5 py-1.5">
              {daftarUrusan.length} panduan
            </li>
            <li className="rounded-full border-2 border-tinta bg-white px-3.5 py-1.5">
              {jumlahKategori} kategori
            </li>
          </ul>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8">
        <DaftarUrusan
          key={`${q}|${kategoriAwal}`}
          urusan={daftarUrusan}
          kataAwal={q}
          kategoriAwal={kategoriAwal}
        />
      </div>
    </main>
  );
}