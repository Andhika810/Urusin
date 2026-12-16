"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useParams } from "next/navigation";
import { CalendarDays, Check, Clock, RotateCcw, Wallet } from "lucide-react";
import Stempel from "@/app/Stempel";
import { useProgres } from "@/lib/progres";
import { useDokumenSiap } from "@/lib/dokumenSiap";
import { catatRencanaDibuka } from "@/lib/rencanaDibuka";
import { useTanggalKejadian } from "@/lib/tanggalKejadian";
import {
  aturanTeks,
  bacaTanggal,
  formatPendek,
  gayaBatas,
  hitungBatas,
  selisihHari,
  statusBatas,
  teksSisa,
} from "@/lib/tenggat";
import type { Kejadian, Tenggat } from "@/data/tenggat";

export type ItemRencana = {
  id: string;
  judul: string;
  ringkasan: string;
  biaya: string;
  estimasiHari: number;
  setelah: string[];
  jumlahLangkah: number;
  segera: boolean;
  tenggat: Tenggat | null;
};

export default function DaftarRencana({
  items,
  kejadian,
}: {
  items: ItemRencana[];
  kejadian: Kejadian | null;
}) {
  const { id: idRencana } = useParams<{ id: string }>();
  const { progres, kosongkan: kosongkanProgres } = useProgres();
  const { dokumenSiap, kosongkan: kosongkanDokumen } = useDokumenSiap();
  const { tanggal } = useTanggalKejadian();

  const nilaiTanggal = tanggal[idRencana];
  const acuan = nilaiTanggal ? bacaTanggal(nilaiTanggal) : null;

  // Catat bahwa rencana ini sedang dibuka, supaya muncul di "Lanjutkan"
  useEffect(() => {
    catatRencanaDibuka(idRencana);
  }, [idRencana]);

  const status = items.map((item) => {
    const selesai = (progres[item.id] ?? [])
      .slice(0, item.jumlahLangkah)
      .filter(Boolean).length;
    return {
      selesai,
      tuntas: item.jumlahLangkah > 0 && selesai >= item.jumlahLangkah,
    };
  });

  const urusanTuntas = status.filter((s) => s.tuntas).length;
  const persen = items.length
    ? Math.round((urusanTuntas / items.length) * 100)
    : 0;

  const adaProgres =
    status.some((s) => s.selesai > 0) ||
    (dokumenSiap[idRencana]?.length ?? 0) > 0;

  function mulaiUlang() {
    const yakin = window.confirm(
      "Mulai ulang rencana ini? Semua centangan langkah dan dokumen di rencana ini akan dihapus. Urusan yang sama di rencana lain ikut ter-reset. Tanggal yang kamu isi tidak ikut terhapus."
    );
    if (!yakin) return;
    kosongkanProgres(items.map((i) => i.id));
    kosongkanDokumen(idRencana);
  }

  return (
    <div>
      <div className="rounded-3xl border border-garis bg-panel p-5">
        <div className="flex items-baseline justify-between gap-4">
          <p className="font-bold">
            {urusanTuntas} dari {items.length} urusan selesai
          </p>
          <p className="text-sm text-redup">{persen}%</p>
        </div>
        <div
          className="mt-3 h-2 overflow-hidden rounded-full bg-garis"
          role="progressbar"
          aria-label="Progres rencana"
          aria-valuenow={persen}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full rounded-full bg-hijau transition-all"
            style={{ width: `${persen}%` }}
          />
        </div>
      </div>

      <ol className="mt-8">
        {items.map((item, i) => {
          const { selesai, tuntas } = status[i];
          const mendesak = item.segera && !tuntas;
          const berjalan = selesai > 0 && !tuntas;
          const terakhir = i === items.length - 1;

          const punyaTenggat =
            kejadian !== null &&
            item.tenggat !== null &&
            item.tenggat.acuan === kejadian.kunci;
          const batas =
            punyaTenggat && acuan && item.tenggat
              ? hitungBatas(acuan, item.tenggat)
              : null;
          const sisa = batas ? selisihHari(batas) : 0;

          return (
            <li key={item.id} className="relative pb-5 pl-14">
              {!terakhir && (
                <span
                  aria-hidden="true"
                  className={`absolute left-[1.0625rem] top-12 -bottom-3 w-0.5 ${
                    tuntas ? "bg-hijau" : "bg-garis"
                  }`}
                />
              )}
              <span
                aria-hidden="true"
                className={`absolute left-0 top-3 flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ${
                  tuntas
                    ? "bg-hijau text-white"
                    : mendesak
                      ? "bg-cap text-white"
                      : berjalan
                        ? "bg-stabilo text-tinta"
                        : "bg-tinta text-white"
                }`}
              >
                {tuntas ? <Check className="h-5 w-5" /> : i + 1}
              </span>

              <Link
                href={`/urusan/${item.id}`}
                className={`group block rounded-2xl border-2 p-4 transition-colors hover:border-tinta sm:p-5 ${
                  tuntas
                    ? "border-hijau/30 bg-daun/50"
                    : mendesak
                      ? "border-cap bg-panel"
                      : "border-garis bg-panel"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3
                    className={`text-lg font-bold leading-snug ${
                      tuntas ? "text-redup line-through decoration-2" : ""
                    }`}
                  >
                    {item.judul}
                  </h3>
                  {tuntas && <Stempel warna="hijau">Selesai</Stempel>}
                  {mendesak && <Stempel warna="cap">Segera</Stempel>}
                </div>

                <p className="mt-1 text-redup">{item.ringkasan}</p>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-redup">
                  <span className="inline-flex items-center gap-1.5">
                    <Wallet className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {item.biaya}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {item.estimasiHari} hari
                  </span>
                </div>

                {punyaTenggat && item.tenggat && kejadian && (
                  <p className="mt-3">
                    {batas ? (
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border-2 border-tinta px-3 py-1 text-sm font-bold ${
                          gayaBatas[tuntas ? "selesai" : statusBatas(sisa)]
                        }`}
                      >
                        <CalendarDays
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        Batas {formatPendek(batas)} ·{" "}
                        {tuntas ? "sudah selesai" : teksSisa(sisa)}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-sm font-bold text-redup">
                        <CalendarDays
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        {aturanTeks(item.tenggat, kejadian)}. Isi tanggal di
                        atas untuk menghitungnya.
                      </span>
                    )}
                  </p>
                )}

                {berjalan && (
                  <p className="mt-3">
                    <span className="rounded bg-stabilo px-2 py-0.5 text-sm font-bold">
                      Sedang dikerjakan {selesai}/{item.jumlahLangkah} langkah
                    </span>
                  </p>
                )}

                {item.setelah.length > 0 && !tuntas && (
                  <p className="mt-3 text-sm text-redup">
                    Kerjakan setelah:{" "}
                    <span className="font-bold text-tinta">
                      {item.setelah.join(", ")}
                    </span>
                  </p>
                )}
              </Link>
            </li>
          );
        })}
      </ol>

      {adaProgres && (
        <button
          type="button"
          onClick={mulaiUlang}
          className="inline-flex items-center gap-2 text-sm font-bold text-cap underline-offset-4 hover:underline"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Mulai ulang rencana
        </button>
      )}
    </div>
  );
}