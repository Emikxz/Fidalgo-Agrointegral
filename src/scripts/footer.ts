/**
 * Adapta el orden de los elementos del Footer
 * para mantener la navegación visual y por teclado.
 */
function initFooter(footer: HTMLElement): void {
    const navigation = footer.querySelector<HTMLElement>(".footer-nav");
    const contact = footer.querySelector<HTMLElement>(".footer-contact");

    if (!navigation || !contact) return;

    const mobileViewport = window.matchMedia("(max-width: 720px)");

    /**
     * Organiza las secciones según el ancho de pantalla.
     */
    const updateFooterOrder = (): void => {
        const first = mobileViewport.matches ? contact : navigation;
        const second = mobileViewport.matches ? navigation : contact;

        if (first.nextElementSibling === second) return;

        // Evita mover el elemento que contiene el foco actual.
        if (first.contains(document.activeElement)) {
            first.after(second);
        } else {
            second.before(first);
        }
    };

    updateFooterOrder();

    mobileViewport.addEventListener("change", updateFooterOrder);
}

const footer = document.querySelector<HTMLElement>(".footer");

if (footer) {
    initFooter(footer);
}
