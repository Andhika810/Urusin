"use client";

import { useSyncExternalStore } from "react";
import { useProgres } from "@/lib/progres";
import { useDokumenSiap } from "@/lib/dokumenSiap";
import { useTanggalKejadian } from "@/lib/tanggalKejadian";
import {
  bacaTanggal,
  formatPanjang,
  formatPendek,
  hitungBatas,
  selisihHari,
  teksSisa,
} from "@/lib/tenggat";
import type { Kejadian, Tenggat } from "@/data/tenggat";
import type { DokumenGabungan } from "@/lib/rencana";

export type ItemCetak = {
  id: string;
  judul: string;
  biaya: string;
  estimasiHari: number;
  setelah: string[];
  langkah: string[];
  sumberResmi: string;
  terakhirDiperbarui: string;
  tenggat: Tenggat | null;
};

// Tanggal cetak dibaca di browser tanpa useEffect
const langgananKosong = () => () => {};
function hariIni(): string {
  return new Date().toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function namaSitus(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function formatIso(iso: string): string {
  const tgl = bacaTanggal(iso);
  return tgl ? formatPendek(tgl) : iso;
}

function Kotak({ isi }: { isi: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center border-2 border-black text-[11px] font-bold leading-none"
    >
      {isi ? "✓" : ""}
    </span>
  );
}

export default function LembarCetak({
  idRencana,
  judul,
  deskripsi,
  totalHari,
  items,
  dokumen,
  kejadian,
}: {
  idRencana: string;
  judul: string;
  deskripsi: string;
  totalHari: number;
  items: ItemCetak[];
  dokumen: DokumenGabungan[];
  kejadian: Kejadian | null;
}) {
  const { progres } = useProgres();
  const { dokumenSiap } = useDokumenSiap();
  const { tanggal } = useTanggalKejadian();
  const dicetak = useSyncExternalStore(langgananKosong, hariIni, () => "");

  const nilaiTanggal = tanggal[idRencana];
  const acuan = kejadian && nilaiTanggal ? bacaTanggal(nilaiTanggal) : null;
  const siap = dokumenSiap[idRencana] ?? [];

  const daftarBatas =
    acuan && kejadian
      ? items
          .flatMap((item) => {
            if (!item.tenggat || item.tenggat.acuan !== kejadian.kunci) return [];
            const batas = hitungBatas(acuan, item.tenggat);
            return [{ judul: item.judul, batas, sisa: selisihHari(batas) }];
          })
          .sort((a, b) => a.batas.getTime() - b.batas.getTime())
      : [];

  return (
    <div className="hidden text-black print:block">
      <header className="border-b-2 border-black pb-3">
        <p className="text-sm font-bold">Urusin · Panduan urusan dokumen</p>
        <h1 className="mt-1 text-3xl font-bold">Rencana: {judul}</h1>
        <p className="mt-1 text-sm">{deskripsi}</p>
        <p className="mt-1 text-xs">
          {items.length} urusan · perkiraan {totalHari} hari kerja
          {dicetak && ` · dicetak ${dicetak}`}
        </p>
      </header>

      {kejadian && acuan && (
        <section className="mt-5 break-inside-avoid">
          <h2 className="text-lg font-bold">
            {kejadian.label}: {formatPanjang(acuan)}
          </h2>
          {daftarBatas.length > 0 && (
            <ul className="mt-2 space-y-1 text-sm">
              {daftarBatas.map((d) => (
                <li key={d.judul}>
                  <span className="font-bold">{d.judul}</span>: paling lambat{" "}
                  {formatPanjang(d.batas)} ({teksSisa(d.sisa)})
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      <section className="mt-6">
        <h2 className="text-lg font-bold">Dokumen yang dibawa</h2>
        {dokumen.length === 0 ? (
          <p className="mt-2 text-sm">Tidak ada dokumen khusus.</p>
        ) : (
          <ul className="mt-2 columns-2 gap-6 text-sm">
            {dokumen.map((d) => (
              <li
                key={d.nama}
                className="mb-1.5 flex break-inside-avoid items-start gap-2"
              >
                <Kotak isi={siap.includes(d.nama)} />
                <span>{d.nama}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-6">
        <h2 className="text-lg font-bold">Urusan, urut pengerjaan</h2>
        <ol className="mt-3 space-y-4">
          {items.map((item, i) => {
            const selesai = progres[item.id] ?? [];
            const batas =
              acuan &&
              kejadian &&
              item.tenggat &&
              item.tenggat.acuan === kejadian.kunci
                ? hitungBatas(acuan, item.tenggat)
                : null;
            return (
              <li key={item.id} className="break-inside-avoid border-2 border-black p-3">
                <p className="font-bold">
                  {i + 1}. {item.judul}
                </p>
                <p className="mt-0.5 text-xs">
                  Biaya: {item.biaya} · Estimasi: {item.estimasiHari} hari
                  {batas && ` · Batas: ${formatPanjang(batas)}`}
                </p>
                {item.setelah.length > 0 && (
                  <p className="text-xs">
                    Kerjakan setelah: {item.setelah.join(", ")}
                  </p>
                )}
                <ul className="mt-2 space-y-1 text-sm">
                  {item.langkah.map((l, j) => (
                    <li key={j} className="flex items-start gap-2">
                      <Kotak isi={selesai[j] ?? false} />
                      <span>{l}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-xs">
                  Sumber: {namaSitus(item.sumberResmi)} · diperbarui{" "}
                  {formatIso(item.terakhirDiperbarui)}
                </p>
              </li>
            );
          })}
        </ol>
      </section>

      <p className="mt-6 border-t border-black pt-3 text-xs">
        Prosedur dan biaya bisa berbeda tiap daerah dan sewaktu-waktu berubah.
        Konfirmasi ke instansi terkait sebelum mengurus. Dibuat dengan Urusin.
      </p>
    </div>
  );
}