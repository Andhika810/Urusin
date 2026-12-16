import {
  Baby,
  FileText,
  Heart,
  HeartHandshake,
  Truck,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { gayaKategori, type Kategori } from "@/data/kategori";

// Ikon dan warna tiap situasi. Situasi baru yang belum didaftarkan di sini
// otomatis memakai ikon dokumen dan warna oranye.
const ikon: Record<string, LucideIcon> = {
  "pindah-kota": Truck,
  "kehilangan-dompet": Wallet,
  menikah: Heart,
  "menikah-dukcapil": HeartHandshake,
  "punya-anak": Baby,
};

const warna: Record<string, string> = {
  "pindah-kota": "bg-sky",
  "kehilangan-dompet": "bg-cap",
  menikah: "bg-pink",
  "menikah-dukcapil": "bg-ungu",
  "punya-anak": "bg-tosca",
};

export function warnaUntuk(id: string): string {
  return warna[id] ?? "bg-oranye";
}

export function IkonPeristiwa({
  id,
  className,
}: {
  id: string;
  className?: string;
}) {
  const Ikon = ikon[id] ?? FileText;
  return <Ikon className={className} aria-hidden="true" />;
}

export function IkonKategori({
  kategori,
  className,
}: {
  kategori: Kategori;
  className?: string;
}) {
  const Ikon = gayaKategori[kategori].ikon;
  return <Ikon className={className} aria-hidden="true" />;
}