import type { Metadata } from "next";
import type { Locale } from "../types";
import { CERTIFICACION, GOOGLE_REVIEWS_COUNT } from "@/lib/config";
import { CONDITIONS, type ConditionSlug } from "@/lib/conditions";

/**
 * Contenido de la home por locale. Cada componente de la home lee su sección
 * con getHomeContent(locale). El español se extrae literal de los componentes
 * actuales (render byte-idéntico); el inglés viene del brief de FASE 2.A.
 */

interface ConditionCopy {
  nombre: string;
  detalle?: string;
}

export interface HomeContent {
  metadata: { title: Metadata["title"]; description: string };
  hero: {
    /** Especialidad y ciudad, arriba del título. */
    eyebrow: string;
    h1: string;
    sub: string;
    cta: string;
    note: string;
    whatsappLink: string;
    figureAria: string;
  };
  trust: {
    specialty: string;
    surgeries: string;
    cedulaProf: string;
    cedulaEsp: string;
    certification: string;
    /** Forma corta de la certificación para la línea de PC (la completa va
     *  en el title). */
    certificationShort: string;
  };
  howItWorks: {
    h2: string;
    stepLabel: string;
    steps: { title: string; text: string }[];
    cta: string;
  };
  /** Sección de la alta especialidad; su párrafo es differentiators.cards[0]. */
  spine: {
    h2: string;
    /** Resumen de una línea por técnica; el detalle vive en /cirugia-de-columna. */
    techniques: { title: string; text: string }[];
    /** Nombre accesible de la greca que se vuelve columna. */
    grecaAlt: string;
  };
  /** [0] cirugía de columna · [1] ortopedia · [2] atención personal. */
  differentiators: {
    cards: { title: string; text: string; linkLabel?: string }[];
    /** alt de cada imagen de tarjeta, en el mismo orden que las tarjetas. */
    imageAlts: string[];
  };
  conditions: {
    /** Eyebrow de la cabecera de página en el índice /padecimientos. */
    pageEyebrow: string;
    h2: string;
    subMobile: string;
    subDesktopPre: string;
    subDesktopLink: string;
    groupSpine: string;
    groupOrtho: string;
    ctaCard: string;
    ctaMobile: string;
    /** Celular: abre la lista completa. */
    showAll: string;
    /** Botón de pausa del escenario 3D (WCAG 2.2.2): nombre fijo + aria-pressed. */
    pause3d: string;
    /** Tooltip del mismo botón cuando está en pausa. */
    resume3d: string;
    items: Record<ConditionSlug, ConditionCopy>;
  };
  about: { text: string; cta: string; imageAlt: string };
  reviews: {
    h2: string;
    /** Encabezado del recuadro con el aspecto de la ficha de Google. */
    widgetTitle: string;
    ratingNumber: string;
    count: string;
    cardLabel: string;
    readMore: string;
    readLess: string;
    seeAll: string;
    /** aria-label del grupo de estrellas. */
    starsAria: string;
    /** aria-label de las flechas del carrusel. */
    prevAria: string;
    nextAria: string;
    /** Prefijo del aria-label de cada punto: `${goToReview} ${i + 1}`. */
    goToReview: string;
    /** Nota legal en tipografía pequeña bajo la lista de reseñas. */
    disclaimer: string;
  };
  insurance: {
    eyebrow: string;
    h2: string;
    /** Texto del botón de WhatsApp bajo los logos. */
    waCta: string;
    /** Mensaje precargado del CTA de seguros (al WhatsApp personal). */
    waMessage: string;
  };
  locations: { h2: string; seeContact: string };
}

const HOME_ES: HomeContent = {
  metadata: {
    title: {
      absolute:
        "Ortopedista y Traumatólogo en Mérida | Dr. Angel Ancona · Cirugía de Columna",
    },
    description:
      "Ortopedista y traumatólogo en Mérida y Umán. Alta especialidad en cirugía de columna y técnicas de mínima invasión. Haz una evaluación gratuita de tu dolor y agenda tu valoración.",
  },
  hero: {
    eyebrow: "Cirujano de columna en Mérida y Umán",
    h1: "¿Dónde te duele?",
    sub: "Elige la zona y recibe en minutos un reporte explicado. Gratis, en línea y sin registro.",
    cta: "Comenzar mi evaluación",
    note: "Evaluación diseñada por el Dr. Ángel Ancona.",
    whatsappLink: "Agendar cita",
    figureAria: "Comenzar mi evaluación",
  },
  trust: {
    specialty: "Alta especialidad en columna",
    surgeries: "+200 cirugías de columna",
    cedulaProf: "Céd. Prof.",
    cedulaEsp: "Céd. Esp.",
    certification: CERTIFICACION,
    certificationShort: "Certificado por el CMOT",
  },
  howItWorks: {
    h2: "Cómo funciona la evaluación",
    stepLabel: "Paso",
    steps: [
      {
        title: "Señala dónde te duele",
        text: "Toca la zona de tu cuerpo donde sientes molestia. Sin registro, sin dar tus datos.",
      },
      {
        title: "Responde una evaluación clínica validada",
        text: "Preguntas sencillas — las mismas escalas que uso en consulta.",
      },
      {
        title: "Recibe tu reporte explicado",
        text: "En lenguaje claro, al momento, con el siguiente paso recomendado.",
      },
    ],
    cta: "Comenzar mi evaluación",
  },
  spine: {
    h2: "Cirugía de columna, mi alta especialidad",
    techniques: [
      {
        title: "Microdiscectomía endoscópica",
        text: "La hernia de disco se extrae con un endoscopio, por una incisión menor a un centímetro.",
      },
      {
        title: "Instrumentación percutánea",
        text: "Tornillos y barras a través de la piel, sin cortar los músculos de la espalda.",
      },
      {
        title: "Cifoplastia y vertebroplastia",
        text: "Cemento óseo para estabilizar fracturas vertebrales por compresión.",
      },
    ],
    grecaAlt:
      "Greca maya de piedra cuya escalera de cuadros baja y se vuelve una columna vertebral",
  },
  differentiators: {
    cards: [
      {
        title: "Alta especialidad en cirugía de columna",
        text: "No todos los ortopedistas operan columna. Cursé una alta especialidad dedicada exclusivamente a ella, y cuando el caso lo permite uso técnicas de mínima invasión: incisiones más pequeñas que, en casos indicados, pueden permitir menos dolor y una recuperación más rápida.",
        linkLabel: "Conocer más",
      },
      {
        title: "Ortopedia y traumatología integral",
        text: "Fracturas, esguinces, lesiones deportivas y desgaste articular: hombro, cadera, rodilla, mano y tobillo. La misma rigurosidad para un esguince que para una cirugía compleja.",
        linkLabel: "Ver padecimientos",
      },
      {
        title: "Atención personal, de inicio a fin",
        text: "Te atiendo yo en la valoración, en el quirófano y en cada revisión — no un equipo rotativo. Y para tu cita, por WhatsApp estamos atentos para atenderte con gusto.",
      },
    ],
    imageAlts: [
      "Equipo quirúrgico durante una cirugía de columna de mínima invasión",
      "El Dr. Ancona durante la cirugía de una fractura",
      "El Dr. Angel Ancona en el hospital",
    ],
  },
  conditions: {
    pageEyebrow: "Padecimientos",
    h2: "Padecimientos que trato",
    subMobile: "Cada padecimiento está ligado a su zona en el cuerpo.",
    subDesktopPre:
      "Cada padecimiento está ligado a su zona en el cuerpo. ¿No encuentras el tuyo? ",
    subDesktopLink: "Empieza por la evaluación",
    groupSpine: "Columna",
    groupOrtho: "Ortopedia y traumatología",
    ctaCard: "¿No encuentras tu dolor? Haz la evaluación gratuita",
    ctaMobile: "¿No encuentras tu dolor? Haz la evaluación gratuita →",
    showAll: `Ver los ${CONDITIONS.length} padecimientos`,
    pause3d: "Pausar la animación del esqueleto",
    resume3d: "Reanudar la animación del esqueleto",
    items: {
      "hernia-de-disco": { nombre: "Hernia de disco" },
      ciatica: { nombre: "Ciática", detalle: "dolor que baja a la pierna" },
      "canal-lumbar-estrecho": {
        nombre: "Canal lumbar estrecho",
        detalle: "dolor al caminar que obliga a detenerse",
      },
      "vertebra-desplazada": {
        nombre: "Vértebra desplazada",
        detalle: "espondilolistesis",
      },
      "desviacion-de-columna": {
        nombre: "Desviación de la columna",
        detalle: "escoliosis",
      },
      "fractura-de-columna": {
        nombre: "Fracturas de columna",
        detalle: "incluye aplastamientos por osteoporosis",
      },
      "dolor-de-cuello": { nombre: "Dolor de cuello", detalle: "cervicalgia" },
      "fracturas-y-esguinces": { nombre: "Fracturas y esguinces" },
      "dolor-de-hombro": {
        nombre: "Dolor de hombro",
        detalle: "manguito rotador y más",
      },
      "dolor-de-codo": {
        nombre: "Dolor de codo",
        detalle: "epicondilitis y bursitis",
      },
      "dolor-de-rodilla": {
        nombre: "Dolor de rodilla",
        detalle: "desgaste y lesiones",
      },
      "dolor-de-cadera": { nombre: "Dolor de cadera" },
      "dolor-de-muneca-y-mano": {
        nombre: "Dolor de muñeca y mano",
        detalle: "túnel del carpo, dedo en gatillo y más",
      },
      "lesiones-deportivas": { nombre: "Lesiones deportivas" },
    },
  },
  about: {
    text: "Ortopedista y traumatólogo con alta especialidad en cirugía de columna. Atiendo todo el aparato musculoesquelético — de una fractura a una cirugía compleja de columna — con las técnicas menos invasivas disponibles, personalmente y en cada etapa: desde la primera consulta hasta tu recuperación.",
    cta: "Conóceme",
    imageAlt: "Retrato profesional del Dr. Ángel Ancona",
  },
  reviews: {
    h2: "Lo que dicen mis pacientes",
    widgetTitle: "Opiniones en Google",
    ratingNumber: "5.0",
    count: `${GOOGLE_REVIEWS_COUNT} opiniones`,
    cardLabel: "Opinión en Google",
    readMore: "Más",
    readLess: "Leer menos",
    seeAll: "Ver todas en Google",
    starsAria: "5 de 5 estrellas",
    prevAria: "Opinión anterior",
    nextAria: "Opinión siguiente",
    goToReview: "Ir a la opinión",
    disclaimer:
      "Opiniones reales de pacientes en Google. Los resultados y tiempos de recuperación varían en cada caso; toda decisión de tratamiento requiere valoración individual.",
  },
  insurance: {
    eyebrow: "Cobertura",
    h2: "Trabajo con tu Seguro de Gastos Médicos Mayores",
    waCta: "Preguntar por mi seguro",
    waMessage:
      "Hola Dr. Ancona, tengo seguro de gastos médicos y quiero información para agendar una valoración",
  },
  locations: {
    h2: "Dónde atiendo",
    seeContact: "Ver ubicación y datos de contacto →",
  },
};

const HOME_EN: HomeContent = {
  metadata: {
    title: {
      absolute:
        "Orthopedic Surgeon in Mérida, Mexico | Dr. Angel Ancona · Spine Surgery",
    },
    description:
      "Orthopedic surgeon in Mérida and Umán, Mexico. Fellowship-trained spine surgeon specializing in minimally invasive techniques. Take a free pain assessment and book your consultation.",
  },
  hero: {
    eyebrow: "Spine surgeon in Mérida and Umán, Mexico",
    h1: "Where does it hurt?",
    sub: "Choose the area and get a clear, explained report in minutes. Free, online, no sign-up.",
    cta: "Start my assessment",
    note: "Assessment designed by Dr. Ángel Ancona.",
    whatsappLink: "Book an appointment",
    figureAria: "Start my assessment",
  },
  trust: {
    specialty: "Fellowship-trained in spine surgery",
    surgeries: "200+ spine surgeries",
    cedulaProf: "Professional License",
    cedulaEsp: "Specialist License",
    certification:
      "Board certified by the Mexican Board of Orthopedics and Traumatology (CMOT)",
    certificationShort: "CMOT board certified",
  },
  howItWorks: {
    h2: "How the assessment works",
    stepLabel: "Step",
    steps: [
      {
        title: "Point to where it hurts",
        text: "Tap the area of your body that's bothering you. No sign-up, no personal data required.",
      },
      {
        title: "Answer a validated clinical questionnaire",
        text: "Simple questions — the same scales I use with my patients.",
      },
      {
        title: "Get your report, explained",
        text: "In plain language, instantly, with a recommended next step.",
      },
    ],
    cta: "Start my assessment",
  },
  spine: {
    h2: "Spine surgery, my specialty",
    techniques: [
      {
        title: "Endoscopic microdiscectomy",
        text: "The herniated disc is removed with an endoscope, through an incision under one centimeter.",
      },
      {
        title: "Percutaneous instrumentation",
        text: "Screws and rods placed through the skin, without cutting the back muscles.",
      },
      {
        title: "Kyphoplasty and vertebroplasty",
        text: "Bone cement to stabilize vertebral compression fractures.",
      },
    ],
    grecaAlt:
      "Carved stone Maya fretwork whose stepped squares descend and turn into a human spine",
  },
  differentiators: {
    cards: [
      {
        title: "Fellowship-trained spine surgeon",
        text: "Not every orthopedic surgeon operates on the spine. I completed a fellowship dedicated exclusively to spine surgery, and when your case allows, I use minimally invasive techniques: smaller incisions that, in appropriate cases, may allow for less pain and a faster recovery.",
        linkLabel: "Learn more",
      },
      {
        title: "Comprehensive orthopedic and fracture care",
        text: "Fractures, sprains, sports injuries, and wear-and-tear arthritis: shoulder, hip, knee, hand, and ankle. I take a sprain as seriously as complex surgery.",
        linkLabel: "See conditions",
      },
      {
        title: "Personal care, from start to finish",
        text: "I see you myself at every step — consultation, operating room, and every follow-up. Not a rotating team. And for appointments, we're happy to help you on WhatsApp.",
      },
    ],
    imageAlts: [
      "Surgical team during a minimally invasive spine surgery",
      "Dr. Ancona operating on a fracture",
      "Dr. Angel Ancona at the hospital",
    ],
  },
  conditions: {
    pageEyebrow: "Conditions",
    h2: "Conditions I treat",
    subMobile: "Each condition is linked to the area of the body it affects.",
    subDesktopPre:
      "Each condition is linked to the area of the body it affects. Don't see yours? ",
    subDesktopLink: "Start with the assessment",
    groupSpine: "Spine",
    groupOrtho: "General orthopedics",
    // ctaCard = variante desktop: la flecha va en un span aparte (sin →);
    // ctaMobile = variante móvil de ancho completo, con la flecha en el texto.
    ctaCard: "Don't see your condition? Take the free assessment",
    ctaMobile: "Don't see your condition? Take the free assessment →",
    showAll: `See all ${CONDITIONS.length} conditions`,
    pause3d: "Pause the skeleton animation",
    resume3d: "Resume the skeleton animation",
    items: {
      "hernia-de-disco": { nombre: "Herniated disc" },
      ciatica: { nombre: "Sciatica", detalle: "pain that shoots down your leg" },
      "canal-lumbar-estrecho": {
        nombre: "Lumbar spinal stenosis",
        detalle: "pain when walking that forces you to stop",
      },
      "vertebra-desplazada": {
        nombre: "Slipped vertebra",
        detalle: "spondylolisthesis",
      },
      "desviacion-de-columna": {
        nombre: "Scoliosis",
        detalle: "curvature of the spine",
      },
      "fractura-de-columna": {
        nombre: "Spinal fractures",
        detalle: "including osteoporosis compression fractures",
      },
      "dolor-de-cuello": { nombre: "Neck pain" },
      "fracturas-y-esguinces": { nombre: "Fractures and sprains" },
      "dolor-de-hombro": {
        nombre: "Shoulder pain",
        detalle: "rotator cuff injuries and more",
      },
      "dolor-de-codo": {
        nombre: "Elbow pain",
        detalle: "tennis & golfer's elbow",
      },
      "dolor-de-rodilla": {
        nombre: "Knee pain",
        detalle: "injuries and arthritis",
      },
      "dolor-de-cadera": { nombre: "Hip pain" },
      "dolor-de-muneca-y-mano": {
        nombre: "Wrist and hand pain",
        detalle: "carpal tunnel, trigger finger & more",
      },
      "lesiones-deportivas": { nombre: "Sports injuries" },
    },
  },
  about: {
    text: "Orthopedic surgeon, fellowship-trained in spine surgery. I treat the entire musculoskeletal system — from a fracture to complex spine surgery — with the least invasive techniques available — and I'm with you personally at every stage, from your first consultation through recovery.",
    cta: "Meet Dr. Ancona",
    imageAlt: "Professional portrait of Dr. Ángel Ancona",
  },
  reviews: {
    h2: "What my patients say",
    widgetTitle: "Google reviews",
    ratingNumber: "5.0",
    count: `${GOOGLE_REVIEWS_COUNT} reviews`,
    cardLabel: "Google review",
    readMore: "More",
    readLess: "Read less",
    seeAll: "See all on Google",
    starsAria: "5 out of 5 stars",
    prevAria: "Previous review",
    nextAria: "Next review",
    goToReview: "Go to review",
    disclaimer:
      "Real patient reviews from Google. Results and recovery times vary from case to case; every treatment decision requires an individual assessment.",
  },
  insurance: {
    eyebrow: "Coverage",
    h2: "I work with private health insurance",
    waCta: "Ask about my insurance",
    waMessage:
      "Hello Dr. Ancona, I have private medical insurance and I'd like information to book a consultation",
  },
  locations: {
    h2: "Where I practice",
    seeContact: "See locations and contact info →",
  },
};

const HOME: Record<Locale, HomeContent> = { es: HOME_ES, en: HOME_EN };

export function getHomeContent(locale: Locale): HomeContent {
  return HOME[locale];
}
