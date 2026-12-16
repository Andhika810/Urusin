import { daftarUrusan, daftarPeristiwa, type Urusan } from "@/data/urusan";
import { normalisasi } from "@/data/dokumen";

export type DokumenGabungan = {
  nama: string;
  dipakaiDi: string[]; // judul urusan yang memakai dokumen ini
};

export type LangkahRencana = {
  urusan: Urusan;
  setelah: string[]; // judul urusan yang harus beres dulu
};

// Urutkan urusan supaya syarat selalu muncul sebelum urusan yang membutuhkannya
function urutkan(daftar: Urusan[]): Urusan[] {
  const hasil: Urusan[] = [];
  const dikunjungi = new Set<string>();

  function kunjungi(u: Urusan) {
    if (dikunjungi.has(u.id)) return;
    dikunjungi.add(u.id);

    for (const idSyarat of u.syarat) {
      const syarat = daftar.find((x) => x.id === idSyarat);
      if (syarat) kunjungi(syarat);
    }
    hasil.push(u);
  }

  daftar.forEach(kunjungi);
  return hasil;
}

export function ambilRencana(idPeristiwa: string) {
  const peristiwa = daftarPeristiwa.find((p) => p.id === idPeristiwa);
  if (!peristiwa) return null;

  const dalamRencana = peristiwa.urusan
    .map((id) => daftarUrusan.find((u) => u.id === id))
    .filter((u): u is Urusan => u !== undefined);

  const urut = urutkan(dalamRencana);

  const langkah: LangkahRencana[] = urut.map((u) => ({
    urusan: u,
    setelah: u.syarat
      .map((id) => urut.find((x) => x.id === id)?.judul)
      .filter((j): j is string => j !== undefined),
  }));

  // Gabungkan dokumen dari semua urusan:
  // - nama yang sama artinya digabung (lewat kamus)
  // - dokumen yang sudah dihasilkan urusan sebelumnya tidak perlu disiapkan
  const dihasilkan = new Set<string>();
  const peta = new Map<string, DokumenGabungan>();

  for (const u of urut) {
    for (const d of u.dokumen) {
      const baku = normalisasi(d);
      if (dihasilkan.has(baku)) continue;

      const ada = peta.get(baku);
      if (ada) {
        ada.dipakaiDi.push(u.judul);
      } else {
        peta.set(baku, { nama: baku, dipakaiDi: [u.judul] });
      }
    }

    // Dicatat setelah urusan ini diproses, supaya baru berlaku untuk urusan berikutnya
    for (const h of u.menghasilkan ?? []) {
      dihasilkan.add(normalisasi(h));
    }
  }

  const dokumen = Array.from(peta.values());
  const totalHari = urut.reduce((jumlah, u) => jumlah + u.estimasiHari, 0);

  return { peristiwa, langkah, dokumen, totalHari };
}