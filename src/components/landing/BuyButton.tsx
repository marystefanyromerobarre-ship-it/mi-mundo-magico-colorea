import { goToCheckout } from "@/lib/checkout";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";

export function BuyButton({ children, location, className }: { children: React.ReactNode; location: string; className?: string }) {
  return (
    <Button
      type="button"
      size="lg"
      onClick={() => goToCheckout(location)}
      className={cn("btn-pop h-auto min-h-14 whitespace-normal rounded-lg bg-primary-deep px-6 py-3 font-sans text-base font-extrabold text-primary-foreground hover:bg-primary-deep sm:text-lg", className)}
    >
      {children}
      <ArrowUpRight className="size-5 shrink-0" />
    </Button>
  );
}
