import Link from "next/link";
import Stempel from "./Stempel";

export default function NotFound() {
  return (
    <main className="relative overflow-hidden bg-pink">
      <div aria-hidden="true" className="pola-titik-gelap absolute inset-0" />
      <div className="relative mx-auto max-w-2xl px-5 py-20 sm:px-8 sm:py-28">
        <span className="inline-block rounded-md bg-white px-2 py-1">
          <Stempel warna="cap">Tidak ditemukan</Stempel>
        </span>
        <h1 className="mt-6 text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          Halaman ini tidak ada.
        </h1>
        <p className="mt-3 text-lg text-tinta/80">
          Alamatnya mungkin salah ketik, atau panduannya sudah dipindah.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="tebal tebal-hover inline-flex justify-center rounded-full bg-tinta px-6 py-3 font-bold text-white"
          >
            Kembali ke beranda
          </Link>
          <Link
            href="/urusan"
            className="tebal tebal-hover inline-flex justify-center rounded-full bg-white px-6 py-3 font-bold"
          >
            Lihat semua panduan
          </Link>
        </div>
      </div>
    </main>
  );
}