import type { Urusan, PeristiwaHidup } from "./urusan";

export const urusanKeluarga: Urusan[] = [
  // ===== Menikah =====
  {
    id: "catat-nikah-kua",
    judul: "Daftar dan Akad Nikah di KUA",
    ringkasan:
      "Pencatatan nikah di KUA. Daftar paling lambat 10 hari kerja sebelum akad.",
    kategori: "keluarga",
    langkah: [
      "Ambil surat pengantar nikah (Formulir N1 dan formulir pendukung) di kelurahan atau desa sesuai domisili masing-masing",
      "Siapkan fotokopi KTP, Kartu Keluarga, akta kelahiran, dan pas foto",
      "Jika akad di wilayah KUA yang berbeda dari tempat tinggal, minta surat rekomendasi nikah dari KUA asal",
      "Daftar lewat SIMKAH (simkah4.kemenag.go.id) atau datang ke KUA, paling lambat 10 hari kerja sebelum akad, sebaiknya jauh lebih awal supaya dapat jadwal",
      "Ikuti pemeriksaan data dan bimbingan perkawinan sesuai arahan KUA",
      "Laksanakan akad, lalu terima buku nikah",
    ],
    dokumen: [
      "Fotokopi KTP",
      "Fotokopi Kartu Keluarga",
      "Fotokopi akta kelahiran",
      "Surat pengantar nikah dari kelurahan atau desa",
      "Pas foto (ukuran sesuai ketentuan KUA)",
      "Surat rekomendasi nikah dari KUA asal (jika beda wilayah)",
      "Surat keterangan sehat (jika diminta KUA)",
      "Sertifikat bimbingan perkawinan (jika diminta KUA)",
    ],
    syarat: [],
    menghasilkan: ["Buku nikah"],
    biaya:
      "Gratis di kantor KUA pada hari dan jam kerja, Rp600.000 jika di luar kantor atau jam kerja",
    estimasiHari: 10, // batas pendaftaran: 10 hari kerja sebelum akad
    sumberResmi: "https://simkah4.kemenag.go.id",
    terakhirDiperbarui: "2026-12-03",
  },
  {
    id: "akta-perkawinan",
    judul: "Akta Perkawinan di Dukcapil",
    ringkasan:
      "Pencatatan perkawinan di Dukcapil, berdasarkan surat keterangan dari pemuka agama atau penghayat kepercayaan.",
    kategori: "keluarga",
    langkah: [
      "Minta surat keterangan perkawinan dari pemuka agama atau penghayat kepercayaan",
      "Siapkan e-KTP suami dan istri, Kartu Keluarga, dan pas foto berwarna berdua",
      "Ajukan pencatatan di Dinas Dukcapil, dan tanyakan apakah perlu saksi atau berkas tambahan",
      "Terima kutipan akta perkawinan",
    ],
    dokumen: [
      "Surat keterangan perkawinan dari pemuka agama atau penghayat kepercayaan",
      "e-KTP",
      "Fotokopi Kartu Keluarga",
      "Pas foto berwarna berdua",
    ],
    syarat: [],
    menghasilkan: ["Akta perkawinan"],
    biaya: "Perlu diverifikasi",
    estimasiHari: 5, // perkiraan, belum diverifikasi
    sumberResmi: "https://dukcapil.kemendagri.go.id",
    terakhirDiperbarui: "2026-12-03",
  },
  {
    id: "kk-ktp-menikah",
    judul: "KK dan KTP dengan Status Baru",
    ringkasan:
      "Ubah status perkawinan di KK dan KTP, atau buat KK baru untuk keluarga barumu.",
    kategori: "kependudukan",
    langkah: [
      "Siapkan buku nikah atau akta perkawinan (asli untuk ditunjukkan) beserta fotokopinya",
      "Bawa KK asli, dan KK orang tua masing-masing jika ingin membuat KK baru terpisah",
      "Datang ke Dukcapil dan isi formulir F-1.02",
      "Jika tidak punya buku nikah atau akta, tanyakan soal SPTJM perkawinan belum tercatat yang ditandatangani kedua pihak",
      "Ajukan perubahan status di KTP, umumnya tanpa rekam ulang",
      "Ambil KK dan e-KTP dengan status baru",
    ],
    dokumen: [
      "Fotokopi buku nikah atau akta perkawinan",
      "Kartu Keluarga asli",
      "Kartu Keluarga orang tua masing-masing (jika membuat KK baru)",
      "e-KTP",
    ],
    syarat: ["catat-nikah-kua", "akta-perkawinan"],
    menghasilkan: ["Kartu Keluarga baru", "e-KTP"],
    biaya: "Gratis (cek Dukcapil setempat)",
    estimasiHari: 7, // sumber menyebut 1-14 hari kerja
    sumberResmi: "https://dukcapil.kemendagri.go.id",
    terakhirDiperbarui: "2026-12-03",
  },
  {
    id: "bpjs-gabung-kk",
    judul: "Perbarui BPJS Setelah Menikah",
    ringkasan:
      "Samakan data BPJS dengan KK baru supaya pasangan tercatat dalam satu keluarga.",
    kategori: "kesehatan",
    langkah: [
      "Pastikan KK baru yang memuat nama kalian berdua sudah terbit",
      "Jika kamu karyawan (peserta PPU): pasangan yang sah dan anak sampai anak ketiga di KK termasuk tanggungan dasar, tanyakan ke bagian HRD cara memperbarui data keluarga",
      "Jika kamu peserta mandiri: perbarui data KK lewat Mobile JKN (menu pembaruan KK) atau WhatsApp PANDAWA, nomor resminya ada di situs BPJS Kesehatan",
      "Siapkan foto KK baru dan foto buku tabungan (peserta mandiri)",
      "Jika kalian sama-sama peserta mandiri dalam satu KK, kelas perawatan harus sama",
    ],
    dokumen: [
      "Kartu Keluarga baru",
      "Nomor kartu JKN-KIS",
      "Fotokopi buku rekening tabungan (peserta mandiri)",
    ],
    syarat: ["kk-ktp-menikah"],
    biaya: "Perlu diverifikasi (iuran sesuai kelas dan segmen)",
    estimasiHari: 1,
    sumberResmi: "https://www.bpjs-kesehatan.go.id",
    terakhirDiperbarui: "2026-12-03",
  },
  {
    id: "npwp-menikah",
    judul: "NPWP Setelah Menikah",
    ringkasan:
      "NPWP istri tidak otomatis berubah setelah menikah. Istri bisa memilih gabung dengan suami atau tetap terpisah.",
    kategori: "pajak",
    langkah: [
      "Tentukan pilihan: gabung dengan NPWP suami, atau tetap terpisah dengan NPWP masing-masing",
      "Jika gabung: istri login Coretax, buka Portal Saya, Perubahan Status, lalu Penetapan Wajib Pajak Nonaktif dan isi permohonannya",
      "Suami menambahkan NIK istri sebagai tanggungan di data unit keluarga pada akun Coretax suami",
      "Jika terpisah: pastikan data istri di unit keluarga akun suami sesuai pilihan tersebut",
      "Jika ragu memilih, tanyakan ke kantor pajak atau konsultan pajak karena pilihan ini memengaruhi cara lapor SPT",
    ],
    dokumen: ["Akun Coretax suami dan istri", "e-KTP"],
    syarat: ["kk-ktp-menikah"], // asumsi: data kependudukan dirapikan dulu
    biaya: "Perlu diverifikasi",
    estimasiHari: 1,
    sumberResmi: "https://pajak.go.id",
    terakhirDiperbarui: "2026-12-03",
  },

  // ===== Punya Anak =====
  {
    id: "surat-keterangan-lahir",
    judul: "Surat Keterangan Lahir",
    ringkasan:
      "Dokumen pertama untuk bayi, dasar pengurusan BPJS dan akta kelahiran.",
    kategori: "keluarga",
    langkah: [
      "Minta surat keterangan lahir dari rumah sakit, puskesmas, bidan, atau dokter yang membantu persalinan",
      "Jika melahirkan di rumah, minta surat keterangan dari kepala desa atau lurah",
      "Jika tidak ada surat resmi, tanyakan ke Dukcapil soal SPTJM kebenaran data kelahiran (perlu dua saksi)",
      "Tanyakan ke fasilitas kesehatan apakah akta kelahiran bisa langsung diproses lewat integrasi data, belum tentu tersedia di semua daerah",
      "Fotokopi suratnya beberapa lembar",
    ],
    dokumen: ["Buku KIA (buku kesehatan ibu dan anak), jika ada"],
    syarat: [],
    menghasilkan: ["Surat keterangan lahir"],
    biaya: "Perlu diverifikasi",
    estimasiHari: 1,
    sumberResmi: "https://www.kemkes.go.id",
    terakhirDiperbarui: "2026-12-03",
  },
  {
    id: "bpjs-bayi",
    judul: "Daftarkan Bayi ke BPJS Kesehatan",
    ringkasan:
      "Wajib didaftarkan paling lambat 28 hari sejak lahir, bayi tidak otomatis terdaftar. Jika terlambat, iuran dihitung sejak hari lahir.",
    kategori: "kesehatan",
    langkah: [
      "Pastikan kamu atau pasangan masih peserta JKN yang aktif",
      "Siapkan surat keterangan lahir dan Kartu Keluarga, jika diminta KK yang memuat nama bayi, urus KK anak segera",
      "Daftarkan lewat Mobile JKN, WhatsApp PANDAWA, atau kantor BPJS Kesehatan",
      "Bayar iuran paling lambat 28 hari sejak lahir supaya kepesertaan aktif",
      "Dalam 3 bulan sejak lahir, perbarui data NIK bayi agar sesuai dengan data Dukcapil",
    ],
    dokumen: [
      "Fotokopi surat keterangan lahir",
      "Fotokopi Kartu Keluarga",
      "Nomor kartu JKN-KIS",
      "Fotokopi buku rekening tabungan (peserta mandiri)",
    ],
    syarat: ["surat-keterangan-lahir"],
    biaya: "Perlu diverifikasi (iuran sesuai kelas dan segmen)",
    estimasiHari: 1,
    sumberResmi: "https://www.bpjs-kesehatan.go.id",
    terakhirDiperbarui: "2026-12-03",
  },
  {
    id: "akta-kelahiran",
    judul: "Akta Kelahiran, KK, dan KIA Anak",
    ringkasan:
      "Wajib dilaporkan paling lambat 60 hari sejak lahir. Biasanya KK dan KIA anak terbit bersamaan.",
    kategori: "keluarga",
    langkah: [
      "Siapkan surat keterangan lahir, buku nikah atau akta perkawinan orang tua, KK, dan e-KTP orang tua",
      "Ajukan lewat layanan online Dukcapil daerahmu, atau datang ke loket Dukcapil",
      "Jika sudah lewat 60 hari, tetap bisa diurus tapi perlu persetujuan Kepala Dinas, tanyakan prosedur dan biayanya",
      "Terima akta kelahiran, serta KK dan KIA anak jika diterbitkan bersamaan",
    ],
    dokumen: [
      "Fotokopi surat keterangan lahir",
      "Fotokopi buku nikah atau akta perkawinan",
      "Fotokopi Kartu Keluarga",
      "e-KTP",
    ],
    syarat: ["surat-keterangan-lahir"],
    menghasilkan: ["Akta kelahiran", "KK dengan nama anak", "KIA"],
    biaya: "Gratis",
    estimasiHari: 5, // sumber beragam: 15 menit sampai 14 hari kerja
    sumberResmi: "https://dukcapil.kemendagri.go.id",
    terakhirDiperbarui: "2026-12-03",
  },
];

export const peristiwaKeluarga: PeristiwaHidup[] = [
  {
    id: "menikah",
    judul: "Menikah (lewat KUA)",
    deskripsi:
      "Untuk pasangan yang mencatatkan nikah di KUA. Daftar nikah, lalu perbarui KK, KTP, BPJS, dan NPWP.",
    urusan: [
      "catat-nikah-kua",
      "kk-ktp-menikah",
      "bpjs-gabung-kk",
      "npwp-menikah",
    ],
  },
  {
    id: "menikah-dukcapil",
    judul: "Menikah (lewat Dukcapil)",
    deskripsi:
      "Untuk pasangan yang mencatatkan perkawinan di Dukcapil. Catat perkawinan, lalu perbarui KK, KTP, BPJS, dan NPWP.",
    urusan: [
      "akta-perkawinan",
      "kk-ktp-menikah",
      "bpjs-gabung-kk",
      "npwp-menikah",
    ],
  },
  {
    id: "punya-anak",
    judul: "Punya Anak",
    deskripsi:
      "Bayi baru lahir. Urus surat lahir, BPJS (batas 28 hari), dan akta kelahiran (batas 60 hari).",
    urusan: ["surat-keterangan-lahir", "bpjs-bayi", "akta-kelahiran"],
  },
];