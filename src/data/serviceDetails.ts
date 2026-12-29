import type { ServiceDetails, ServiceSlug } from "./services";

/**
 * Información detallada de los servicios agrícolas, organizada mediante sus identificadores únicos.
 */
export const serviceDetails = {
    pulverizacion: {
        longDescription:
            "Realizamos aplicaciones de productos agrícolas mediante drones, permitiendo trabajar sobre los cultivos sin necesidad de ingresar al lote con maquinaria terrestre. Esta tecnología facilita el acceso a zonas de difícil tránsito y permite realizar aplicaciones adaptadas a las características de cada terreno.",

        benefits: [
            "Evita el pisoteo de los cultivos.",
            "Permite trabajar en terrenos de difícil acceso.",
            "Reduce la compactación del suelo asociada al tránsito de maquinaria.",
            "Facilita la intervención en sectores específicos del lote.",
        ],

        applications: [
            "Aplicación de herbicidas.",
            "Aplicación de fungicidas.",
            "Aplicación de insecticidas.",
            "Aplicación de fertilizantes foliares.",
        ],

        process: [
            "Evaluación de las características y necesidades del lote.",
            "Delimitación del área de trabajo.",
            "Planificación de las rutas de vuelo.",
            "Realización de la aplicación mediante el dron.",
        ],

        equipment: ["Dron agrícola equipado con sistema de pulverización."],

        results: [
            "Aplicación sobre la superficie planificada.",
            "Preservación del cultivo frente al tránsito de maquinaria.",
            "Cobertura de sectores de difícil acceso terrestre.",
        ],

        imageAlt: "Dron agrícola realizando una pulverización sobre un cultivo.",
    },

    siembra: {
        longDescription:
            "Realizamos siembra aérea mediante drones agrícolas, distribuyendo semillas sobre superficies previamente delimitadas. Esta tecnología permite trabajar en terrenos de difícil acceso, sobre cultivos establecidos y en situaciones donde el ingreso de maquinaria terrestre resulta complicado.",

        benefits: [
            "Evita el tránsito de maquinaria pesada sobre el lote.",
            "Permite sembrar sobre cultivos establecidos.",
            "Facilita el acceso a terrenos irregulares.",
            "Reduce la compactación del suelo.",
        ],

        applications: [
            "Siembra de cultivos de cobertura.",
            "Siembra de pasturas.",
            "Resiembra de sectores específicos.",
            "Siembra en terrenos de difícil acceso.",
        ],

        process: [
            "Evaluación de las características y necesidades del lote.",
            "Delimitación de la superficie de siembra.",
            "Planificación de las rutas de vuelo.",
            "Distribución aérea de las semillas mediante el dron.",
        ],

        equipment: ["Dron agrícola equipado con sistema de distribución de semillas."],

        results: [
            "Distribución de semillas sobre la superficie planificada.",
            "Cobertura de sectores de difícil acceso terrestre.",
            "Preservación de los cultivos existentes frente al tránsito de maquinaria.",
        ],

        imageAlt: "Carga de semillas en el sistema de distribución de un dron agrícola.",
    },

    "aplicacion-selectiva": {
        longDescription:
            "Combinamos el mapeo aéreo con la aplicación localizada de productos agrícolas para intervenir únicamente en las zonas del lote que requieren tratamiento. Mediante el análisis de la información obtenida, identificamos los sectores de interés y planificamos una aplicación específica para cada superficie.",

        benefits: [
            "Permite optimizar el uso de productos agrícolas.",
            "Reduce las aplicaciones innecesarias.",
            "Permite realizar tratamientos localizados.",
            "Contribuye a reducir el impacto ambiental.",
        ],

        applications: [
            "Control localizado de malezas.",
            "Tratamiento de sectores afectados por plagas.",
            "Aplicación en zonas previamente identificadas mediante mapeo.",
            "Tratamiento diferenciado dentro de un mismo lote.",
        ],

        process: [
            "Relevamiento aéreo del lote mediante drones.",
            "Procesamiento y análisis de las imágenes obtenidas.",
            "Identificación y delimitación de las zonas de tratamiento.",
            "Generación del mapa de aplicación.",
            "Aplicación localizada del producto mediante el dron.",
        ],

        equipment: [
            "Dron equipado para el relevamiento aéreo.",
            "Software de procesamiento y análisis de imágenes.",
            "Dron agrícola equipado con sistema de pulverización.",
        ],

        results: [
            "Identificación de las zonas que requieren tratamiento.",
            "Aplicación limitada a los sectores seleccionados.",
            "Posible reducción del consumo de productos agrícolas.",
            "Registro espacial de las áreas identificadas.",
        ],

        imageAlt:
            "Vista aérea de un lote agrícola con zonas delimitadas para una aplicación selectiva.",
    },

    mapeo: {
        longDescription:
            "Realizamos relevamientos aéreos mediante drones para obtener información detallada de los lotes agrícolas. A través del procesamiento y análisis de las imágenes capturadas, generamos mapas que permiten identificar características del terreno, detectar diferencias entre sectores y facilitar la toma de decisiones productivas.",

        benefits: [
            "Permite obtener una visión general del lote.",
            "Facilita la identificación de sectores con características diferentes.",
            "Contribuye a la planificación de labores agrícolas.",
            "Permite realizar un seguimiento visual de los cultivos.",
        ],

        applications: [
            "Relevamiento de superficies agrícolas.",
            "Identificación de zonas con presencia de malezas.",
            "Monitoreo del estado de los cultivos.",
            "Delimitación de sectores de interés.",
            "Planificación de aplicaciones selectivas.",
        ],

        process: [
            "Evaluación de las necesidades del productor.",
            "Delimitación del área de relevamiento.",
            "Planificación de las rutas de vuelo.",
            "Captura de imágenes aéreas mediante el dron.",
            "Procesamiento de las imágenes y generación de mapas.",
            "Entrega de la información obtenida.",
        ],

        equipment: [
            "Dron equipado para el relevamiento aéreo.",
            "Software de procesamiento y análisis de imágenes.",
        ],

        results: [
            "Mapas digitales de la superficie relevada.",
            "Identificación de sectores de interés dentro del lote.",
            "Información visual para la toma de decisiones.",
            "Base cartográfica para futuras intervenciones agrícolas.",
        ],

        imageAlt: "Mapa agrícola generado mediante un relevamiento aéreo con drones.",
    },
} as const satisfies Record<ServiceSlug, ServiceDetails>;
