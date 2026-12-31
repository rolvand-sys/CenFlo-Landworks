import type {
  CmsDensityOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const CENFLO_GOOGLE_PROFILE_URL = 'https://share.google/MKFvQW8Xkryi4aSin';
export const CENFLO_FACEBOOK_URL = 'https://www.facebook.com/CenFloLandworks/';
export const CENFLO_INSTAGRAM_URL = 'https://www.instagram.com/cenflolandworks/';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: '8.0.0',
  updatedAt: '2026-12-31T12:00:00.000Z',
  theme: {
    primaryColor: '#4F772D',
    primaryDarkColor: '#3C5C22',
    accentColor: '#77A249',
    lightGreenColor: '#9CC966',
    darkSurfaceColor: '#151715',
    darkCardColor: '#1F221F',
  },
  business: {
    businessName: 'CenFlo Landworks',
    shortName: 'CenFlo Landworks',
    brandMonogram: 'CFL',
    ownerName: 'Parker',
    assistantName: 'Allison',
    primaryKeyword: {
      en: 'Land Clearing & Forestry Mulching in Dade City & Central Florida',
      es: 'Limpieza de Terrenos y Triturado Forestal en Dade City y Florida Central',
    },
    cityState: '35615 County Road 52, Dade City, FL 33525',
    serviceArea:
      'Dade City, Zephyrhills, Wesley Chapel, Brooksville, Spring Hill, Inverness, Bushnell, Tampa & Lakeland across Pasco, Hillsborough, Hernando, Citrus, Sumter & Polk Counties, FL',
    serviceCities: [
      'Pasco County',
      'Hillsborough County',
      'Hernando County',
      'Citrus County',
      'Sumter County',
      'Polk County',
      'Dade City',
      'Wesley Chapel',
      'Zephyrhills',
      'Brooksville',
      'Lakeland',
      'Tampa',
    ],
    phone: '(352) 424-0418',
    phoneHref: 'tel:+13524240418',
    email: 'cenflolandworks@gmail.com',
    operatingHours: {
      en: 'Mon–Sat · 7:00 AM – 5:00 PM',
      es: 'Lun–Sáb · 7:00 AM – 5:00 PM',
    },
    googleRating: 5.0,
    googleReviewCount: 6,
    googleRatingLabel: {
      en: '5.0★ Rated · Central Florida · Free Estimates',
      es: '5.0★ Calificación · Florida Central · Estimados Gratis',
    },
    logoUrl: '/assets/cenflo/logo.png',
    heroImageUrl: '/assets/cenflo/hero.jpg',
    assistantAvatarUrl: '/assets/cenflo/allison-avatar.jpg',
    contractorToolPin: '1234',
  },
  pricing: {
    minimumMobilizationFee: 450,
    bulkDiscountRate: 0.12,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 de Acre',
        subtitleEn: 'Residential lot clearing, fence line & brush cleanup',
        subtitleEs: 'Limpieza de lote residencial, cercas y maleza',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Underbrush drum mulching, yard leveling & clearing',
        subtitleEs: 'Triturado de sotobosque, nivelación y despeje',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full acreage forestry drum mulching & site clearing',
        subtitleEs: 'Triturado forestal completo y despeje de terreno',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Acreage homesteads, hunting trails & road clearing',
        subtitleEs: 'Fincas, senderos, brechas y limpieza de accesos',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres (Bulk)',
        labelEs: '5+ Acres (Descuento)',
        subtitleEn: 'Pasture, ranch & commercial acreage · 12% savings',
        subtitleEs: 'Ranchos, potreros y lotes comerciales · 12% ahorro',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Light Brush & Understory Mulching',
        labelEs: 'Maleza Ligera y Sotobosque',
        descriptionEn: 'Tall pasture grass, palmetto clumps, bush hog mowing & light underbrush.',
        descriptionEs: 'Pasto alto, palmito, corte con chapoleadora y sotobosque ligero.',
        fixedRates: {
          '0.25': [550, 850],
          '0.50': [900, 1400],
          '1.00': [1450, 2100],
          '2.00': [2650, 3650],
        },
        perAcreRange: [1250, 1750],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Standard Forestry Drum Mulching & Clearing',
        labelEs: 'Triturado Forestal y Despeje Medio',
        descriptionEn: 'Dense underbrush, saplings, encroaching canopy & selective lot clearing.',
        descriptionEs: 'Sotobosque denso, arbustos y despeje selectivo conservando robles.',
        fixedRates: {
          '0.25': [900, 1500],
          '0.50': [1450, 2250],
          '1.00': [2250, 3200],
          '2.00': [4100, 5600],
        },
        perAcreRange: [1850, 2550],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Heavy Land Clearing, Drainage & Dirt Work',
        labelEs: 'Despeje Pesado, Drenaje y Movimiento de Tierra',
        descriptionEn: 'Overgrown timbered tracts, fallen oaks, root raking, grading & pond work.',
        descriptionEs: 'Terrenos muy cerrados, árboles caídos, desraíce, drenaje y nivelación.',
        fixedRates: {
          '0.25': [1450, 2250],
          '0.50': [2250, 3300],
          '1.00': [3200, 4600],
          '2.00': [5800, 7900],
        },
        perAcreRange: [2600, 3600],
      },
    ],
    addons: [
      {
        id: 'drainage-dirt-work',
        icon: 'shovel',
        price: 650,
        labelEn: 'Drainage Ditching, Grading & Dirt Work',
        labelEs: 'Zanjas de Drenaje, Nivelación y Tierra',
        descriptionEn: 'Ditch clearing, drainage shaping, leveling & pond bank work.',
        descriptionEs: 'Apertura de zanjas, control pluvial, nivelado y bordes de estanque.',
      },
      {
        id: 'trail-road-clearing',
        icon: 'truck',
        price: 550,
        labelEn: 'Trail Cutting & Private Road Clearing',
        labelEs: 'Apertura de Senderos y Caminos',
        descriptionEn: 'Hunt trails, ATV paths, pasture lanes & road corridor widening.',
        descriptionEs: 'Brechas en bosque, accesos vehiculares y ampliación de caminos.',
      },
      {
        id: 'bush-hog-fence',
        icon: 'wrench',
        price: 450,
        labelEn: 'Bush Hog Mowing & Perimeter Clearing',
        labelEs: 'Chapoleo Pesado y Limpieza de Linderos',
        descriptionEn: 'Heavy rotary brush mowing along fencelines, pastures & acreage.',
        descriptionEs: 'Corte rotativo pesado en linderos, potreros y cercas perimetrales.',
      },
      {
        id: 'storm-demolition',
        icon: 'disc',
        price: 750,
        labelEn: 'Storm Tree Cleanup & Light Demolition',
        labelEs: 'Limpieza Post-Tormenta y Demolición Ligera',
        descriptionEn: 'Downed oak/tree removal, haul-off or structure teardown.',
        descriptionEs: 'Retiro de robles caídos tras tormenta, acarreo o demolición.',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: 'Land Clearing Dade City, FL · Forestry Mulching Central Florida · Free Quotes',
        es: 'Limpieza de Terrenos Dade City, FL · Triturado en Florida Central · Gratis',
      },
      licensedLabel: {
        en: 'Land Clearing & Drum Mulching · Dade City, FL',
        es: 'Limpieza de Terrenos y Triturado · Dade City, FL',
      },
      spanishBadge: {
        en: 'Forestry Mulching in Pasco, Hernando & Hillsborough',
        es: 'Triturado Forestal en Pasco, Hernando y Hillsborough',
      },
      subheadline: {
        en: 'CenFlo Landworks delivers land clearing in Dade City, forestry drum mulching in Wesley Chapel and Zephyrhills, trail cutting in Brooksville, drainage and pond dirt work in Tampa, and bush hogging, Bobcat site work & storm clean-up in Lakeland, Inverness, and Bushnell.',
        es: 'CenFlo Landworks realiza limpieza de terrenos en Dade City, triturado forestal con tambor en Wesley Chapel y Zephyrhills, apertura de senderos en Brooksville, drenaje y estanques en Tampa, además de Bobcat, chapoleo y limpieza post-tormenta en Lakeland, Inverness y Bushnell.',
      },
      ctaEstimate: {
        en: 'Free Land Clearing Estimate',
        es: 'Calcular Limpieza de Terreno',
      },
      ctaCall: {
        en: 'Call Dade City',
        es: 'Llamar Dade City',
      },
      serviceAreaPrefix: {
        en: 'Local Service Cities',
        es: 'Ciudades de Servicio',
      },
      formTitle: {
        en: 'Free Land Clearing & Drum Mulching Quote in Dade City & Central FL',
        es: 'Cotización Gratis de Limpieza de Terrenos en Dade City y Florida Central',
      },
      formSubtitle: {
        en: 'Get local pricing for lot clearing, forestry drum mulching, trail cutting, drainage grading, or storm tree removal in Pasco, Hillsborough, Hernando, Citrus, Sumter & Polk Counties.',
        es: 'Obtén precios locales para limpieza de lotes, triturado forestal con tambor, senderos, drenaje o limpieza tras tormentas en los condados de Pasco, Hillsborough, Hernando, Citrus, Sumter y Polk.',
      },
    },
    estimator: {
      kicker: {
        en: 'Instant Transparent Pricing · Always Free Estimates',
        es: 'Estimador Transparente · Presupuesto Gratis',
      },
      title: {
        en: 'Instant Land Clearing & Mulching Estimator',
        es: 'Calcula Tu Proyecto al Instante',
      },
      subtitle: {
        en: 'Enter any property size, pick your vegetation density, and add drainage work, trail cutting, bush hog mowing, or storm cleanup. 12% savings apply at 5+ acres.',
        es: 'Ingresa el tamaño de tu terreno, elige la densidad y agrega drenaje, caminos, chapoleo o limpieza de tormentas. 12% de ahorro desde 5 acres.',
      },
      bulkDiscountBadge: {
        en: '12% Volume Discount Applied (5+ Acres)',
        es: '12% de Descuento por Volumen Aplicado',
      },
      disclaimer: {
        en: 'Preliminary ballpark figures include equipment mobilization. Final pricing is confirmed free on site based on brush thickness, canopy, drainage slope, and access.',
        es: 'Los montos son estimados preliminares e incluyen movilización. El precio final se confirma gratis en sitio según vegetación, drenaje y acceso.',
      },
      lockFormTitle: {
        en: 'Lock Estimate & Book Free On-Site Quote',
        es: 'Fija Tu Estimado y Agenda Visita Gratis',
      },
      lockFormSubtitle: {
        en: 'Send your acreage specs directly to CenFlo Landworks.',
        es: 'Envía las especificaciones de tu terreno a CenFlo Landworks.',
      },
    },
    calendar: {
      kicker: {
        en: 'Live Walk-Through Calendar · Mon–Sat Availability',
        es: 'Agenda en Vivo · Disponibilidad Lun–Sáb',
      },
      title: {
        en: 'Schedule Your Free On-Site Walk-Through',
        es: 'Agenda Tu Visita Gratuita de Evaluación',
      },
      subtitle: {
        en: 'Pick an open Monday–Saturday window so Parker and our crew can inspect your property, mark specimen oaks to keep, and give an accurate quote.',
        es: 'Elige una ventana disponible de lunes a sábado para que Parker y nuestro equipo evalúen tu propiedad, árboles a conservar y alcances reales.',
      },
    },
    services: {
      kicker: {
        en: 'Tracked Forestry Mulchers & Excavators · Central Florida',
        es: 'Maquinaria Pesada de Triturado y Excavación · Florida Central',
      },
      title: {
        en: 'Comprehensive Land Management Services',
        es: 'Servicios Integrales de Manejo de Terrenos',
      },
      subtitle: {
        en: 'Professional clearing, drum mulching, trail cutting, drainage grading, and storm recovery tailored for Florida homeowners, ranches, and builders across 6 Central Florida counties.',
        es: 'Limpieza de terrenos, triturado con tambor, brechas, drenaje y recuperación post-tormenta para hogares, ranchos y constructoras en 6 condados de Florida Central.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: 'Real Field Photography · 12 Verified Projects',
        es: 'Fotografía Real en Campo · 12 Proyectos Verificados',
      },
      title: {
        en: 'Real Results Across Central Florida',
        es: 'Trabajos Reales en Florida Central',
      },
      subtitle: {
        en: 'Authentic jobsite photography from CenFlo Landworks—featuring Terex & FAE forestry drum mulching, rotary brush cutting, trail cutting, residential yard grading, and post-hurricane oak cleanup.',
        es: 'Fotografías reales de CenFlo Landworks en campo: triturado forestal con tambor FAE, chapoleo rotativo, brechas en bosque, nivelación residencial y retiro de robles tras huracanes.',
      },
    },
    reviews: {
      kicker: {
        en: 'Verified Client Feedback · 5.0★ Reputation',
        es: 'Opiniones Verificadas de Clientes · Reputación 5.0★',
      },
      title: {
        en: 'Trusted by Central Florida Landowners & Partners',
        es: 'Respaldados por Propietarios y Contratistas en Florida',
      },
      subtitle: {
        en: 'Read what homeowners and landscape partners say about working with Parker, John, and CenFlo Landworks.',
        es: 'Conoce la experiencia de clientes y socios que han trabajado con Parker, John y CenFlo Landworks.',
      },
      leaveReviewNote: {
        en: 'Connect With CenFlo Landworks on Google, Facebook & Instagram',
        es: 'Conecta con CenFlo Landworks en Google, Facebook e Instagram',
      },
    },
    faq: {
      kicker: {
        en: 'Clear Answers · Free Estimates Always',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Frequently Asked Questions',
        es: 'Dudas Comunes Sobre Nuestro Servicio',
      },
      subtitle: {
        en: 'Practical answers about forestry drum mulching, lot clearing, trail cutting, drainage & pond work, storm clean-up, and our 6-county Central Florida coverage.',
        es: 'Respuestas claras sobre triturado forestal con tambor, limpieza de lotes, apertura de senderos, drenaje y estanques, limpieza de tormentas y cobertura.',
      },
    },
    footer: {
      tagline: {
        en: 'Land clearing, underbrush & forestry drum mulching, trail cutting, drainage installation, dirt & pond work, Bobcat services, bush hogging, demolition & storm clean-up serving Central Florida.',
        es: 'Limpieza de terrenos, triturado forestal con tambor, apertura de senderos, drenaje y estanques, movimiento de tierra, Bobcat, demolición y limpieza tras tormentas en Florida Central.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        'Hi! I’m Allison with CenFlo Landworks. Ask me about forestry drum mulching, land clearing, trail cutting, drainage & pond work, or storm cleanup—or book your free walk-through!',
      welcomeEs:
        '¡Hola! Soy Allison de CenFlo Landworks. Pregúntame sobre triturado forestal, limpieza de terrenos, brechas, drenaje o tormentas—¡o agenda tu visita gratis!',
      extraInstructions:
        'CenFlo Landworks is a Central Florida land clearing and forestry mulching specialist led by Parker and John, operating from 35615 County Road 52, Dade City, FL 33525. Phone: (352) 424-0418. Email: cenflolandworks@gmail.com. Hours: Monday – Saturday, 7:00 AM – 5:00 PM (closed Sunday). Core 6-County Service Area: Pasco County (Dade City, Zephyrhills, Wesley Chapel, Land O’ Lakes), Hillsborough County (Tampa, Plant City), Hernando County (Brooksville, Spring Hill), Citrus County (Inverness, Crystal River), Sumter County (Bushnell, Wildwood), and Polk County (Lakeland, Bartow), plus storm response across Central/Southwest Florida (such as Englewood Hurricane Ian cleanup). Notable Projects: Southern Hills Plantation, Creative Contractors at Saint Leo University, Creative HQ, Hurricane Ian Oak Cleanup. Core Services: (1) Land Clearing & Lot Clearing, (2) Underbrush & Forestry Drum Mulching (Terex & FAE drum mulcher turning brush/palmetto into clean topsoil mulch while boosting property value), (3) Trail Cutting & Road Clearing (hunting trails, ATV paths, road widening), (4) Drainage Installation, Dirt Work & Pond Work, (5) Bobcat / Skid-Steer Services, Bush Hog Mowing & Light Demolition, (6) Storm Clean-Up & Fallen Oak/Tree Removal. Always provide free no-obligation estimates. Verified Profiles: Google Business (https://share.google/MKFvQW8Xkryi4aSin), Facebook (https://www.facebook.com/CenFloLandworks/), Instagram (https://www.instagram.com/cenflolandworks/). CRITICAL: Never mention or link to any legacy or external company website domain—only reference the verified Google Business, Facebook, and Instagram profiles.',
    },
  },
  services: [
    {
      id: 'land-clearing',
      number: '01',
      icon: 'layers',
      titleEn: 'Land Clearing & Lot Clearing',
      titleEs: 'Limpieza de Terrenos y Lotes',
      summaryEn:
        'Complete reclamation of overgrown residential parcels, acreage tracts, and commercial sites using excavators, root grapples, and tracked loaders—clearing brush and unwanted timber while preserving mature specimen oaks.',
      summaryEs:
        'Recuperación integral de lotes residenciales, fincas y terrenos comerciales con excavadoras y cargadores de oruga—despejando maleza y árboles indeseados mientras conservamos robles sanos.',
      highlightsEn: [
        'Selective clearing preserving prized oak canopies',
        'Overgrown residential, ranch & commercial lot prep',
        'Clean site finish ready for building or fencing',
      ],
      highlightsEs: [
        'Despeje selectivo conservando robles maduros',
        'Preparación de lotes residenciales, fincas y obras',
        'Acabado limpio listo para construir o cercar',
      ],
    },
    {
      id: 'forestry-mulching',
      number: '02',
      icon: 'trees',
      titleEn: 'Underbrush & Forestry Drum Mulching',
      titleEs: 'Triturado Forestal de Sotobosque con Tambor',
      summaryEn:
        'High-output FAE drum mulching on tracked Terex loaders that grinds thick palmetto, pepperbush, saplings, and underbrush directly into natural nutrient-rich mulch—boosting real estate value with no burn piles.',
      summaryEs:
        'Triturado de alto rendimiento con tambor forestal FAE sobre orugas que convierte palmitos, maleza densa y arbustos en cobertura orgánica nutritiva sin quemas ni acarreo.',
      highlightsEn: [
        'Restores clean park-like views & boosts property value',
        'Lowers wildfire risk & protects sandy Florida topsoil',
        'Zero burning permits or dump-truck haul fees',
      ],
      highlightsEs: [
        'Mejora el valor y la visibilidad de la propiedad',
        'Reduce riesgo de incendios y evita erosión del suelo',
        'Sin quemas ni costos de camiones de volteo',
      ],
    },
    {
      id: 'trail-road-clearing',
      number: '03',
      icon: 'wheat',
      titleEn: 'Trail Cutting & Road Clearing',
      titleEs: 'Apertura de Senderos y Caminos',
      summaryEn:
        'Precision trail cutting and corridor widening for hunting trails, pasture lanes, ATV tracks, farm roads, and perimeter access across wooded Central Florida acreage.',
      summaryEs:
        'Corte y apertura precisa de senderos de caza, brechas forestales, rutas para cuatrimotos, caminos rurales y ampliación de accesos en propiedades arboladas de Florida.',
      highlightsEn: [
        'Custom hunting trails, ATV paths & bridle trails',
        'Driveway & private road corridor widening',
        'Perimeter boundary lanes ready for inspection or fence',
      ],
      highlightsEs: [
        'Senderos para caza, fincas y acceso interno',
        'Ampliación de entradas y caminos privados',
        'Franjas perimetrales limpias para cercado o tránsito',
      ],
    },
    {
      id: 'drainage-dirt-pond',
      number: '04',
      icon: 'shovel',
      titleEn: 'Drainage, Dirt Work & Pond Work',
      titleEs: 'Drenaje, Movimiento de Tierra y Estanques',
      summaryEn:
        'Ditch clearing, stormwater drainage installation, laser-clean yard grading, fill dirt spreading, and pond bank shaping to eliminate standing water and prepare solid pads.',
      summaryEs:
        'Limpieza y apertura de zanjas pluviales, nivelación fina de patios, esparcido de tierra de relleno y conformación de estanques para eliminar encharcamientos.',
      highlightsEn: [
        'New drainage swales, ditch restoration & water control',
        'Finish grading for sod, barns, sheds & pads',
        'Pond bank clearing, shaping & site earthwork',
      ],
      highlightsEs: [
        'Zanjas pluviales, desagües y control de agua',
        'Nivelación final para grama, establos o losas',
        'Limpieza y perfilado de bordes en estanques',
      ],
    },
    {
      id: 'bobcat-bushhog-demo',
      number: '05',
      icon: 'truck',
      titleEn: 'Bobcat Services, Bush Hogging & Demo',
      titleEs: 'Bobcat, Chapoleo Pesado y Demolición',
      summaryEn:
        'Versatile tracked skid-steer earthwork, heavy-duty rotary bush hog mowing for tall pasture overgrowth, fence line cleanup, and light structural demolition with clean debris removal.',
      summaryEs:
        'Servicio ágil de minicargadora sobre orugas, chapoleo rotativo para potreros altos, limpieza de cercas y demolición ligera de estructuras con retiro ordenado.',
      highlightsEn: [
        'Heavy rotary bush hog mowing for fields & pastures',
        'Tracked skid-steer grading, loading & material spreading',
        'Safe teardown & removal of old sheds and outbuildings',
      ],
      highlightsEs: [
        'Corte rotativo pesado para potreros y lotes',
        'Minicargadora de orugas para carga y nivelado',
        'Demolición segura de cobertizos y estructuras viejas',
      ],
    },
    {
      id: 'storm-cleanup',
      number: '06',
      icon: 'cloud-lightning',
      titleEn: 'Storm Clean-Up & Fallen Tree Recovery',
      titleEs: 'Limpieza Post-Tormenta y Árboles Caídos',
      summaryEn:
        'Dependable post-hurricane and severe storm response—safely cutting and clearing massive fallen oaks, reopening blocked drives and manufactured home parks, and hauling off heavy timber debris.',
      summaryEs:
        'Respuesta confiable tras huracanes y tormentas severas—retiro seguro de robles enormes caídos, liberación de accesos bloqueados y limpieza completa de escombros.',
      highlightsEn: [
        'Proven hurricane response on massive downed oaks',
        'Rapid reopening of blocked driveways & roadways',
        'Courteous, careful cleanup near roofs & utilities',
      ],
      highlightsEs: [
        'Experiencia comprobada tras huracanes con robles grandes',
        'Despeje rápido de entradas y calles bloqueadas',
        'Trabajo cuidadoso cerca de viviendas y servicios',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'cenflo-drum-mulching-01',
      url: '/assets/cenflo/01.jpg',
      titleEn: 'High-Output Acreage Clearing — Terex + FAE Drum Mulcher',
      titleEs: 'Despeje de Gran Escala — Cargador Terex con Tambor FAE',
      locationEn: 'Dade City / Pasco County, FL',
      locationEs: 'Dade City / Pasco County, FL',
      captionEn:
        'Tracked Terex loader fitted with an FAE forestry drum mulcher opening wide Central Florida acreage into clean, level ground.',
      captionEs:
        'Cargador de orugas Terex con trituradora forestal FAE abriendo terrenos amplios en Florida Central con acabado limpio y uniforme.',
    },
    {
      id: 'cenflo-field-companion-02',
      url: '/assets/cenflo/02.jpg',
      titleEn: 'Select Acreage Mulching & Wildlife-Friendly Clearing',
      titleEs: 'Triturado Forestal Selectivo en Finca de Florida',
      locationEn: 'Central Florida Acreage',
      locationEs: 'Florida Central',
      captionEn:
        'Our Terex R350T + FAE forestry unit turning dense undergrowth into an open meadow where even a local hawk stopped by to inspect the job.',
      captionEs:
        'Nuestra unidad Terex R350T con tambor FAE transformando matorral denso en pradera limpia—¡hasta un halcón local inspeccionó la obra!',
    },
    {
      id: 'cenflo-treeline-edge-03',
      url: '/assets/cenflo/03.jpg',
      titleEn: 'Pasture Line & Timber Edge Reclamation',
      titleEs: 'Recuperación de Lindero entre Potrero y Arbolado',
      locationEn: 'Pasco / Hernando County, FL',
      locationEs: 'Pasco / Hernando County, FL',
      captionEn:
        'Encroaching tree line brush pushed back cleanly along open pasture so property owners regain every usable acre.',
      captionEs:
        'Retroceso limpio del matorral invasivo en bordes de potrero para recuperar toda la superficie útil de la propiedad.',
    },
    {
      id: 'cenflo-trail-cutting-04',
      url: '/assets/cenflo/04.jpg',
      titleEn: 'Freshly Cut Wooded Hunting & Access Trail',
      titleEs: 'Apertura de Sendero Forestal y Camino Interno',
      locationEn: 'Sumter / Citrus County, FL',
      locationEs: 'Sumter / Citrus County, FL',
      captionEn:
        'Wide, smooth forest corridor cut straight through dense timber—leaving a firm mulched surface ideal for trucks, tractors, and ATVs.',
      captionEs:
        'Corredor amplio y transitable abierto entre bosque cerrado con piso firme de mulch natural para camionetas, tractores y ATVs.',
    },
    {
      id: 'cenflo-perimeter-finish-05',
      url: '/assets/cenflo/05.jpg',
      titleEn: 'Crisp Yard Edge & Underbrush Mulching Finish',
      titleEs: 'Acabado Limpio en Linderos de Jardín y Palmeras',
      locationEn: 'Wesley Chapel / Pasco, FL',
      locationEs: 'Wesley Chapel / Pasco, FL',
      captionEn:
        'Overgrown scrub along the lawn edge ground into neat fine wood mulch right up to native palms and healthy perimeter trees.',
      captionEs:
        'Maleza espesa junto al césped convertida en mulch fino y ordenado respetando palmas y árboles sanos del lindero.',
    },
    {
      id: 'cenflo-oak-canopy-cutter-06',
      url: '/assets/cenflo/06.jpg',
      titleEn: 'Rotary Bush Hog Clearing Under Live Oak Canopy',
      titleEs: 'Corte Rotativo Bajo Dosel de Robles Maduros',
      locationEn: 'Brooksville / Hernando, FL',
      locationEs: 'Brooksville / Hernando, FL',
      captionEn:
        'Heavy-duty rotary brush cutter clearing low scrub beneath mature live oaks without disturbing root systems or shade trees.',
      captionEs:
        'Chapoleadora rotativa de uso pesado limpiando sotobosque bajo robles maduros sin dañar raíces ni copas de sombra.',
    },
    {
      id: 'cenflo-cab-brushcut-07',
      url: '/assets/cenflo/07.jpg',
      titleEn: 'Cab-View Heavy Brush Cutting Through Overgrowth',
      titleEs: 'Corte de Maleza Alta desde Cabina Blindada',
      locationEn: 'Polk County, FL',
      locationEs: 'Polk County, FL',
      captionEn:
        'Operator view cutting cleanly through waist-high dense brush and vines to open blocked acreage and utility paths.',
      captionEs:
        'Vista desde cabina abriendo paso directo entre maleza cerrada y enredaderas para despejar parcelas y líneas de acceso.',
    },
    {
      id: 'cenflo-root-grapple-08',
      url: '/assets/cenflo/08.jpg',
      titleEn: 'Root Grapple Clearing & Heavy Timber Stacking',
      titleEs: 'Despeje con Pinza Forestal y Manejo de Troncos',
      locationEn: 'Hillsborough County, FL',
      locationEs: 'Hillsborough County, FL',
      captionEn:
        'Precision root grapple work lifting downed limbs and heavy timber cleanly out of wooded corridors and residential lots.',
      captionEs:
        'Manejo preciso con pinza hidráulica retirando troncos caídos y ramas gruesas de caminos arbolados y lotes residenciales.',
    },
    {
      id: 'cenflo-fae-mulch-texture-09',
      url: '/assets/cenflo/09.jpg',
      titleEn: 'Fine FAE Drum Mulch Texture Closeup',
      titleEs: 'Acabado Fino de Mulch Orgánico con Tambor FAE',
      locationEn: 'Dade City, FL',
      locationEs: 'Dade City, FL',
      captionEn:
        'High-RPM carbide drum teeth pulverize woody brush into fine, moisture-retaining organic mulch that immediately enriches soil.',
      captionEs:
        'Cuchillas de carburo de alta revolución que trituran troncos y maleza en astilla fina orgánica para nutrir y proteger el suelo.',
    },
    {
      id: 'cenflo-wooded-tract-10',
      url: '/assets/cenflo/10.jpg',
      titleEn: 'Park-Like Forest Floor & Understory Clearing',
      titleEs: 'Suelo Limpio Tipo Parque en Bosque de Robles',
      locationEn: 'Pasco County, FL',
      locationEs: 'Pasco County, FL',
      captionEn:
        'Dense understory cleared cleanly beneath tall Central Florida oaks—opening clear sightlines for trails, homesites, and recreation.',
      captionEs:
        'Sotobosque despejado por completo bajo altos robles de Florida Central, abriendo visibilidad para senderos o vivienda.',
    },
    {
      id: 'cenflo-hurricane-oak-after-11',
      url: '/assets/cenflo/11.jpg',
      titleEn: 'Post-Hurricane Fallen Oak Removal & Yard Recovery',
      titleEs: 'Limpieza Completa Tras Huracán y Retiro de Roble Caído',
      locationEn: 'Englewood / Central FL Storm Response',
      locationEs: 'Respuesta Tras Huracán en Florida',
      captionEn:
        'Massive storm-uprooted oak safely cut, hauled away, and yard restored cleanly around neighboring homes with existing canopy saved.',
      captionEs:
        'Enorme roble derribado por huracán seccionado y retirado con seguridad junto a viviendas, dejando el jardín completamente recuperado.',
    },
    {
      id: 'cenflo-residential-grade-12',
      url: '/assets/cenflo/12.jpg',
      titleEn: 'Residential Yard Clearing, Root Rake & Finish Grading',
      titleEs: 'Limpieza Residencial, Desraíce y Nivelación de Patio',
      locationEn: 'Central Florida Homeowner',
      locationEs: 'Propiedad Residencial en Florida Central',
      captionEn:
        'Overgrown side-yard thicket stripped, root-raked, and graded flat right up to the residence—ready for sod, fence, or driveway.',
      captionEs:
        'Matorral denso junto a vivienda removido por completo, desraizado y nivelado parejo—listo para grama nueva, cerca o cochera.',
    },
  ],
  // 6 verified client reviews from CenFlo Landworks (NO dates per user request)
  reviews: [
    {
      id: 'rev-peggy-leslie',
      author: 'Peggy Leslie',
      locationEn: 'Englewood, FL',
      locationEs: 'Englewood, FL',
      serviceEn: 'Hurricane Oak Cleanup',
      serviceEs: 'Limpieza Post-Huracán',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Parker and John from CenFlo spent several days in our manufactured home park in Englewood, FL assisting us after the hurricane. They cleared some of our massive oak trees and were so friendly and pleasant to deal with. Very professional and a fantastic job!!',
      textEs:
        'Parker y John de CenFlo pasaron varios días en nuestro parque de casas prefabricadas en Englewood, FL ayudándonos después del huracán. Despejaron varios de nuestros enormes robles y fueron sumamente amables y agradables en el trato. ¡Muy profesionales y un trabajo fantástico!',
    },
    {
      id: 'rev-jacquelyn-brianne',
      author: 'Jacquelyn Brianne',
      locationEn: 'Central Florida',
      locationEs: 'Florida Central',
      serviceEn: 'Land Clearing',
      serviceEs: 'Limpieza de Terrenos',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'The crew at CenFlo Landworks provided quality work in a timely manner. They are competitive & provide great insight on the job. Parker is professional in demonstrating integrity & experience.',
      textEs:
        'El equipo de CenFlo Landworks realizó un trabajo de excelente calidad en tiempo y forma. Son competitivos y aportan muy buenas recomendaciones en obra. Parker es profesional y demuestra integridad y experiencia.',
    },
    {
      id: 'rev-hermans-landscaping',
      author: 'Herman’s Landscaping',
      locationEn: 'Central Florida',
      locationEs: 'Florida Central',
      serviceEn: 'Partner Landworks',
      serviceEs: 'Alianza de Terrenos',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'We love teaming up with CenFlo Landworks to get the job done. They are fast, reliable, and do an excellent job. We could not recommend them more!',
      textEs:
        'Nos encanta hacer equipo con CenFlo Landworks para sacar adelante los proyectos. Son rápidos, confiables y hacen un trabajo excelente. ¡No podríamos recomendarlos más!',
    },
    {
      id: 'rev-steve-pitts',
      author: 'Steve Pitts',
      locationEn: 'Central Florida',
      locationEs: 'Florida Central',
      serviceEn: 'Clearing & Mulching',
      serviceEs: 'Despeje y Triturado',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Parker at CenFlo Landworks cleared my property and did an outstanding job! He was courteous and very professional. I will call CenFlo for any future clearing/mulching I need.',
      textEs:
        '¡Parker de CenFlo Landworks limpió mi propiedad e hizo un trabajo sobresaliente! Fue cortés y muy profesional. Llamaré a CenFlo para cualquier futuro trabajo de despeje o triturado que necesite.',
    },
    {
      id: 'rev-lynn-haught',
      author: 'Lynn Haught',
      locationEn: 'Central Florida',
      locationEs: 'Florida Central',
      serviceEn: 'Tree & Land Work',
      serviceEs: 'Trabajo de Árboles y Terreno',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Parker is very professional and pays attention to detail. I am very pleased with the work this company does. Highly recommend CenFlo Landworks for any tree work you need done!!',
      textEs:
        'Parker es muy profesional y presta mucha atención al detalle. Estoy muy satisfecha con el trabajo que realiza esta empresa. ¡Recomiendo ampliamente a CenFlo Landworks para cualquier trabajo de árboles que necesiten!',
    },
    {
      id: 'rev-melody-knowlton',
      author: 'Melody Knowlton',
      locationEn: 'Central Florida',
      locationEs: 'Florida Central',
      serviceEn: 'Hurricane Storm Cleanup',
      serviceEs: 'Limpieza Post-Huracán',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Parker did a great job cleaning up for us after a hurricane. He pays great attention to details. He’s the nicest person that you will ever meet. We were extremely happy with his services. We will definitely be using him in the future.',
      textEs:
        'Parker hizo un gran trabajo limpiando nuestra propiedad después de un huracán. Cuida muchísimo cada detalle y es la persona más amable que puedan conocer. Quedamos sumamente felices con sus servicios y sin duda volveremos a contratarlo en el futuro.',
    },
  ],
  faqs: [
    {
      id: 'faq-1',
      questionEn: 'Why choose forestry drum mulching for Central Florida land clearing?',
      questionEs: '¿Por qué elegir triturado forestal con tambor para limpiar terrenos en Florida Central?',
      answerEn:
        'Our FAE drum mulcher grinds dense palmetto, pepperbush, saplings, and heavy underbrush down into fine organic mulch in a single pass. That improves property appearance and value immediately, retains soil moisture, preserves mature live oaks, and avoids messy burn piles or hauling fees.',
      answerEs:
        'Nuestro tambor forestal FAE tritura palmito, maleza densa y arbustos en astilla orgánica fina en una sola pasada. Esto mejora el valor del terreno al instante, conserva la humedad del suelo, protege robles sanos y evita quemas o costosos camiones de volteo.',
    },
    {
      id: 'faq-2',
      questionEn: 'Which Central Florida counties and cities do you serve?',
      questionEs: '¿Qué condados y ciudades de Florida Central atienden?',
      answerEn:
        'Based at 35615 County Road 52 in Dade City, FL 33525, CenFlo Landworks regularly serves Pasco, Hillsborough, Hernando, Citrus, Sumter, and Polk Counties—including Dade City, Zephyrhills, Wesley Chapel, Brooksville, Spring Hill, Inverness, Bushnell, Lakeland, and Tampa.',
      answerEs:
        'Con base en 35615 County Road 52, Dade City, FL 33525, CenFlo Landworks atiende regularmente los condados de Pasco, Hillsborough, Hernando, Citrus, Sumter y Polk—incluyendo Dade City, Zephyrhills, Wesley Chapel, Brooksville, Spring Hill, Inverness, Bushnell, Lakeland y Tampa.',
    },
    {
      id: 'faq-3',
      questionEn: 'Do you handle trail cutting, drainage ditches, dirt work, and pond work?',
      questionEs: '¿Realizan apertura de senderos, zanjas de drenaje, tierra y estanques?',
      answerEn:
        'Yes. Beyond forestry mulching and lot clearing, we cut custom hunting and ATV trails, widen private roads, dig and clean drainage ditches, spread fill dirt, perform laser-clean yard grading, and shape or clear pond banks.',
      answerEs:
        'Sí. Además de triturado forestal y limpieza de lotes, abrimos senderos y brechas, ampliamos caminos privados, excavamos y limpiamos zanjas pluviales, nivelamos tierra y acondicionamos bordes de estanques.',
    },
    {
      id: 'faq-4',
      questionEn: 'Can CenFlo Landworks respond after hurricanes for fallen oaks and storm debris?',
      questionEs: '¿Atienden emergencias tras huracanes para retirar robles caídos y escombros?',
      answerEn:
        'Yes! Parker, John, and our crew have handled major post-hurricane cleanup—safely cutting and removing massive uprooted oaks near homes and manufactured home parks, clearing blocked drives, and restoring safe property access.',
      answerEs:
        '¡Sí! Parker, John y nuestro equipo cuentan con amplia experiencia en limpieza post-huracán—cortando y retirando robles enormes caídos junto a viviendas y parques residenciales, liberando entradas y restaurando el acceso seguro.',
    },
    {
      id: 'faq-5',
      questionEn: 'How do I get a free estimate or schedule a site walk-through?',
      questionEs: '¿Cómo solicito un estimado gratis o agendo una visita?',
      answerEn:
        'We work Monday through Saturday from 7:00 AM to 5:00 PM. Call (352) 424-0418, email cenflolandworks@gmail.com, chat with Allison our virtual assistant, or pick an open walk-through slot directly on our live booking calendar.',
      answerEs:
        'Atendemos de lunes a sábado de 7:00 AM a 5:00 PM. Llámanos al (352) 424-0418, escribe a cenflolandworks@gmail.com, conversa con Allison nuestra asistente virtual o reserva una visita gratuita en nuestro calendario.',
    },
    {
      id: 'faq-6',
      questionEn: 'Do you do both residential yard clearing and larger commercial or plantation jobs?',
      questionEs: '¿Atienden tanto patios residenciales como proyectos comerciales o fincas grandes?',
      answerEn:
        'Yes. From compact 1/4-acre residential yards to multi-acre homesteads and commercial projects like Saint Leo University and Southern Hills Plantation, we bring the right excavator, skid-steer, bush hog, or drum mulcher for clean, fast execution.',
      answerEs:
        'Sí. Desde lotes residenciales de 1/4 de acre hasta fincas de varias hectáreas y obras comerciales como Saint Leo University y Southern Hills Plantation, llevamos el equipo exacto para trabajar rápido y con excelente detalle.',
    },
  ],
};

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Math.min(500, Math.max(0.05, Number(rawAcres) || 1));

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    if (!lot.isFivePlus && lot.pricingMode === 'fixed' && density.fixedRates[lot.id]) {
      anchors.push({
        acres: lot.acres,
        range: density.fixedRates[lot.id],
      });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  if (anchors.length === 0) {
    const min = Math.max(
      pricing.minimumMobilizationFee,
      Math.round((safeAcres * density.perAcreRange[0]) / 25) * 25
    );
    const max = Math.max(min, Math.round((safeAcres * density.perAcreRange[1]) / 25) * 25);
    return [min, max];
  }

  for (const anchor of anchors) {
    if (Math.abs(safeAcres - anchor.acres) < 0.001) {
      return [anchor.range[0], anchor.range[1]];
    }
  }

  if (safeAcres < anchors[0].acres) {
    const ratio = safeAcres / anchors[0].acres;
    const min = Math.max(
      pricing.minimumMobilizationFee,
      Math.round((anchors[0].range[0] * ratio) / 25) * 25
    );
    const max = Math.max(
      min,
      Math.round((anchors[0].range[1] * ratio) / 25) * 25
    );
    return [min, max];
  }

  const lastAnchor = anchors[anchors.length - 1];
  if (safeAcres <= lastAnchor.acres) {
    for (let i = 0; i < anchors.length - 1; i++) {
      const low = anchors[i];
      const high = anchors[i + 1];
      if (safeAcres >= low.acres && safeAcres <= high.acres) {
        const t = (safeAcres - low.acres) / Math.max(0.001, high.acres - low.acres);
        const min = Math.round((low.range[0] + t * (high.range[0] - low.range[0])) / 25) * 25;
        const max = Math.round((low.range[1] + t * (high.range[1] - low.range[1])) / 25) * 25;
        return [Math.max(pricing.minimumMobilizationFee, min), Math.max(min, max)];
      }
    }
  }

  const extraAcres = safeAcres - lastAnchor.acres;
  const minRaw = lastAnchor.range[0] + extraAcres * density.perAcreRange[0];
  const maxRaw = lastAnchor.range[1] + extraAcres * density.perAcreRange[1];
  const minRounded = Math.max(
    pricing.minimumMobilizationFee,
    Math.round(minRaw / 25) * 25
  );
  const maxRounded = Math.max(minRounded, Math.round(maxRaw / 25) * 25);
  return [minRounded, maxRounded];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  addonIds: string[]
): DynamicLotEstimateResult {
  const safeAcres = Math.min(500, Math.max(0.05, Number(rawAcres) || 1));
  const density =
    pricing.densities.find((d) => d.id === densityId) ?? pricing.densities[0];

  const [baseMin, baseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const hasBulkDiscount = safeAcres >= 5 - 0.001;

  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = addonIds.reduce((sum, id) => {
    const found = pricing.addons.find((item) => item.id === id);
    return sum + (found?.price ?? 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: hasBulkDiscount,
    isPerAcreRate: safeAcres >= 5 - 0.001,
    perAcreRange: density.perAcreRange,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  addonIds: string[]
): DynamicLotEstimateResult {
  const matchedLot = pricing.lotSizes.find((l) => l.id === lotSizeId);
  return calculateCustomAcreageEstimate(
    pricing,
    matchedLot?.acres ?? 1,
    densityId,
    addonIds
  );
}

export function createStarterTemplateCms(): SiteCmsData {
  const base = structuredClone(defaultSiteCms);
  base.updatedAt = new Date().toISOString();
  base.business.businessName = 'Your Land & Clearing Co.';
  base.business.shortName = 'Your Land Co.';
  base.business.brandMonogram = 'YLC';
  base.business.ownerName = 'Owner Name';
  base.business.assistantName = 'Allison';
  base.business.cityState = 'Your City, FL';
  base.business.serviceArea = 'Your County & Surrounding Florida';
  base.business.serviceCities = ['Your City', 'Nearby Town', 'County Area'];
  base.business.phone = '(555) 000-0000';
  base.business.phoneHref = 'tel:+15550000000';
  base.business.email = '';
  base.business.logoUrl = '';
  base.business.heroImageUrl = '';
  base.business.assistantAvatarUrl = '';
  return base;
}
