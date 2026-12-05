import { describe, expect, it } from "vitest";
import { BONUS_FILES, LAUNCH_PRICE } from "@/config/site";

describe("Oferta confirmada", () => {
  it("incluye los tres bonos del Mega Pack en la compra de $9.90", () => {
    expect(LAUNCH_PRICE).toBe("9.90");
    expect(BONUS_FILES.filter((bonus) => bonus.approved).map((bonus) => bonus.title)).toEqual([
      "Diario Creativo de Dibujo y Trazos",
      "Recortables y Marionetas de Dedo",
      "¡Recorta, Crea y Juega!",
    ]);
  });
});