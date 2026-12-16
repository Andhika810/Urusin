import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ambilRencana } from "@/lib/rencana";
import { bacaTanggal } from "@/lib/tenggat";
import { IkonPeristiwa, warnaUntuk } from "@/lib/tampilan";
import { kejadianPeristiwa, tenggatUrusan } from "@/data/tenggat";
import Stempel from "@/app/Stempel";
import DaftarRencana from "./DaftarRencana";
import DaftarDokumen from "./DaftarDokumen";
import PanelTenggat from "./PanelTenggat";
import AksiRencana from "./AksiRencana";
import LembarCetak, { type ItemCetak } from "./LembarCetak";

export default async function HalamanRencana({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [kunci: string]: string | string[] | undefined }>;
}) {
  const { id } = await params;
  const sp = await searchParams;
  const rencana = ambilRencana(id);

  if (!rencana) notFound();

  const { peristiwa, langkah, dokumen, totalHari } = rencana;

  const kejadian = kejadianPeristiwa[peristiwa.id] ?? null;

  // Tanggal dari link yang dibagikan (?tgl=2026-12-03), hanya jika valid
  const tglParam = typeof sp.tgl === "string" ? sp.tgl : "";
  const tanggalLink = tglParam && bacaTanggal(tglParam) ? tglParam : null;

  const items = langkah.map(({ urusan, setelah }) => ({
    id: urusan.id,
    judul: urusan.judul,
    ringkasan: urusan.ringkasan,
    biaya: urusan.biaya,
    estimasiHari: urusan.estimasiHari,
    setelah,
    jumlahLangkah: urusan.langkah.length,
    segera: urusan.segera ?? false,
    tenggat: tenggatUrusan[urusan.id] ?? null,
  }));

  const itemsCetak: ItemCetak[] = langkah.map(({ urusan, setelah }) => ({
    id: urusan.id,
    judul: urusan.judul,
    biaya: urusan.biaya,
    estimasiHari: urusan.estimasiHari,
    setelah,
    langkah: urusan.langkah,
    sumberResmi: urusan.sumberResmi,
    terakhirDiperbarui: urusan.terakhirDiperbarui,
    tenggat: tenggatUrusan[urusan.id] ?? null,
  }));

  const warna = peristiwa.darurat
    ? "bg-cap text-white"
    : `${warnaUntuk(peristiwa.id)} text-tinta`;

  return (
    <main>
      <div className="print:hidden">
        <section
          className={`relative overflow-hidden border-b-2 border-tinta ${warna}`}
        >
          <div
            aria-hidden="true"
            className={`absolute inset-0 ${
              peristiwa.darurat ? "pola-titik" : "pola-titik-gelap"
            }`}
          />
          <div className="relative mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-bold underline-offset-4 hover:underline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Beranda
            </Link>

            <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div className="max-w-3xl">
                {peristiwa.darurat && (
                  <span className="inline-block rounded-md bg-white px-2 py-1">
                    <Stempel warna="cap">Segera</Stempel>
                  </span>
                )}
                <h1 className="mt-3 text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                  {peristiwa.judul}
                </h1>
                <p className="mt-3 max-w-2xl text-lg opacity-90">
                  {peristiwa.deskripsi}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2 text-sm font-bold text-tinta">
                  <li className="rounded-full border-2 border-tinta bg-white px-3.5 py-1.5">
                    {langkah.length} urusan
                  </li>
                  <li className="rounded-full border-2 border-tinta bg-white px-3.5 py-1.5">
                    perkiraan {totalHari} hari kerja
                  </li>
                </ul>
                <div className="mt-6">
                  <AksiRencana idRencana={peristiwa.id} judul={peristiwa.judul} />
                </div>
              </div>

              <span className="tebal hidden h-28 w-28 shrink-0 items-center justify-center rounded-3xl bg-white text-tinta md:flex">
                <IkonPeristiwa id={peristiwa.id} className="h-14 w-14" />
              </span>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
          {peristiwa.darurat && (
            <div className="tebal-cap mt-8 max-w-3xl rounded-2xl bg-panel p-5">
              <p className="font-bold text-cap">Mode darurat</p>
              <p className="mt-1">
                Kerjakan urusan bertanda SEGERA lebih dulu. Sisanya bisa
                menyusul setelah situasi terkendali.
              </p>
            </div>
          )}

          <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
            <div>
              {kejadian && (
                <PanelTenggat
                  idRencana={peristiwa.id}
                  kejadian={kejadian}
                  items={items}
                  tanggalLink={tanggalLink}
                />
              )}
              <DaftarRencana items={items} kejadian={kejadian} />
            </div>
            <aside className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
              <DaftarDokumen
                idRencana={peristiwa.id}
                judulRencana={peristiwa.judul}
                dokumen={dokumen}
              />
            </aside>
          </div>
        </div>
      </div>

      {/* Hanya tampil saat dicetak */}
      <LembarCetak
        idRencana={peristiwa.id}
        judul={peristiwa.judul}
        deskripsi={peristiwa.deskripsi}
        totalHari={totalHari}
        items={itemsCetak}
        dokumen={dokumen}
        kejadian={kejadian}
      />
    </main>
  );
}