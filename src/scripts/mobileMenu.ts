// scripts contiene la lógica interactiva que se ejecuta en el navegador y manipula el DOM.

/**
 * Inicializa el comportamiento del menú de navegación móvil.
 *
 * @param header Elemento HTML que contiene la navegación principal.
 */
export function initMobileMenu(header: HTMLElement): void {
    const menuToggle = header.querySelector<HTMLButtonElement>(".menu-toggle");
    const headerMenu = header.querySelector<HTMLElement>("#header-menu");

    if (!menuToggle || !headerMenu) return;

    /**
     * Determina si el menu movil está abierto
     */
    const isMenuOpen = (): boolean => {
        return menuToggle.getAttribute("aria-expanded") === "true";
    };

    /**
     * Actualiza el estado del menú y su descripción accesible
     */
    const setMenuOpen = (isOpen: boolean): void => {
        menuToggle.setAttribute("aria-expanded", String(isOpen));

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"
        );
    };

    /**
     * Alterna la apertura y el cierre del menú
     */
    menuToggle.addEventListener("click", () => {
        setMenuOpen(!isMenuOpen());
    });

    /**
     * Cierra el menú al seleccionar un enlace
     */
    headerMenu.querySelectorAll("a").forEach((link) => {
        // querySelectorAll obtiene todos los enlaces que están dentro del menu
        link.addEventListener("click", () => {
            if (isMenuOpen()) {
                setMenuOpen(false);
            }
        });
    });

    /**
     * Cierra el menú cuando el usuario interactúa con un elemento externo.
     */
    const closeIfOutside = (event: Event): void => {
        const target = event.target;

        if (!isMenuOpen() || !(target instanceof Node)) {
            return;
        }

        const clickedButton = menuToggle.contains(target);
        const clickedMenu = headerMenu.contains(target);

        if (!clickedButton && !clickedMenu) {
            setMenuOpen(false);
        }
    };

    document.addEventListener("click", closeIfOutside);
    document.addEventListener("focusin", closeIfOutside);

    /**
     * Permite cerrar el menú apretando ESC
     */
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && isMenuOpen()) {
            setMenuOpen(false);
            menuToggle.focus({ preventScroll: true });
        }
    });

    /**
     * Detecta cambios entre la vista movil y escritorio
     */
    const mobileViewPort = window.matchMedia("(max-width: 1000px)");

    mobileViewPort.addEventListener("change", () => {
        setMenuOpen(false);
    });

    menuToggle.hidden = false;
}
