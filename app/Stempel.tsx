export default function Stempel({
  warna,
  children,
}: {
  warna: "cap" | "hijau";
  children: React.ReactNode;
}) {
  const gaya =
    warna === "cap" ? "border-cap text-cap" : "border-hijau text-hijau";
  return (
    <span
      className={`inline-block -rotate-3 rounded-sm border-2 px-2 py-0.5 text-xs font-bold uppercase tracking-widest ${gaya}`}
    >
      {children}
    </span>
  );
}