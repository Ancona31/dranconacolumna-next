import Image from "next/image";
import ButtonLink from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { DOCTOR_FULL_NAME } from "@/lib/config";
import type { Locale } from "@/lib/i18n/types";
import { getHomeContent } from "@/lib/i18n/pages/home";
import { routeFor } from "@/lib/i18n/slug-map";

export default function AboutDoctor({ locale }: { locale: Locale }) {
  const c = getHomeContent(locale).about;
  const personal = getHomeContent(locale).differentiators.cards[2];

  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 md:grid-cols-[minmax(0,.8fr)_minmax(0,1fr)] md:gap-14 md:py-20">
        <Reveal>
          {/* En una columna (< md) se acota a max-w-md: a ancho completo la
              foto 4/5 llegaba a ~875px de alto entre 640 y 767px. */}
          {/* Fondo de respaldo: si la foto falla no queda un hueco. */}
          <div className="relative bg-primary/10 mx-auto aspect-[4/5] w-full max-w-[300px] overflow-hidden rounded-2xl md:ml-0 md:max-w-md">
            <Image
              src="/images/dr-ancona-perfil.jpg"
              alt={c.imageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 767px) 300px, 448px"
            />
          </div>
        </Reveal>

        <Reveal>
          <h2 className="font-heading text-3xl font-bold text-primary">
            {DOCTOR_FULL_NAME}
          </h2>
          <p className="mt-4 font-body text-ink/80 md:text-lg">{c.text}</p>
          <h3 className="mt-6 font-heading text-lg font-bold text-primary">
            {personal.title}
          </h3>
          <p className="mt-2 font-body text-ink/80">{personal.text}</p>
          <div className="mt-6">
            <ButtonLink href={routeFor("/sobre-mi", locale)} variant="outline">
              {c.cta}
              <span aria-hidden="true">→</span>
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
