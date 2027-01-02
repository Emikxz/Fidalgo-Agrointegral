// scripts contiene la lógica interactiva que se ejecuta en el navegador y manipula el DOM.

import { initMobileMenu } from "./mobileMenu";

/**
 * Cantidad de píxeles necesarios para compactar el Header.
 */
const SCROLL_THRESHOLD = 50;

/**
 * Inicializa el comportamiento interactivo del Header.
 *
 * @param header Elemento HTML del encabezado principal.
 */
function initHeader(header: HTMLElement): void {
    const navLinks = header.querySelectorAll<HTMLAnchorElement>(".nav-link");

    /**
     * Actualiza el enlace activo según la página o sección actual.
     */
    function updateActiveLink(): void {
        const hash = window.location.hash;

        const currentHash = !hash || hash === "#contenido" ? "#inicio" : hash;

        const isHome = window.location.pathname === "/";
        const isService = window.location.pathname.startsWith("/servicios/");

        navLinks.forEach((link) => {
            const isActive =
                (isHome && link.hash === currentHash) || (isService && link.hash === "#servicios");

            if (isActive) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    /**
     * Reduce el tamaño del Header al desplazarse hacia abajo
     * y recupera su tamaño original al regresar al inicio.
     */
    function updateHeaderSize(): void {
        const isScrolled = window.scrollY > SCROLL_THRESHOLD;

        header.classList.toggle("is-compact", isScrolled);
    }

    // Inicialización
    updateActiveLink();
    updateHeaderSize();
    initMobileMenu(header);

    // Eventos
    window.addEventListener("hashchange", updateActiveLink);

    window.addEventListener("scroll", updateHeaderSize, {
        passive: true,
    });
}

/**
 * Obtiene el Header e inicializa su comportamiento.
 */
const header = document.querySelector<HTMLElement>(".header");

if (header) {
    initHeader(header);
}
