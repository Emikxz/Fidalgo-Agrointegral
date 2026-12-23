import type { Service, ServiceSlug } from "../data/services";

/**
 * Genera la ruta interna de la página de un servicio.
 *
 * @param slug Identificador único del servicio.
 * @returns Ruta relativa a la raíz del sitio.
 */
export function getServicePath(slug: ServiceSlug): string {
    return `/servicios/${slug}`;
}

/**
 * Genera un mensaje personalizado para solicitar
 * un presupuesto de un servicio por WhatsApp.
 *
 * @param service Servicio seleccionado por el usuario.
 * @returns Mensaje de consulta para WhatsApp.
 */
export function getServiceWhatsAppMessage(service: Service): string {
    return `Hola, quisiera solicitar un presupuesto para el servicio de ${service.name.toLowerCase()}. ¿Podrían brindarme más información?`;
}
