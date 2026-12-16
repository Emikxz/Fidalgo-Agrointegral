/**
 * Genera un enlace de WhatsApp con un mensaje opcional.
 *
 * @param phone Número de teléfono en formato internacional.
 * @param message Mensaje predeterminado de la conversación.
 * @returns URL de contacto de WhatsApp.
 */
export function generateWhatsAppUrl(phone: string, message?: string): string {
    const baseUrl = `https://wa.me/${phone}`;

    if (message === undefined) {
        return baseUrl;
    }

    return `${baseUrl}?text=${encodeURIComponent(message)}`;
}
