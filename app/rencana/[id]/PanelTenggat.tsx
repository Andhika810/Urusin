"use client";

import { useEffect } from "react";
import { CalendarDays, Check } from "lucide-react";
import { useProgres } from "@/lib/progres";
import { useTanggalKejadian } from "@/lib/tanggalKejadian";
import {
  bacaTanggal,
  formatPanjang,
  gayaBatas,
  hitungBatas,
  kapital,
  selisihHari,
  statusBatas,
  teksSisa,
} from "@/lib/tenggat";
import type { Kejadian } from "@/data/tenggat";
import type { ItemRencana } from "./DaftarRencana";

export default function PanelTenggat({
  idRencana,
  kejadian,
  items,
  tanggalLink,
}: {
  idRencana: string;
  kejadian: Kejadian;
  items: ItemRencana[];
  tanggalLink: string | null;
}) {
  const { tanggal, atur, hapus, aturJikaKosong } = useTanggalKejadian();
  const { progres } = useProgres();

  // Tanggal dari link yang dibagikan: dipakai hanya jika kamu belum punya
  // tanggal tersimpan di browser ini
  useEffect(() => {
    if (tanggalLink) aturJikaKosong(idRencana, tanggalLink);
  }, [tanggalLink, idRencana, aturJikaKosong]);

  const nilai = tanggal[idRencana] ?? "";
  const acuan = nilai ? bacaTanggal(nilai) : null;
  const idInput = `tanggal-${kejadian.kunci}`;

  const daftar = acuan
    ? items
        .flatMap((item) => {
          const t = item.tenggat;
          if (!t || t.acuan !== kejadian.kunci) return [];
          const batas = hitungBatas(acuan, t);
          const selesai = (progres[item.id] ?? [])
            .slice(0, item.jumlahLangkah)
            .filter(Boolean).length;
          const tuntas = item.jumlahLangkah > 0 && selesai >= item.jumlahLangkah;
          return [{ item, t, batas, sisa: selisihHari(batas), tuntas }];
        })
        .sort((a, b) =>
          a.tuntas === b.tuntas
            ? a.batas.getTime() - b.batas.getTime()
            : a.tuntas
              ? 1
              : -1
        )
    : [];

  return (
    <section className="tebal mb-8 rounded-3xl bg-madu p-5 sm:p-6">
      <div className="flex items-start gap-4">
        <span className="tebal flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white">
          <CalendarDays className="h-6 w-6" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <label htmlFor={idInput} className="text-lg font-bold">
            {kejadian.label}
          </label>
          <p className="mt-1 text-sm text-tinta/80">{kejadian.petunjuk}</p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <input
              id={idInput}
              type="date"
              value={nilai}
              onChange={(e) =>
                e.target.value ? atur(idRencana, e.target.value) : hapus(idRencana)
              }
              className="rounded-xl border-2 border-tinta bg-white px-3 py-2 font-bold"
            />
            {nilai && (
              <button
                type="button"
                onClick={() => hapus(idRencana)}
                className="text-sm font-bold underline underline-offset-4"
              >
                Hapus tanggal
              </button>
            )}
          </div>
        </div>
      </div>

      {acuan && daftar.length > 0 && (
        <div className="mt-6">
          <h3 className="font-bold">Tenggatmu</h3>
          <ul className="mt-3 space-y-3">
            {daftar.map(({ item, t, batas, sisa, tuntas }) => {
              const status = tuntas ? "selesai" : statusBatas(sisa);
              return (
                <li
                  key={item.id}
                  className="rounded-2xl border-2 border-tinta bg-white p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <p className="font-bold">{item.judul}</p>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border-2 border-tinta px-3 py-0.5 text-sm font-bold ${gayaBatas[status]}`}
                    >
                      {tuntas && <Check className="h-4 w-4" aria-hidden="true" />}
                      {tuntas ? "Sudah selesai" : kapital(teksSisa(sisa))}
                    </span>
                  </div>
                  <p className="mt-1 font-bold">{formatPanjang(batas)}</p>
                  <p className="mt-1 text-sm text-redup">{t.keterangan}</p>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 text-sm text-tinta/80">
            Hitungan ini perkiraan. Hari kerja belum memperhitungkan libur
            nasional, jadi beri jarak aman dan konfirmasi ke instansi.
          </p>
        </div>
      )}
    </section>
  );
}