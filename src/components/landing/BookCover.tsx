import { PRODUCT_COVER_IMAGES } from "@/config/site";
import type { Book } from "./books";
import { cn } from "@/lib/utils";

/** Muestra la portada real si está configurada; si no, una portada provisional dibujada. */
export function BookCover({ book, className }: { book: Book; className?: string }) {
  const src = PRODUCT_COVER_IMAGES[book.id];
  if (src) {
    return <img src={src} alt={`Portada: ${book.title}`} loading="lazy" className={cn("aspect-[3/4] w-full rounded-xl object-cover shadow-soft", className)} />;
  }
  return (
    <div
      role="img"
      aria-label={`Portada provisional: ${book.title}`}
      className={cn("relative flex aspect-[3/4] w-full flex-col items-center justify-between overflow-hidden rounded-xl border-4 border-card p-3 text-center shadow-soft", className)}
      style={{ background: `linear-gradient(160deg, ${book.from}, ${book.to})` }}
    >
      <span className="rounded-full bg-card/85 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-foreground">35 dibujos</span>
      <span className="text-5xl drop-shadow-sm sm:text-6xl">{book.emoji}</span>
      <span className="font-display text-sm font-bold leading-tight text-card drop-shadow-[0_1px_1px_rgba(0,0,0,.25)] sm:text-base">{book.title}</span>
    </div>
  );
}
