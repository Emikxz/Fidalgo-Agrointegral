import type { ImageMetadata } from "astro";
import type { ServiceSlug } from "./services";

import pulverizacion from "../assets/images/services/pulverizacion.png";
import siembra from "../assets/images/services/siembra.png";
import aplicacionSelectiva from "../assets/images/services/aplicacion-selectiva.png";
import mapeo from "../assets/images/services/mapeo.png";
import heroPulverizacion from "../assets/images/hero/hero-pulverizacion.png";
import heroSiembra from "../assets/images/hero/hero-siembra.png";
import heroAplicacionSelectiva from "../assets/images/hero/hero-aplicacion-selectiva.png";
import heroMapeo from "../assets/images/hero/hero-mapeo.png";

/**
 * Imágenes representativas de cada servicio agrícola.
 */
export const serviceImages = {
    pulverizacion,
    siembra,
    "aplicacion-selectiva": aplicacionSelectiva,
    mapeo,
} satisfies Record<ServiceSlug, ImageMetadata>;

/**
 * Imágenes de portada de las páginas individuales de los servicios agrícolas.
 */
export const serviceHeroImages = {
    pulverizacion: heroPulverizacion,
    siembra: heroSiembra,
    "aplicacion-selectiva": heroAplicacionSelectiva,
    mapeo: heroMapeo,
} satisfies Record<ServiceSlug, ImageMetadata>;
