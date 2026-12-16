import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  ExternalLink,
  Flag,
  MapPin,
  Wallet,
} from "lucide-react";
import { daftarUrusan, type Urusan } from "@/data/urusan";
import { gayaKategori, labelKategori } from "@/data/kategori";
import { kantorUrusan, linkPeta } from "@/data/kantor";
import { IkonKategori } from "@/lib/tampilan";
import Stempel from "@/app/Stempel";
import Checklist from "./Checklist";

function namaSitus(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function formatTanggal(iso: string): string {
  const tanggal = new Date(iso);
  if (Number.isNaN(tanggal.getTime())) return iso;
  return tanggal.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default async function DetailUrusan({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const urusan = daftarUrusan.find((u) => u.id === id);

  if (!urusan) notFound();

  const g = gayaKategori[urusan.kategori];
  const kantor = kantorUrusan[urusan.id];

  const prasyarat = urusan.syarat
    .map((idSyarat) => daftarUrusan.find((u) => u.id === idSyarat))
    .filter((u): u is Urusan => u !== undefined);

  return (
    <main>
      <section
        className={`relative overflow-hidden border-b-2 border-tinta text-tinta ${g.tebal}`}
      >
        <div aria-hidden="true" className="pola-titik-gelap absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
          <Link
            href="/urusan"
            className="inline-flex items-center gap-2 text-sm font-bold underline-offset-4 hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Semua panduan
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-tinta bg-white px-3.5 py-1 text-sm font-bold">
              <IkonKategori kategori={urusan.kategori} className="h-4 w-4" />
              {labelKategori[urusan.kategori]}
            </span>
            {urusan.segera && (
              <span className="rounded-md bg-white px-2 py-1">
                <Stempel warna="cap">Segera</Stempel>
              </span>
            )}
          </div>

          <h1 className="mt-4 max-w-3xl text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            {urusan.judul}
          </h1>
          <p className="mt-3 max-w-2xl text-lg opacity-90">
            {urusan.ringkasan}
          </p>

          <dl className="mt-8 grid max-w-2xl gap-4 sm:grid-cols-2">
            <div className="tebal rounded-2xl bg-white p-4">
              <dt className="flex items-center gap-2 text-sm text-redup">
                <Wallet className="h-4 w-4" aria-hidden="true" />
                Biaya
              </dt>
              <dd className="mt-1 font-bold">{urusan.biaya}</dd>
            </div>
            <div className="tebal rounded-2xl bg-white p-4">
              <dt className="flex items-center gap-2 text-sm text-redup">
                <Clock className="h-4 w-4" aria-hidden="true" />
                Estimasi
              </dt>
              <dd className="mt-1 font-bold">{urusan.estimasiHari} hari</dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-20 pt-10 sm:px-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        <section>
          {prasyarat.length > 0 && (
            <div className="tebal mb-8 rounded-2xl bg-madu p-4">
              <p className="font-bold">Biasanya dikerjakan setelah:</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {prasyarat.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/urusan/${p.id}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-bold hover:underline"
                    >
                      {p.judul}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <h2 className="text-2xl font-bold">Langkah-langkah</h2>
          <div className="mt-4">
            <Checklist idUrusan={urusan.id} langkah={urusan.langkah} />
          </div>
        </section>

        <aside className="space-y-5 lg:sticky lg:top-24">
          {kantor && (
            <section className="tebal rounded-3xl bg-sky p-5">
              <h2 className="text-lg font-bold">Cari kantornya</h2>
              {kantor.catatan && (
                <p className="mt-1 text-sm">{kantor.catatan}</p>
              )}
              <a
                href={linkPeta(kantor.kueri)}
                target="_blank"
                rel="noreferrer"
                className="tebal tebal-hover mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-left font-bold"
              >
                <MapPin className="h-5 w-5 shrink-0" aria-hidden="true" />
                Cari {kantor.nama} terdekat
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </section>
          )}

          {urusan.dokumen.length > 0 && (
            <section className="tebal rounded-3xl bg-panel p-5">
              <h2 className="text-lg font-bold">Dokumen yang disiapkan</h2>
              <ul className="mt-3 space-y-2">
                {urusan.dokumen.map((d) => (
                  <li key={d} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className={`mt-2 h-2.5 w-2.5 shrink-0 rounded-full border border-tinta ${g.tebal}`}
                    />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {urusan.menghasilkan && urusan.menghasilkan.length > 0 && (
            <section className="tebal rounded-3xl bg-daun p-5">
              <h2 className="text-lg font-bold">Setelah selesai kamu dapat</h2>
              <ul className="mt-3 space-y-2">
                {urusan.menghasilkan.map((h) => (
                  <li key={h} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-hijau"
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="tebal rounded-3xl bg-panel p-5">
            <h2 className="text-lg font-bold">Sumber</h2>
            <a
              href={urusan.sumberResmi}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-2 font-bold underline underline-offset-4"
            >
              {namaSitus(urusan.sumberResmi)}
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <p className="mt-3 text-sm text-redup">
              Terakhir diperbarui {formatTanggal(urusan.terakhirDiperbarui)}.
              Prosedur bisa berbeda tiap daerah, cek ke instansi setempat.
            </p>
            <Link
              href={`/tentang?urusan=${urusan.id}#lapor`}
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold underline underline-offset-4"
            >
              <Flag className="h-4 w-4" aria-hidden="true" />
              Laporkan data keliru
            </Link>
          </section>
        </aside>
      </div>
    </main>
  );
}