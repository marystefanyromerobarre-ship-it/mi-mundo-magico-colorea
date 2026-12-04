import { goToCheckout } from "@/lib/checkout";
import { cn } from "@/lib/utils";

export function BuyButton({ children, location, className }: { children: React.ReactNode; location: string; className?: string }) {
  return (
    <button
      type="button"
      onClick={() => goToCheckout(location)}
      className={cn("btn-pop inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 font-sans text-lg font-black uppercase tracking-wide text-primary-foreground sm:text-xl", className)}
    >
      {children}
    </button>
  );
}
