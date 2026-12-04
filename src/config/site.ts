/**
 * PANEL DE CONFIGURACIÓN — edita aquí todos los valores de la landing.
 *
 * Cómo usar tu Hotlink de Hotmart:
 * 1. En Hotmart > Productos > Herramientas > Hotlinks, copia el enlace de checkout (pay.hotmart.com/...).
 * 2. Pégalo en HOTMART_CHECKOUT_URL. Todos los botones de compra lo usan.
 * Afiliados: si el visitante llega con ?checkout=<hotlink de afiliado> se usa ese enlace;
 * los parámetros de seguimiento (utm_*, src, sck, xcod, aff...) se conservan y se añaden al checkout.
 */
import coverPostres from "@/assets/cover_postres.jpg.asset.json";
import coverGansitos from "@/assets/cover_gansitos.jpg.asset.json";
import coverOtono from "@/assets/cover_otono.jpg.asset.json";
import coverAjolotes from "@/assets/cover_ajolotes.jpg.asset.json";
import coverDinosaurios from "@/assets/cover_dinosaurios.jpg.asset.json";

export const PRODUCT_NAME = "Mi Mundo Mágico para Colorear";
export const REGULAR_PRICE = "14.90";
export const LAUNCH_PRICE = "9.90";
export const CURRENCY = "USD";
export const HOTMART_CHECKOUT_URL = "https://checkout.hotmart.com/REEMPLAZAR_CON_ENLACE_REAL";

/** URLs de portadas reales (deja "" para mostrar la portada provisional dibujada). */
export const PRODUCT_COVER_IMAGES: Record<string, string> = {
  postres: coverPostres.url,
  gansitos: coverGansitos.url,
  otono: coverOtono.url,
  ajolotes: coverAjolotes.url,
  dinosaurios: coverDinosaurios.url,
};
/** Páginas interiores reales para la galería. Vacío = solo se muestran portadas. */
export const INTERIOR_IMAGES: { src: string; alt: string }[] = [];

/** Bonos: la sección solo aparece si al menos uno tiene approved: true. */
export const BONUS_FILES = [
  { title: "10 dibujos extra para colorear", approved: false },
  { title: "Mi tabla de pequeños artistas", approved: false },
  { title: "Certificado de pequeño artista", approved: false },
];

/** Respuesta de "¿Puedo imprimirlos?" — completa tras verificar los PDF. */
export const PRINT_ANSWER = "";

export const SELLER_NAME = "";
export const SELLER_EMAIL = "";
export const PRIVACY_POLICY_URL = "";
export const TERMS_URL = "";
export const REFUND_POLICY_URL = "";

export const META_PIXEL_ID = "";
export const GA4_MEASUREMENT_ID = "";
export const GTM_CONTAINER_ID = "";
