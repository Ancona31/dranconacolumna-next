import type { Metadata } from "next";
import type { Locale } from "../types";

/**
 * Contenido de "cirugía de columna" / "spine surgery" por locale. El español
 * se extrae literal de la página actual (render byte-idéntico); el inglés del
 * brief de FASE 2.A.
 */
export interface SpineContent {
  metadata: { title: Metadata["title"]; description: string };
  /** alt de la imagen del hero. */
  imageAlt: string;
  hero: { eyebrow: string; h1: string; text: string };
  when: { h2: string; text: string };
  techniques: {
    h2: string;
    intro: string;
    closing: string;
  };
  recovery: { h2: string; text: string };
  cta: { h2: string; sub: string; evaluationCta: string; whatsappCta: string };
  /** Mensaje ES de WhatsApp; en EN se usa el default vía waMessage. */
  whatsappMessage: string;
}

const SPINE_ES: SpineContent = {
  metadata: {
    title: "Cirugía de columna en Mérida — mínima invasión",
    description:
      "Cirugía de columna con alta especialidad en Mérida: hernia de disco, canal estrecho, fracturas vertebrales. Técnicas de mínima invasión cuando el caso lo permite.",
  },
  imageAlt:
    "Cirugía endoscópica de columna: el monitor muestra la visión del endoscopio en tiempo real",
  hero: {
    eyebrow: "Mi subespecialidad",
    h1: "Cirugía de columna",
    text: "La columna es mi alta especialidad: cervical, dorsal y lumbar. Mi trabajo es identificar con precisión qué necesita tu caso. Cuando la cirugía es la mejor opción para ti, me enfoco en procedimientos de mínima invasión, como la endoscopia, si tu caso lo permite.",
  },
  when: {
    h2: "Cuándo se considera la cirugía",
    text: "La cirugía de columna se considera cuando el tratamiento conservador bien llevado no fue suficiente, o cuando hay datos que no admiten espera: pérdida de fuerza progresiva, alteración de la sensibilidad que avanza, o compresión importante de un nervio. Rara vez es la primera opción por dolor solamente; primero se agota el tratamiento conservador. Mi compromiso es indicarte cirugía únicamente cuando de verdad es lo mejor para ti.",
  },
  techniques: {
    h2: "Técnicas de mínima invasión: cuándo sí y cuándo no",
    intro:
      "Mi formación de alta especialidad incluye técnicas de mínima invasión, como la endoscopia. No todos los casos son candidatos, y evaluar eso con precisión es parte de mi especialidad. El plan lo decidimos juntos en consulta.",
    closing:
      "¿Tu caso no es candidato a mínima invasión? También realizo cirugía abierta cuando es lo más seguro — la técnica se elige por tu anatomía y tu diagnóstico, no por moda.",
  },
  recovery: {
    h2: "Cómo es la recuperación",
    text: "Depende del procedimiento. Buscamos que vuelvas a tu vida lo antes posible; los tiempos de tu caso los platicamos en consulta. Te entrego un plan de recuperación claro y revisiones programadas, y por WhatsApp estamos atentos para atenderte.",
  },
  cta: {
    h2: "¿Te dijeron que necesitas cirugía de columna?",
    sub: "Una segunda opinión a tiempo vale mucho. Evalúa tu caso gratis o escríbenos.",
    evaluationCta: "Hacer mi evaluación",
    whatsappCta: "Escribir por WhatsApp",
  },
  whatsappMessage: "Hola Dr. Ancona, quiero una valoración de columna.",
};

const SPINE_EN: SpineContent = {
  metadata: {
    title: "Spine Surgery in Mérida, Mexico — Minimally Invasive",
    description:
      "Spine surgery in Mérida, Mexico, by a fellowship-trained surgeon: herniated discs, spinal stenosis, vertebral fractures. Minimally invasive techniques when the case allows.",
  },
  imageAlt:
    "Endoscopic spine surgery: the monitor shows the endoscope's real-time view",
  hero: {
    eyebrow: "My subspecialty",
    h1: "Spine surgery",
    text: "The spine is my fellowship specialty: cervical, thoracic, and lumbar. My job is to identify precisely what your case needs. When surgery is the best option for you, I focus on minimally invasive procedures, such as endoscopic surgery, if your case allows.",
  },
  when: {
    h2: "When surgery is considered",
    text: "Spine surgery is considered when a proper course of conservative treatment hasn't been enough, or when there are findings that can't wait: progressive loss of strength, worsening numbness or sensory changes, or significant nerve compression. It is rarely the first option for pain alone; conservative treatment comes first. My commitment is to recommend surgery only when it is truly the best thing for you.",
  },
  techniques: {
    h2: "Minimally invasive techniques: when they're an option — and when they're not",
    intro:
      "My fellowship training includes minimally invasive techniques, such as endoscopic surgery. Not every case is a candidate, and knowing which ones are is part of my specialty. We decide on the plan together at your consultation.",
    closing:
      "Not a candidate for minimally invasive surgery? I also perform open surgery when it's the safest option — I choose the technique based on your anatomy and your diagnosis, not on trends.",
  },
  recovery: {
    h2: "What recovery looks like",
    text: "It depends on the procedure. We want you back to your life as soon as possible; we'll go over the timeline for your case at your consultation. You'll leave with a clear recovery plan and scheduled follow-ups, and we're happy to help you on WhatsApp.",
  },
  cta: {
    h2: "Were you told you need spine surgery?",
    sub: "A timely second opinion is worth a lot. Get a free assessment of your case, or message us.",
    evaluationCta: "Start my assessment",
    whatsappCta: "Message us on WhatsApp",
  },
  whatsappMessage: "Hola Dr. Ancona, quiero una valoración de columna.",
};

const SPINE: Record<Locale, SpineContent> = { es: SPINE_ES, en: SPINE_EN };

export function getSpineContent(locale: Locale): SpineContent {
  return SPINE[locale];
}
