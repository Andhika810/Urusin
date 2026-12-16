import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Atkinson_Hyperlegible } from "next/font/google";
import "./globals.css";
import Navbar from "./Navbar";
import { daftarUrusan, daftarPeristiwa } from "@/data/urusan";
import { gayaKategori, labelKategori, type Kategori } from "@/data/kategori";
import { teksCari, type ItemCari } from "@/lib/cari";
import { warnaUntuk } from "@/lib/tampilan";
import { deskripsiSitus, namaSitus, urlSitus } from "@/lib/situs";

const atkinson = Atkinson_Hyperlegible({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-atkinson",
});

const judulUtama = "Urusin: panduan urus dokumen tanpa bolak-balik";

export const metadata: Metadata = {
  metadataBase: new URL(urlSitus()),
  title: judulUtama,
  description: deskripsiSitus,
  applicationName: namaSitus,
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: namaSitus,
    title: judulUtama,
    description: deskripsiSitus,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#ffd94a",
};

const pita = [
  "bg-stabilo",
  "bg-pink",
  "bg-tosca",
  "bg-sky",
  "bg-oranye",
  "bg-ungu",
];

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // Data ringan untuk pencarian di navbar (dihitung di server)
  const indeks: ItemCari[] = daftarUrusan.map((u) => ({
    id: u.id,
    judul: u.judul,
    kategori: labelKategori[u.kategori],
    teks: teksCari(u),
  }));

  const kategoriAda = (Object.keys(labelKategori) as Kategori[]).filter((k) =>
    daftarUrusan.some((u) => u.kategori === k)
  );

  return (
    <html lang="id" className={atkinson.variable}>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <Navbar indeks={indeks} />

        <div className="flex-1">{children}</div>

        <footer className="mt-16 bg-tinta text-white/80">
          <div aria-hidden="true" className="flex h-2">
            {pita.map((w) => (
              <span key={w} className={`flex-1 ${w}`} />
            ))}
          </div>

          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.4fr_1fr_1fr]">
            <div className="sm:col-span-2 lg:col-span-1">
              <p className="flex items-center gap-2.5 text-xl font-bold text-white">
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-stabilo text-lg text-tinta"
                >
                  U
                </span>
                Urusin
              </p>
              <p className="mt-4 max-w-sm text-sm">
                Panduan mengurus dokumen dan urusan hidup, langkah demi
                langkah, dengan urutan, dokumen, biaya, dan sumber yang jelas.
              </p>
              <p className="mt-5 inline-block rounded-full bg-tosca px-4 py-1.5 text-sm font-bold text-tinta">
                Tanpa daftar akun
              </p>
              <ul className="mt-5 space-y-2 text-sm font-bold text-white">
                <li>
                  <Link href="/tentang" className="hover:underline">
                    Tentang Urusin →
                  </Link>
                </li>
                <li>
                  <Link href="/tentang#lapor" className="hover:underline">
                    Laporkan data keliru →
                  </Link>
                </li>
              </ul>
            </div>

            <nav aria-label="Situasi">
              <p className="font-bold text-white">Situasi</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {daftarPeristiwa.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/rencana/${p.id}`}
                      className="flex items-center gap-2.5 hover:text-white hover:underline"
                    >
                      <span
                        aria-hidden="true"
                        className={`h-2.5 w-2.5 shrink-0 rounded-full ${warnaUntuk(p.id)}`}
                      />
                      {p.judul}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Kategori">
              <p className="font-bold text-white">Panduan</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {kategoriAda.map((k) => (
                  <li key={k}>
                    <Link
                      href={`/urusan?kategori=${k}`}
                      className="flex items-center gap-2.5 hover:text-white hover:underline"
                    >
                      <span
                        aria-hidden="true"
                        className={`h-2.5 w-2.5 shrink-0 rounded-full ${gayaKategori[k].tebal}`}
                      />
                      {labelKategori[k]}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/urusan"
                    className="font-bold text-white hover:underline"
                  >
                    Semua panduan →
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          <div className="border-t border-white/15">
            <p className="mx-auto max-w-6xl px-5 py-6 text-sm sm:px-8">
              Prosedur dan biaya bisa berbeda tiap daerah dan sewaktu-waktu
              berubah. Cek tanggal pembaruan dan sumber resmi di tiap panduan
              sebelum mengurus.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}