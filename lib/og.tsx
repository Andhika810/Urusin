import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { Kategori } from "@/data/kategori";
import { potong } from "./meta";

const tinta = "#16233b";
const stabilo = "#ffd94a";
const cap = "#ce1126";

export const hexPeristiwa: Record<string, string> = {
  "pindah-kota": "#7db2ff",
  "kehilangan-dompet": cap,
  menikah: "#ff8fb7",
  "menikah-dukcapil": "#a992ff",
  "punya-anak": "#2fd0b5",
};

export function hexUntukPeristiwa(id: string): string {
  return hexPeristiwa[id] ?? "#ff9b54";
}

export const hexKategori: Record<Kategori, string> = {
  kependudukan: "#7db2ff",
  pajak: "#a992ff",
  kesehatan: "#2fd0b5",
  kendaraan: stabilo,
  keuangan: "#ff9b54",
  keluarga: "#ff8fb7",
  keamanan: "#9fb0c8",
};

// Font tebal itu opsional. Kalau file belum ada, gambar tetap dibuat
// dengan font bawaan (lebih tipis).
export async function ambilFont() {
  try {
    const data = await readFile(
      join(process.cwd(), "assets", "fonts", "AtkinsonHyperlegible-Bold.ttf")
    );
    return [
      {
        name: "Atkinson",
        data,
        weight: 700 as const,
        style: "normal" as const,
      },
    ];
  } catch {
    return undefined;
  }
}

export function KartuOg({
  label,
  judul,
  deskripsi,
  aksen,
  stempel,
}: {
  label: string;
  judul: string;
  deskripsi: string;
  aksen: string;
  stempel?: string;
}) {
  const j = potong(judul, 90);
  const ukuranJudul = j.length <= 26 ? 88 : j.length <= 46 ? 72 : 58;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: stabilo,
        color: tinta,
        fontFamily: "Atkinson",
        fontWeight: 700,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -140,
          right: -140,
          width: 460,
          height: 460,
          borderRadius: 9999,
          background: aksen,
          border: `6px solid ${tinta}`,
          display: "flex",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -70,
          right: 150,
          width: 210,
          height: 210,
          borderRadius: 44,
          background: "#ffffff",
          border: `6px solid ${tinta}`,
          transform: "rotate(14deg)",
          display: "flex",
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "52px 64px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 68,
              height: 68,
              borderRadius: 18,
              background: tinta,
              color: stabilo,
              fontSize: 44,
            }}
          >
            U
          </div>
          <div style={{ display: "flex", marginLeft: 18, fontSize: 44 }}>
            Urusin
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{ display: "flex", alignItems: "center", marginBottom: 26 }}
          >
            <div
              style={{
                display: "flex",
                padding: "8px 22px",
                borderRadius: 9999,
                background: "#ffffff",
                border: `4px solid ${tinta}`,
                fontSize: 28,
              }}
            >
              {label}
            </div>
            {stempel ? (
              <div
                style={{
                  display: "flex",
                  marginLeft: 22,
                  padding: "4px 16px",
                  border: `5px solid ${cap}`,
                  borderRadius: 8,
                  background: "#ffffff",
                  color: cap,
                  fontSize: 28,
                  letterSpacing: 4,
                  textTransform: "uppercase",
                  transform: "rotate(-4deg)",
                }}
              >
                {stempel}
              </div>
            ) : null}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: ukuranJudul,
              lineHeight: 1.1,
              maxWidth: 800,
            }}
          >
            {j}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 24,
              fontSize: 30,
              lineHeight: 1.35,
              maxWidth: 780,
              opacity: 0.8,
            }}
          >
            {potong(deskripsi, 130)}
          </div>
        </div>
      </div>
    </div>
  );
}