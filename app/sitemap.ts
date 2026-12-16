import type { MetadataRoute } from "next";
import { daftarUrusan, daftarPeristiwa } from "@/data/urusan";
import { urlSitus } from "@/lib/situs";

export default function sitemap(): MetadataRoute.Sitemap {
  const dasar = urlSitus();

  const tetap = ["", "/urusan", "/tentang"].map((p) => ({
    url: `${dasar}${p}`,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.7,
  }));

  const rencana = daftarPeristiwa.map((p) => ({
    url: `${dasar}/rencana/${p.id}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const urusan = daftarUrusan.map((u) => ({
    url: `${dasar}/urusan/${u.id}`,
    lastModified: u.terakhirDiperbarui,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...tetap, ...rencana, ...urusan];
}