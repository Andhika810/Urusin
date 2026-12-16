"use client";

import Stempel from "@/app/Stempel";
import { useProgres } from "@/lib/progres";

export default function Checklist({
  idUrusan,
  langkah,
}: {
  idUrusan: string;
  langkah: string[];
}) {
  const { progres, toggle } = useProgres();

  const selesai = langkah.map((_, i) => progres[idUrusan]?.[i] ?? false);
  const jumlah = selesai.filter(Boolean).length;
  const tuntas = langkah.length > 0 && jumlah === langkah.length;
  const persen = langkah.length
    ? Math.round((jumlah / langkah.length) * 100)
    : 0;

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <p className="font-bold">
          {jumlah} dari {langkah.length} langkah selesai
        </p>
        {tuntas && <Stempel warna="hijau">Selesai</Stempel>}
      </div>
      <div
        className="mt-2 h-2 overflow-hidden rounded-full bg-garis"
        role="progressbar"
        aria-label="Progres langkah"
        aria-valuenow={persen}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full bg-hijau transition-all"
          style={{ width: `${persen}%` }}
        />
      </div>

      <ol className="mt-4 space-y-3">
        {langkah.map((item, i) => (
          <li key={i}>
            <label
              className={`flex cursor-pointer items-start gap-4 rounded-2xl border-2 p-4 transition-colors ${
                selesai[i]
                  ? "border-hijau/30 bg-daun/50"
                  : "border-garis bg-panel hover:border-tinta"
              }`}
            >
              <input
                type="checkbox"
                checked={selesai[i]}
                onChange={() => toggle(idUrusan, i, langkah.length)}
                className="mt-0.5 h-6 w-6 shrink-0 accent-hijau"
              />
              <span className="min-w-0">
                <span className="block text-sm font-bold text-redup">
                  Langkah {i + 1}
                </span>
                <span
                  className={`block ${
                    selesai[i] ? "text-redup line-through" : ""
                  }`}
                >
                  {item}
                </span>
              </span>
            </label>
          </li>
        ))}
      </ol>
    </div>
  );
}