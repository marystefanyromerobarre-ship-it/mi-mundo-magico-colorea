/* eslint-disable @typescript-eslint/no-explicit-any, prefer-rest-params */
import { useEffect, useState } from "react";
import { META_PIXEL_ID, GA4_MEASUREMENT_ID, GTM_CONTAINER_ID } from "@/config/site";

const KEY = "mmc_consent";
const enabled = Boolean(META_PIXEL_ID || GA4_MEASUREMENT_ID || GTM_CONTAINER_ID);

function addScript(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

function load() {
  const w = window as unknown as any;
  if (GA4_MEASUREMENT_ID) {
    w.dataLayer = w.dataLayer || [];
    w.gtag = function () { w.dataLayer.push(arguments); };
    w.gtag("js", new Date());
    w.gtag("config", GA4_MEASUREMENT_ID);
    addScript(`https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`);
  }
  if (GTM_CONTAINER_ID) {
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    addScript(`https://www.googletagmanager.com/gtm.js?id=${GTM_CONTAINER_ID}`);
  }
  if (META_PIXEL_ID && !w.fbq) {
    const fbq: any = function (...args: unknown[]) { fbq.callMethod ? fbq.callMethod(...args) : fbq.queue.push(args); };
    fbq.queue = []; fbq.loaded = true; fbq.version = "2.0"; w.fbq = fbq; w._fbq = fbq;
    addScript("https://connect.facebook.net/en_US/fbevents.js");
    w.fbq("init", META_PIXEL_ID);
    w.fbq("track", "PageView");
    w.fbq("track", "ViewContent", { content_name: "Pack 5 libros" });
  }
}

/** Solo carga analítica si hay IDs configurados y el visitante acepta las cookies. */
export function Analytics() {
  const [ask, setAsk] = useState(false);
  useEffect(() => {
    if (!enabled) return;
    const c = localStorage.getItem(KEY);
    if (c === "yes") load();
    else if (!c) setAsk(true);
  }, []);
  if (!ask) return null;
  const answer = (v: "yes" | "no") => { localStorage.setItem(KEY, v); setAsk(false); if (v === "yes") load(); };
  return (
    <div className="fixed inset-x-3 bottom-24 z-50 mx-auto max-w-md rounded-2xl border bg-card p-4 text-sm shadow-soft md:bottom-4">
      <p>Usamos cookies de medición para mejorar esta página. ¿Las aceptas?</p>
      <div className="mt-3 flex gap-2">
        <button onClick={() => answer("yes")} className="rounded-full bg-primary px-4 py-1.5 font-bold text-primary-foreground">Aceptar</button>
        <button onClick={() => answer("no")} className="rounded-full border px-4 py-1.5 font-bold">Rechazar</button>
      </div>
    </div>
  );
}
