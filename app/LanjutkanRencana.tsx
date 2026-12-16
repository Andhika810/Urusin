"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useProgres } from "@/lib/progres";
import { useRencanaDibuka } from "@/lib/rencanaDibuka";
import { IkonPeristiwa, warnaUntuk } from "@/lib/tampilan";

type DataRencana = {
  id: string;
  judul: string;
  urusan: { id: string; jumlahLangkah: number }[];
};

export default function LanjutkanRencana({
  rencana,
}: {
  rencana: DataRencana[];
}) {
  const { progres } = useProgres();
  const dibuka = useRencanaDibuka();

  const berjalan = rencana
    .filter((r) => dibuka[r.id] !== undefined)
    .map((r) => {
      const tuntas = r.urusan.filter((u) => {
        const selesai = (progres[u.id] ?? [])
          .slice(0, u.jumlahLangkah)
          .filter(Boolean).length;
        return u.jumlahLangkah > 0 && selesai >= u.jumlahLangkah;
      }).length;
      return { ...r, tuntas, total: r.urusan.length, waktu: dibuka[r.id] };
    })
    .filter((r) => r.tuntas < r.total)
    .sort((a, b) => b.waktu - a.waktu)
    .slice(0, 3);

  if (berjalan.length === 0) return null;

  return (
    <section className="pt-14">
      <h2 className="text-2xl font-bold">Lanjutkan rencanamu</h2>
      <ul className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {berjalan.map((r) => {
          const persen = Math.round((r.tuntas / r.total) * 100);
          const warna = warnaUntuk(r.id);
          return (
            <li key={r.id}>
              <Link
                href={`/rencana/${r.id}`}
                className="tebal tebal-hover flex items-center gap-4 rounded-2xl bg-panel p-4"
              >
                <span
                  className={`tebal flex h-14 w-14 shrink-0 items-center justify-center rounded-xl ${warna} ${
                    warna === "bg-cap" ? "text-white" : ""
                  }`}
                >
                  <IkonPeristiwa id={r.id} className="h-7 w-7" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-bold">{r.judul}</h3>
                  <p className="text-sm text-redup">
                    {r.tuntas} dari {r.total} urusan selesai
                  </p>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-garis">
                    <div
                      className="h-full rounded-full bg-hijau"
                      style={{ width: `${persen}%` }}
                    />
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}