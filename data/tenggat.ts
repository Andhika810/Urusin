// Aturan batas waktu. Hanya berisi tenggat yang sudah ada sumbernya.
// Untuk menambah tenggat baru: tambah satu entri di tenggatUrusan,
// dan pastikan peristiwanya punya "kejadian" dengan kunci yang sama.

export type Tenggat = {
  acuan: string; // kunci kejadian, harus sama dengan Kejadian.kunci
  hari: number;
  satuan: "hari" | "hariKerja";
  arah: "sesudah" | "sebelum";
  keterangan: string; // penjelasan singkat, ditampilkan ke pengguna
};

export type Kejadian = {
  kunci: string;
  label: string; // contoh: "Tanggal lahir bayi"
  petunjuk: string; // teks di bawah kolom tanggal
};

// id peristiwa -> tanggal apa yang ditanyakan
export const kejadianPeristiwa: Record<string, Kejadian> = {
  "punya-anak": {
    kunci: "lahir",
    label: "Tanggal lahir bayi",
    petunjuk:
      "Isi supaya batas pendaftaran BPJS dan pelaporan akta kelahiran dihitung otomatis.",
  },
  menikah: {
    kunci: "akad",
    label: "Tanggal akad nikah",
    petunjuk:
      "Isi supaya batas terakhir pendaftaran nikah di KUA dihitung otomatis.",
  },
};

// id urusan -> aturan tenggatnya
export const tenggatUrusan: Record<string, Tenggat> = {
  "bpjs-bayi": {
    acuan: "lahir",
    hari: 28,
    satuan: "hari",
    arah: "sesudah",
    keterangan:
      "Batas pendaftaran BPJS bayi. Jika terlambat, iuran tetap dihitung sejak hari lahir.",
  },
  "akta-kelahiran": {
    acuan: "lahir",
    hari: 60,
    satuan: "hari",
    arah: "sesudah",
    keterangan:
      "Batas pelaporan kelahiran. Jika terlambat masih bisa diurus, tapi perlu persetujuan Kepala Dinas.",
  },
  "catat-nikah-kua": {
    acuan: "akad",
    hari: 10,
    satuan: "hariKerja",
    arah: "sebelum",
    keterangan:
      "Batas terakhir mendaftar nikah di KUA. Sebaiknya jauh lebih awal supaya dapat jadwal.",
  },
};