// Generated cover: a colour picked from the title, so each book looks distinct
// without needing image uploads.
const palettes = [
  "from-amber-700 to-orange-900",
  "from-emerald-700 to-teal-900",
  "from-sky-700 to-indigo-900",
  "from-rose-700 to-red-900",
  "from-stone-600 to-stone-900",
  "from-violet-700 to-purple-900",
];

function hash(text: string) {
  let h = 0;
  for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) | 0;
  return Math.abs(h);
}

export default function BookCover({ title, author, size = "md" }: { title: string; author: string; size?: "md" | "lg" }) {
  const palette = palettes[hash(title) % palettes.length];
  const big = size === "lg";
  return (
    <div className={`flex aspect-[2/3] flex-col justify-between rounded-md bg-gradient-to-br ${palette} p-4 text-white shadow-md ${big ? "p-6" : ""}`}>
      <p className={`font-serif font-bold leading-tight ${big ? "text-2xl" : "text-base"} line-clamp-4`}>{title}</p>
      <p className={`opacity-80 ${big ? "text-sm" : "text-xs"} line-clamp-1`}>{author}</p>
    </div>
  );
}
