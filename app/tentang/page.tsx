import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  ClipboardList,
  FileSearch,
  Info,
  ListOrdered,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { daftarUrusan } from "@/data/urusan";
import Stempel from "@/app/Stempel";
import FormLaporan from "./FormLaporan";
import HapusData from "./HapusData";

export const metadata: Metadata = { title: "Tentang | Urusin" };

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

const langkahSumber = [
  {
    judul: "Cari sumber resmi",
    isi: "Situs dan dokumen layanan instansi terkait, seperti Dukcapil, BPJS Kesehatan, Ditjen Pajak, Kemenag, dan Polri, selama bisa dijangkau.",
    ikon: FileSearch,
    warna: "bg-pink",
  },
  {
    judul: "Lengkapi dari sumber lain",
    isi: "Kalau halaman resmi tidak memuat detailnya, dipakai pemberitaan media dan panduan yang merujuk aturan. Bagian seperti ini ditandai.",
    ikon: ClipboardList,
    warna: "bg-sky",
  },
  {
    judul: "Tulis ringkas, beri tanggal",
    isi: "Tiap panduan menampilkan sumber yang dirujuk dan tanggal terakhir diperbarui, supaya kamu tahu seberapa baru isinya.",
    ikon: CalendarClock,
    warna: "bg-stabilo",
  },
  {
    judul: "Tandai yang belum pasti",
    isi: "Biaya atau waktu yang belum terkonfirmasi ditulis “Perlu diverifikasi” atau “perkiraan”, bukan ditebak seolah-olah pasti.",
    ikon: ListOrdered,
    warna: "bg-tosca",
  },
];

const batasan = [
  "Urusin bukan situs resmi pemerintah dan tidak berafiliasi dengan instansi mana pun.",
  "Isinya bukan nasihat hukum, pajak, atau keuangan. Untuk keputusan seperti memilih status NPWP, tanyakan ke instansi atau konsultan.",
  "Prosedur dan biaya bisa berbeda tiap daerah dan berubah sewaktu-waktu. Konfirmasi ke instansi sebelum berangkat.",
  "Tenggat dihitung otomatis sebagai perkiraan. Hari kerja belum memperhitungkan libur nasional.",
  "Sebagian panduan masih bersumber dari pemberitaan media dan belum dicocokkan langsung ke situs resmi.",
];

export default async function Tentang({
  searchParams,
}: {
  searchParams: Promise<{ [kunci: string]: string | string[] | undefined }>;
}) {
  const sp = await searchParams;
  const idParam = typeof sp.urusan === "string" ? sp.urusan : "";
  const urusanAwal = daftarUrusan.some((u) => u.id === idParam) ? idParam : "";

  const belum = daftarUrusan.filter((u) => /perlu diverifikasi/i.test(u.biaya));
  const terbaru = daftarUrusan.map((u) => u.terakhirDiperbarui).sort().pop() ?? "";

  const angka = [
    { nilai: String(daftarUrusan.length), label: "Panduan", warna: "bg-pink" },
    {
      nilai: terbaru ? formatTanggal(terbaru) : "-",
      label: "Pembaruan data terakhir",
      warna: "bg-tosca",
    },
    {
      nilai: String(belum.length),
      label: "Panduan dengan biaya belum terverifikasi",
      warna: "bg-oranye",
    },
  ];

  return (
    <main>
      {/* ===== Hero ===== */}
      <section className="relative overflow-hidden border-b-2 border-tinta bg-ungu">
        <div aria-hidden="true" className="pola-titik-gelap absolute inset-0" />
        <div
          aria-hidden="true"
          className="absolute -right-10 -top-10 hidden h-48 w-48 rounded-full bg-stabilo lg:block"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-10 right-48 hidden h-28 w-28 rotate-12 rounded-3xl bg-pink lg:block"
        />
        <div className="relative mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
          <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Tentang Urusin
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-tinta/85">
            Urusin menyusun urusan dokumen menjadi urutan, daftar dokumen,
            biaya, dan tenggat yang bisa diikuti. Tujuannya sederhana: kamu
            tidak perlu bolak-balik karena kurang satu berkas.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2 text-sm font-bold">
            <li className="rounded-full border-2 border-tinta bg-white px-3.5 py-1.5">
              Bukan situs pemerintah
            </li>
            <li className="rounded-full border-2 border-tinta bg-white px-3.5 py-1.5">
              Tanpa akun
            </li>
            <li className="rounded-full border-2 border-tinta bg-white px-3.5 py-1.5">
              Terbuka untuk dikoreksi
            </li>
          </ul>
        </div>
      </section>

      {/* ===== Angka ===== */}
      <section aria-label="Kondisi data saat ini" className="border-b-2 border-tinta">
        <ul className="grid gap-[2px] bg-tinta sm:grid-cols-3">
          {angka.map((a) => (
            <li key={a.label} className={`${a.warna} px-5 py-6 text-center sm:py-8`}>
              <p className="text-3xl font-bold sm:text-4xl">{a.nilai}</p>
              <p className="mt-1 text-sm font-bold">{a.label}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ===== Dari mana datanya ===== */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Dari mana{" "}
          <span className="box-decoration-clone rounded-xl bg-stabilo px-2">
            datanya
          </span>
          ?
        </h2>
        <ol className="mt-10 grid gap-5 sm:grid-cols-2">
          {langkahSumber.map((l, i) => {
            const Ikon = l.ikon;
            return (
              <li key={l.judul} className="tebal flex gap-5 rounded-3xl bg-panel p-6">
                <span
                  className={`tebal flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${l.warna}`}
                >
                  <Ikon className="h-7 w-7" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl font-bold">
                    {i + 1}. {l.judul}
                  </h3>
                  <p className="mt-1 text-redup">{l.isi}</p>
                </div>
              </li>
            );
          })}
        </ol>

        {belum.length > 0 && (
          <details className="tebal mt-8 rounded-2xl bg-white p-4">
            <summary className="cursor-pointer font-bold">
              Lihat {belum.length} panduan yang biayanya belum terverifikasi
            </summary>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {belum.map((u) => (
                <li key={u.id}>
                  <Link
                    href={`/urusan/${u.id}`}
                    className="flex items-center justify-between gap-3 rounded-xl bg-kertas px-4 py-2.5 font-bold hover:bg-madu"
                  >
                    {u.judul}
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        )}
      </section>

      {/* ===== Cara membaca label ===== */}
      <section className="border-y-2 border-tinta bg-langit">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Cara membaca label
          </h2>
          <dl className="mt-10 grid gap-4 md:grid-cols-2">
            <div className="tebal rounded-2xl bg-white p-5">
              <dt>
                <span className="rounded-full border-2 border-tinta bg-stabilo px-3 py-1 text-sm font-bold">
                  Perlu diverifikasi
                </span>
              </dt>
              <dd className="mt-3 text-redup">
                Angka resminya belum kami temukan atau belum terkonfirmasi.
                Tanyakan ke instansi sebelum mengandalkannya.
              </dd>
            </div>
            <div className="tebal rounded-2xl bg-white p-5">
              <dt>
                <span className="rounded-full border-2 border-tinta bg-mint px-3 py-1 text-sm font-bold">
                  Estimasi 5 hari
                </span>
              </dt>
              <dd className="mt-3 text-redup">
                Perkiraan kasar dari rentang di berbagai sumber. Waktu nyata di
                daerahmu bisa lebih cepat atau lebih lama.
              </dd>
            </div>
            <div className="tebal rounded-2xl bg-white p-5">
              <dt>
                <span className="rounded-full border-2 border-tinta bg-white px-3 py-1 text-sm font-bold">
                  Terakhir diperbarui 3 Desember 2026
                </span>
              </dt>
              <dd className="mt-3 text-redup">
                Tanggal terakhir isi panduan ditulis atau diperiksa. Makin lama
                tanggalnya, makin perlu dicek ulang.
              </dd>
            </div>
            <div className="tebal rounded-2xl bg-white p-5">
              <dt>
                <Stempel warna="cap">Segera</Stempel>
              </dt>
              <dd className="mt-3 text-redup">
                Urusan yang sebaiknya dikerjakan dalam hitungan jam, misalnya
                memblokir kartu bank saat dompet hilang.
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ===== Yang perlu kamu tahu ===== */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="tebal-cap rounded-3xl bg-white p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cap text-white">
              <Info className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Yang perlu kamu tahu
            </h2>
          </div>
          <ul className="mt-6 space-y-3">
            {batasan.map((b) => (
              <li key={b} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2.5 h-2.5 w-2.5 shrink-0 rounded-full bg-cap"
                />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== Privasi ===== */}
      <section className="border-y-2 border-tinta bg-mint">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="tebal flex h-12 w-12 items-center justify-center rounded-2xl bg-white">
                <Lock className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Privasi
              </h2>
            </div>
            <ul className="mt-6 space-y-3 text-lg">
              <li>
                <span className="font-bold">Tanpa akun.</span> Urusin tidak
                meminta data pribadimu, dan tidak memakai iklan atau pelacak.
              </li>
              <li>
                <span className="font-bold">Tersimpan di browsermu.</span>{" "}
                Centangan langkah, dokumen siap, tanggal kejadian, dan riwayat
                rencana disimpan di perangkat ini saja, tidak dikirim ke server
                Urusin.
              </li>
              <li>
                <span className="font-bold">Ada konsekuensinya.</span> Ganti
                perangkat atau bersihkan data browser, dan progresmu hilang.
              </li>
              <li>
                <span className="font-bold">Link bagikan</span> hanya membawa
                tanggal kejadian, tanpa centangan.
              </li>
              <li>
                <span className="font-bold">Layanan pihak lain.</span> Tombol
                Google Maps dan WhatsApp membuka layanan mereka, yang punya
                kebijakan privasi sendiri.
              </li>
            </ul>
          </div>

          <div className="tebal self-start rounded-3xl bg-white p-6">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
              <h3 className="text-lg font-bold">Kendali ada padamu</h3>
            </div>
            <p className="mt-2 text-redup">
              Mau menghapus semua yang tersimpan, misalnya di komputer
              bersama? Satu klik.
            </p>
            <div className="mt-5">
              <HapusData />
            </div>
          </div>
        </div>
      </section>

      {/* ===== Lapor ===== */}
      <section id="lapor" className="relative overflow-hidden bg-stabilo">
        <div aria-hidden="true" className="pola-titik-gelap absolute inset-0" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Ada yang keliru atau sudah berubah?
            </h2>
            <p className="mt-4 text-lg text-tinta/85">
              Prosedur birokrasi cepat berubah dan tiap daerah berbeda.
              Laporanmu membantu panduan ini tetap benar untuk orang lain.
            </p>
            <p className="mt-4 text-tinta/85">
              Sebutkan panduannya, bagian yang keliru, dan kalau ada, tautan
              sumber yang benar.
            </p>
          </div>
          <FormLaporan
            key={urusanAwal}
            daftar={daftarUrusan.map((u) => ({ id: u.id, judul: u.judul }))}
            urusanAwal={urusanAwal}
          />
        </div>
      </section>
    </main>
  );
}