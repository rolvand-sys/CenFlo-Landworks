export type Language = 'en' | 'es';

export interface ScopeChip {
  label: string;
  line: string;
}

export interface StandardTermItem {
  title: string;
  body: string;
}

export interface TranslationSchema {
  nav: {
    estimator: string;
    schedule: string;
    services: string;
    ourWork: string;
    reviews: string;
    faq: string;
    callNow: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    googleReviewsSuffix: string;
    serviceFocusLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    locationLabel: string;
    locationPlaceholder: string;
    acreageLabel: string;
    acreageOptions: string[];
    submitButton: string;
    validationError: string;
    successTitle: string;
    successMessage: string;
    successReset: string;
  };
  estimator: {
    step1Title: string;
    customAcreageLabel: string;
    customAcreagePlaceholder: string;
    customAcreageHint: string;
    quickPresetsLabel: string;
    acresUnitSingular: string;
    acresUnitPlural: string;
    step2Title: string;
    step3Title: string;
    step3Optional: string;
    outputTitle: string;
    baseClearingLabel: string;
    addonsRowLabel: string;
    perAcreSuffix: string;
    estimateNoteTitle: string;
    estimateNoteBody: string;
    estimateNoteAssistantCta: string;
    estimateNoteCalendarCta: string;
    mobileAddonsShort: string;
    mobileJumpToSummary: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    addressLabel: string;
    addressPlaceholder: string;
    timelineLabel: string;
    timelineOptions: string[];
    lockSubmitButton: string;
    validationError: string;
    confirmedTitle: string;
    confirmedSubtitle: string;
    summaryAcreage: string;
    summaryDensity: string;
    summaryAddons: string;
    noAddonsSelected: string;
    summaryEstimate: string;
    summaryContact: string;
    summaryTimeline: string;
    adjustEstimateAction: string;
  };
  gallery: {
    zoomLabel: string;
    fallbackLabel: string;
    closeLightbox: string;
    prevPhoto: string;
    nextPhoto: string;
  };
  reviews: {
    googleBadge: string;
  };
  footer: {
    contactTitle: string;
    hoursTitle: string;
    serviceAreaTitle: string;
    navigationTitle: string;
    ownerAgendaButton: string;
    contractorToolButton: string;
  };
  contractorTool: {
    pinModalTitle: string;
    pinModalSubtitle: string;
    closePinModal: string;
    pinLabel: string;
    pinError: string;
    unlockButton: string;
    generatorTitle: string;
    fieldQuoteLabel: string;
    downloadPdfButton: string;
    lockButton: string;
    closeGenerator: string;
    tabEdit: string;
    tabPreview: string;
    clientNameLabel: string;
    clientNamePlaceholder: string;
    clientNameFallback: string;
    clientContactLabel: string;
    clientContactPlaceholder: string;
    clientContactFallback: string;
    propertyAddressLabel: string;
    propertyAddressPlaceholder: string;
    propertyAddressFallback: string;
    parcelLocationLabel: string;
    acreageLabel: string;
    acreagePlaceholder: string;
    estimatedAreaPrefix: string;
    tbdLabel: string;
    validForLabel: string;
    validForPlaceholder: string;
    validForPrefix: string;
    validPrefix: string;
    scopeLabel: string;
    tapChipsHint: string;
    scopeChips: ScopeChip[];
    scopePlaceholder: string;
    scopeFallback: string;
    detailedScopeHeading: string;
    totalPriceLabel: string;
    depositPercentLabel: string;
    depositDueLabel: string;
    balanceDueLabel: string;
    termsIncludedNote: string;
    serviceAreaPrefix: string;
    proposalHeading: string;
    quoteNumberPrefix: string;
    issuedLabel: string;
    preparedForLabel: string;
    quoteSummaryHeading: string;
    totalQuotedPriceLabel: string;
    depositDuePrefix: string;
    balanceUponCompletionLabel: string;
    standardTermsHeading: string;
    standardTerms: StandardTermItem[];
    clientSignatureLabel: string;
    dateLabel: string;
    preparedByPrefix: string;
    licensedContractorNote: string;
    authorizedContractorLabel: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  en: {
    nav: {
      estimator: 'Estimator',
      schedule: 'Free Quote',
      services: 'Services',
      ourWork: 'Projects',
      reviews: 'Reviews',
      faq: 'FAQ',
      callNow: 'Call',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      googleReviewsSuffix: 'Google Reviews · Dade City & Central FL',
      serviceFocusLabel: 'Requested Local Service',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. Jordan Miller',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '(352) 555-0199',
      locationLabel: 'Florida Property City or Address',
      locationPlaceholder: 'e.g. Dade City, Wesley Chapel, Zephyrhills, Brooksville, Tampa',
      acreageLabel: 'Local Land Service Needed',
      acreageOptions: [
        'Land Clearing & Lot Clearing — Dade City / Pasco',
        'Forestry Drum Mulching — Wesley Chapel / Zephyrhills',
        'Trail & Road Clearing — Brooksville / Hernando',
        'Drainage, Dirt & Pond Work — Tampa / Hillsborough',
        'Bush Hogging, Bobcat & Storm Clean-Up — Lakeland / Polk',
      ],
      submitButton: 'Request Free Dade City & Central FL Estimate',
      validationError: 'Please enter your name, a valid phone number, and property city or address.',
      successTitle: 'Dade City & Central FL Land Clearing Request Received',
      successMessage:
        'Thank you! Parker and the CenFlo Landworks crew will reach out promptly about your Central Florida property — or call us directly in Dade City at (352) 424-0418.',
      successReset: 'Submit another property',
    },
    estimator: {
      step1Title: '1. Select Your Property or Acreage',
      customAcreageLabel: 'Lot Size in Acres (decimals supported, e.g. 0.50)',
      customAcreagePlaceholder: 'e.g. 0.50',
      customAcreageHint: 'Enter any size from 0.25 to 100+ acres, or tap a quick preset below.',
      quickPresetsLabel: 'Quick presets',
      acresUnitSingular: 'Acre',
      acresUnitPlural: 'Acres',
      step2Title: '2. Select Vegetation Density & Scope',
      step3Title: '3. Optional Drainage, Trails & Clearing Add-Ons',
      step3Optional: 'Optional',
      outputTitle: 'Estimated Project Investment',
      baseClearingLabel: 'Drum Mulching & Land Clearing',
      addonsRowLabel: 'Selected Add-Ons',
      perAcreSuffix: '/ acre',
      estimateNoteTitle: 'Important Clarifying Note',
      estimateNoteBody:
        'These figures are preliminary estimated prices only. Estimates are always free—a quick on-site walk-through lets us check brush thickness, oak preservation, drainage slope, and gate access. Book directly with Allison, our virtual assistant, or on the Mon–Sat calendar below.',
      estimateNoteAssistantCta: 'Book with Allison (Virtual Assistant)',
      estimateNoteCalendarCta: 'Go to Booking Calendar',
      mobileAddonsShort: 'add-ons',
      mobileJumpToSummary: 'View Summary',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Jordan Miller',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '(352) 555-0142',
      addressLabel: 'Property Address / City',
      addressPlaceholder: 'Dade City / Zephyrhills / Wesley Chapel / Brooksville / Lakeland',
      timelineLabel: 'Preferred Timeline',
      timelineOptions: [
        'As soon as possible (This week)',
        'Within 2 – 4 weeks',
        'Planning / Future project (1–3 months)',
      ],
      lockSubmitButton: 'Lock In Estimate & Request Free Quote',
      validationError: 'Please enter your name, a valid 7+ digit phone number, and property address.',
      confirmedTitle: 'Estimate Locked & Logged',
      confirmedSubtitle:
        'CenFlo Landworks will review your property specs and follow up to coordinate your free on-site consultation.',
      summaryAcreage: 'Property Size',
      summaryDensity: 'Scope',
      summaryAddons: 'Add-Ons',
      noAddonsSelected: 'None selected',
      summaryEstimate: 'Estimated Range',
      summaryContact: 'Contact Details',
      summaryTimeline: 'Timeline',
      adjustEstimateAction: 'Adjust Estimate Parameters',
    },
    gallery: {
      zoomLabel: 'Enlarge project photo',
      fallbackLabel: 'CenFlo Landworks',
      closeLightbox: 'Close photo viewer',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
    },
    reviews: {
      googleBadge: 'Verified Review',
    },
    footer: {
      contactTitle: 'Contact & Base',
      hoursTitle: 'Service Hours',
      serviceAreaTitle: 'Service Area',
      navigationTitle: 'Quick Links',
      ownerAgendaButton: 'Owner Agenda',
      contractorToolButton: 'Field Quote PDF',
    },
    contractorTool: {
      pinModalTitle: 'Contractor Field Quote Access',
      pinModalSubtitle: 'Enter your 4-digit PIN to create or print a client proposal PDF.',
      closePinModal: 'Close PIN dialog',
      pinLabel: 'Contractor PIN',
      pinError: 'Invalid contractor PIN. Please verify and try again.',
      unlockButton: 'Unlock Field Quote Tool',
      generatorTitle: 'Field Quote & Proposal Builder',
      fieldQuoteLabel: 'Field Quote',
      downloadPdfButton: 'Print / Save PDF',
      lockButton: 'Lock Tool',
      closeGenerator: 'Close quote builder',
      tabEdit: 'Edit Details',
      tabPreview: 'Proposal Preview',
      clientNameLabel: 'Client Name',
      clientNamePlaceholder: 'e.g. Jordan Miller',
      clientNameFallback: 'Property Owner',
      clientContactLabel: 'Client Phone / Email',
      clientContactPlaceholder: '(352) 555-0188',
      clientContactFallback: 'Phone / Email on file',
      propertyAddressLabel: 'Property Address / City',
      propertyAddressPlaceholder: 'Dade City / Wesley Chapel / Brooksville / Lakeland, FL',
      propertyAddressFallback: 'Property location TBD',
      parcelLocationLabel: 'Project Site',
      acreageLabel: 'Lot / Scope Summary',
      acreagePlaceholder: 'e.g. 1.25 Acres · Drum Mulching & Land Clearing',
      estimatedAreaPrefix: 'Project Scope',
      tbdLabel: 'TBD',
      validForLabel: 'Quote Valid For',
      validForPlaceholder: '14 Days',
      validForPrefix: 'Valid for',
      validPrefix: 'Valid',
      scopeLabel: 'Scope of Work',
      tapChipsHint: 'Tap chips to insert',
      scopeChips: [
        {
          label: 'Drum Mulching',
          line: '• Underbrush and forestry drum mulching turning palmetto and saplings into an even mulch layer.',
        },
        {
          label: 'Land Clearing',
          line: '• Selective land & lot clearing removing unwanted growth while keeping flagged mature oaks.',
        },
        {
          label: 'Trails & Roads',
          line: '• Precision trail cutting, pasture corridor widening, and private road clearing.',
        },
        {
          label: 'Drainage & Dirt Work',
          line: '• Stormwater ditching, drainage installation, yard leveling, fill dirt work, and pond bank shaping.',
        },
        {
          label: 'Bush Hog & Storm',
          line: '• Heavy rotary bush hog mowing, Bobcat demolition cleanup, or post-storm oak & debris removal.',
        },
      ],
      scopePlaceholder:
        'Describe land clearing, drum mulching, trail cutting, drainage/pond work, bush hogging, demolition, or storm clean-up...',
      scopeFallback:
        'Land clearing, underbrush drum mulching, and site work per free on-site consultation.',
      detailedScopeHeading: 'Detailed Scope of Work',
      totalPriceLabel: 'Total Quoted Price ($)',
      depositPercentLabel: 'Deposit (%)',
      depositDueLabel: 'Deposit Due',
      balanceDueLabel: 'Balance Upon Completion',
      termsIncludedNote:
        'Standard Central Florida land clearing and site-work terms included automatically.',
      serviceAreaPrefix: 'Service Area',
      proposalHeading: 'Written Estimate & Proposal',
      quoteNumberPrefix: 'Quote #',
      issuedLabel: 'Issued',
      preparedForLabel: 'Prepared For',
      quoteSummaryHeading: 'Investment Summary',
      totalQuotedPriceLabel: 'Total Quoted Investment',
      depositDuePrefix: 'Deposit Due to Schedule',
      balanceUponCompletionLabel: 'Balance Due Upon Completion',
      standardTermsHeading: 'Standard Land Management Terms',
      standardTerms: [
        {
          title: 'Utilities & Underground Hazards:',
          body: 'Client will mark or disclose private irrigation lines, septic tanks, drainfields, wells, low-voltage wiring, hidden concrete, or fencing prior to mobilization.',
        },
        {
          title: 'Mulching, Drainage & Haul Scope:',
          body: 'Drum mulching, root raking, dirt work, drainage ditching, or timber haul-off apply strictly where itemized in the scope above.',
        },
        {
          title: 'Permits & Property Access:',
          body: 'Client confirms property boundaries, clear equipment gate access, and any applicable municipal, county, or HOA approvals.',
        },
        {
          title: 'Weather & Payment Terms:',
          body: 'Scheduling may adjust for heavy rain or high wind to protect crew safety and ground conditions. Final balance is due upon completion.',
        },
      ],
      clientSignatureLabel: 'Client Signature',
      dateLabel: 'Date',
      preparedByPrefix: 'Prepared by',
      licensedContractorNote:
        'CenFlo Landworks · 35615 County Road 52, Dade City, FL 33525 · (352) 424-0418',
      authorizedContractorLabel: 'CenFlo Landworks · Parker & Crew',
    },
  },
  es: {
    nav: {
      estimator: 'Cotizador',
      schedule: 'Cita Gratis',
      services: 'Servicios',
      ourWork: 'Proyectos',
      reviews: 'Reseñas',
      faq: 'Preguntas',
      callNow: 'Llamar',
      openMenu: 'Abrir menú de navegación',
      closeMenu: 'Cerrar menú de navegación',
    },
    hero: {
      googleReviewsSuffix: 'Reseñas Google · Dade City y Florida Central',
      serviceFocusLabel: 'Servicio Local Solicitado',
      nameLabel: 'Tu Nombre',
      namePlaceholder: 'Ej. Alejandro Torres',
      phoneLabel: 'Número de Teléfono',
      phonePlaceholder: '(352) 555-0199',
      locationLabel: 'Ciudad o Dirección del Terreno en Florida',
      locationPlaceholder: 'Ej. Dade City, Wesley Chapel, Zephyrhills, Brooksville, Tampa',
      acreageLabel: 'Servicio Local Requerido',
      acreageOptions: [
        'Limpieza de Terrenos y Lotes — Dade City / Pasco',
        'Triturado Forestal con Tambor — Wesley Chapel / Zephyrhills',
        'Senderos y Caminos — Brooksville / Hernando',
        'Drenaje, Tierra y Estanques — Tampa / Hillsborough',
        'Bobcat, Chapoleo y Tormentas — Lakeland / Polk',
      ],
      submitButton: 'Solicitar Estimado Gratis en Florida Central',
      validationError: 'Por favor ingresa tu nombre, un teléfono válido y la ciudad o dirección de la propiedad.',
      successTitle: 'Solicitud de Limpieza de Terrenos en Dade City Recibida',
      successMessage:
        '¡Gracias! Parker y el equipo de CenFlo Landworks te contactarán pronto sobre tu propiedad en Florida Central — o llámanos en Dade City al (352) 424-0418.',
      successReset: 'Enviar otra propiedad',
    },
    estimator: {
      step1Title: '1. Selecciona el Tamaño de Tu Terreno',
      customAcreageLabel: 'Tamaño en acres (admite decimales, ej. 0.50)',
      customAcreagePlaceholder: 'Ej. 0.50',
      customAcreageHint: 'Escribe cualquier medida desde 0.25 hasta 100+ acres, o toca un tamaño rápido abajo.',
      quickPresetsLabel: 'Tamaños rápidos',
      acresUnitSingular: 'Acre',
      acresUnitPlural: 'Acres',
      step2Title: '2. Densidad Vegetal y Alcance',
      step3Title: '3. Adicionales de Drenaje, Caminos y Despeje',
      step3Optional: 'Opcional',
      outputTitle: 'Inversión Estimada del Proyecto',
      baseClearingLabel: 'Triturado Forestal y Limpieza',
      addonsRowLabel: 'Adicionales Seleccionados',
      perAcreSuffix: '/ acre',
      estimateNoteTitle: 'Nota Aclaratoria',
      estimateNoteBody:
        'Estos valores son únicamente precios estimados. Los estimados siempre son gratis: realizamos una visita rápida para revisar grosor de maleza, robles a conservar, pendiente pluvial y acceso. Puedes agendarla con Allison, nuestra asistente virtual, o en el calendario de lunes a sábado abajo.',
      estimateNoteAssistantCta: 'Reservar con Allison (Asistente Virtual)',
      estimateNoteCalendarCta: 'Ir al Calendario de Reservas',
      mobileAddonsShort: 'extras',
      mobileJumpToSummary: 'Ver Resumen',
      nameLabel: 'Nombre Completo',
      namePlaceholder: 'Ej. Alejandro Torres',
      phoneLabel: 'Número de Teléfono',
      phonePlaceholder: '(352) 555-0142',
      addressLabel: 'Dirección o Ciudad',
      addressPlaceholder: 'Dade City / Zephyrhills / Wesley Chapel / Brooksville / Lakeland',
      timelineLabel: 'Fecha Deseada',
      timelineOptions: [
        'Lo antes posible (Esta semana)',
        'En 2 – 4 semanas',
        'Planeación / Proyecto futuro (1–3 meses)',
      ],
      lockSubmitButton: 'Fijar Estimado y Solicitar Cita Gratis',
      validationError: 'Ingresa tu nombre, teléfono válido de 7+ dígitos y dirección de la propiedad.',
      confirmedTitle: 'Estimado Registrado',
      confirmedSubtitle:
        'CenFlo Landworks revisará los detalles de tu terreno y te contactará para coordinar tu consulta gratuita.',
      summaryAcreage: 'Superficie',
      summaryDensity: 'Alcance',
      summaryAddons: 'Adicionales',
      noAddonsSelected: 'Ninguno seleccionado',
      summaryEstimate: 'Rango Estimado',
      summaryContact: 'Datos de Contacto',
      summaryTimeline: 'Plazo',
      adjustEstimateAction: 'Ajustar Parámetros del Estimado',
    },
    gallery: {
      zoomLabel: 'Ampliar foto del proyecto',
      fallbackLabel: 'CenFlo Landworks',
      closeLightbox: 'Cerrar visor de fotos',
      prevPhoto: 'Foto anterior',
      nextPhoto: 'Foto siguiente',
    },
    reviews: {
      googleBadge: 'Reseña Verificada',
    },
    footer: {
      contactTitle: 'Contacto y Base',
      hoursTitle: 'Horario de Atención',
      serviceAreaTitle: 'Área de Servicio',
      navigationTitle: 'Navegación',
      ownerAgendaButton: 'Agenda Dueño',
      contractorToolButton: 'PDF Cotización',
    },
    contractorTool: {
      pinModalTitle: 'Acceso para Cotización en Campo',
      pinModalSubtitle: 'Ingresa tu PIN de 4 dígitos para generar e imprimir una propuesta en PDF.',
      closePinModal: 'Cerrar ventana de PIN',
      pinLabel: 'PIN de Contratista',
      pinError: 'PIN incorrecto. Verifica e intenta de nuevo.',
      unlockButton: 'Desbloquear Generador PDF',
      generatorTitle: 'Generador de Propuesta en Campo',
      fieldQuoteLabel: 'Cotización',
      downloadPdfButton: 'Imprimir / Guardar PDF',
      lockButton: 'Bloquear',
      closeGenerator: 'Cerrar generador',
      tabEdit: 'Editar Datos',
      tabPreview: 'Vista Previa PDF',
      clientNameLabel: 'Nombre del Cliente',
      clientNamePlaceholder: 'Ej. Alejandro Torres',
      clientNameFallback: 'Propietario',
      clientContactLabel: 'Teléfono / Correo del Cliente',
      clientContactPlaceholder: '(352) 555-0188',
      clientContactFallback: 'Contacto en archivo',
      propertyAddressLabel: 'Dirección / Ciudad',
      propertyAddressPlaceholder: 'Dade City / Wesley Chapel / Brooksville / Lakeland, FL',
      propertyAddressFallback: 'Ubicación por confirmar',
      parcelLocationLabel: 'Sitio del Proyecto',
      acreageLabel: 'Área / Alcance',
      acreagePlaceholder: 'Ej. 1.25 Acres · Triturado Forestal y Drenaje',
      estimatedAreaPrefix: 'Alcance del Proyecto',
      tbdLabel: 'Por definir',
      validForLabel: 'Validez de Cotización',
      validForPlaceholder: '14 Días',
      validForPrefix: 'Válida por',
      validPrefix: 'Válida',
      scopeLabel: 'Alcance del Trabajo',
      tapChipsHint: 'Toca para agregar',
      scopeChips: [
        {
          label: 'Triturado Forestal',
          line: '• Triturado de sotobosque con tambor dejando capa uniforme de mulch orgánico.',
        },
        {
          label: 'Limpieza de Lotes',
          line: '• Despeje selectivo de terreno conservando robles y árboles señalados.',
        },
        {
          label: 'Senderos y Caminos',
          line: '• Apertura de brechas, senderos de finca y limpieza de caminos internos.',
        },
        {
          label: 'Drenaje y Estanques',
          line: '• Apertura de zanjas, nivelación de tierra y acondicionamiento de estanques.',
        },
        {
          label: 'Chapoleo y Tormentas',
          line: '• Chapoleo rotativo pesado, demolición ligera o retiro de árboles tras tormentas.',
        },
      ],
      scopePlaceholder:
        'Describe limpieza de lote, triturado forestal, brechas, drenaje/estanques, chapoleo, demolición o limpieza tras tormentas...',
      scopeFallback:
        'Limpieza de terrenos, triturado forestal y movimiento de tierra según evaluación gratuita en sitio.',
      detailedScopeHeading: 'Alcance Detallado del Trabajo',
      totalPriceLabel: 'Precio Total Cotizado ($)',
      depositPercentLabel: 'Anticipo (%)',
      depositDueLabel: 'Anticipo Requerido',
      balanceDueLabel: 'Saldo al Finalizar',
      termsIncludedNote:
        'Incluye términos estándar de manejo de terrenos y limpieza en Florida Central.',
      serviceAreaPrefix: 'Área de Servicio',
      proposalHeading: 'Estimado y Propuesta Escrita',
      quoteNumberPrefix: 'Cotización #',
      issuedLabel: 'Emitida',
      preparedForLabel: 'Preparado Para',
      quoteSummaryHeading: 'Resumen de Inversión',
      totalQuotedPriceLabel: 'Inversión Total Cotizada',
      depositDuePrefix: 'Anticipo para Agendar',
      balanceUponCompletionLabel: 'Saldo al Completar el Trabajo',
      standardTermsHeading: 'Términos y Condiciones Estándar',
      standardTerms: [
        {
          title: 'Servicios y Obstáculos Subterráneos:',
          body: 'El cliente señalará líneas de riego, tanques sépticos, pozos, cables ocultos, concreto o cercas antes de iniciar maniobras.',
        },
        {
          title: 'Triturado, Drenaje y Acarreo:',
          body: 'El triturado forestal, relleno, drenaje, demolición o acarreo aplican únicamente donde se detalla en el alcance anterior.',
        },
        {
          title: 'Permisos y Acceso:',
          body: 'El cliente confirma linderos, acceso para maquinaria y permisos municipales, del condado o HOA cuando apliquen.',
        },
        {
          title: 'Clima y Pago:',
          body: 'La programación puede ajustarse ante lluvia intensa o suelo saturado. El saldo vence al concluir y revisar el trabajo.',
        },
      ],
      clientSignatureLabel: 'Firma del Cliente',
      dateLabel: 'Fecha',
      preparedByPrefix: 'Preparado por',
      licensedContractorNote:
        'CenFlo Landworks · 35615 County Road 52, Dade City, FL 33525 · (352) 424-0418',
      authorizedContractorLabel: 'CenFlo Landworks · Parker y Equipo',
    },
  },
};
