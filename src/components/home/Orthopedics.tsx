import Image from "next/image";
import Link from "next/link";
import { getHomeContent } from "@/lib/i18n/pages/home";
import { routeFor } from "@/lib/i18n/slug-map";
import type { Locale } from "@/lib/i18n/types";

/** Banda de ortopedia y traumatología, entre la especialidad y la evaluación. */
export default function Orthopedics({ locale }: { locale: Locale }) {
  const d = getHomeContent(locale).differentiators;
  const card = d.cards[1];

  return (
    <section className="bg-primary text-white">
      <div className="mx-auto grid max-w-6xl md:grid-cols-2">
        <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[380px]">
          <Image
            src="/images/quirofano-fractura.jpg"
            alt={d.imageAlts[1]}
            fill
            sizes="(max-width: 767px) 100vw, 576px"
            className="object-cover"
            style={{ objectPosition: "center 42%" }}
          />
        </div>
        <div className="flex flex-col justify-center px-4 py-10 md:px-12 md:py-14">
          <h2 className="font-heading text-3xl font-bold">{card.title}</h2>
          <p className="mt-4 font-body text-white/85 md:text-lg">{card.text}</p>
          <Link
            href={routeFor("/padecimientos", locale)}
            className="mt-5 inline-flex min-h-11 items-center gap-1 self-start font-body font-semibold text-white underline underline-offset-4"
          >
            {card.linkLabel} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
