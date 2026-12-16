"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, Search, X } from "lucide-react";
import { cocok, type ItemCari } from "@/lib/cari";

const tautan = [
  { href: "/#situasi", label: "Situasi", warna: "bg-sky" },
  { href: "/#cara-kerja", label: "Cara kerja", warna: "bg-pink" },
  { href: "/urusan", label: "Semua panduan", warna: "bg-oranye" },
  { href: "/tentang", label: "Tentang", warna: "bg-ungu" },
];

export default function Navbar({ indeks }: { indeks: ItemCari[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const [kata, setKata] = useState("");
  const [terbuka, setTerbuka] = useState(false); // dropdown hasil
  const [panel, setPanel] = useState<"menu" | "cari" | null>(null); // HP dan tablet
  const kotak = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  const hasil = kata.trim()
    ? indeks.filter((i) => cocok(i.teks, kata)).slice(0, 6)
    : [];

  useEffect(() => {
    function klikLuar(e: MouseEvent) {
      if (kotak.current && !kotak.current.contains(e.target as Node)) {
        setTerbuka(false);
      }
    }
    function tombol(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setTerbuka(false);
        setPanel(null);
      }
    }
    document.addEventListener("mousedown", klikLuar);
    document.addEventListener("keydown", tombol);
    return () => {
      document.removeEventListener("mousedown", klikLuar);
      document.removeEventListener("keydown", tombol);
    };
  }, []);

  useEffect(() => {
    if (panel === "cari") input.current?.focus();
  }, [panel]);

  function kirim(e: React.FormEvent) {
    e.preventDefault();
    const q = kata.trim();
    if (!q) return;
    setTerbuka(false);
    setPanel(null);
    router.push(`/urusan?q=${encodeURIComponent(q)}`);
  }

  function selesaiPilih() {
    setTerbuka(false);
    setKata("");
    setPanel(null);
  }

  function tekanTombol(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      const pertama =
        kotak.current?.querySelector<HTMLAnchorElement>("[data-hasil] a");
      if (pertama) {
        e.preventDefault();
        pertama.focus();
      }
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b-2 border-tinta bg-stabilo">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-3 gap-y-3 px-5 py-3 sm:px-8">
        <Link
          href="/"
          onClick={() => setPanel(null)}
          className="flex items-center gap-2.5 text-xl font-bold tracking-tight"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-tinta text-lg text-stabilo"
          >
            U
          </span>
          Urusin
        </Link>

        <nav
          aria-label="Menu utama"
          className="ml-4 hidden items-center gap-1 lg:flex"
        >
          {tautan.map((t) => {
            const aktif = !t.href.includes("#") && pathname.startsWith(t.href);
            return (
              <Link
                key={t.href}
                href={t.href}
                aria-current={aktif ? "page" : undefined}
                className={`rounded-full px-3.5 py-2 text-sm font-bold transition-colors hover:bg-white ${
                  aktif ? "bg-white" : ""
                }`}
              >
                {t.label}
              </Link>
            );
          })}
        </nav>

        {/* Kolom cari: selalu tampil di md ke atas, di HP lewat tombol */}
        <div
          ref={kotak}
          className={`${
            panel === "cari" ? "block" : "hidden"
          } relative order-last w-full md:order-none md:ml-auto md:block md:w-64 lg:w-72`}
        >
          <form onSubmit={kirim} role="search" className="relative">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-redup"
              aria-hidden="true"
            />
            <input
              ref={input}
              type="search"
              value={kata}
              onChange={(e) => {
                setKata(e.target.value);
                setTerbuka(true);
              }}
              onFocus={() => setTerbuka(true)}
              onKeyDown={tekanTombol}
              placeholder="Cari urusan: sim, bpjs, kartu"
              aria-label="Cari urusan"
              className="w-full rounded-full border-2 border-tinta bg-white py-2.5 pl-11 pr-4 placeholder:text-redup"
            />
          </form>

          {terbuka && kata.trim() !== "" && (
            <div className="tebal absolute left-0 right-0 top-full mt-3 overflow-hidden rounded-2xl bg-panel md:left-auto md:right-0 md:w-[26rem]">
              {hasil.length > 0 ? (
                <ul data-hasil className="divide-y divide-garis">
                  {hasil.map((h) => (
                    <li key={h.id}>
                      <Link
                        href={`/urusan/${h.id}`}
                        onClick={selesaiPilih}
                        className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-madu focus:bg-madu"
                      >
                        <span className="font-bold">{h.judul}</span>
                        <span className="shrink-0 rounded-full bg-kertas px-2.5 py-0.5 text-xs font-bold text-redup">
                          {h.kategori}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-4 py-4 text-sm text-redup">
                  Belum ada urusan yang cocok dengan “{kata.trim()}”.
                </p>
              )}
              <Link
                href={`/urusan?q=${encodeURIComponent(kata.trim())}`}
                onClick={selesaiPilih}
                className="flex items-center justify-between border-t-2 border-tinta bg-pink px-4 py-3 text-sm font-bold hover:underline"
              >
                Lihat semua hasil
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>

        {/* Tombol HP dan tablet */}
        <div className="ml-auto flex items-center gap-2 md:ml-0 lg:hidden">
          <button
            type="button"
            onClick={() => setPanel((p) => (p === "cari" ? null : "cari"))}
            aria-label={panel === "cari" ? "Tutup pencarian" : "Buka pencarian"}
            aria-expanded={panel === "cari"}
            className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-tinta bg-white md:hidden"
          >
            {panel === "cari" ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Search className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setPanel((p) => (p === "menu" ? null : "menu"))}
            aria-label={panel === "menu" ? "Tutup menu" : "Buka menu"}
            aria-expanded={panel === "menu"}
            className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-tinta bg-tinta text-white"
          >
            {panel === "menu" ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {panel === "menu" && (
        <nav
          aria-label="Menu"
          className="mx-auto max-w-6xl px-5 pb-5 sm:px-8 lg:hidden"
        >
          <ul className="grid gap-3 sm:grid-cols-2">
            {tautan.map((t) => (
              <li key={t.href}>
                <Link
                  href={t.href}
                  onClick={() => setPanel(null)}
                  className={`tebal tebal-hover flex items-center justify-between rounded-xl px-4 py-3 font-bold ${t.warna}`}
                >
                  {t.label}
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}