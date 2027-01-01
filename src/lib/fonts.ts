import { Inter, Montserrat } from "next/font/google";

/**
 * Fuentes del sitio, compartidas por todos los root layouts (ES y EN).
 * Deben instanciarse una sola vez a nivel de módulo (requisito de next/font).
 */

export const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

export const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

/** Variables CSS de fuente para aplicar en <html>. */
export const fontVariables = `${montserrat.variable} ${inter.variable}`;
