"use client";

import { useEffect, useRef, useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import GoogleG from "@/components/ui/GoogleG";
import { roboto } from "@/lib/font-roboto";
import { reviewsFor, type Review } from "@/lib/reviews";
import type { Locale } from "@/lib/i18n/types";
import { getHomeContent } from "@/lib/i18n/pages/home";

const GOOGLE_REVIEWS_URL = "https://share.google/F6JriyuEKHSREzTfi";

/** Color del círculo con la inicial, como en la ficha de Google. */
const AVATAR_COLORS: Record<string, string> = {
  E: "#7b1fa2",
  J: "#00796b",
  T: "#c2185b",
  D: "#1a73e8",
};

/** Longitud a la que se trunca el texto antes de "Leer más". */
const TRUNCATE_AT = 200;

// Sin avance automático (decisión D4): leer una reseña toma 8–12 s y en
// táctil no había pausa visible. Solo flechas, puntos y deslizar.

/** Tras el último evento de scroll se da por terminado el desplazamiento y se
 *  olvida el destino pendiente de las flechas (respaldo de `scrollend`). */
const SCROLL_IDLE_MS = 150;

/** Duración del fundido con el que el bucle vuelve al inicio (en vez de
 *  rebobinar todas las tarjetas de golpe). */
const WRAP_FADE_MS = 200;

function Stars({
  className = "h-4 w-4",
  label,
}: {
  className?: string;
  label: string;
}) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={label}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`${className} text-star`}
          fill="currentColor"
          strokeWidth={0}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

/** Tarjeta con expansión local de "Leer más". */
function ReviewCard({
  review,
  cardLabel,
  readMore,
  readLess,
  starsAria,
}: {
  review: Review;
  cardLabel: string;
  readMore: string;
  readLess: string;
  starsAria: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const isLong = review.text.length > TRUNCATE_AT;
  const shown =
    expanded || !isLong
      ? review.text
      : `${review.text.slice(0, TRUNCATE_AT).trimEnd()}…`;
  const initial = review.author.charAt(0).toUpperCase();

  // Sin escala en hover/press: agrandar al presionar contradice la respuesta
  // esperada y emborrona el texto. En md+ la tarjeta se eleva 2px, con la
  // misma curva y duración que las tarjetas de padecimientos (150 ms,
  // ease-out; ease-drawer es para paneles).
  return (
    <div className="flex h-full flex-col rounded-lg border border-[#dadce0] bg-white p-5">
      <div className="flex items-center gap-3">
        <div aria-hidden="true" style={{ background: AVATAR_COLORS[initial] ?? "#1a73e8" }} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg text-white">
          {initial}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] font-medium text-[#202124]">{review.author}</p>
          <p className="text-[13px] text-[#5f6368]">{cardLabel}</p>
        </div>
        <GoogleG className="h-5 w-5 shrink-0 self-start" />
      </div>
      <div className="mt-3"><Stars className="h-[18px] w-[18px]" label={starsAria} /></div>
      <p className="mt-2 text-[15px] leading-[1.55] text-[#3c4043]">
        {shown}
        {isLong && (
          <button type="button" onClick={() => setExpanded((v) => !v)} className="-my-2 ml-1 py-2 text-[15px] font-medium text-[#1a73e8] hover:underline">
            {expanded ? readLess : readMore}
          </button>
        )}
      </p>
    </div>
  );
}

/** Distancia entre el inicio de dos tarjetas consecutivas (ancho + gap). */
function stepOf(el: HTMLElement): number {
  const [first, second] = el.children as unknown as HTMLElement[];
  if (!first || !second) return el.clientWidth;
  return second.offsetLeft - first.offsetLeft;
}

export default function GoogleReviews({ locale }: { locale: Locale }) {
  const c = getHomeContent(locale).reviews;
  const reviews = reviewsFor(locale);
  const [current, setCurrent] = useState(0);
  const [perView, setPerView] = useState(1);
  const [reduced, setReduced] = useState(false);
  const [fading, setFading] = useState(false);

  const scrollerRef = useRef<HTMLUListElement>(null);
  const fadeTimerRef = useRef<number | undefined>(undefined);
  // Destino del último clic en flechas o puntos mientras el scroll suave
  // sigue en curso. `shown` sale del scrollLeft redondeado y, a media
  // animación, todavía apunta a la tarjeta de origen: sin esto un segundo
  // clic rápido iría a la misma tarjeta y se "perdería".
  const targetRef = useRef<number | null>(null);
  const idleTimerRef = useRef<number | undefined>(undefined);

  const positions = Math.max(1, reviews.length - perView + 1);
  // Al pasar de móvil (más posiciones) a desktop el índice puede quedar fuera
  // de rango; se acota aquí en vez de en un efecto.
  const shown = Math.min(current, positions - 1);

  // Tarjetas por vista (1 / 2 en md / 3 en lg) y prefers-reduced-motion.
  useEffect(() => {
    const mqMd = window.matchMedia("(min-width: 768px)");
    const mqLg = window.matchMedia("(min-width: 1024px)");
    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => {
      setPerView(mqLg.matches ? 3 : mqMd.matches ? 2 : 1);
      setReduced(mqReduce.matches);
    };

    sync();
    mqMd.addEventListener("change", sync);
    mqLg.addEventListener("change", sync);
    mqReduce.addEventListener("change", sync);
    return () => {
      mqMd.removeEventListener("change", sync);
      mqLg.removeEventListener("change", sync);
      mqReduce.removeEventListener("change", sync);
    };
  }, []);

  // El índice sale de la posición real del scroll (deslizar con el dedo, el
  // trackpad o las flechas), así los puntos siempre reflejan lo que se ve.
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    let frame = 0;
    const settle = () => {
      targetRef.current = null;
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const step = stepOf(el);
        if (step > 0) setCurrent(Math.round(el.scrollLeft / step));
      });
      // Respaldo para navegadores sin `scrollend`.
      window.clearTimeout(idleTimerRef.current);
      idleTimerRef.current = window.setTimeout(settle, SCROLL_IDLE_MS);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("scrollend", settle);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(idleTimerRef.current);
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("scrollend", settle);
    };
  }, []);

  useEffect(() => () => window.clearTimeout(fadeTimerRef.current), []);

  /** Mueve `delta` posiciones desde el destino pendiente (si lo hay) o desde
   *  lo que se ve: cada clic suma aunque el scroll anterior no haya acabado. */
  const step = (delta: number) => goTo((targetRef.current ?? shown) + delta);

  const goTo = (target: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const width = stepOf(el);

    if (target >= 0 && target < positions) {
      if (target === shown && targetRef.current === null) return;
      targetRef.current = target;
      // Clic durante el fundido del bucle: el carrusel está invisible, así
      // que se salta directo al destino nuevo en vez de dejar que el salto
      // pendiente lo pise.
      if (fadeTimerRef.current !== undefined) {
        window.clearTimeout(fadeTimerRef.current);
        fadeTimerRef.current = undefined;
        el.scrollTo({ left: target * width, behavior: "auto" });
        setFading(false);
        return;
      }
      el.scrollTo({ left: target * width, behavior: reduced ? "auto" : "smooth" });
      return;
    }

    // Bucle: en vez de rebobinar todas las tarjetas, fundido corto y salto.
    const wrapped = target < 0 ? positions - 1 : 0;
    targetRef.current = wrapped;
    if (reduced) {
      el.scrollTo({ left: wrapped * width, behavior: "auto" });
      return;
    }
    setFading(true);
    window.clearTimeout(fadeTimerRef.current);
    fadeTimerRef.current = window.setTimeout(() => {
      fadeTimerRef.current = undefined;
      el.scrollTo({ left: wrapped * width, behavior: "auto" });
      setFading(false);
    }, WRAP_FADE_MS);
  };

  return (
    <section id="opiniones" className="scroll-mt-20 bg-primary-soft">
      <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
        <h2 className="text-center font-heading text-3xl font-bold text-primary md:text-left">{c.h2}</h2>
        <div className={`${roboto.className} mt-8 rounded-2xl border border-[#dadce0] bg-white p-4 md:p-7`}>
        <div className="flex flex-col gap-4 border-b border-[#e8eaed] pb-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <GoogleG className="h-11 w-11 shrink-0" />
            <div>
              <p className="text-[17px] font-medium text-[#202124]">{c.widgetTitle}</p>
              <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[15px] text-[#5f6368]">
                <span className="text-[22px] text-[#202124]">{c.ratingNumber}</span>
                <Stars className="h-5 w-5" label={c.starsAria} />
                <span>{c.count}</span>
              </div>
            </div>
          </div>
          <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="hidden min-h-11 items-center px-2 text-[15px] font-medium text-[#1a73e8] hover:underline md:inline-flex">
            {c.seeAll}
          </a>
        </div>
        {/* Carrusel: scroll nativo con snap, así en móvil se desliza con el
            dedo con la inercia del sistema. py-3 deja aire para la sombra y la
            elevación en hover; el sangrado horizontal (-mx-3/px-3 con
            scroll-px-3) es solo md+: en móvil cada tarjeta llena el 100%. */}
        <div className="mt-3">
          <ul
            ref={scrollerRef}
            className={`relative flex list-none snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain py-3 [scrollbar-width:none] md:-mx-3 md:scroll-px-3 md:gap-6 md:px-3 [&::-webkit-scrollbar]:hidden transition-opacity duration-200 ease-out ${
              fading ? "opacity-0" : ""
            }`}
          >
            {reviews.map((review, i) => (
              <li
                key={review.author}
                // Las tarjetas fuera de vista no reciben foco ni lector de
                // pantalla; se llega a ellas con flechas, puntos o deslizando.
                inert={i < shown || i >= shown + perView}
                className="min-w-0 shrink-0 basis-full snap-start md:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-3rem)/3)]"
              >
                <ReviewCard
                  review={review}
                  cardLabel={c.cardLabel}
                  readMore={c.readMore}
                  readLess={c.readLess}
                  starsAria={c.starsAria}
                />
              </li>
            ))}
          </ul>

          {/* Flechas (desktop) */}
          <div className="mt-3 hidden items-center justify-center gap-4 md:flex">
            <button
              type="button"
              aria-label={c.prevAria}
              onClick={() => step(-1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#dadce0] bg-white text-[#5f6368] shadow-card"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={c.nextAria}
              onClick={() => step(1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#dadce0] bg-white text-[#5f6368] shadow-card"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>

          {/* Puntos (móvil): punto de 8px dentro de un área táctil de 44px. */}
          <div className="mt-4 flex items-center justify-center md:hidden">
            {Array.from({ length: positions }).map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`${c.goToReview} ${i + 1}`}
                aria-current={i === shown ? "true" : undefined}
                onClick={() => goTo(i)}
                className="grid h-11 w-11 place-items-center"
              >
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full transition-colors duration-150 ease-out ${
                    i === shown ? "bg-[#1a73e8]" : "bg-[#dadce0]"
                  }`}
                />
              </button>
            ))}
          </div>
          <p className="text-center md:hidden">
            <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center px-3 text-[15px] font-medium text-[#1a73e8]">{c.seeAll}</a>
          </p>
        </div>

        </div>
        <p className="mt-5 max-w-3xl font-body text-[13px] leading-relaxed text-muted">{c.disclaimer}</p>
      </div>
    </section>
  );
}
