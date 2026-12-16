import { useSyncExternalStore } from "react";

// Pembuat penyimpanan localStorage yang otomatis memperbarui semua komponen
// yang memakainya. Dipakai ulang untuk progres, dokumen siap, dan lainnya.
export function buatPenyimpanan<T extends object>(kunci: string, awal: T) {
  const pendengar = new Set<() => void>();
  let cache: { raw: string | null; nilai: T } = { raw: null, nilai: awal };

  function bacaRaw(): string | null {
    try {
      return localStorage.getItem(kunci);
    } catch {
      return null;
    }
  }

  function ambil(): T {
    const raw = bacaRaw();
    if (raw !== cache.raw) {
      let nilai: T = awal;
      try {
        const data: unknown = raw ? JSON.parse(raw) : null;
        if (typeof data === "object" && data !== null && !Array.isArray(data)) {
          nilai = data as T;
        }
      } catch {
        nilai = awal;
      }
      cache = { raw, nilai };
    }
    return cache.nilai;
  }

  function ambilServer(): T {
    return awal;
  }

  function berlangganan(callback: () => void) {
    pendengar.add(callback);
    window.addEventListener("storage", callback);
    return () => {
      pendengar.delete(callback);
      window.removeEventListener("storage", callback);
    };
  }

  function simpan(nilai: T) {
    try {
      localStorage.setItem(kunci, JSON.stringify(nilai));
    } catch {
      // abaikan jika penyimpanan penuh atau diblokir
    }
    pendengar.forEach((p) => p());
  }

  // Ubah nilai berdasarkan nilai sekarang, lalu simpan
  function ubah(fungsi: (sekarang: T) => T) {
    simpan(fungsi(ambil()));
  }

  function useNilai(): T {
    return useSyncExternalStore(berlangganan, ambil, ambilServer);
  }

  return { useNilai, ubah };
}