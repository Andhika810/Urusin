import { urusanKeluarga, peristiwaKeluarga } from "./urusanKeluarga";

export type Urusan = {
  id: string;
  judul: string;
  ringkasan: string;
  kategori:
    | "kependudukan"
    | "pajak"
    | "kesehatan"
    | "kendaraan"
    | "keuangan"
    | "keluarga"
    | "keamanan";
  langkah: string[];
  dokumen: string[];
  syarat: string[]; // id urusan yang harus selesai dulu
  menghasilkan?: string[]; // dokumen yang diterima setelah urusan ini selesai
  segera?: boolean; // true = harus dikerjakan dalam hitungan jam
  biaya: string; // contoh: "Gratis" atau "Rp 50.000"
  estimasiHari: number;
  sumberResmi: string;
  terakhirDiperbarui: string;
};

export type PeristiwaHidup = {
  id: string;
  judul: string;
  deskripsi: string;
  darurat?: boolean; // true = tampil sebagai mode darurat
  urusan: string[]; // daftar id urusan
};

export const daftarUrusan: Urusan[] = [
  // ===== Peristiwa: Pindah Kota =====
  {
    id: "surat-pindah",
    judul: "Surat Keterangan Pindah (SKPWNI)",
    ringkasan:
      "Minta surat pindah di Dukcapil daerah asal sebelum pindah antar kota.",
    kategori: "kependudukan",
    langkah: [
      "Datang ke Dukcapil daerah asal, atau minta bantuan Dukcapil tujuan jika sudah pindah",
      "Isi formulir F-1.03",
      "Serahkan e-KTP dan fotokopi Kartu Keluarga",
      "Terima SKPWNI dari petugas",
    ],
    dokumen: ["e-KTP asli", "Fotokopi Kartu Keluarga"],
    syarat: [],
    menghasilkan: ["SKPWNI"],
    biaya: "Gratis",
    estimasiHari: 1,
    sumberResmi: "https://dukcapil.kemendagri.go.id",
    terakhirDiperbarui: "2026-12-01",
  },
  {
    id: "ktp-pindah-datang",
    judul: "KTP dan KK Alamat Baru",
    ringkasan:
      "Lapor kedatangan di Dukcapil daerah tujuan dan ganti KTP dengan alamat baru.",
    kategori: "kependudukan",
    langkah: [
      "Datang ke Dukcapil daerah tujuan",
      "Serahkan SKPWNI dan e-KTP lama",
      "Lengkapi surat pernyataan pemilik rumah jika menumpang atau menyewa",
      "Terima KTP dan KK dengan alamat baru",
    ],
    dokumen: [
      "SKPWNI",
      "e-KTP asli",
      "Surat pernyataan pemilik rumah (jika menumpang/menyewa)",
    ],
    syarat: ["surat-pindah"],
    menghasilkan: ["KTP alamat baru", "Kartu Keluarga alamat baru"],
    biaya: "Gratis (cek Dukcapil setempat)",
    estimasiHari: 3, // perkiraan, belum diverifikasi
    sumberResmi: "https://dukcapil.kemendagri.go.id",
    terakhirDiperbarui: "2026-12-01",
  },
  {
    id: "bpjs-daftar",
    judul: "Daftar BPJS Kesehatan",
    ringkasan: "Daftar sebagai peserta mandiri BPJS Kesehatan.",
    kategori: "kesehatan",
    langkah: [
      "Siapkan KTP dan Kartu Keluarga",
      "Daftar lewat aplikasi Mobile JKN atau kantor BPJS",
      "Pilih kelas perawatan dan faskes tingkat pertama",
    ],
    dokumen: ["KTP", "Kartu Keluarga", "Nomor HP aktif"],
    syarat: [],
    biaya: "Perlu diverifikasi",
    estimasiHari: 3,
    sumberResmi: "https://www.bpjs-kesehatan.go.id",
    terakhirDiperbarui: "2026-12-01",
  },
  {
    id: "bpjs-pindah-faskes",
    judul: "Pindah Faskes BPJS",
    ringkasan:
      "Ganti faskes tingkat pertama BPJS supaya sesuai domisili baru.",
    kategori: "kesehatan",
    langkah: [
      "Buka aplikasi Mobile JKN dan login",
      "Pilih menu Ubah Data Peserta",
      "Pilih peserta yang akan dipindah, lalu pilih Faskes Tingkat Pertama baru",
      "Tunggu notifikasi berhasil, perubahan berlaku mulai tanggal 1 bulan berikutnya",
    ],
    dokumen: ["Nomor kartu JKN-KIS", "NIK / KTP", "Alamat email"],
    syarat: ["ktp-pindah-datang"],
    biaya: "Perlu diverifikasi",
    estimasiHari: 1,
    sumberResmi: "https://www.bpjs-kesehatan.go.id",
    terakhirDiperbarui: "2026-12-01",
  },
  {
    id: "sim-ubah-alamat",
    judul: "Ubah Alamat di SIM",
    ringkasan:
      "Sesuaikan alamat SIM dengan KTP baru. Tidak mendesak, bisa saat perpanjangan.",
    kategori: "kendaraan",
    langkah: [
      "Pastikan KTP dengan alamat baru sudah terbit",
      "Datang ke Satpas SIM terdekat dari domisili baru",
      "Serahkan e-KTP terbaru dan fotokopinya",
      "Atau tunggu dan ubah alamat sekalian saat perpanjang SIM",
    ],
    dokumen: ["e-KTP terbaru", "Fotokopi e-KTP", "SIM"],
    syarat: ["ktp-pindah-datang"],
    biaya: "Perlu diverifikasi",
    estimasiHari: 1,
    sumberResmi: "https://korlantas.polri.go.id",
    terakhirDiperbarui: "2026-12-01",
  },
  {
    id: "bank-ubah-alamat",
    judul: "Ubah Alamat di Bank",
    ringkasan:
      "Perbarui alamat di rekening, kartu kredit, dan paylater supaya surat penting tidak nyasar.",
    kategori: "keuangan",
    langkah: [
      "Siapkan KTP dengan alamat baru",
      "Cek di aplikasi mobile banking apakah ubah alamat bisa dilakukan online",
      "Jika tidak bisa, hubungi call center atau datang ke cabang",
      "Ulangi untuk tiap bank, kartu kredit, dan layanan paylater",
    ],
    dokumen: ["KTP alamat baru", "Kartu ATM / nomor rekening"],
    syarat: ["ktp-pindah-datang"],
    biaya: "Perlu diverifikasi",
    estimasiHari: 1,
    sumberResmi: "https://www.ojk.go.id",
    terakhirDiperbarui: "2026-12-01",
  },

  // ===== Peristiwa: Kehilangan Dompet =====
  {
    id: "blokir-kartu-bank",
    judul: "Blokir Kartu Bank dan Kartu Kredit",
    ringkasan:
      "Langkah paling mendesak: hentikan penyalahgunaan kartu sebelum urusan lain.",
    kategori: "keuangan",
    langkah: [
      "Buka aplikasi mobile banking dan cari menu blokir kartu, jika masih bisa diakses",
      "Jika tidak bisa, hubungi call center resmi bank (nomor ada di aplikasi, situs resmi, atau kartu lain)",
      "Pastikan nomor yang dihubungi benar-benar resmi, hati-hati nomor palsu",
      "Ulangi untuk setiap kartu debit dan kartu kredit di dompet",
      "Cek mutasi rekening dan laporkan transaksi yang tidak dikenal",
    ],
    dokumen: [
      "Nomor rekening atau nomor kartu",
      "Data verifikasi identitas (sesuai arahan CS)",
    ],
    syarat: [],
    segera: true,
    biaya: "Perlu diverifikasi",
    estimasiHari: 1,
    sumberResmi: "https://www.ojk.go.id",
    terakhirDiperbarui: "2026-12-01",
  },
  {
    id: "lapor-kehilangan",
    judul: "Surat Laporan Kehilangan (Polisi)",
    ringkasan:
      "Surat dari polisi yang menjadi syarat mengganti KTP, SIM, dan dokumen lain.",
    kategori: "keamanan",
    langkah: [
      "Datang ke Polsek atau Polres terdekat, atau cek fitur laporan kehilangan online di aplikasi Polri Super Apps",
      "Sebutkan semua dokumen dan kartu yang hilang dalam satu laporan",
      "Tunjukkan tanda pengenal yang masih ada",
      "Terima surat laporan kehilangan, lalu fotokopi beberapa lembar",
    ],
    dokumen: ["Tanda pengenal diri yang masih ada", "Fotokopi Kartu Keluarga"],
    syarat: [],
    menghasilkan: ["Surat kehilangan kepolisian"],
    biaya: "Umumnya gratis (cek polsek setempat)",
    estimasiHari: 1,
    sumberResmi: "https://www.polri.go.id",
    terakhirDiperbarui: "2026-12-01",
  },
  {
    id: "ktp-hilang",
    judul: "Ganti KTP yang Hilang",
    ringkasan: "Ajukan e-KTP pengganti ke Dukcapil, bisa online atau langsung.",
    kategori: "kependudukan",
    langkah: [
      "Siapkan surat kehilangan dari polisi dan fotokopi Kartu Keluarga",
      "Ajukan lewat layanan online Dukcapil daerahmu, atau datang ke kantor Dukcapil",
      "Tunggu verifikasi dari Dukcapil",
      "Ambil atau cetak e-KTP pengganti (di kantor Dukcapil atau Anjungan Dukcapil Mandiri)",
    ],
    dokumen: ["Surat kehilangan kepolisian", "Fotokopi Kartu Keluarga"],
    syarat: ["lapor-kehilangan"],
    menghasilkan: ["e-KTP"],
    biaya: "Gratis",
    estimasiHari: 5, // perkiraan dari verifikasi online 3-7 hari kerja
    sumberResmi: "https://dukcapil.kemendagri.go.id",
    terakhirDiperbarui: "2026-12-01",
  },
  {
    id: "sim-hilang",
    judul: "Ganti SIM yang Hilang",
    ringkasan:
      "Cetak ulang SIM di Satpas tanpa tes teori dan praktik (selama SIM masih berlaku).",
    kategori: "kendaraan",
    langkah: [
      "Siapkan surat kehilangan, KTP, dan fotokopi SIM lama jika ada",
      "Datang ke Satpas SIM mana saja, tidak harus di kota penerbit SIM",
      "Lakukan pemeriksaan kesehatan di loket Satpas untuk surat sehat",
      "Isi formulir, bayar biaya, lalu tunggu SIM dicetak",
    ],
    dokumen: [
      "Surat kehilangan kepolisian",
      "e-KTP",
      "Fotokopi KTP",
      "Fotokopi SIM lama (jika ada)",
      "Surat keterangan sehat jasmani",
    ],
    syarat: ["lapor-kehilangan", "ktp-hilang"],
    biaya: "Sama dengan biaya perpanjangan SIM (cek nominal terbaru)",
    estimasiHari: 1,
    sumberResmi: "https://korlantas.polri.go.id",
    terakhirDiperbarui: "2026-12-01",
  },
  {
    id: "ganti-kartu-atm",
    judul: "Ganti Kartu ATM dan Kartu Kredit",
    ringkasan: "Ajukan kartu pengganti ke bank setelah kartu lama diblokir.",
    kategori: "keuangan",
    langkah: [
      "Pastikan kartu lama sudah diblokir",
      "Datang ke cabang bank dengan membawa KTP, atau tanya apakah bisa diajukan lewat aplikasi",
      "Ajukan kartu pengganti dan atur PIN baru",
      "Perbarui data kartu baru di aplikasi mobile banking dan layanan yang terhubung",
    ],
    dokumen: ["e-KTP"],
    syarat: ["blokir-kartu-bank", "ktp-hilang"],
    biaya: "Umumnya Rp10.000 - Rp25.000 per kartu (beda tiap bank)",
    estimasiHari: 1,
    sumberResmi: "https://www.ojk.go.id",
    terakhirDiperbarui: "2026-12-01",
  },

  // ===== Peristiwa: Menikah dan Punya Anak (dari data/urusanKeluarga.ts) =====
  ...urusanKeluarga,
];

export const daftarPeristiwa: PeristiwaHidup[] = [
  {
    id: "pindah-kota",
    judul: "Pindah Kota",
    deskripsi:
      "Pindah tempat tinggal ke kota lain. Urus dokumen kependudukan dulu, lalu sesuaikan BPJS, SIM, dan bank.",
    urusan: [
      "surat-pindah",
      "ktp-pindah-datang",
      "bpjs-pindah-faskes",
      "sim-ubah-alamat",
      "bank-ubah-alamat",
    ],
  },
  {
    id: "kehilangan-dompet",
    judul: "Kehilangan Dompet",
    deskripsi:
      "Dompet hilang atau dicuri. Blokir kartu dulu, lalu lapor polisi dan ganti dokumen satu per satu.",
    darurat: true,
    urusan: [
      "blokir-kartu-bank",
      "lapor-kehilangan",
      "ktp-hilang",
      "sim-hilang",
      "ganti-kartu-atm",
    ],
  },

  // dari data/urusanKeluarga.ts: Menikah (2 jalur) dan Punya Anak
  ...peristiwaKeluarga,
];