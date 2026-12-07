import { useEffect, useState } from "react";
import { GA4_MEASUREMENT_ID, GTM_CONTAINER_ID, META_PIXEL_ID } from "@/config/site";
import {
  canTrack,
  needsAnswer,
  onConsentChange,
  readChoice,
  saveChoices,
  type Choice,
  type Purpose,
} from "@/lib/consent";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

const OPEN_SETTINGS_EVENT = "mmc:cookie-settings";
const EVIDENCE_KEY = "mmc_consent_record";
const NOTICE_VERSION = "2026-12-07-meta-pixel-v1";
const PURPOSES: Purpose[] = ["analytics", ...(META_PIXEL_ID || GTM_CONTAINER_ID ? ["advertising" as const] : [])];

type Fbq = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  loaded: boolean;
  version: string;
  push?: Fbq;
};

type TrackingWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  fbq?: Fbq;
  _fbq?: Fbq;
};

let analyticsLoaded = false;
let tagManagerLoaded = false;
let metaInitialized = false;
let metaGranted = false;

function addScript(src: string, id: string) {
  if (document.getElementById(id)) return;
  const script = document.createElement("script");
  script.id = id;
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

function loadAnalytics() {
  if (analyticsLoaded || !GA4_MEASUREMENT_ID) return;
  analyticsLoaded = true;
  const w = window as TrackingWindow;
  w.dataLayer = w.dataLayer || [];
  if (!w.gtag) {
    w.gtag = function () {
      w.dataLayer?.push(arguments);
    };
  }
  w.gtag("js", new Date());
  w.gtag("config", GA4_MEASUREMENT_ID);
  addScript(`https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`, "ga4-tag");
}

function loadTagManager() {
  if (tagManagerLoaded || !GTM_CONTAINER_ID) return;
  tagManagerLoaded = true;
  const w = window as TrackingWindow;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  addScript(`https://www.googletagmanager.com/gtm.js?id=${GTM_CONTAINER_ID}`, "gtm-tag");
}

function syncMeta(granted: boolean) {
  if (!META_PIXEL_ID) return;
  const w = window as TrackingWindow;
  if (!granted) {
    if (metaGranted && w.fbq) w.fbq("consent", "revoke");
    metaGranted = false;
    return;
  }

  if (!w.fbq) {
    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod.apply(fbq, args);
      else fbq.queue.push(args);
    } as Fbq;
    fbq.queue = [];
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.push = fbq;
    w.fbq = fbq;
    w._fbq = fbq;
    addScript("https://connect.facebook.net/en_US/fbevents.js", "meta-pixel");
  }

  w.fbq("consent", "grant");
  if (!metaInitialized) {
    w.fbq("init", META_PIXEL_ID, {}, { agent: "lovable" });
    w.fbq("track", "PageView");
    w.fbq("track", "ViewContent", { content_name: "Pack 5 libros" });
    metaInitialized = true;
  } else if (!metaGranted) {
    // Después de una retirada solo se envían acciones nuevas, nunca las bloqueadas.
    w.fbq("track", "PageView");
  }
  metaGranted = true;
}

function syncTags() {
  void canTrack("analytics").then((granted) => {
    if (granted) loadAnalytics();
  });
  void canTrack("advertising").then((granted) => {
    if (granted) {
      loadTagManager();
      syncMeta(true);
    } else {
      syncMeta(false);
    }
  });
}

function recordAndSave(choices: Partial<Record<Purpose, Choice>>) {
  try {
    localStorage.setItem(
      EVIDENCE_KEY,
      JSON.stringify({
        visitor: "visitante sin identificar",
        at: Date.now(),
        notice: NOTICE_VERSION,
        choices,
        purposes: ["medir visitas y clics", "medir y optimizar publicidad"],
        data: ["página vista", "acciones de compra iniciadas", "datos técnicos del navegador"],
        recipients: ["Lovable", "Meta"],
      }),
    );
  } catch {
    // La elección principal se guarda mediante saveChoices aunque este registro no esté disponible.
  }
  saveChoices(choices);
}

/** Abre las preferencias sin cambiar la respuesta guardada. */
export function CookieSettingsButton({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      className={`text-sm font-semibold underline-offset-4 hover:underline ${className}`}
      onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))}
    >
      Configuración de cookies
    </button>
  );
}

/** Gestiona el consentimiento; Meta Pixel solo se inicializa con permiso publicitario. */
export function Analytics() {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [privacySignal, setPrivacySignal] = useState(false);
  const [draft, setDraft] = useState<Record<Purpose, boolean>>({ analytics: false, advertising: false });

  useEffect(() => {
    let active = true;
    const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
    setPrivacySignal(gpc);
    syncTags();
    void needsAnswer(PURPOSES).then((needed) => {
      if (active) setOpen(needed);
    });

    const openSettings = () => {
      setDraft({ analytics: readChoice("analytics") === "granted", advertising: readChoice("advertising") === "granted" });
      setSettings(true);
      setOpen(true);
    };
    const unsubscribe = onConsentChange(syncTags);
    window.addEventListener(OPEN_SETTINGS_EVENT, openSettings);
    return () => {
      active = false;
      unsubscribe();
      window.removeEventListener(OPEN_SETTINGS_EVENT, openSettings);
    };
  }, []);

  if (!open) return null;

  const answerAll = (choice: Choice) => {
    recordAndSave({ analytics: choice, advertising: choice });
    setOpen(false);
    setSettings(false);
  };
  const saveSettings = () => {
    recordAndSave({
      analytics: draft.analytics ? "granted" : "denied",
      advertising: draft.advertising ? "granted" : "denied",
    });
    setOpen(false);
    setSettings(false);
  };

  return (
    <section
      role="dialog"
      aria-labelledby="cookie-notice-title"
      className="fixed inset-x-3 bottom-24 z-50 mx-auto max-w-lg rounded-2xl border bg-card p-4 text-sm shadow-soft md:bottom-4"
    >
      {settings ? (
        <div>
          <h2 id="cookie-notice-title" className="font-display text-lg font-bold">Configuración de cookies</h2>
          <p className="mt-2 text-muted-foreground">Puedes cambiar cada permiso por separado. Las cookies necesarias mantienen el sitio funcionando.</p>
          {privacySignal && <p className="mt-3 font-bold">Tu navegador ha activado una señal de privacidad; se aplica como rechazo.</p>}
          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between gap-4 rounded-lg border p-3">
              <div><p className="font-bold">Necesarias</p><p className="text-xs text-muted-foreground">Siempre activas.</p></div>
              <span className="text-xs font-bold">Activas</span>
            </div>
            <div className="flex items-center justify-between gap-4 rounded-lg border p-3">
              <label htmlFor="analytics-consent" className="font-bold">Analítica, proporcionada por Lovable</label>
              <Switch id="analytics-consent" checked={!privacySignal && draft.analytics} disabled={privacySignal} onCheckedChange={(checked) => setDraft((old) => ({ ...old, analytics: checked }))} />
            </div>
            {PURPOSES.includes("advertising") && (
              <div className="flex items-center justify-between gap-4 rounded-lg border p-3">
                <label htmlFor="advertising-consent" className="font-bold">Publicidad, proporcionada por Meta</label>
                <Switch id="advertising-consent" checked={!privacySignal && draft.advertising} disabled={privacySignal} onCheckedChange={(checked) => setDraft((old) => ({ ...old, advertising: checked }))} />
              </div>
            )}
          </div>
          <Button type="button" className="mt-4 w-full" onClick={saveSettings} disabled={privacySignal}>Guardar preferencias</Button>
        </div>
      ) : (
        <div>
          <h2 id="cookie-notice-title" className="font-display text-lg font-bold">Tú eliges las cookies</h2>
          <p className="mt-2 text-muted-foreground">
            Contamos visitas sin identificarte. Si aceptas, también medimos clics y usamos cookies publicitarias para medir y optimizar la publicidad. Esto nos ayuda a mejorar el sitio y medir nuestra publicidad. Consulta la <a href="/privacidad" className="font-bold underline underline-offset-4">política de privacidad</a>.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Button type="button" variant="outline" onClick={() => answerAll("granted")}>Aceptar todas</Button>
            <Button type="button" variant="outline" onClick={() => answerAll("denied")}>Rechazar todas</Button>
          </div>
          <Button type="button" variant="ghost" className="mt-1 w-full" onClick={() => {
            setDraft({ analytics: readChoice("analytics") === "granted", advertising: readChoice("advertising") === "granted" });
            setSettings(true);
          }}>Configuración de cookies</Button>
        </div>
      )}
    </section>
  );
}
