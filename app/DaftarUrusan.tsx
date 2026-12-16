"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import type { Urusan } from "@/data/urusan";
import { gayaKategori, labelKategori, type Kategori } from "@/data/kategori";
import { cocok, teksCari } from "@/lib/cari";
import { IkonKategori } from "@/lib/tampilan";
import Stempel from "./Stempel";

function TombolKategori({
  aktif,
  onClick,
  label,
  jumlah,
  warna,
}: {
  aktif: boolean;
  onClick: () => void;
  label: string;
  jumlah: number;
  warna?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={aktif}
      className={`flex shrink-0 items-center gap-2.5 rounded-full border-2 px-4 py-2 text-sm font-bold transition-colors lg:w-full lg:rounded-xl ${
        aktif
          ? "border-tinta bg-tinta text-white"
          : "border-garis bg-panel hover:border-tinta"
      }`}
    >
      {warna && (
        <span
          aria-hidden="true"
          className={`h-3 w-3 rounded-full border border-tinta ${warna}`}
        />
      )}
      <span>{label}</span>
      <span
        className={`ml-auto text-xs ${aktif ? "text-white/70" : "text-redup"}`}
      >
        {jumlah}
      </span>
    </button>
  );
}

function KartuUrusan({ u }: { u: Urusan }) {
  const g = gayaKategori[u.kategori];
  return (
    <Link
      href={`/urusan/${u.id}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border-2 border-garis bg-panel py-5 pl-7 pr-5 transition-all hover:-translate-y-0.5 hover:border-tinta hover:shadow-lg"
    >
      <span
        aria-hidden="true"
        className={`absolute inset-y-0 left-0 w-2 ${g.tebal}`}
      />
      {u.segera && (
        <div className="mb-2">
          <Stempel warna="cap">Segera</Stempel>
        </div>
      )}
      <h3 className="text-lg font-bold leading-snug">{u.judul}</h3>
      <p className="mt-2 line-clamp-2 text-redup">{u.ringkasan}</p>

      <div className="mt-auto flex items-end justify-between gap-3 pt-5">
        <ul className="flex flex-wrap gap-2 text-xs font-bold">
          <li className="rounded-full bg-kertas px-2.5 py-1">
            {u.langkah.length} langkah
          </li>
          <li className="rounded-full bg-kertas px-2.5 py-1">
            {u.dokumen.length} dokumen
          </li>
          <li className="rounded-full bg-kertas px-2.5 py-1">
            {u.estimasiHari} hari
          </li>
        </ul>
        <ArrowRight
          className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}

export default function DaftarUrusan({
  urusan,
  kataAwal = "",
  kategoriAwal = "semua",
}: {
  urusan: Urusan[];
  kataAwal?: string;
  kategoriAwal?: Kategori | "semua";
}) {
  const [kata, setKata] = useState(kataAwal);
  const [kategori, setKategori] = useState<Kategori | "semua">(kategoriAwal);

  const semuaKategori = (Object.keys(labelKategori) as Kategori[]).filter(
    (k) => urusan.some((u) => u.kategori === k)
  );
  const jumlahPer = (k: Kategori) =>
    urusan.filter((u) => u.kategori === k).length;

  const hasil = urusan.filter(
    (u) =>
      (kategori === "semua" || u.kategori === kategori) &&
      cocok(teksCari(u), kata)
  );

  const adaFilter = kategori !== "semua" || kata.trim() !== "";
  const dikelompokkan = !adaFilter;

  function hapusFilter() {
    setKata("");
    setKategori("semua");
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[16rem_minmax(0,1fr)] lg:items-start lg:gap-10">
      {/* Panel filter */}
      <aside className="lg:sticky lg:top-24">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-redup"
            aria-hidden="true"
          />
          <input
            type="search"
            value={kata}
            onChange={(e) => setKata(e.target.value)}
            placeholder="Cari: sim, bpjs, kartu"
            aria-label="Cari urusan"
            className="w-full rounded-full border-2 border-tinta bg-panel py-3 pl-12 pr-4 placeholder:text-redup"
          />
        </div>

        <p className="mt-6 hidden text-sm font-bold text-redup lg:block">
          Kategori
        </p>
        <div className="-mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:mt-3 lg:flex-col lg:gap-1.5 lg:overflow-visible lg:px-0 lg:pb-0">
          <TombolKategori
            aktif={kategori === "semua"}
            onClick={() => setKategori("semua")}
            label="Semua"
            jumlah={urusan.length}
          />
          {semuaKategori.map((k) => (
            <TombolKategori
              key={k}
              aktif={kategori === k}
              onClick={() => setKategori(k)}
              label={labelKategori[k]}
              jumlah={jumlahPer(k)}
              warna={gayaKategori[k].tebal}
            />
          ))}
        </div>
      </aside>

      {/* Hasil */}
      <div>
        {hasil.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-garis bg-panel p-10 text-center">
            <p className="text-lg font-bold">Tidak ada urusan yang cocok.</p>
            <p className="mt-1 text-redup">
              Coba kata kunci lain atau hapus filter.
            </p>
            <button
              type="button"
              onClick={hapusFilter}
              className="mt-5 rounded-full bg-tinta px-5 py-2.5 text-sm font-bold text-white"
            >
              Hapus filter
            </button>
          </div>
        ) : dikelompokkan ? (
          <div className="space-y-14">
            {semuaKategori.map((k) => {
              const daftar = hasil.filter((u) => u.kategori === k);
              if (daftar.length === 0) return null;
              const g = gayaKategori[k];
              return (
                <section key={k} aria-labelledby={`kat-${k}`}>
                  <div
                    className={`flex items-center gap-4 rounded-2xl border-2 border-tinta p-3 pr-5 ${g.lembut}`}
                  >
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-tinta ${g.tebal}`}
                    >
                      <IkonKategori kategori={k} className="h-6 w-6" />
                    </span>
                    <h2 id={`kat-${k}`} className="text-xl font-bold">
                      {labelKategori[k]}
                    </h2>
                    <span className="ml-auto text-sm font-bold">
                      {daftar.length} panduan
                    </span>
                  </div>
                  <ul className="mt-5 grid gap-4 md:grid-cols-2">
                    {daftar.map((u) => (
                      <li key={u.id}>
                        <KartuUrusan u={u} />
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-bold">
                {hasil.length} dari {urusan.length} panduan
              </p>
              <button
                type="button"
                onClick={hapusFilter}
                className="rounded-full border-2 border-tinta px-4 py-1.5 text-sm font-bold hover:bg-tinta hover:text-white"
              >
                Hapus filter
              </button>
            </div>
            <ul className="mt-5 grid gap-4 md:grid-cols-2">
              {hasil.map((u) => (
                <li key={u.id}>
                  <KartuUrusan u={u} />
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}