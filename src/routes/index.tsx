import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Check, Palette, Sparkles, Users, Globe2, MousePointerClick, ShieldCheck, Mail, BookOpen, Pencil, ArrowDown } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { BOOKS } from "@/components/landing/books";
import { BookCover } from "@/components/landing/BookCover";
import { BuyButton } from "@/components/landing/BuyButton";
import { CookieSettingsButton } from "@/components/landing/Analytics";
import { captureTracking } from "@/lib/checkout";
import {
  PRODUCT_NAME, REGULAR_PRICE, LAUNCH_PRICE, CURRENCY, BONUS_FILES, INTERIOR_IMAGES, HERO_IMAGE, PRINT_ANSWER,
  SELLER_NAME, SELLER_EMAIL, PRIVACY_POLICY_URL, TERMS_URL, REFUND_POLICY_URL,
} from "@/config/site";

const TITLE = "Mi Mundo Mágico para Colorear | Pack de 5 Libros Infantiles";
const DESC = "Descubre cinco libros digitales para colorear con 175 ilustraciones de comida kawaii, animales, ajolotes, otoño y dinosaurios. ¡Una colección llena de creatividad!";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "keywords", content: "libros para colorear infantiles, dibujos kawaii para colorear, pack de libros para colorear PDF, actividades creativas para niños, dibujos de dinosaurios para colorear, dibujos de animales para colorear, libros infantiles digitales" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "product" },
      { property: "og:image", content: HERO_IMAGE.src },
      { name: "twitter:image", content: HERO_IMAGE.src },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: `${PRODUCT_NAME} – Pack de 5 libros infantiles`,
          description: DESC,
          offers: { "@type": "Offer", price: LAUNCH_PRICE, priceCurrency: CURRENCY, availability: "https://schema.org/InStock" },
        }),
      },
    ],
  }),
  component: Index,
});

const approvedBonuses = BONUS_FILES.filter((b) => b.approved);

function Index() {
  const [showFloat, setShowFloat] = useState(false);
  useEffect(() => {
    captureTracking();
    const on = () => setShowFloat(window.scrollY > window.innerHeight * 0.8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <div className="festival-page overflow-x-hidden font-sans text-foreground">
      <header className="festival-header bg-card px-4 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <a href="#inicio" className="flex items-center gap-2 font-display text-base font-semibold"><Palette className="size-6 text-primary-deep" /><span>Mi Mundo Mágico</span></a>
          <nav className="flex items-center gap-2 sm:gap-5" aria-label="Navegación principal">
            <Button asChild variant="ghost" className="hidden sm:inline-flex"><a href="#libros">Los libros</a></Button>
            <Button asChild variant="ghost"><a href="#bonos">Los bonos</a></Button>
            <Button asChild variant="outline" className="hidden sm:inline-flex"><a href="#oferta">Ver el pack <ArrowDown className="size-4" /></a></Button>
          </nav>
        </div>
      </header>
      <Hero />
      <Problem />
      <Books />
      {INTERIOR_IMAGES.length > 0 && <Gallery />}
      {approvedBonuses.length > 0 && <Bonuses />}
      <Offer />
      <HowItWorks />
      <Faq />
      <FinalCta />
      <Footer />
      <div className={`fixed inset-x-0 bottom-0 z-40 border-t bg-card/95 p-3 backdrop-blur transition-transform md:hidden ${showFloat ? "translate-y-0" : "translate-y-full"}`}>
        <BuyButton location="floating" className="w-full py-3 text-base">¡Lo quiero por ${LAUNCH_PRICE}!</BuyButton>
      </div>
    </div>
  );
}

function SectionTitle({ children, kicker }: { children: React.ReactNode; kicker?: string }) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      {kicker && <span className="mb-3 inline-block festival-label bg-accent px-4 py-1 text-xs font-extrabold uppercase">{kicker}</span>}
      <h2 className="font-display text-3xl font-bold leading-tight text-balance sm:text-4xl md:text-5xl">{children}</h2>
    </div>
  );
}

function Price({ big }: { big?: boolean }) {
  return (
    <div className="flex items-end justify-center gap-3">
      <span className="pb-1 text-lg font-bold text-muted-foreground line-through">Antes ${REGULAR_PRICE}</span>
      <span className={`font-display font-bold leading-none text-primary-deep ${big ? "text-6xl sm:text-7xl" : "text-5xl"}`}>
        ${LAUNCH_PRICE}<span className="ml-1 text-lg">{CURRENCY}</span>
      </span>
    </div>
  );
}

function Hero() {
  return (
    <section id="inicio" className="festival-hero festival-band festival-divider relative px-4 pb-8 pt-7 md:py-6">
      <div className="relative mx-auto max-w-6xl">
        <HeroArt />
        <div className="festival-pencils" aria-hidden="true"><i /><i /><i /><i /></div>
        <div className="festival-hero-copy relative max-w-xl text-center md:max-w-[52%] md:pr-8 md:text-left">
          <span className="festival-label inline-flex items-center gap-2 bg-accent px-3 py-1.5 text-xs font-extrabold uppercase"><Pencil className="size-4" /> Para pequeños grandes artistas</span>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] sm:text-5xl">Mi Mundo Mágico<br /><span className="festival-underline text-primary-deep">para Colorear</span></h1>
          <p className="mx-auto mt-5 max-w-md text-base text-muted-foreground md:mx-0 sm:text-lg">Cinco mundos adorables. Un montón de colores por descubrir. Y toda la imaginación de tus pequeños.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm font-extrabold md:justify-start">
            <span className="flex items-center gap-1.5"><BookOpen className="size-4 text-primary-deep" />5 libros</span>
            <span className="flex items-center gap-1.5"><Palette className="size-4 text-primary-deep" />175 ilustraciones</span>
            <span className="flex items-center gap-1.5"><Sparkles className="size-4 text-primary-deep" />3 bonos</span>
          </div>
          <div className="mt-6 md:[&>div]:justify-start"><Price /></div>
          <BuyButton location="hero" className="mt-5 w-full sm:w-auto">¡Quiero mi pack ahora!</BuyButton>
          <p className="mt-4 flex items-center justify-center gap-1.5 text-xs font-semibold text-muted-foreground md:justify-start"><ShieldCheck className="size-4" /> Pago seguro con Hotmart · Producto digital</p>
          <p className="mt-1 text-xs text-muted-foreground">No recibirás productos físicos.</p>
        </div>
      </div>
    </section>
  );
}

function HeroArt() {
  return <img src={HERO_IMAGE.src} alt={HERO_IMAGE.alt} width={HERO_IMAGE.width} height={HERO_IMAGE.height} fetchPriority="high" className="festival-hero-image" />;
}

function Problem() {
  const items = [
    { icon: Palette, t: "Creatividad e imaginación", c: "bg-primary/15 text-primary-deep" },
    { icon: Users, t: "Diversión en familia", c: "bg-secondary/30 text-foreground" },
    { icon: Globe2, t: "Variedad de mundos para descubrir", c: "bg-accent/40 text-foreground" },
  ];
  return (
    <section className="festival-divider bg-secondary/20 px-4 py-8 md:py-8">
      <SectionTitle kicker="Un ratito para crear">Pequeños trazos, grandes momentos</SectionTitle>
      <div className="mx-auto max-w-2xl space-y-3 text-center text-base text-muted-foreground">
        <p>A veces encontrar actividades entretenidas, variadas y creativas para los niños puede ser todo un desafío.</p>
        <p>Por eso reunimos cinco colecciones llenas de personajes adorables, escenarios mágicos y dibujos para colorear.</p>
        <p className="font-bold text-foreground">Una manera de convertir un momento cotidiano en una experiencia llena de imaginación.</p>
      </div>
      <div className="mx-auto mt-12 grid max-w-4xl gap-5 sm:grid-cols-3">
        {items.map(({ icon: I, t, c }) => (
          <div key={t} className="p-5 text-center">
            <div className={`mx-auto mb-4 grid size-12 place-items-center rounded-lg ${c}`}><I className="size-8" /></div>
            <p className="font-display text-lg font-bold">{t}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Books() {
  return (
    <section id="libros" className="festival-books festival-divider bg-sky/20 px-4 py-16">
      <SectionTitle kicker="Cinco mundos para explorar">¡Cinco colecciones en un solo pack!</SectionTitle>
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-10 pt-3 sm:grid-cols-3 lg:grid-cols-5">
        {BOOKS.map((b) => (
          <article key={b.id} className="festival-item rounded-sm p-3 transition-transform hover:-translate-y-1">
            <BookCover book={b} className="rounded-sm shadow-none" />
            <h3 className="mt-3 font-display text-base font-semibold leading-tight">{b.title}</h3>
            <p className="mt-1 text-sm font-extrabold text-primary-deep">35 ilustraciones</p>
            <p className="mt-2 text-sm text-muted-foreground">{b.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Gallery() {
  const [open, setOpen] = useState<null | { src: string; alt: string }>(null);
  return (
    <section id="muestras" className="festival-divider bg-card px-4 py-16">
      <SectionTitle kicker="Muestras">Algunos de los dibujos que encontrarás dentro</SectionTitle>
      <p className="mx-auto -mt-4 mb-10 max-w-xl text-center text-sm text-muted-foreground">
        Páginas reales del pack, listas para colorear. Toca una para verla más de cerca.
      </p>
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
        {INTERIOR_IMAGES.map((img) => (
          <Button
            variant="ghost"
            key={img.src}
            onClick={() => setOpen(img)}
            className="festival-item h-auto rounded-sm p-2 transition-transform hover:-translate-y-1"
            aria-label={`Ampliar: ${img.alt}`}
          >
            <img src={img.src} alt={img.alt} loading="lazy" className="aspect-[3/4] w-full rounded-sm bg-white object-contain" />
          </Button>
        ))}
      </div>
      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-md rounded-3xl">
          <DialogTitle className="font-display">{open?.alt}</DialogTitle>
          {open && <img src={open.src} alt={open.alt} className="max-h-[70vh] w-full rounded-xl bg-white object-contain" />}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function Bonuses() {
  return (
    <section id="bonos" className="festival-divider bg-primary/10 px-4 py-16">
      <SectionTitle kicker="Regalos">¡Y además, recibe estos regalos!</SectionTitle>
      <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-3">
        {approvedBonuses.map((b, i) => (
          <div key={b.title} className="festival-item rounded-sm p-4 text-center sm:p-5">
            <span className="text-xs font-extrabold uppercase tracking-normal text-primary-deep">Bono {i + 1}</span>
            <img src={b.image} alt={`Portada de ${b.title}`} width={768} height={1152} loading="lazy" className="mt-3 aspect-[2/3] w-full rounded-lg object-contain" />
            <p className="mt-4 font-display text-lg font-semibold">{b.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Offer() {
  return (
    <section id="oferta" className="festival-divider bg-accent px-4 py-16">
      <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2 md:items-center">
        <div>
          <span className="festival-label inline-block bg-secondary px-3 py-1 text-xs font-extrabold uppercase">Tu colección completa</span>
          <h2 className="mt-5 font-display text-3xl font-semibold leading-tight sm:text-4xl">Cinco libros.<br />Tres regalos.<br /><span className="text-primary-deep">Muchísima imaginación.</span></h2>
          <ul className="mt-6 space-y-3 text-sm font-bold">
            {["5 libros digitales", "175 ilustraciones", ...approvedBonuses.map((b) => `Bono: ${b.title}`)].map((t) => (
              <li key={t} className="flex items-start gap-2"><Check className="size-5 shrink-0 text-primary-deep" />{t}</li>
            ))}
          </ul>
        </div>
        <div className="border-t-2 border-foreground/15 pt-8 text-center md:border-l-2 md:border-t-0 md:pl-8 md:pt-0">
          <p className="mb-5 font-display text-xl font-semibold">¡Todo en un solo pack!</p>
          <Price big />
          <BuyButton location="offer" className="mt-7 w-full sm:w-auto">Sí, quiero los 5 libros</BuyButton>
          <p className="mt-4 flex items-center justify-center gap-1 text-xs text-muted-foreground"><ShieldCheck className="size-4" /> Pago seguro procesado por Hotmart</p>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { i: MousePointerClick, t: "Elige la colección y pulsa el botón de compra." },
    { i: ShieldCheck, t: "Completa tu compra en el checkout seguro de Hotmart." },
    { i: Mail, t: "Recibe las instrucciones y accede a los archivos digitales según el método de entrega configurado." },
    { i: BookOpen, t: "Abre los libros y disfruta coloreando." },
  ];
  const colors = ["bg-primary", "bg-secondary", "bg-accent", "bg-violet"];
  return (
    <section className="festival-divider bg-card px-4 py-16">
      <SectionTitle>¡Recibir tu pack es muy fácil!</SectionTitle>
      <ol className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(({ i: I, t }, n) => (
          <li key={t} className="border-t-4 border-secondary p-5">
            <div className={`mb-4 grid size-12 place-items-center rounded-lg font-display text-xl font-bold ${colors[n]}`}>{n + 1}</div>
            <I className="mb-2 size-6 text-primary-deep" />
            <p className="font-semibold">{t}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Faq() {
  const faqs: [string, string][] = [
    ["¿Qué incluye el pack?", `Incluye cinco libros digitales con 35 ilustraciones cada uno, para un total de 175 ilustraciones.${approvedBonuses.length ? ` También incluye estos bonos: ${approvedBonuses.map((bonus) => bonus.title).join("; ")}.` : ""}`],
    ["¿Son libros físicos?", "No. Es un producto digital descargable."],
    ["¿Cómo recibo los libros?", "Después de completar la compra, recibirás las instrucciones de acceso según la modalidad de entrega configurada por el vendedor en Hotmart."],
    ...(PRINT_ANSWER ? [["¿Puedo imprimirlos?", PRINT_ANSWER] as [string, string]] : []),
    ["¿Cómo puedo pagar?", "El pago se realiza mediante el checkout de Hotmart, con los métodos disponibles para el país del comprador."],
    ["¿Puedo comprar desde otro país?", "La disponibilidad de medios de pago depende del país y de las opciones habilitadas en Hotmart."],
    ["¿Cuándo recibo mi compra?", "El acceso dependerá de la aprobación del pago y de la configuración de entrega del producto."],
  ];
  return (
    <section className="px-4 py-20">
      <SectionTitle>Preguntas frecuentes</SectionTitle>
      <Accordion type="single" collapsible className="mx-auto max-w-2xl space-y-3">
        {faqs.map(([q, a]) => (
          <AccordionItem key={q} value={q} className="border-b border-border bg-transparent px-2">
            <AccordionTrigger className="font-display text-base font-semibold hover:no-underline sm:text-lg">{q}</AccordionTrigger>
            <AccordionContent className="text-base text-muted-foreground">{a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="festival-divider relative overflow-hidden bg-secondary px-4 py-16 text-center text-foreground">
      
      <div className="relative mx-auto max-w-3xl">
        <h2 className="font-display text-3xl font-bold uppercase leading-tight sm:text-5xl">¡El próximo dibujo favorito está esperando sus colores!</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg opacity-95">Regala momentos de imaginación, creatividad y diversión con cinco colecciones que los pequeños querrán descubrir.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 font-display text-xl font-bold">
          {["5 LIBROS", "175 ILUSTRACIONES", `$${LAUNCH_PRICE} ${CURRENCY}`].map((t) => (
            <span key={t} className="festival-label bg-card px-5 py-2 text-foreground">{t}</span>
          ))}
        </div>
        <BuyButton location="final" className="mt-8 w-full bg-accent text-accent-foreground sm:w-auto">¡Quiero mi mundo mágico!</BuyButton>
      </div>
    </section>
  );
}

function Footer() {
  const links = [
    ["Política de privacidad", PRIVACY_POLICY_URL],
    ["Términos y condiciones", TERMS_URL],
    ["Política de reembolso", REFUND_POLICY_URL],
  ].filter(([, u]) => u);
  return (
    <footer className="bg-card px-4 pb-28 pt-10 text-center text-sm text-muted-foreground md:pb-12">
      <p className="font-display text-xl font-bold">{PRODUCT_NAME}</p>
      <p className="mt-2 opacity-80">Producto 100% digital. No se envían productos físicos.</p>
      {links.length > 0 && (
        <nav className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2">
          {links.map(([t, u]) => <a key={t} href={u} className="underline-offset-4 hover:underline">{t}</a>)}
        </nav>
      )}
      <div className="mt-4"><CookieSettingsButton /></div>
      {SELLER_EMAIL && <p className="mt-3 opacity-80">Contacto: <a href={`mailto:${SELLER_EMAIL}`} className="underline">{SELLER_EMAIL}</a></p>}
      <p className="mt-4 opacity-60">© {new Date().getFullYear()} {SELLER_NAME || PRODUCT_NAME}. Todos los derechos reservados.</p>
    </footer>
  );
}
