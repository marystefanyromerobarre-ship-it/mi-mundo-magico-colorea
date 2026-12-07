import { CURRENCY, HOTMART_CHECKOUT_URL, LAUNCH_PRICE, META_PIXEL_ID, GA4_MEASUREMENT_ID, GTM_CONTAINER_ID } from "@/config/site";
import { readChoice } from "@/lib/consent";

const TRACK_KEYS = /^(utm_|src$|sck$|xcod$|aff|off$|fbclid$|gclid$)/;
const STORE_KEY = "mmc_tracking";

function isHotmartUrl(u: string) {
  try {
    const h = new URL(u).hostname;
    return h === "hotmart.com" || h.endsWith(".hotmart.com");
  } catch {
    return false;
  }
}

/** Guarda parámetros de seguimiento y un posible enlace de afiliado al entrar. */
export function captureTracking() {
  if (typeof window === "undefined") return;
  const params = new URLSearchParams(window.location.search);
  const saved: Record<string, string> = JSON.parse(sessionStorage.getItem(STORE_KEY) || "{}");
  params.forEach((v, k) => {
    if (TRACK_KEYS.test(k) || k === "checkout") saved[k] = v;
  });
  sessionStorage.setItem(STORE_KEY, JSON.stringify(saved));
}

export function buildCheckoutUrl(): string {
  if (typeof window === "undefined") return HOTMART_CHECKOUT_URL;
  const saved: Record<string, string> = JSON.parse(sessionStorage.getItem(STORE_KEY) || "{}");
  const base = saved["checkout"] && isHotmartUrl(saved["checkout"]) ? saved["checkout"] : HOTMART_CHECKOUT_URL;
  const url = new URL(base);
  for (const [k, v] of Object.entries(saved)) {
    if (k !== "checkout" && !url.searchParams.has(k)) url.searchParams.set(k, v);
  }
  return url.toString();
}

export const isPlaceholderCheckout = () => HOTMART_CHECKOUT_URL.includes("REEMPLAZAR");

type W = Window & { fbq?: (...a: unknown[]) => void; gtag?: (...a: unknown[]) => void; dataLayer?: unknown[] };

export function track(event: "ViewContent" | "ClickPurchase" | "InitiateCheckout", data: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const w = window as W;
  const advertisingGranted = readChoice("advertising") === "granted";
  if (META_PIXEL_ID && advertisingGranted && w.fbq) {
    if (event === "InitiateCheckout" || event === "ViewContent") w.fbq("track", event, data);
    else w.fbq("trackCustom", event, data);
  }
  if (GA4_MEASUREMENT_ID && readChoice("analytics") === "granted" && w.gtag) w.gtag("event", event, data);
  if (GTM_CONTAINER_ID && advertisingGranted && w.dataLayer) w.dataLayer.push({ event, ...data });
}

export function goToCheckout(location: string) {
  track("ClickPurchase", { location });
  track("InitiateCheckout", { value: Number(LAUNCH_PRICE), currency: CURRENCY });
  window.location.href = buildCheckoutUrl();
}
