import type { ImageMetadata } from "astro";
import type { ServiceSlug } from "./services";

import pulverizacion from "../assets/images/services/pulverizacion.png";
import siembra from "../assets/images/services/siembra.png";
import aplicacionSelectiva from "../assets/images/services/aplicacion-selectiva.png";
import mapeo from "../assets/images/services/mapeo.png";

/**
 * Imágenes representativas de cada servicio agrícola.
 */
export const serviceImages = {
    pulverizacion,
    siembra,
    "aplicacion-selectiva": aplicacionSelectiva,
    mapeo,
} satisfies Record<ServiceSlug, ImageMetadata>;
