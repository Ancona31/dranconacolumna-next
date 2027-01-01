import Image from "next/image";
import ButtonLink from "@/components/ui/Button";
import { getHomeContent } from "@/lib/i18n/pages/home";
import { routeFor } from "@/lib/i18n/slug-map";
import type { Locale } from "@/lib/i18n/types";

/** En false se quita la columna de piedra; la greca y la foto se quedan. */
const CON_COLUMNA: boolean = true;

/**
 * La alta especialidad: una greca de piedra inspirada en el friso del Palacio
 * del Gobernador (Uxmal) baja por la pilastra y se vuelve columna. Imagen
 * quieta; las medidas viven en globals.css (.columna-greca). Las vértebras
 * salen del mismo modelo BodyParts3D que se acredita en el footer.
 */
export default function SpineSpecialty({ locale }: { locale: Locale }) {
  const content = getHomeContent(locale);
  const c = content.spine;
  const card = content.differentiators.cards[0];

  return (
    <section
      className={`columna-greca bg-primary-soft ${CON_COLUMNA ? "con-columna" : ""}`}
    >
      <div className="caja mx-auto max-w-6xl">
        <div className="friso" aria-hidden="true" />
        <div className="nicho">
          <Image
            src="/images/quirofano-1.jpg"
            alt={content.differentiators.imageAlts[0]}
            width={1280}
            height={720}
            // object-cover a lo alto: el ancho pedido es el de la foto entera.
            sizes="(min-width: 1024px) 1040px, (min-width: 640px) 900px, 560px"
            className="foto"
          />
          {CON_COLUMNA && (
            <div className="pilastra" role="img" aria-label={c.grecaAlt}>
              <i className="fuste" />
              <i className="muro" />
              <i className="basa" />
            </div>
          )}
        </div>

        <div className="texto">
          <h2 className="font-heading text-3xl font-bold text-primary md:text-4xl md:leading-[1.12]">
            {c.h2}
          </h2>
          <p className="mt-4 font-body text-ink/80 md:text-[17px] md:leading-[1.6]">
            {card.text}
          </p>
          <dl className="mt-5 flex flex-col gap-3 font-body">
            {c.techniques.map((t) => (
              <div key={t.title}>
                <dt className="font-semibold text-primary">{t.title}</dt>
                <dd className="text-[15px] text-ink/75">{t.text}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6">
            <ButtonLink
              href={routeFor("/cirugia-de-columna", locale)}
              variant="outline"
            >
              {card.linkLabel}
              <span aria-hidden="true">→</span>
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
