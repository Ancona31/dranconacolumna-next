import { Roboto } from "next/font/google";

/**
 * Letra de la ficha de Google, solo para el recuadro de opiniones. Va en su
 * propio módulo y sin precarga para que no pese en las demás páginas.
 */
export const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  preload: false,
});
