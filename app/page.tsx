import Link from "next/link";
import {
  ArrowRight,
  Banknote,
  Bookmark,
  ClipboardList,
  Compass,
  ListOrdered,
  type LucideIcon,
} from "lucide-react";
import { daftarUrusan, daftarPeristiwa, type Urusan } from "@/data/urusan";
import { gayaKategori, labelKategori, type Kategori } from "@/data/kategori";
import { IkonKategori, IkonPeristiwa, warnaUntuk } from "@/lib/tampilan";
import LanjutkanRencana from "./LanjutkanRencana";
import Stempel from "./Stempel";

const caraKerja: {
  judul: string;
  isi: string;
  ikon: LucideIcon;
  warna: string;
}[] = [
  {
    judul: "Pilih situasimu",
    isi: "Pindah kota, menikah, punya anak, atau dompet hilang. Atau cari urusan tertentu lewat kolom pencarian di atas.",
    ikon: Compass,
    warna: "bg-pink",
  },
  {
    judul: "Ikuti urutannya",
    isi: "Urusin menyusun urusan sesuai syaratnya, jadi kamu tahu mana yang harus duluan dan mana yang bisa menyusul.",
    ikon: ListOrdered,
    warna: "bg-stabilo",
  },
  {
    judul: "Siapkan sekaligus",
    isi: "Dokumen dari semua urusan digabung jadi satu daftar, lengkap dengan biaya dan estimasi waktu tiap urusan.",
    ikon: ClipboardList,
    warna: "bg-tosca",
  },
];

const keunggulan: {
  judul: string;
  isi: string;
  ikon: LucideIcon;
  warna: string;
}[] = [
  {
    judul: "Urutan otomatis",
    isi: "Tidak perlu menebak mana yang harus duluan. Urutannya dihitung dari syarat tiap urusan.",
    ikon: ListOrdered,
    warna: "bg-stabilo",
  },
  {
    judul: "Satu daftar dokumen",
    isi: "Dokumen yang sama di banyak urusan digabung, dan yang dihasilkan urusan sebelumnya tidak ditagih lagi.",
    ikon: ClipboardList,
    warna: "bg-pink",
  },
  {
    judul: "Biaya dan waktu jelas",
    isi: "Tiap panduan mencantumkan biaya dan estimasi waktu dari sumber yang dirujuk, lengkap dengan tanggal pembaruan.",
    ikon: Banknote,
    warna: "bg-sky",
  },
  {
    judul: "Progres tersimpan",
    isi: "Centang langkah dan dokumen, lalu lanjutkan kapan saja di perangkat yang sama. Tanpa perlu daftar akun.",
    ikon: Bookmark,
    warna: "bg-oranye",
  },
];

function urusanDari(idList: string[]): Urusan[] {
  return idList
    .map((id) => daftarUrusan.find((u) => u.id === id))
    .filter((u): u is Urusan => u !== undefined);
}

export default function Home() {
  const dataRencana = daftarPeristiwa.map((p) => ({
    id: p.id,
    judul: p.judul,
    urusan: urusanDari(p.urusan).map((u) => ({
      id: u.id,
      jumlahLangkah: u.langkah.length,
    })),
  }));

  const darurat = daftarPeristiwa.find((p) => p.darurat);
  const biasa = daftarPeristiwa.filter((p) => !p.darurat);
  const urusanDarurat = darurat ? urusanDari(darurat.urusan) : [];

  const kategoriAda = (Object.keys(labelKategori) as Kategori[])
    .map((k) => ({
      k,
      jumlah: daftarUrusan.filter((u) => u.kategori === k).length,
    }))
    .filter((x) => x.jumlah > 0);

  const angka = [
    { nilai: String(daftarUrusan.length), label: "Panduan siap pakai", warna: "bg-pink" },
    { nilai: String(daftarPeristiwa.length), label: "Situasi hidup", warna: "bg-tosca" },
    { nilai: String(kategoriAda.length), label: "Kategori urusan", warna: "bg-sky" },
    { nilai: "Tanpa", label: "daftar akun", warna: "bg-oranye" },
  ];

  return (
    <main>
      {/* ===== Hero ===== */}
      <section className="relative overflow-hidden bg-tinta text-white">
        <div aria-hidden="true" className="pola-titik absolute inset-0" />
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 hidden h-80 w-80 rounded-full bg-tosca lg:block"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
          <div>
            <p className="inline-flex rounded-full bg-stabilo px-4 py-1.5 text-sm font-bold text-tinta">
              Panduan urusan dokumen di Indonesia
            </p>
            <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.15] tracking-tight sm:text-6xl lg:text-7xl">
              Urus dokumen tanpa{" "}
              <span className="box-decoration-clone rounded-2xl bg-stabilo px-3 text-tinta">
                bolak-balik.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/80">
              Urusin menyusun urutan, dokumen, dan biaya untuk urusan hidupmu:
              pindah kota, menikah, punya anak, sampai dompet hilang.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/#situasi"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-stabilo px-6 py-3.5 font-bold text-tinta transition-transform hover:-translate-y-0.5"
              >
                Pilih situasimu
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <Link
                href="/urusan"
                className="inline-flex items-center justify-center rounded-full border-2 border-white/40 px-6 py-3.5 font-bold transition-colors hover:border-white"
              >
                Lihat semua panduan
              </Link>
            </div>

            <p className="mt-8 text-sm font-bold text-white/60">
              Atau langsung ke:
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {daftarPeristiwa.map((p) => (
                <li key={p.id}>
                  <Link
                    href={`/rencana/${p.id}`}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition-transform hover:-translate-y-0.5 ${warnaUntuk(
                      p.id
                    )} ${p.darurat ? "text-white" : "text-tinta"}`}
                  >
                    <IkonPeristiwa id={p.id} className="h-4 w-4" />
                    {p.judul}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contoh kartu rencana */}
          <div className="relative mx-auto w-full max-w-md lg:justify-self-end">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-3 translate-y-3 rotate-3 rounded-3xl bg-pink"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -translate-x-2 translate-y-5 -rotate-3 rounded-3xl bg-tosca"
            />
            <div className="tebal-kuning relative rounded-3xl bg-panel p-6 text-tinta sm:p-7">
              <div className="flex items-start justify-between">
                <Stempel warna="cap">Segera</Stempel>
                {darurat && (
                  <IkonPeristiwa
                    id={darurat.id}
                    className="h-7 w-7 text-cap"
                  />
                )}
              </div>
              <p className="mt-4 text-2xl font-bold leading-tight">
                {darurat?.judul ?? "Rencana urusanmu"}
              </p>
              <ol className="mt-5 space-y-3">
                {urusanDarurat.slice(0, 3).map((u, i) => (
                  <li
                    key={u.id}
                    className="flex items-center gap-3 rounded-2xl bg-kertas px-3 py-2.5"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cap text-sm font-bold text-white">
                      {i + 1}
                    </span>
                    <span className="font-bold">{u.judul}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-5 text-sm text-redup">
                {urusanDarurat.length} urusan, urutannya sudah disusun.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Pita angka ===== */}
      <section aria-label="Ringkasan" className="border-y-2 border-tinta">
        <ul className="grid grid-cols-2 gap-[2px] bg-tinta md:grid-cols-4">
          {angka.map((a) => (
            <li
              key={a.label}
              className={`${a.warna} px-4 py-6 text-center sm:py-8`}
            >
              <p className="text-4xl font-bold sm:text-5xl">{a.nilai}</p>
              <p className="mt-1 text-sm font-bold">{a.label}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ===== Lanjutkan (hanya muncul jika ada rencana berjalan) ===== */}
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <LanjutkanRencana rencana={dataRencana} />
      </div>

      {/* ===== Situasi ===== */}
      <section id="situasi" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
          Mulai dari{" "}
          <span className="box-decoration-clone rounded-xl bg-stabilo px-2">
            situasimu
          </span>
        </h2>
        <p className="mt-4 max-w-xl text-lg text-redup">
          Ceritakan apa yang terjadi, Urusin menyiapkan rencananya.
        </p>

        {darurat && (
          <Link
            href={`/rencana/${darurat.id}`}
            className="tebal-cap group mt-10 grid gap-8 rounded-3xl bg-panel p-6 transition-transform hover:-translate-y-1 sm:p-8 lg:grid-cols-2 lg:items-center"
          >
            <div>
              <div className="flex items-center gap-3">
                <Stempel warna="cap">Segera</Stempel>
                <IkonPeristiwa id={darurat.id} className="h-7 w-7 text-cap" />
              </div>
              <h3 className="mt-4 text-3xl font-bold leading-tight">
                {darurat.judul}
              </h3>
              <p className="mt-2 max-w-md text-redup">{darurat.deskripsi}</p>
              <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-cap px-5 py-3 font-bold text-white">
                Mulai dari sini
                <ArrowRight
                  className="h-5 w-5 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </p>
            </div>
            <ol className="space-y-3">
              {urusanDarurat.map((u, i) => (
                <li
                  key={u.id}
                  className="flex items-center gap-3 rounded-2xl bg-mawar px-4 py-3"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cap text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="font-bold">{u.judul}</span>
                </li>
              ))}
            </ol>
          </Link>
        )}

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {biasa.map((p) => (
            <li key={p.id}>
              <Link
                href={`/rencana/${p.id}`}
                className={`tebal tebal-hover group flex h-full min-h-56 flex-col rounded-3xl p-6 ${warnaUntuk(
                  p.id
                )}`}
              >
                <span className="tebal flex h-12 w-12 items-center justify-center rounded-2xl bg-white">
                  <IkonPeristiwa id={p.id} className="h-6 w-6" />
                </span>
                <h3 className="mt-6 text-xl font-bold leading-snug">
                  {p.judul}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm text-tinta/80">
                  {p.deskripsi}
                </p>
                <p className="mt-auto flex items-center justify-between pt-6 text-sm font-bold">
                  <span>{p.urusan.length} urusan</span>
                  <ArrowRight
                    className="h-5 w-5 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ===== Cara kerja ===== */}
      <section
        id="cara-kerja"
        className="relative overflow-hidden border-y-2 border-tinta bg-sky"
      >
        <div aria-hidden="true" className="pola-titik-gelap absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Cara kerjanya
          </h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {caraKerja.map((l, i) => {
              const Ikon = l.ikon;
              return (
                <li key={l.judul} className="tebal rounded-3xl bg-panel p-6">
                  <div className="flex items-center justify-between">
                    <span
                      className={`tebal flex h-14 w-14 items-center justify-center rounded-2xl ${l.warna}`}
                    >
                      <Ikon className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-5xl font-bold text-tinta/15"
                    >
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold">
                    {i + 1}. {l.judul}
                  </h3>
                  <p className="mt-2 text-redup">{l.isi}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ===== Kenapa Urusin ===== */}
      <section className="bg-mint">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <h2 className="max-w-2xl text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Dibuat supaya kamu tidak perlu{" "}
            <span className="box-decoration-clone rounded-xl bg-pink px-2">
              menebak-nebak
            </span>
          </h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {keunggulan.map((k) => {
              const Ikon = k.ikon;
              return (
                <li
                  key={k.judul}
                  className="tebal flex gap-5 rounded-3xl bg-panel p-6"
                >
                  <span
                    className={`tebal flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${k.warna}`}
                  >
                    <Ikon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-xl font-bold">{k.judul}</h3>
                    <p className="mt-1 text-redup">{k.isi}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ===== Kategori ===== */}
      <section id="kategori" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Jelajahi per{" "}
            <span className="box-decoration-clone rounded-xl bg-tosca px-2">
              kategori
            </span>
          </h2>
          <Link
            href="/urusan"
            className="inline-flex items-center gap-2 font-bold underline-offset-4 hover:underline"
          >
            Lihat semua {daftarUrusan.length} panduan
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {kategoriAda.map(({ k, jumlah }) => (
            <li key={k}>
              <Link
                href={`/urusan?kategori=${k}`}
                className={`tebal tebal-hover flex h-full min-h-40 flex-col justify-between rounded-3xl p-5 ${gayaKategori[k].tebal}`}
              >
                <span className="tebal flex h-11 w-11 items-center justify-center rounded-xl bg-white">
                  <IkonKategori kategori={k} className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-lg font-bold">{labelKategori[k]}</p>
                  <p className="text-sm text-tinta/80">{jumlah} panduan</p>
                </div>
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/urusan"
              className="tebal tebal-hover flex h-full min-h-40 flex-col justify-between rounded-3xl bg-tinta p-5 text-white"
            >
              <ArrowRight className="h-7 w-7 text-stabilo" aria-hidden="true" />
              <div>
                <p className="text-lg font-bold">Semua panduan</p>
                <p className="text-sm text-white/70">
                  {daftarUrusan.length} panduan
                </p>
              </div>
            </Link>
          </li>
        </ul>
      </section>

      {/* ===== Ajakan ===== */}
      <section className="relative overflow-hidden border-t-2 border-tinta bg-stabilo">
        <div aria-hidden="true" className="pola-titik-gelap absolute inset-0" />
        <div
          aria-hidden="true"
          className="absolute -right-10 -top-10 hidden h-44 w-44 rounded-full bg-pink md:block"
        />
        <div className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-14 sm:px-8 md:flex-row md:items-center">
          <div>
            <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Belum menemukan urusanmu?
            </h2>
            <p className="mt-2 max-w-xl text-tinta/80">
              Ketik di kolom pencarian di atas, atau lihat daftar lengkapnya.
              Panduan baru ditambah bertahap.
            </p>
          </div>
          <Link
            href="/urusan"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-tinta px-6 py-3.5 font-bold text-white transition-transform hover:-translate-y-0.5"
          >
            Lihat semua panduan
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}