import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { CookieSettingsButton } from "@/components/landing/Analytics";
import { PRODUCT_NAME } from "@/config/site";
import { Button } from "@/components/ui/button";

const TITLE = "Política de privacidad | Mi Mundo Mágico para Colorear";
const DESCRIPTION = "Información sobre las cookies, la medición de visitas, el píxel de Meta y las opciones de privacidad de Mi Mundo Mágico para Colorear.";

export const Route = createFileRoute("/privacidad")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background px-4 pb-80 pt-8 text-foreground">
      <article className="mx-auto max-w-3xl rounded-2xl border bg-card p-6 shadow-soft sm:p-10">
        <Button asChild variant="ghost" className="mb-6 -ml-3"><Link to="/"><ArrowLeft className="size-4" />Volver al inicio</Link></Button>
        <h1 className="font-display text-3xl font-bold sm:text-4xl">Política de privacidad</h1>
        <p className="mt-2 text-sm text-muted-foreground">Última actualización: 7 de diciembre de 2026 · {PRODUCT_NAME}</p>

        <section className="mt-8 space-y-3">
          <h2 className="font-display text-xl font-bold">1. Alcance y responsable</h2>
          <p>Esta política se aplica a esta página de venta. La identificación del vendedor y sus datos de contacto aparecen en el checkout y en el comprobante emitido por Hotmart al comprar.</p>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="font-display text-xl font-bold">2. Datos que se pueden tratar</h2>
          <p>El alojamiento y la medición de visitas pueden tratar datos técnicos como la dirección IP, el tipo de navegador, las páginas visitadas y los clics. La analítica básica cuenta visitas sin identificarte personalmente.</p>
          <p>Si aceptas las cookies publicitarias, el píxel de Meta puede recibir la página vista, acciones como el inicio del checkout y datos técnicos del navegador. Meta también puede leer o instalar identificadores de cookies. Esta página no envía a Meta contraseñas, datos de pago ni la confirmación de una compra realizada en Hotmart.</p>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="font-display text-xl font-bold">3. Destinatarios y finalidades</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li><strong>Lovable:</strong> aloja el sitio y proporciona la medición de visitas y clics para mejorar la página.</li>
            <li><strong>Meta:</strong> recibe eventos únicamente con tu permiso publicitario para medir y optimizar la publicidad y, si se utiliza esa función, formar audiencias de remarketing.</li>
            <li><strong>Hotmart:</strong> procesa el checkout y el pago cuando decides comprar, conforme a sus propias condiciones y políticas.</li>
          </ul>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="font-display text-xl font-bold">4. Tu elección y cómo retirarla</h2>
          <p>El aviso de cookies separa los permisos de analítica y publicidad. Puedes aceptarlos, rechazarlos o configurarlos por separado. Guardamos en tu navegador la elección, la fecha y la versión del aviso para recordar tu decisión.</p>
          <p>El píxel de Meta permanece desactivado hasta que aceptes la publicidad. Si la señal Global Privacy Control de tu navegador está activa, se aplica como rechazo. Puedes cambiar o retirar tu permiso en cualquier momento desde «Configuración de cookies»; la retirada detiene los nuevos eventos y no reenvía los que fueron bloqueados.</p>
          <CookieSettingsButton className="inline-flex rounded-lg border px-4 py-2" />
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="font-display text-xl font-bold">5. Consultas</h2>
          <p>Para consultas sobre tus datos o sobre una compra, utiliza los datos de contacto del vendedor incluidos en Hotmart. También puedes retirar los permisos de medición directamente desde el enlace de configuración de cookies disponible en esta página.</p>
        </section>
      </article>
    </main>
  );
}
