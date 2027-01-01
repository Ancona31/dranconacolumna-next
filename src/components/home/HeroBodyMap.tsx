import Link from "next/link";
import { Star } from "lucide-react";
import type { BodyZoneId } from "@/components/home/BodyFigureSVG";
import HeroSkeletonArt from "@/components/home/HeroSkeletonArt";
import WhatsAppLink from "@/components/analytics/WhatsAppLink";
import ButtonLink, { buttonClasses } from "@/components/ui/Button";
import GoogleG from "@/components/ui/GoogleG";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { waMessage } from "@/lib/i18n";
import { getHomeContent } from "@/lib/i18n/pages/home";
import { routeFor } from "@/lib/i18n/slug-map";
import type { Locale } from "@/lib/i18n/types";
import { getZoneLabel } from "@/lib/i18n/zone-labels";
import { WHATSAPP_DEFAULT_MESSAGE } from "@/lib/nav";
import { buildWhatsAppLink } from "@/lib/whatsapp";

// Zonas de la portada: entrada directa al evaluador (mismos ids). Las nueve
// siguen en /evaluacion.
const ZONAS: readonly BodyZoneId[] = [
  "espalda-baja",
  "cuello",
  "rodilla",
  "hombro",
  "cadera",
  "muneca",
];

export default function HeroBodyMap({ locale }: { locale: Locale }) {
  const content = getHomeContent(locale);
  const c = content.hero;
  const whatsappLink = buildWhatsAppLink(
    waMessage(locale, WHATSAPP_DEFAULT_MESSAGE),
  );
  const evaluacionHref = routeFor("/evaluacion", locale);
  const zoneParam = locale === "en" ? "zone" : "zona";

  return (
    <section className="bg-white">
      {/* Zona segura en horizontal (muesca): alineado con el header. */}
      <div className="mx-auto grid max-w-6xl items-center gap-6 pb-10 pt-8 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-8 md:py-12">
        {/* Texto. Entra con animación solo CSS (load-enter): es lo primero que
            se ve y no debe esperar a que React hidrate para hacerse visible. */}
        <div className="load-enter order-1 text-center md:text-left">
          <p className="font-body text-[15px] font-semibold text-accent">
            {c.eyebrow}
          </p>
          <h1 className="mt-3 font-heading text-[clamp(2.5rem,1.7rem+3vw,3.75rem)] font-bold leading-[1.05] text-primary">
            {c.h1}
          </h1>
          <p className="mx-auto mt-4 max-w-md text-balance font-body text-lg text-ink/80 md:mx-0">
            {c.sub}
          </p>

          <ul
            role="list"
            className="mt-5 flex flex-wrap justify-center gap-2 md:justify-start"
          >
            {ZONAS.map((id) => (
              <li key={id}>
                <Link
                  href={`${evaluacionHref}?${zoneParam}=${id}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-accent/35 bg-white px-4 font-body text-[15px] font-semibold text-primary transition-colors duration-150 ease-out hover:border-primary hover:bg-primary hover:text-white"
                >
                  {getZoneLabel(id, locale)}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 font-body text-[15px] text-ink/75">{c.note}</p>

          {/* En celular estas dos acciones viven en la barra fija de abajo. */}
          <div className="mt-6 hidden flex-wrap gap-3 md:flex">
            <ButtonLink href={evaluacionHref} size="lg">
              {c.cta}
              <span aria-hidden="true">→</span>
            </ButtonLink>
            <WhatsAppLink
              href={whatsappLink}
              section="hero"
              className={buttonClasses({ variant: "subtle", size: "lg" })}
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0 text-whatsapp-strong" />
              {c.whatsappLink}
            </WhatsAppLink>
          </div>

          <a
            href="#opiniones"
            className="mt-4 inline-flex min-h-11 items-center gap-2.5 font-body text-[15px] text-ink/80 md:mt-6"
          >
            <GoogleG className="h-6 w-6" />
            <strong className="font-semibold text-ink">
              {content.reviews.ratingNumber}
            </strong>
            <span className="flex gap-0.5" aria-hidden="true">
              {Array.from({ length: 5 }, (_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 text-star"
                  fill="currentColor"
                  strokeWidth={0}
                />
              ))}
            </span>
            <span className="underline underline-offset-4">
              {content.reviews.count}
            </span>
          </a>
        </div>

        {/* Diapositivas de rayos X (sin marco, bordes desvanecidos). Sigue
            siendo el enlace a la evaluación, con la misma etiqueta. */}
        <div
          className="load-enter order-2 flex justify-center"
          style={{ "--load-delay": "120ms" } as React.CSSProperties}
        >
          <HeroSkeletonArt
            href={evaluacionHref}
            ariaLabel={c.figureAria}
            locale={locale}
          />
        </div>
      </div>
    </section>
  );
}
