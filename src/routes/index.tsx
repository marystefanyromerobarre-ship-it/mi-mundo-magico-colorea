import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Check, Heart, Palette, Sparkles, Star, Users, Globe2, MousePointerClick, ShieldCheck, Mail, BookOpen } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { BOOKS, type Book } from "@/components/landing/books";
import { BookCover } from "@/components/landing/BookCover";
import { BuyButton } from "@/components/landing/BuyButton";
import { Analytics } from "@/components/landing/Analytics";
import { captureTracking } from "@/lib/checkout";
import {
  PRODUCT_NAME, REGULAR_PRICE, LAUNCH_PRICE, CURRENCY, BONUS_FILES, INTERIOR_IMAGES, COMBO_IMAGES, PRINT_ANSWER,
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
    <div className="overflow-x-hidden font-sans text-foreground">
      <Hero />
      <Problem />
      <Books />
      <Combos />
      <Gallery />
      {approvedBonuses.length > 0 && <Bonuses />}
      <Offer />
      <HowItWorks />
      <Faq />
      <FinalCta />
      <Footer />
      <div className={`fixed inset-x-0 bottom-0 z-40 border-t bg-card/95 p-3 backdrop-blur transition-transform md:hidden ${showFloat ? "translate-y-0" : "translate-y-full"}`}>
        <BuyButton location="floating" className="w-full py-3 text-base">¡Lo quiero por ${LAUNCH_PRICE}!</BuyButton>
      </div>
      <Analytics />
    </div>
  );
}

function SectionTitle({ children, kicker }: { children: React.ReactNode; kicker?: string }) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      {kicker && <span className="mb-3 inline-block rounded-full bg-accent px-4 py-1 text-xs font-extrabold uppercase tracking-widest">{kicker}</span>}
      <h2 className="font-display text-3xl font-bold uppercase leading-tight text-balance sm:text-4xl md:text-5xl">{children}</h2>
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
    <section className="bg-dots relative bg-linear-to-b from-muted to-background px-4 pb-16 pt-10 md:pt-16">
      <Deco />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
        <div className="text-center md:text-left">
          <span className="inline-flex items-center gap-1 rounded-full bg-card px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-primary-deep shadow-soft">
            <Sparkles className="size-4" /> ¡Una colección llena de magia!
          </span>
          <h1 className="mt-5 font-display text-4xl font-bold uppercase leading-[1.05] sm:text-5xl lg:text-6xl">
            ¡5 mundos <span className="text-primary">mágicos</span> para colorear!
          </h1>
          <p className="mt-4 text-lg text-muted-foreground sm:text-xl">
            Descubre 175 ilustraciones adorables que despertarán la imaginación y creatividad de los pequeños artistas.
          </p>
          <div className="mt-5 inline-flex flex-wrap justify-center gap-2 font-display text-lg font-bold">
            <span className="rounded-2xl bg-secondary px-4 py-2">5 LIBROS</span>
            <span className="self-center text-2xl text-primary">+</span>
            <span className="rounded-2xl bg-accent px-4 py-2">175 ILUSTRACIONES</span>
          </div>
          <div className="mt-6 md:[&>div]:justify-start"><Price big /></div>
          <BuyButton location="hero" className="mt-6 w-full sm:w-auto">¡Quiero mi pack ahora!</BuyButton>
          <ul className="mt-5 space-y-1.5 text-sm font-semibold">
            {["Producto digital.", "Descarga después de la compra, según las condiciones de entrega.", "Pago procesado de forma segura por Hotmart."].map((t) => (
              <li key={t} className="flex items-start justify-center gap-2 md:justify-start"><Check className="mt-0.5 size-4 shrink-0 text-secondary" strokeWidth={4} />{t}</li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-muted-foreground">No recibirás productos físicos.</p>
        </div>
        <BookStack />
      </div>
    </section>
  );
}

function BookStack() {
  const pos = ["-rotate-12 left-0 top-10", "-rotate-6 left-[18%] top-2", "rotate-0 left-[36%] top-0 z-10", "rotate-6 left-[54%] top-2", "rotate-12 left-[72%] top-10"];
  return (
    <div className="relative mx-auto aspect-[5/4] w-full max-w-lg">
      <div className="absolute inset-x-6 bottom-2 h-10 rounded-[50%] bg-primary/20 blur-xl" />
      {BOOKS.map((b, i) => (
        <div key={b.id} className={`absolute w-[30%] animate-floaty ${pos[i]}`} style={{ animationDelay: `${i * 0.4}s` }}>
          <BookCover book={b} />
        </div>
      ))}
    </div>
  );
}

function Deco() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <Star className="absolute left-[6%] top-[12%] size-8 fill-accent text-accent animate-floaty" />
      <Heart className="absolute right-[8%] top-[8%] size-7 fill-primary text-primary animate-floaty" style={{ animationDelay: "1s" }} />
      <Star className="absolute bottom-[10%] right-[4%] size-6 fill-violet text-violet animate-floaty" style={{ animationDelay: "2s" }} />
      <Heart className="absolute bottom-[18%] left-[3%] size-5 fill-sky text-sky animate-floaty" style={{ animationDelay: "1.5s" }} />
    </div>
  );
}

function Problem() {
  const items = [
    { icon: Palette, t: "Creatividad e imaginación", c: "bg-primary/15 text-primary-deep" },
    { icon: Users, t: "Diversión en familia", c: "bg-secondary/30 text-foreground" },
    { icon: Globe2, t: "Variedad de mundos para descubrir", c: "bg-accent/40 text-foreground" },
  ];
  return (
    <section className="px-4 py-20">
      <SectionTitle>¿Buscas una actividad divertida y creativa para los pequeños?</SectionTitle>
      <div className="mx-auto max-w-2xl space-y-4 text-center text-lg text-muted-foreground">
        <p>A veces encontrar actividades entretenidas, variadas y creativas para los niños puede ser todo un desafío.</p>
        <p>Por eso reunimos cinco colecciones llenas de personajes adorables, escenarios mágicos y dibujos para colorear.</p>
        <p className="font-bold text-foreground">Una manera de convertir un momento cotidiano en una experiencia llena de imaginación.</p>
      </div>
      <div className="mx-auto mt-12 grid max-w-4xl gap-5 sm:grid-cols-3">
        {items.map(({ icon: I, t, c }) => (
          <div key={t} className="rounded-3xl bg-card p-6 text-center shadow-soft transition-transform hover:-translate-y-1">
            <div className={`mx-auto mb-4 grid size-16 place-items-center rounded-2xl ${c}`}><I className="size-8" /></div>
            <p className="font-display text-lg font-bold">{t}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Books() {
  return (
    <section className="bg-muted px-4 py-20">
      <SectionTitle kicker="El pack">¡Cinco colecciones en un solo pack!</SectionTitle>
      <div className="mx-auto -mx-4 flex max-w-6xl snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 md:mx-auto md:grid md:grid-cols-5 md:overflow-visible">
        {BOOKS.map((b) => (
          <article key={b.id} className="w-[70%] shrink-0 snap-center rounded-3xl bg-card p-4 shadow-soft transition-transform hover:-translate-y-1 hover:rotate-1 sm:w-[45%] md:w-auto">
            <BookCover book={b} />
            <h3 className="mt-4 font-display text-lg font-bold uppercase leading-tight">{b.title}</h3>
            <p className="mt-1 text-sm font-extrabold text-primary-deep">35 ilustraciones</p>
            <p className="mt-2 text-sm text-muted-foreground">{b.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Combos() {
  const [selected, setSelected] = useState<(typeof COMBO_IMAGES)[number] | null>(null);
  return (
    <section className="px-4 py-16 sm:py-20" aria-labelledby="combos-title">
      <div className="mx-auto mb-10 max-w-3xl text-center">
        <h2 id="combos-title" className="font-display text-3xl font-bold uppercase leading-tight sm:text-4xl md:text-5xl">¡Tu combo kawaii completo!</h2>
        <p className="mt-4 text-lg text-muted-foreground">Los cinco libros juntos: 175 ilustraciones y tres bonos incluidos en una sola colección digital.</p>
      </div>
      <div className="mx-auto grid max-w-6xl items-start gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {COMBO_IMAGES.map((combo) => (
          <figure key={combo.src} className="min-w-0">
            <Button variant="ghost" className="h-auto w-full overflow-hidden rounded-lg p-0 shadow-soft transition-transform hover:scale-[1.01]" onClick={() => setSelected(combo)} aria-label={`Ampliar combo ${combo.title}`}>
              <img src={combo.src} alt={combo.alt} width={combo.width} height={combo.height} loading="lazy" className="block h-auto w-full object-contain" />
            </Button>
            <figcaption className="mt-4 text-center font-display text-xl font-bold">{combo.title}</figcaption>
          </figure>
        ))}
      </div>
      <div className="mx-auto mt-8 max-w-xl text-center">
        <Price />
        <BuyButton location="combos" className="mt-6 w-full sm:w-auto">¡Quiero el combo completo!</BuyButton>
      </div>
      <Dialog open={selected !== null} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <DialogContent className="max-h-[90dvh] max-w-2xl overflow-y-auto rounded-lg">
          <DialogTitle className="font-display">{selected?.title}</DialogTitle>
          {selected && <img src={selected.src} alt={selected.alt} width={selected.width} height={selected.height} className="mx-auto max-h-[72dvh] w-full object-contain" />}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function Gallery() {
  const [open, setOpen] = useState<null | { book?: Book; img?: { src: string; alt: string } }>(null);
  return (
    <section className="px-4 py-20">
      <SectionTitle>¡Mira todo lo que viene en tu pack!</SectionTitle>
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
        {BOOKS.map((b) => (
          <button key={b.id} onClick={() => setOpen({ book: b })} className="rounded-xl transition-transform hover:scale-105 focus-visible:ring-3 focus-visible:ring-ring" aria-label={`Ampliar ${b.title}`}>
            <BookCover book={b} />
          </button>
        ))}
        {INTERIOR_IMAGES.map((img) => (
          <button key={img.src} onClick={() => setOpen({ img })} className="rounded-xl transition-transform hover:scale-105" aria-label={`Ampliar ${img.alt}`}>
            <img src={img.src} alt={img.alt} loading="lazy" className="aspect-[3/4] w-full rounded-xl object-cover shadow-soft" />
          </button>
        ))}
      </div>
      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-md rounded-3xl">
          <DialogTitle className="font-display">{open?.book?.title ?? open?.img?.alt}</DialogTitle>
          {open?.book && <BookCover book={open.book} />}
          {open?.img && <img src={open.img.src} alt={open.img.alt} className="w-full rounded-xl" />}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function Bonuses() {
  return (
    <section className="bg-linear-to-b from-background to-muted px-4 py-20">
      <SectionTitle kicker="Regalos">¡Y además, recibe estos regalos!</SectionTitle>
      <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-3">
        {approvedBonuses.map((b, i) => (
          <div key={b.title} className="rounded-3xl border-2 border-dashed border-primary bg-card p-4 text-center shadow-soft sm:p-5">
            <span className="text-xs font-extrabold uppercase tracking-widest text-primary-deep">Bono {i + 1}</span>
            <img src={b.image} alt={`Portada de ${b.title}`} width={768} height={1152} loading="lazy" className="mt-3 aspect-[2/3] w-full rounded-lg object-contain" />
            <p className="mt-4 font-display text-xl font-bold uppercase">{b.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Offer() {
  return (
    <section className="px-4 py-20">
      <div className="relative mx-auto max-w-3xl overflow-hidden rounded-[2.5rem] bg-card p-8 text-center shadow-soft ring-4 ring-primary sm:p-12">
        <Deco />
        <h2 className="relative font-display text-3xl font-bold uppercase leading-tight sm:text-5xl">¡Lleva los 5 libros por un precio especial!</h2>
        <ul className="relative mx-auto mt-8 max-w-sm space-y-3 text-left text-lg font-bold">
          {["5 libros digitales", "175 ilustraciones", ...approvedBonuses.map((b) => `Bono: ${b.title}`)].map((t) => (
            <li key={t} className="flex items-center gap-3"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-secondary"><Check className="size-4" strokeWidth={4} /></span>{t}</li>
          ))}
        </ul>
        <p className="relative mt-6 text-muted-foreground">Cinco mundos diferentes para imaginar, colorear y disfrutar. Todo en una sola colección digital.</p>
        <div className="relative mt-6"><Price big /></div>
        <BuyButton location="offer" className="relative mt-8 w-full sm:w-auto">Sí, quiero los 5 libros</BuyButton>
        <p className="relative mt-4 flex items-center justify-center gap-1 text-sm text-muted-foreground"><ShieldCheck className="size-4" /> Pago seguro procesado por Hotmart</p>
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
    <section className="bg-muted px-4 py-20">
      <SectionTitle>¡Recibir tu pack es muy fácil!</SectionTitle>
      <ol className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(({ i: I, t }, n) => (
          <li key={t} className="rounded-3xl bg-card p-6 shadow-soft">
            <div className={`mb-4 grid size-12 place-items-center rounded-full font-display text-xl font-bold ${colors[n]}`}>{n + 1}</div>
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
          <AccordionItem key={q} value={q} className="rounded-2xl border-0 bg-card px-5 shadow-soft">
            <AccordionTrigger className="font-display text-base font-bold uppercase hover:no-underline sm:text-lg">{q}</AccordionTrigger>
            <AccordionContent className="text-base text-muted-foreground">{a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-primary via-violet to-sky px-4 py-20 text-center text-primary-foreground">
      <Deco />
      <div className="relative mx-auto max-w-3xl">
        <h2 className="font-display text-3xl font-bold uppercase leading-tight sm:text-5xl">¡El próximo dibujo favorito está esperando sus colores!</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg opacity-95">Regala momentos de imaginación, creatividad y diversión con cinco colecciones que los pequeños querrán descubrir.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 font-display text-xl font-bold">
          {["5 LIBROS", "175 ILUSTRACIONES", `$${LAUNCH_PRICE} ${CURRENCY}`].map((t) => (
            <span key={t} className="rounded-2xl bg-card px-5 py-2 text-foreground">{t}</span>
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
    <footer className="bg-foreground px-4 pb-28 pt-12 text-center text-sm text-background md:pb-12">
      <p className="font-display text-xl font-bold">{PRODUCT_NAME}</p>
      <p className="mt-2 opacity-80">Producto 100% digital. No se envían productos físicos.</p>
      {links.length > 0 && (
        <nav className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2">
          {links.map(([t, u]) => <a key={t} href={u} className="underline-offset-4 hover:underline">{t}</a>)}
        </nav>
      )}
      {SELLER_EMAIL && <p className="mt-3 opacity-80">Contacto: <a href={`mailto:${SELLER_EMAIL}`} className="underline">{SELLER_EMAIL}</a></p>}
      <p className="mt-4 opacity-60">© {new Date().getFullYear()} {SELLER_NAME || PRODUCT_NAME}. Todos los derechos reservados.</p>
    </footer>
  );
}
