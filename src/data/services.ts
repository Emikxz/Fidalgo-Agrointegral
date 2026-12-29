/**
 * Representa un servicio ofrecido por Fidalgo Agrointegral
 */
export interface Service {
    name: string;
    slug: string; // Es la parte de una URL que identifica un contenido mediante un texto legible.
    description: string;
}

/**
 * Información detallada de cada servicio agrícola
 * utilizada en su página individual.
 */
export interface ServiceDetails {
    longDescription: string; // ¿En qué consiste el servicio?
    benefits: readonly string[]; // ¿Qué ventajas ofrece?
    applications: readonly string[]; // ¿En qué situaciones se utiliza?
    process: readonly string[]; // ¿Cómo se realiza?
    equipment: readonly string[]; // ¿Qué equipos se utilizan?
    results: readonly string[]; // ¿Qué resultados se pueden obtener?
    imageAlt: string; // Descripción accesible de la imagen
}

/**
 * Servicios agrícolas ofrecidos por Fidalgo Agrointegral.
 * Información básica.
 */
export const services = [
    {
        name: "Pulverización",
        slug: "pulverizacion",
        description: "Aplicación de productos agrícolas mediante drones.",
    },
    {
        name: "Siembra",
        slug: "siembra",
        description: "Distribución aérea de semillas mediante drones.",
    },
    {
        name: "Aplicación selectiva",
        slug: "aplicacion-selectiva",
        description:
            "Aplicación localizada de productos en zonas identificadas mediante un mapeo previo.",
    },
    {
        name: "Mapeo",
        slug: "mapeo",
        description:
            "Relevamiento aéreo y generación de mapas para el análisis de terrenos agrícolas.",
    },
] as const satisfies readonly Service[];

/**
 * Identificadores válidos de los servicios disponibles.
 * Se generan automáticamente a partir del catálogo.
 */
export type ServiceSlug = (typeof services)[number]["slug"];

/**
 * Verifica que cada servicio tenga un identificador único.
 */
const serviceSlugs = new Set<ServiceSlug>();

for (const service of services) {
    if (serviceSlugs.has(service.slug)) {
        throw new Error(`Slug de servicio duplicado: ${service.slug}`);
    }

    serviceSlugs.add(service.slug);
}
