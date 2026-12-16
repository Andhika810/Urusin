export type Kantor = {
  nama: string; // dipakai di tombol: "Cari {nama} terdekat"
  kueri: string; // kata kunci pencarian di Google Maps
  catatan?: string;
};

export function linkPeta(kueri: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    kueri
  )}`;
}

const dukcapil = { nama: "kantor Dukcapil", kueri: "Dinas Dukcapil terdekat" };
const bpjs = {
  nama: "kantor BPJS Kesehatan",
  kueri: "Kantor BPJS Kesehatan terdekat",
  catatan: "Banyak layanan BPJS bisa lewat aplikasi Mobile JKN tanpa ke kantor.",
};
const satpas = { nama: "Satpas SIM", kueri: "Satpas SIM terdekat" };

// id urusan -> kantor yang dituju. Urusan yang tidak terdaftar di sini
// (misalnya blokir kartu bank) tidak menampilkan kartu kantor.
export const kantorUrusan: Record<string, Kantor> = {
  "surat-pindah": {
    ...dukcapil,
    catatan:
      "Untuk surat pindah, datang ke Dukcapil daerah asal. Jika sudah pindah, Dukcapil tujuan bisa membantu memintanya.",
  },
  "ktp-pindah-datang": {
    ...dukcapil,
    catatan: "Datang ke Dukcapil daerah tujuan, yaitu alamat barumu.",
  },
  "ktp-hilang": {
    ...dukcapil,
    catatan: "Beberapa daerah menyediakan pengajuan online. Cek dulu sebelum datang.",
  },
  "kk-ktp-menikah": {
    ...dukcapil,
    catatan: "Syarat bisa berbeda tiap daerah, tanyakan ke petugas.",
  },
  "akta-perkawinan": dukcapil,
  "akta-kelahiran": {
    ...dukcapil,
    catatan: "Pengajuan juga bisa lewat layanan online Dukcapil daerahmu.",
  },

  "bpjs-daftar": bpjs,
  "bpjs-pindah-faskes": bpjs,
  "bpjs-gabung-kk": bpjs,
  "bpjs-bayi": bpjs,

  "sim-ubah-alamat": satpas,
  "sim-hilang": {
    ...satpas,
    catatan: "Bisa di Satpas mana saja, tidak harus di kota penerbit SIM.",
  },

  "lapor-kehilangan": {
    nama: "Polsek atau Polres",
    kueri: "Polsek terdekat",
    catatan: "Laporan kehilangan juga bisa dibuat lewat aplikasi Polri Super Apps.",
  },
  "catat-nikah-kua": {
    nama: "KUA",
    kueri: "Kantor Urusan Agama KUA terdekat",
    catatan: "Pendaftaran nikah juga bisa dilakukan online lewat SIMKAH.",
  },
  "npwp-menikah": {
    nama: "Kantor Pelayanan Pajak",
    kueri: "Kantor Pelayanan Pajak terdekat",
    catatan: "Perubahan status NPWP bisa diajukan online lewat Coretax.",
  },
};