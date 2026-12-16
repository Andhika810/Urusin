import {
  Car,
  HeartHandshake,
  HeartPulse,
  Landmark,
  Receipt,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { Urusan } from "./urusan";

export type Kategori = Urusan["kategori"];

export const labelKategori: Record<Kategori, string> = {
  kependudukan: "Kependudukan",
  pajak: "Pajak",
  kesehatan: "Kesehatan",
  kendaraan: "Kendaraan",
  keuangan: "Keuangan",
  keluarga: "Keluarga",
  keamanan: "Keamanan",
};

type Gaya = {
  ikon: LucideIcon;
  lembut: string; // latar pastel
  tebal: string; // latar warna tebal
};

export const gayaKategori: Record<Kategori, Gaya> = {
  kependudukan: { ikon: Users, lembut: "bg-langit", tebal: "bg-sky" },
  pajak: { ikon: Receipt, lembut: "bg-lilac", tebal: "bg-ungu" },
  kesehatan: { ikon: HeartPulse, lembut: "bg-mint", tebal: "bg-tosca" },
  kendaraan: { ikon: Car, lembut: "bg-madu", tebal: "bg-stabilo" },
  keuangan: { ikon: Landmark, lembut: "bg-peach", tebal: "bg-oranye" },
  keluarga: { ikon: HeartHandshake, lembut: "bg-mawar", tebal: "bg-pink" },
  keamanan: { ikon: ShieldCheck, lembut: "bg-awan", tebal: "bg-batu" },
};