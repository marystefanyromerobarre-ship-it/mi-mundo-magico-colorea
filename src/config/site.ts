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
import heroMegaPack from "@/assets/hero_mega_pack.webp.asset.json";
import bonusDiario from "@/assets/bono_diario_creativo.webp.asset.json";
import bonusMarionetas from "@/assets/bono_marionetas.png.asset.json";
import bonusRecorta from "@/assets/bono_recorta_crea_juega.png.asset.json";

export const PRODUCT_NAME = "Mi Mundo Mágico para Colorear";
export const REGULAR_PRICE = "14.90";
export const LAUNCH_PRICE = "9.90";
export const CURRENCY = "USD";
export const HOTMART_CHECKOUT_URL = "https://pay.hotmart.com/Q108805769H?off=7vvk8uqi&checkoutMode=10";

/** URLs de portadas reales (deja "" para mostrar la portada provisional dibujada). */
export const PRODUCT_COVER_IMAGES: Record<string, string> = {
  postres: coverPostres.url,
  gansitos: coverGansitos.url,
  otono: coverOtono.url,
  ajolotes: coverAjolotes.url,
  dinosaurios: coverDinosaurios.url,
};
/** Páginas interiores reales para la galería. Vacío = se oculta la galería para no repetir portadas. */
export const INTERIOR_IMAGES: { src: string; alt: string }[] = [];

/** Imagen grande del inicio: el combo completo (5 libros + 3 bonos). */
export const HERO_IMAGE = {
  src: heroMegaPack.url,
  alt: "Mega Pack Kawaii: cinco libros para colorear, 175 ilustraciones y tres bonos exclusivos en PDF descargable",
  width: 900,
  height: 900,
};

/** Bonos: la sección solo aparece si al menos uno tiene approved: true. */
export const BONUS_FILES = [
  { title: "Diario Creativo de Dibujo y Trazos", approved: true, image: bonusDiario.url },
  { title: "Recortables y Marionetas de Dedo", approved: true, image: bonusMarionetas.url },
  { title: "¡Recorta, Crea y Juega!", approved: true, image: bonusRecorta.url },
];

/** Respuesta de "¿Puedo imprimirlos?" — completa tras verificar los PDF. */
export const PRINT_ANSWER = "";

export const SELLER_NAME = "";
export const SELLER_EMAIL = "";
export const PRIVACY_POLICY_URL = "/privacidad";
export const TERMS_URL = "";
export const REFUND_POLICY_URL = "";

export const META_PIXEL_ID = "1648508270359317";
export const GA4_MEASUREMENT_ID = "";
export const GTM_CONTAINER_ID = "";
