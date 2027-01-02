// Trilingual translations (ca, es, en) for pepcerda.com
// Rule: Work titles are translated ONLY for works that have an existing translation
// in that target language (matching TRANSLATIONS in data.js). All other works keep
// their original Catalan title.

export const SUPPORTED_LANGS = ["ca", "es", "en"];

export const UI_STRINGS = {
  ca: {
    pageTitle: "Josep R. Cerdà — Dramaturg",
    metaDescription:
      "Portafoli de Josep R. Cerdà i Mas: dramatúrgia, direcció teatral, gestió cultural i docència a Palma.",
    langSwitchLabel: "Canvia l'idioma",
    skipToContent: "Salta al contingut",
    navLabel: "Navegació principal",
    mobileNavLabel: "Navegació mòbil",
    menuLabel: "Menú",
    menuAriaLabel: "Obre el menú",
    nav: {
      obra: "Obra",
      poetica: "Poètica",
      trajectoria: "Trajectòria",
      premsa: "Premsa",
      traduccions: "Traduccions",
      contacte: "Contacte"
    },
    hero: {
      sectionLabel: "Presentació",
      lead: "Dramaturg",
      bodyHtml:
        "Viu i treballa a Palma. Ha dirigit més d'una vintena de muntatges teatrals i ha ocupat càrrecs institucionals en la cultura de les Illes Balears. El 2026 va rebre el Premi Àngel Guimerà per <em>La segona línia</em> i diversos guardons pel muntatge de <em>L'arquitecte</em>.",
      ctaPrimary: "Explora l'obra",
      ctaSecondary: "Contacta",
      factsLabel: "Dades actuals",
      fact1Dt: "Premi Àngel Guimerà 2026",
      fact1DdHtml: "<em>La segona línia</em>",
      fact2Dt: "Beca ILC 2026",
      fact2DdHtml: "<em>La imatge i el temps</em>",
      fact3Dt: "Última estrena",
      fact3DdHtml: "<em>L'arquitecte</em> (Teatre del Mar, 2025)",
      fact4Dt: "Dedicació actual",
      fact4Dd: "Comunicació a l'EASIB i docència"
    },
    gallery: {
      heading: "Darrers projectes",
      controlsLabel: "Navegació de la galeria",
      prevLabel: "Projecte anterior",
      nextLabel: "Projecte següent",
      sectionLabel: "Galeria 3D de darrers projectes",
      canvasAriaLabel:
        "Galeria 3D de darrers projectes. Usa les fletxes esquerra i dreta per navegar.",
      pill: "Obre la fitxa",
      hintDefault:
        "La sala avança sola. Passa el ratolí pels costats o clica un cartell per apropar-t'hi.",
      hintDefaultTouch:
        "La sala avança sola. Llisca cap als costats o toca un cartell per obrir-lo.",
      hintFocused: (title) => `${title} — Clica el cartell per obrir la fitxa.`,
      hintFocusedTouch: (title) => `${title} — Toca el cartell per obrir la fitxa.`
    },
    spotlight: {
      imgAlt: "Escena d'interrogatori de L'arquitecte amb focus càlid i càmera sobre trípode",
      eyebrow: "Producció recent",
      title: "L'arquitecte",
      body:
        "Un thriller històric ambientat a la Palma de finals dels anys seixanta sobre la mort d'un arquitecte i les tensions entre el progrés urbanístic, el boom turístic i l'especulació, inspirat en Josep Ferragut i Gabriel Alomar.",
      meta:
        "Premi Jaume Damians, Premi ATAPIB i Premis AAAPIB a millor espectacle i millor direcció (2026).",
      cta: "Obre la fitxa completa"
    },
    repertory: {
      heading: "Repertori",
      filterLabel: "Filtra el repertori",
      tabAll: "Totes",
      tabDramaturgia: "Dramatúrgia",
      tabDireccio: "Direcció",
      tabAwarded: "Premiades",
      showMore: "Mostra'n més",
      showLess: "Mostra'n menys"
    },
    poetica: {
      heading: "Poètica",
      p1Html:
        "La dramatúrgia recent de Josep R. Cerdà se centra en tres eixos: les transformacions socials derivades del turisme a Mallorca, la memòria històrica en disputa i la responsabilitat personal davant del poder.",
      p2Html:
        "Les peces combinen drama psicològic i anàlisi política a partir de conflictes concrets: una mort sense aclarir a la Palma dels anys seixanta (<em>L'arquitecte</em>), un hotel tancat fora de temporada (<em>La segona línia</em>) o un duel entre dos homes sobre les fronteres entre èxit, culpa i apropiació (<em>El mal germà</em>).",
      p3Html:
        "També ha dirigit adaptacions d'Ibsen (<em>Un enemic del poble</em>), Txékhov (<em>Vània</em>), Shakespeare (<em>Hamlet party</em>) i Mary Shelley (<em>Víctor i el monstre</em>), a més de l'òpera <em>Falstaff</em> de Salieri i l'espectacle de dansa <em>Imitació del foc</em>.",
      p4Html:
        "Fora de l'escena, és autor de la novel·la infantil <em>Maria i el monstre</em> i del guió de la novel·la gràfica <em>La pitjor pel·lícula del món</em>."
    },
    trajectoria: {
      heading: "Trajectòria",
      img1Alt: "Josep R. Cerdà al photocall de la Nit de les Lletres Catalanes (Òmnium i IEC)",
      img1Caption: "Photocall de la Nit de les Lletres Catalanes",
      img1Meta: "Òmnium i IEC (2026)",
      img2Alt: "Lliurament del Premi Àngel Guimerà de literatura dramàtica a Josep R. Cerdà",
      img2Caption: "Lliurament del Premi Àngel Guimerà",
      img2Meta: "2026",
      img3Alt: "Discurs de Josep R. Cerdà amb el Premi Àngel Guimerà a la 75a Nit de les Lletres Catalanes",
      img3Caption: "Discurs d'agraïment · 75a Nit de les Lletres Catalanes",
      img3Meta: "2026"
    },
    premsa: {
      heading: "Premsa i crítica"
    },
    traduccions: {
      heading: "Traduccions",
      lead:
        "Diverses obres compten amb traduccions al castellà i a l'anglès disponibles a Catalandrama, la plataforma de difusió internacional de la dramatúrgia catalana contemporània.",
      cta: "Perfil a Catalandrama",
      langNames: {
        Anglès: "Anglès",
        Castellà: "Castellà"
      }
    },
    contacte: {
      heading: "Contacte",
      body:
        "Per a encàrrecs de dramatúrgia, direcció, lectura de textos o participació en jornades i jurats.",
      emailDt: "Correu electrònic",
      socialDt: "Xarxes socials",
      linksHeading: "Arxius i enllaços públics"
    },
    dialog: {
      close: "Tanca",
      closeAria: "Tanca la fitxa",
      synopsis: "Sinopsi",
      awards: "Reconeixements",
      production: "Estrena i publicació",
      links: "Enllaços"
    }
  },

  es: {
    pageTitle: "Josep R. Cerdà — Dramaturgo",
    metaDescription:
      "Portafolio de Josep R. Cerdà i Mas: dramaturgia, dirección teatral, gestión cultural y docencia en Palma.",
    langSwitchLabel: "Cambiar de idioma",
    skipToContent: "Saltar al contenido",
    navLabel: "Navegación principal",
    mobileNavLabel: "Navegación móvil",
    menuLabel: "Menú",
    menuAriaLabel: "Abrir el menú",
    nav: {
      obra: "Obra",
      poetica: "Poética",
      trajectoria: "Trayectoria",
      premsa: "Prensa",
      traduccions: "Traducciones",
      contacte: "Contacto"
    },
    hero: {
      sectionLabel: "Presentación",
      lead: "Dramaturgo",
      bodyHtml:
        "Vive y trabaja en Palma. Ha dirigido más de una veintena de montajes teatrales y ha ocupado cargos institucionales en la cultura de las Illes Balears. En 2026 recibió el Premio Àngel Guimerà por <em>La segunda línea</em> y diversos galardones por el montaje de <em>El arquitecto</em>.",
      ctaPrimary: "Explorar la obra",
      ctaSecondary: "Contactar",
      factsLabel: "Datos actuales",
      fact1Dt: "Premio Àngel Guimerà 2026",
      fact1DdHtml: "<em>La segunda línea</em>",
      fact2Dt: "Beca ILC 2026",
      fact2DdHtml: "<em>La imatge i el temps</em>",
      fact3Dt: "Último estreno",
      fact3DdHtml: "<em>El arquitecto</em> (Teatre del Mar, 2025)",
      fact4Dt: "Dedicación actual",
      fact4Dd: "Comunicación en la EASIB y docencia"
    },
    gallery: {
      heading: "Últimos proyectos",
      controlsLabel: "Navegación de la galería",
      prevLabel: "Proyecto anterior",
      nextLabel: "Proyecto siguiente",
      sectionLabel: "Galería 3D de últimos proyectos",
      canvasAriaLabel:
        "Galería 3D de últimos proyectos. Usa las flechas izquierda y derecha para navegar.",
      pill: "Abrir la ficha",
      hintDefault:
        "La sala avanza sola. Pasa el ratón por los laterales o haz clic en un cartel para acercarte.",
      hintDefaultTouch:
        "La sala avanza sola. Desliza hacia los lados o toca un cartel para abrirlo.",
      hintFocused: (title) => `${title} — Haz clic en el cartel para abrir la ficha.`,
      hintFocusedTouch: (title) => `${title} — Toca el cartel para abrir la ficha.`
    },
    spotlight: {
      imgAlt: "Escena de interrogatorio de El arquitecto con foco cálido y cámara sobre trípode",
      eyebrow: "Producción reciente",
      title: "El arquitecto",
      body:
        "Un thriller histórico ambientado en la Palma de finales de los años sesenta sobre la muerte de un arquitecto y las tensiones entre el progreso urbanístico, el boom turístico y la especulación, inspirado en Josep Ferragut y Gabriel Alomar.",
      meta:
        "Premio Jaume Damians, Premio ATAPIB y Premios AAAPIB a mejor espectáculo y mejor dirección (2026).",
      cta: "Abrir la ficha completa"
    },
    repertory: {
      heading: "Repertorio",
      filterLabel: "Filtrar el repertorio",
      tabAll: "Todas",
      tabDramaturgia: "Dramaturgia",
      tabDireccio: "Dirección",
      tabAwarded: "Premiadas",
      showMore: "Mostrar más",
      showLess: "Mostrar menos"
    },
    poetica: {
      heading: "Poética",
      p1Html:
        "La dramaturgia reciente de Josep R. Cerdà se centra en tres ejes: las transformaciones sociales derivadas del turismo en Mallorca, la memoria histórica en disputa y la responsabilidad personal frente al poder.",
      p2Html:
        "Las piezas combinan drama psicológico y análisis político a partir de conflictos concretos: una muerte sin esclarecer en la Palma de los años sesenta (<em>El arquitecto</em>), un hotel cerrado fuera de temporada (<em>La segunda línea</em>) o un duelo entre dos hombres sobre las fronteras entre éxito, culpa y apropiación (<em>El mal hermano</em>).",
      p3Html:
        "También ha dirigido adaptaciones de Ibsen (<em>Un enemic del poble</em>), Chéjov (<em>Vània</em>), Shakespeare (<em>Hamlet Party</em>) y Mary Shelley (<em>Víctor y el monstruo</em>), además de la ópera <em>Falstaff</em> de Salieri y el espectáculo de danza <em>Imitació del foc</em>.",
      p4Html:
        "Fuera de la escena, es autor de la novela infantil <em>Maria i el monstre</em> y del guion de la novela gráfica <em>La pitjor pel·lícula del món</em>."
    },
    trajectoria: {
      heading: "Trayectoria",
      img1Alt: "Josep R. Cerdà en el photocall de la Nit de les Lletres Catalanes (Òmnium e IEC)",
      img1Caption: "Photocall de la Nit de les Lletres Catalanes",
      img1Meta: "Òmnium e IEC (2026)",
      img2Alt: "Entrega del Premio Àngel Guimerà de literatura dramática a Josep R. Cerdà",
      img2Caption: "Entrega del Premio Àngel Guimerà",
      img2Meta: "2026",
      img3Alt: "Discurso de Josep R. Cerdà con el Premio Àngel Guimerà en la 75.ª Nit de les Lletres Catalanes",
      img3Caption: "Discurso de agradecimiento · 75.ª Nit de les Lletres Catalanes",
      img3Meta: "2026"
    },
    premsa: {
      heading: "Prensa y crítica"
    },
    traduccions: {
      heading: "Traducciones",
      lead:
        "Diversas obras cuentan con traducciones al castellano y al inglés disponibles en Catalandrama, la plataforma de difusión internacional de la dramaturgia catalana contemporánea.",
      cta: "Perfil en Catalandrama",
      langNames: {
        Anglès: "Inglés",
        Castellà: "Castellano"
      }
    },
    contacte: {
      heading: "Contacto",
      body:
        "Para encargos de dramaturgia, dirección, lectura de textos o participación en jornadas y jurados.",
      emailDt: "Correo electrónico",
      socialDt: "Redes sociales",
      linksHeading: "Archivos y enlaces públicos"
    },
    dialog: {
      close: "Cerrar",
      closeAria: "Cerrar la ficha",
      synopsis: "Sinopsis",
      awards: "Reconocimientos",
      production: "Estreno y publicación",
      links: "Enlaces"
    }
  },

  en: {
    pageTitle: "Josep R. Cerdà — Playwright",
    metaDescription:
      "Portfolio of Josep R. Cerdà i Mas: playwriting, stage direction, cultural management, and teaching in Palma.",
    langSwitchLabel: "Change language",
    skipToContent: "Skip to content",
    navLabel: "Main navigation",
    mobileNavLabel: "Mobile navigation",
    menuLabel: "Menu",
    menuAriaLabel: "Open menu",
    nav: {
      obra: "Works",
      poetica: "Poetics",
      trajectoria: "Career",
      premsa: "Press",
      traduccions: "Translations",
      contacte: "Contact"
    },
    hero: {
      sectionLabel: "Introduction",
      lead: "Playwright",
      bodyHtml:
        "Lives and works in Palma. He has directed over twenty stage productions and held institutional roles in the cultural sector of the Balearic Islands. In 2026 he received the Àngel Guimerà Award for <em>The second line</em> and several awards for the staging of <em>The Architect</em>.",
      ctaPrimary: "Explore works",
      ctaSecondary: "Contact",
      factsLabel: "Current highlights",
      fact1Dt: "Àngel Guimerà Award 2026",
      fact1DdHtml: "<em>The second line</em>",
      fact2Dt: "ILC Grant 2026",
      fact2DdHtml: "<em>La imatge i el temps</em>",
      fact3Dt: "Latest premiere",
      fact3DdHtml: "<em>The Architect</em> (Teatre del Mar, 2025)",
      fact4Dt: "Current role",
      fact4Dd: "Communications at EASIB & teaching"
    },
    gallery: {
      heading: "Recent projects",
      controlsLabel: "Gallery navigation",
      prevLabel: "Previous project",
      nextLabel: "Next project",
      sectionLabel: "3D gallery of recent projects",
      canvasAriaLabel:
        "3D gallery of recent projects. Use the left and right arrow keys to navigate.",
      pill: "Open details",
      hintDefault:
        "The gallery drifts automatically. Hover the edges or click a poster to zoom in.",
      hintDefaultTouch:
        "The gallery drifts automatically. Swipe sideways or tap a poster to open details.",
      hintFocused: (title) => `${title} — Click the poster to open details.`,
      hintFocusedTouch: (title) => `${title} — Tap the poster to open details.`
    },
    spotlight: {
      imgAlt: "Interrogation scene from The Architect with warm spotlight and camera on tripod",
      eyebrow: "Recent production",
      title: "The Architect",
      body:
        "A historical thriller set in late-1960s Palma about the death of an architect and the tensions between urban progress, the tourism boom, and real-estate speculation, inspired by Josep Ferragut and Gabriel Alomar.",
      meta:
        "Jaume Damians Award, ATAPIB Award, and AAAPIB Awards for Best Production and Best Direction (2026).",
      cta: "Open full details"
    },
    repertory: {
      heading: "Repertory",
      filterLabel: "Filter repertory",
      tabAll: "All",
      tabDramaturgia: "Playwriting",
      tabDireccio: "Direction",
      tabAwarded: "Awarded",
      showMore: "Show more",
      showLess: "Show less"
    },
    poetica: {
      heading: "Poetics",
      p1Html:
        "Josep R. Cerdà's recent playwriting focuses on three axes: the social transformations driven by tourism in Mallorca, contested historical memory, and personal responsibility in the face of power.",
      p2Html:
        "His plays combine psychological drama and political inquiry through concrete conflicts: an unresolved death in 1960s Palma (<em>The Architect</em>), a closed hotel off-season (<em>The second line</em>), or a duel between two men over the boundaries between success, guilt, and appropriation (<em>El mal germà</em>).",
      p3Html:
        "He has also directed adaptations of Ibsen (<em>Un enemic del poble</em>), Chekhov (<em>Vània</em>), Shakespeare (<em>Hamlet party</em>), and Mary Shelley (<em>Victor and the Monster</em>), as well as Salieri's opera <em>Falstaff</em> and the dance-poetry piece <em>Imitació del foc</em>.",
      p4Html:
        "Beyond the stage, he is the author of the children's novel <em>Maria i el monstre</em> and the script of the graphic novel <em>La pitjor pel·lícula del món</em>."
    },
    trajectoria: {
      heading: "Career",
      img1Alt: "Josep R. Cerdà at the Nit de les Lletres Catalanes photocall (Òmnium & IEC)",
      img1Caption: "Nit de les Lletres Catalanes photocall",
      img1Meta: "Òmnium & IEC (2026)",
      img2Alt: "Presentation of the Àngel Guimerà Dramatic Literature Award to Josep R. Cerdà",
      img2Caption: "Àngel Guimerà Award ceremony",
      img2Meta: "2026",
      img3Alt: "Josep R. Cerdà delivering his acceptance speech with the Àngel Guimerà Award at the 75th Nit de les Lletres Catalanes",
      img3Caption: "Acceptance speech · 75th Nit de les Lletres Catalanes",
      img3Meta: "2026"
    },
    premsa: {
      heading: "Press & criticism"
    },
    traduccions: {
      heading: "Translations",
      lead:
        "Several plays have Spanish and English translations available on Catalandrama, the international platform promoting contemporary Catalan playwriting.",
      cta: "Profile on Catalandrama",
      langNames: {
        Anglès: "English",
        Castellà: "Spanish"
      }
    },
    contacte: {
      heading: "Contact",
      body:
        "For playwriting or directing commissions, script readings, or invitations to symposia and juries.",
      emailDt: "Email",
      socialDt: "Social media",
      linksHeading: "Archives & public links"
    },
    dialog: {
      close: "Close",
      closeAria: "Close details",
      synopsis: "Synopsis",
      awards: "Awards & recognition",
      production: "Premiere & publication",
      links: "Links"
    }
  }
};

// Localized overlays for WORKS (keyed by work.id).
// Only works with an existing translation in that language override `title`.
const WORKS_I18N = {
  es: {
    "la-segona-linia": {
      title: "La segunda línea",
      awardLabel: "Premio Àngel Guimerà",
      format: "Drama psicológico",
      synopsis:
        "Ambientada en un hotel cerrado de la costa de Calvià durante una noche de tormenta, tres hombres a la deriva y una mujer misteriosa se enfrentan a la culpa, la precariedad y sus propios fantasmas.",
      awards: [
        "Premio Àngel Guimerà de Literatura Dramática 2026 (Diputació de Barcelona, Òmnium Cultural y Agrupació Dramàtica de Barcelona)"
      ],
      production:
        "Lectura dramatizada dirigida por Sergi Belbel en la Sala Beckett (17 de julio de 2026).",
      linkLabels: [
        "Ficha en la Sala Beckett",
        "Premio Àngel Guimerà",
        "Libro en la Llibreria de la Diputació",
        "Nota de prensa"
      ]
    },
    "la-imatge-i-el-temps": {
      awardLabel: "Beca ILC",
      format: "En desarrollo",
      synopsis:
        "Elena, una investigadora barcelonesa, reconoce en unas imágenes de archivo rodadas en Mallorca una manera de filmar que le recuerda a Leni Riefenstahl. La intuición no basta para atribuirle la película: necesita identificar una casa, reconstruir el recorrido de la bobina y encontrar documentos que sostengan la hipótesis. Por eso viaja a la isla, donde conoce a Marc, un historiador que la ayudará a reconstruir el pasado a partir de aquellas imágenes.",
      awards: [
        "Beca de creación de la Institució de les Lletres Catalanes (2026) para autores consolidados"
      ],
      production: "Proyecto en fase de escritura."
    },
    larquitecte: {
      title: "El arquitecto",
      awardLabel: "AAAPIB, ATAPIB y Jaume Damians",
      format: "Teatro",
      synopsis:
        "Un thriller histórico ambientado en la Palma de finales de los años sesenta sobre la muerte de un arquitecto y las tensiones entre el progreso urbanístico, el boom turístico y la especulación, inspirado en Josep Ferragut y Gabriel Alomar.",
      awards: [
        "Beca de creación del Institut d'Estudis Baleàrics (2024)",
        "Premio Jaume Damians a mejor espectáculo (2026)",
        "Premio ATAPIB a mejor espectáculo (2026)",
        "Premios AAAPIB a mejor espectáculo y mejor dirección (2026)"
      ],
      production:
        "Produccions de Ferro con el apoyo del Consell de Mallorca, estrenada en el Teatre del Mar de Palma (noviembre de 2025) dentro del Festival de la Paraula. Dirección y versión: Rebeca Del Fresno. Intérpretes: Xisco Segura, Miquel Àngel Torrens, Caterina Alorda y Xen Garciuño. Escenografía y audiovisuales: Joan Miquel Artigues. Iluminación: Albert V.O. Espacio sonoro: Joan Fullana. Vestuario: Bel Cirerol. Fotografía: Xisco Alario. Cartel: Mateu Riera. Traducida al castellano (El arquitecto) y al inglés (The Architect, por H. J. Gardner).",
      linkLabels: [
        "Ficha en Produccions de Ferro",
        "Noticia en IB3",
        "Artículo en Ara Balears",
        "Vídeo en YouTube"
      ]
    },
    "entre-dos-mons": {
      awardLabel: "Mejor texto Teatre de Barra",
      format: "Teatro breve",
      synopsis:
        "Homenaje a Guillem March. En un bar fuera del espacio y el tiempo, un personaje desorientado que ha perdido la memoria conversa con una clienta que conducirá su conciencia hasta un lugar inesperado.",
      awards: ["Premio al mejor texto en Teatre de Barra (Palma, 2025)"],
      production:
        "Escrita y dirigida por Josep R. Cerdà para Teatre de Barra (Palma, 2025). Intérpretes: Aina Zuazaga y Àlex Tejedor.",
      linkLabels: ["Entrevista en Última Hora"]
    },
    "my-fair-player": {
      format: "Educativo",
      synopsis:
        "Obra escrita como autor invitado dentro del programa educativo Tutories Teatrals del Teatre Principal de Palma.",
      production: "Programa Tutories Teatrals del Teatre Principal de Palma.",
      linkLabels: [
        "Ficha en el Teatre Principal de Palma",
        "Folleto Tutories Teatrals 2025–2026",
        "Dossier My fair player",
        "XXXVI Mostra de Teatre Infantil i Juvenil"
      ],
      linkDescriptions: [
        "teatreprincipal.com",
        "PDF en Google Drive",
        "PDF en Google Drive",
        "Teatre Principal d'Inca"
      ]
    },
    "el-projecte": {
      format: "Teatro breve",
      synopsis:
        "Un encuentro entre un creador visceral y una gestora cultural pone en colisión dos visiones sobre cómo representar el pasado.",
      production:
        "Encargo de la Fundació Mallorca Literària, estrenada en mayo de 2025 dentro del ciclo Teatre de Barra entre llibres.",
      linkLabels: ["Ficha en Mallorca Literària"]
    },
    "el-mal-germa": {
      title: "El mal hermano",
      awardLabel: "Texto y dirección Teatre de Barra",
      format: "Teatro breve",
      synopsis:
        "Un duelo verbal entre dos hombres, hermanos o antagonistas ideológicos, sobre las fronteras entre éxito y culpa, ciencia y apropiación, con una flor curativa en el centro.",
      awards: [
        "Premio al mejor texto en Teatre de Barra (Palma, 2024)",
        "Premio a la mejor dirección en Teatre de Barra (Palma, 2024)"
      ],
      production: "Escrita y dirigida por Josep R. Cerdà para Teatre de Barra (Palma, 2024).",
      linkLabels: ["Ficha en Catalandrama", "Publicación en Instagram"]
    },
    "la-medusa": {
      year: "Inédita",
      format: "Drama",
      synopsis:
        "Una profesora de historia y una adolescente migrante de segunda generación en un pueblo costero de Mallorca confrontan el mito de Medusa, La balsa de la Medusa y el racismo.",
      production: "Proyecto inédito en fase de creación. Residencia de dramaturgia realizada en el Teatre Sans en 2026.",
      linkLabels: ["Artículo en Cent per Cent"]
    },
    "cavalls-sota-larena": {
      awardLabel: "Mejor espectáculo Teatre de Barra",
      format: "Dirección",
      synopsis:
        "Pieza breve inspirada en Federico García Lorca (texto de Rafel Gallego y dirección de Josep R. Cerdà): «Federico tiene un presagio, o quizá una certeza; afuera llueve y en el bar entran caballos y una trompeta». Ampliada posteriormente en el espectáculo Amarg (2019).",
      awards: [
        "Premio a mejor obra, mejor texto (Rafel Gallego) y mejor actriz (Núria Fiol) en la XI edición de Teatre de Barra (2017)"
      ],
      production:
        "Estrenada en la XI edición de Teatre de Barra en el Teatre Mar i Terra (Palma, 2017), organizada por Òrbita Produccions. Desarrollada en el espectáculo Amarg de Rafel Gallego dirigido por Josep R. Cerdà (2019).",
      linkLabels: [
        "Noticia en Ara Balears",
        "Vídeo de Cavalls sota l'arena",
        "Artículo sobre Amarg en Diario de Mallorca",
        "Amarg en el Teatre Principal d'Inca",
        "Ficha de Amarg en Última Hora"
      ]
    },
    "el-mag-de-la-platja": {
      format: "Teatro",
      synopsis:
        "Obra estrenada en el Festival Jardí desolat de Palma y publicada por Órbita Editorial.",
      production: "Autores: Josep R. Cerdà y Josep Antoni Pèrez de Mendiola. Estreno en el Festival Jardí desolat (2015). Publicada por Órbita Editorial (2015).",
      linkLabels: [
        "Ficha en Última Hora",
        "Estreno en la Finca Galatzó",
        "Artículo en Fan Cultura"
      ]
    },
    "hamlet-party": {
      title: "Hamlet Party",
      awardLabel: "Premio ATAPIB dirección",
      format: "Adaptación",
      synopsis:
        "Revisión contemporánea del Hamlet de Shakespeare ambientada en una fiesta de verano sobre las maniobras ocultas tras los cambios de poder y la reacción ante la injusticia.",
      awards: ["Premio ATAPIB a la mejor dirección (2014)"],
      production:
        "Estrenada en el Festival Jardí desolat (Palma) y presentada en el Festival Iberoamericano de Madrid (2014).",
      linkLabels: [
        "Web de Hamlet Party",
        "Noticia en Última Hora (junio de 2014)",
        "Ficha de espectáculo en Última Hora",
        "Artículo en Núvol (junio de 2014)"
      ]
    },
    "les-normes": {
      title: "Las normas",
      format: "Microteatro",
      synopsis:
        "Cara a cara entre una directora de instituto y una alumna involucrada en un escándalo sobre el conflicto generacional, el poder institucional y la autonomía femenina.",
      production: "Estrenada en Microteatre (Palma, 2014). Publicada por Órbita Editorial (2014)."
    },
    "victor-i-el-monstre": {
      title: "Víctor y el monstruo",
      format: "Infantil y adultos",
      synopsis:
        "Adaptación libre de Frankenstein de Mary Shelley con actrices y títeres. Durante una fiesta de pijamas, dos niñas reconstruyen la historia del doctor Frankenstein y su criatura con la ayuda de sus juguetes, luces caseras, faroles y linternas.",
      production:
        "Presentada en la Sala Beckett – Gràcia (19 y 20 de octubre de 2013, 1 h, a partir de 9 años), FETEN (Gijón), Mostra d'Igualada y Fira de Teatre de Manacor. Coproducción de Esencia Producciones, Ferreret Teatre (Produccions de Ferro) y Zazurca AAEE. Intérpretes: Marissa Nolla / Manuel López-Vigo y Elena Gómez Zazurca. Música original: Jaume Manresa. Títeres: Agustín Pardo, Mai Pardo y Assumpta Capellà. Espacio escénico: Nacho Gómez. Residencia artística en el Ayuntamiento de Calvià. Publicada por Órbita Editorial (2013) y traducida al castellano y al inglés (Susana Artieda).",
      linkLabels: [
        "Ficha en la Sala Beckett",
        "Artículo en Núvol",
        "Ficha en Zazurca Artes Escénicas",
        "Dossier (PDF)",
        "Ficha en Redescena"
      ]
    },
    "imitacio-del-foc": {
      format: "Poesía, música y danza",
      synopsis:
        "Relectura escénica contemporánea del poemario homónimo de Bartomeu Rosselló-Pòrcel en el centenario de su nacimiento. Combinando música, danza y spoken word, dos personajes dialogan a través de los versos de «Fira encesa», «Rosa secreta» y «Arbre de flames» sobre la música original de Jaume Manresa.",
      production:
        "Presentada en la Casa del Lector – Matadero Madrid (4 de octubre de 2013, 35 min), organizada por el Institut d'Estudis Baleàrics en colaboración con Casa del Lector. Dramaturgia: Josep R. Cerdà y Mar Pla. Dirección: Josep R. Cerdà. Intérpretes: Miquel Àngel Torrens y Aina Pascual Silva. Música original: Jaume Manresa. Espacio escénico: Assumpta Capellà. Parte del espectáculo formó parte del documental «Flames a la fosca» (3Cat / Quindrop Produccions, 2016), retrato sobre la vida y la obra de Bartomeu Rosselló-Pòrcel.",
      linkLabels: [
        "Ficha en Matadero Madrid",
        "Artículo «Paraules que cremen» en Núvol",
        "Documental «Flames a la fosca»"
      ]
    },
    vania: {
      format: "Adaptación",
      synopsis:
        "Adaptación libre de Tío Vania de Antón Chéjov representada en el jardín de Can Alcover (Palma) sin escenario ni platea clásicos, con música en directo y el público rodeando a los intérpretes.",
      production:
        "Espectáculo inaugural del ciclo Jardí desolat en Can Alcover (julio de 2013, Palma). Dramaturgia y dirección: Josep R. Cerdà. Intérpretes: Guillem Simó, Maria Bauçà, Enric García, Miquel Àngel Torrens y Eva Torras (Miquel Gelabert consta en el reparto anunciado en la previa). Música en directo: Ruben Sarrión y Fèlix Bimbo.",
      linkLabels: [
        "Previa en Fan Cultura",
        "Crítica de Javier Matesanz",
        "Artículo en El País",
        "Dossier de prensa Jardí desolat",
        "Vídeos en YouTube (@teatredeque)"
      ]
    },
    "mes-enlla-de-la-mar": {
      format: "Microteatro",
      synopsis: "Pieza estrenada en Microteatre de Palma y publicada por Órbita Editorial.",
      production: "Microteatre (Palma, 2012). Publicada por Órbita Editorial (2012)."
    },
    merceria: {
      title: "Mercería",
      format: "Microteatro",
      synopsis:
        "Dos amigos preparan una fiesta para la despedida de soltero de otro compañero. El tema de la prostitución es la excusa para hablar de la degradación que ha sufrido la ciudad de Palma en las últimas décadas. El cambio de condiciones de vida es una anécdota inspirada en mujeres que vivieron como amas de casa en los años 70 y después se separaron o, más recientemente, en personas que han perdido el trabajo. La despersonalización del centro de la ciudad todavía resulta extraña para los palmesanos que crecieron allí antes de que se convirtiera en un parque temático turístico.",
      production:
        "Estrenada en Microteatre (Palma, 2011). Publicada por Órbita Editorial (2012) y adaptada a cortometraje.",
      linkLabels: [
        "Cortometraje Mercería",
        "Artículo en Núvol",
        "Artículo en VilaWeb",
        "Estreno en Fan Cultura",
        "Ficha del cortometraje en Última Hora",
        "Estreno en La Vanguardia (Mallorca Souvenir)"
      ]
    },
    "fotos-de-petra": {
      format: "Teatro",
      synopsis: "Texto leído en el Teatre del Mar de Palma y publicado por Edicions Can Sifre.",
      production: "Lectura dramatizada en el Teatre del Mar (Palma, 2002). Edicions Can Sifre."
    },
    dissabte: {
      format: "Teatro",
      synopsis: "Texto leído en el Teatre Principal de Palma y publicado por Edicions Can Sifre.",
      production: "Lectura dramatizada en el Teatre Principal de Palma (2000). Edicions Can Sifre."
    },
    calor: {
      awardLabel: "Finalista Premio Teatre Principal",
      format: "Teatro",
      synopsis: "Primera obra estrenada en el Teatre del Mar de Palma.",
      awards: ["Finalista del Premio Teatre Principal de textos teatrales (1996)"],
      production:
        "Estrenada en el Teatre del Mar (Palma, 1995). Publicada por la Universitat de les Illes Balears."
    }
  },

  en: {
    "la-segona-linia": {
      title: "The second line",
      awardLabel: "Àngel Guimerà Award",
      format: "Psychological drama",
      synopsis:
        "Set in a closed hotel on the coast of Calvià during a stormy night, three men adrift and a mysterious woman confront guilt, precarity, and their own ghosts.",
      awards: [
        "Àngel Guimerà Dramatic Literature Award 2026 (Diputació de Barcelona, Òmnium Cultural & Agrupació Dramàtica de Barcelona)"
      ],
      production:
        "Staged reading directed by Sergi Belbel at Sala Beckett (17 July 2026).",
      linkLabels: [
        "Listing at Sala Beckett",
        "Àngel Guimerà Award",
        "Book at Diputació Bookshop",
        "Press release"
      ]
    },
    "la-imatge-i-el-temps": {
      awardLabel: "ILC Grant",
      format: "In development",
      synopsis:
        "Elena, a researcher from Barcelona, recognises a style of filming reminiscent of Leni Riefenstahl in archival footage shot in Mallorca. Intuition alone is not enough to attribute the film to her: she needs to identify a house, trace the reel's journey, and find documents to support the hypothesis. She travels to the island, where she meets Marc, a historian who will help her reconstruct the past from those images.",
      awards: [
        "Creation grant from the Institució de les Lletres Catalanes (2026) for established authors"
      ],
      production: "Project currently in the writing stage."
    },
    larquitecte: {
      title: "The Architect",
      awardLabel: "AAAPIB, ATAPIB & Jaume Damians",
      format: "Theatre",
      synopsis:
        "A historical thriller set in late-1960s Palma about the death of an architect and the tensions between urban progress, the tourism boom, and real-estate speculation, inspired by Josep Ferragut and Gabriel Alomar.",
      awards: [
        "Creation grant from the Institut d'Estudis Baleàrics (2024)",
        "Jaume Damians Award for Best Production (2026)",
        "ATAPIB Award for Best Production (2026)",
        "AAAPIB Awards for Best Production and Best Direction (2026)"
      ],
      production:
        "Produccions de Ferro with the support of the Consell de Mallorca, premiered at Teatre del Mar in Palma (November 2025) as part of Festival de la Paraula. Direction and adaptation: Rebeca Del Fresno. Cast: Xisco Segura, Miquel Àngel Torrens, Caterina Alorda, and Xen Garciuño. Set and video design: Joan Miquel Artigues. Lighting: Albert V.O. Soundscape: Joan Fullana. Costumes: Bel Cirerol. Photography: Xisco Alario. Poster: Mateu Riera. Translated into Spanish (El arquitecto) and English (The Architect, by H. J. Gardner).",
      linkLabels: [
        "Listing at Produccions de Ferro",
        "News piece on IB3",
        "Article in Ara Balears",
        "Video on YouTube"
      ]
    },
    "entre-dos-mons": {
      awardLabel: "Best Script Teatre de Barra",
      format: "Short play",
      synopsis:
        "A tribute to Guillem March. In a bar outside space and time, a disoriented character who has lost their memory talks with a customer who will lead their consciousness to an unexpected place.",
      awards: ["Best Script Award at Teatre de Barra (Palma, 2025)"],
      production:
        "Written and directed by Josep R. Cerdà for Teatre de Barra (Palma, 2025). Cast: Aina Zuazaga and Àlex Tejedor.",
      linkLabels: ["Interview in Última Hora"]
    },
    "my-fair-player": {
      format: "Educational",
      synopsis:
        "Play written as guest author for the Tutories Teatrals educational programme at Teatre Principal de Palma.",
      production: "Tutories Teatrals programme at Teatre Principal de Palma.",
      linkLabels: [
        "Listing at Teatre Principal de Palma",
        "Tutories Teatrals 2025–2026 brochure",
        "My fair player dossier",
        "XXXVI Mostra de Teatre Infantil i Juvenil"
      ],
      linkDescriptions: [
        "teatreprincipal.com",
        "PDF on Google Drive",
        "PDF on Google Drive",
        "Teatre Principal d'Inca"
      ]
    },
    "el-projecte": {
      format: "Short play",
      synopsis:
        "An encounter between a visceral artist and a cultural manager brings two opposing visions of how to represent the past into collision.",
      production:
        "Commissioned by Fundació Mallorca Literària, premiered in May 2025 in the Teatre de Barra entre llibres series.",
      linkLabels: ["Listing at Mallorca Literària"]
    },
    "el-mal-germa": {
      awardLabel: "Script & Direction Teatre de Barra",
      format: "Short play",
      synopsis:
        "A verbal duel between two men—brothers or ideological antagonists—over the boundaries between success and guilt, science and appropriation, with a healing flower at its centre.",
      awards: [
        "Best Script Award at Teatre de Barra (Palma, 2024)",
        "Best Direction Award at Teatre de Barra (Palma, 2024)"
      ],
      production: "Written and directed by Josep R. Cerdà for Teatre de Barra (Palma, 2024).",
      linkLabels: ["Listing on Catalandrama", "Instagram post"]
    },
    "la-medusa": {
      year: "Unpublished",
      format: "Drama",
      synopsis:
        "A history teacher and a second-generation migrant teenager in a coastal town in Mallorca confront the myth of Medusa, The Raft of the Medusa, and racism.",
      production: "Unpublished project in development. Playwriting residency at Teatre Sans in 2026.",
      linkLabels: ["Article in Cent per Cent"]
    },
    "cavalls-sota-larena": {
      awardLabel: "Best Production Teatre de Barra",
      format: "Direction",
      synopsis:
        "Short piece inspired by Federico García Lorca (written by Rafel Gallego and directed by Josep R. Cerdà): \"Federico has a premonition, or perhaps a certainty; outside it rains, and horses and a trumpet walk into the bar.\" Later expanded into the full-length show Amarg (2019).",
      awards: [
        "Best Play, Best Script (Rafel Gallego), and Best Actress (Núria Fiol) at the 11th Teatre de Barra (2017)"
      ],
      production:
        "Premiered at the 11th Teatre de Barra at Teatre Mar i Terra (Palma, 2017), organised by Òrbita Produccions. Expanded into the production Amarg by Rafel Gallego, directed by Josep R. Cerdà (2019).",
      linkLabels: [
        "News piece in Ara Balears",
        "Video of Cavalls sota l'arena",
        "Article on Amarg in Diario de Mallorca",
        "Amarg at Teatre Principal d'Inca",
        "Amarg listing in Última Hora"
      ]
    },
    "el-mag-de-la-platja": {
      format: "Theatre",
      synopsis:
        "Play premiered at Festival Jardí desolat in Palma and published by Órbita Editorial.",
      production: "Authors: Josep R. Cerdà and Josep Antoni Pèrez de Mendiola. Premiered at Festival Jardí desolat (2015). Published by Órbita Editorial (2015).",
      linkLabels: [
        "Listing in Última Hora",
        "Premiere at Finca Galatzó",
        "Article in Fan Cultura"
      ]
    },
    "hamlet-party": {
      awardLabel: "ATAPIB Award for Direction",
      format: "Adaptation",
      synopsis:
        "A contemporary reimagining of Shakespeare's Hamlet set at a summer party, exploring the hidden manoeuvres behind shifts in power and how we respond to injustice.",
      awards: ["ATAPIB Award for Best Direction (2014)"],
      production:
        "Premiered at Festival Jardí desolat (Palma) and presented at the Festival Iberoamericano de Madrid (2014).",
      linkLabels: [
        "Hamlet party website",
        "News piece in Última Hora (June 2014)",
        "Show listing in Última Hora",
        "Article in Núvol (June 2014)"
      ]
    },
    "les-normes": {
      format: "Micro-theatre",
      synopsis:
        "A face-to-face confrontation between a high-school headteacher and a student caught in a scandal, examining generational conflict, institutional power, and female autonomy.",
      production: "Premiered at Microteatre (Palma, 2014). Published by Órbita Editorial (2014)."
    },
    "victor-i-el-monstre": {
      title: "Victor and the Monster",
      format: "Family & adults",
      synopsis:
        "Free adaptation of Mary Shelley's Frankenstein for actresses and puppets. During a sleepover, two girls reconstruct the story of Dr Frankenstein and his creature using their toys, household lamps, lanterns, and torches.",
      production:
        "Presented at Sala Beckett – Gràcia (19–20 October 2013, 60 min, ages 9+), FETEN (Gijón), Mostra d'Igualada, and Fira de Teatre de Manacor. Co-production by Esencia Producciones, Ferreret Teatre (Produccions de Ferro), and Zazurca AAEE. Cast: Marissa Nolla / Manuel López-Vigo and Elena Gómez Zazurca. Original music: Jaume Manresa. Puppets: Agustín Pardo, Mai Pardo, and Assumpta Capellà. Stage design: Nacho Gómez. Artistic residency at Calvià Town Council. Published by Órbita Editorial (2013) and translated into Spanish and English (Susana Artieda).",
      linkLabels: [
        "Listing at Sala Beckett",
        "Article in Núvol",
        "Listing at Zazurca Artes Escénicas",
        "Dossier (PDF)",
        "Listing on Redescena"
      ]
    },
    "imitacio-del-foc": {
      format: "Poetry, music & dance",
      synopsis:
        "A contemporary stage re-reading of Bartomeu Rosselló-Pòrcel's poetry collection on the centenary of his birth. Blending music, dance, and spoken word, two characters converse through the verses of «Fira encesa», «Rosa secreta», and «Arbre de flames» over original music by Jaume Manresa.",
      production:
        "Presented at Casa del Lector – Matadero Madrid (4 October 2013, 35 min), organised by the Institut d'Estudis Baleàrics in collaboration with Casa del Lector. Dramaturgy: Josep R. Cerdà and Mar Pla. Direction: Josep R. Cerdà. Performers: Miquel Àngel Torrens and Aina Pascual Silva. Original music: Jaume Manresa. Stage design: Assumpta Capellà. Part of the piece was featured in the documentary «Flames a la fosca» (3Cat / Quindrop Produccions, 2016), a portrait of the life and work of Bartomeu Rosselló-Pòrcel.",
      linkLabels: [
        "Listing at Matadero Madrid",
        "Article «Paraules que cremen» in Núvol",
        "Documentary «Flames a la fosca»"
      ]
    },
    vania: {
      format: "Adaptation",
      synopsis:
        "Free adaptation of Anton Chekhov's Uncle Vanya performed in the garden of Can Alcover (Palma) without a conventional stage or auditorium, with live music and the audience surrounding the actors.",
      production:
        "Opening production of the Jardí desolat series at Can Alcover (July 2013, Palma). Dramaturgy and direction: Josep R. Cerdà. Cast: Guillem Simó, Maria Bauçà, Enric García, Miquel Àngel Torrens, and Eva Torras (Miquel Gelabert appeared in the cast announced in previews). Live music: Ruben Sarrión and Fèlix Bimbo.",
      linkLabels: [
        "Preview in Fan Cultura",
        "Review by Javier Matesanz",
        "Article in El País",
        "Jardí desolat press dossier",
        "Videos on YouTube (@teatredeque)"
      ]
    },
    "mes-enlla-de-la-mar": {
      format: "Micro-theatre",
      synopsis: "Short piece premiered at Microteatre Palma and published by Órbita Editorial.",
      production: "Microteatre (Palma, 2012). Published by Órbita Editorial (2012)."
    },
    merceria: {
      format: "Micro-theatre",
      synopsis:
        "Two friends prepare a stag-do party for another friend. Prostitution serves as a pretext to talk about the decline of the city of Palma over recent decades. The shift in living conditions draws on women who lived as homemakers in the 1970s and later separated, or more recently on people who lost their jobs. The depersonalisation of the city centre still feels uncanny to locals who grew up there before it turned into a tourist theme park.",
      production:
        "Premiered at Microteatre (Palma, 2011). Published by Órbita Editorial (2012) and adapted into a short film.",
      linkLabels: [
        "Short film Merceria",
        "Article in Núvol",
        "Article in VilaWeb",
        "Premiere in Fan Cultura",
        "Short film listing in Última Hora",
        "Premiere in La Vanguardia (Mallorca Souvenir)"
      ]
    },
    "fotos-de-petra": {
      format: "Theatre",
      synopsis: "Play read at Teatre del Mar in Palma and published by Edicions Can Sifre.",
      production: "Staged reading at Teatre del Mar (Palma, 2002). Edicions Can Sifre."
    },
    dissabte: {
      format: "Theatre",
      synopsis: "Play read at Teatre Principal de Palma and published by Edicions Can Sifre.",
      production: "Staged reading at Teatre Principal de Palma (2000). Edicions Can Sifre."
    },
    calor: {
      awardLabel: "Finalist Teatre Principal Award",
      format: "Theatre",
      synopsis: "First play premiered at Teatre del Mar in Palma.",
      awards: ["Finalist for the Teatre Principal Playwriting Award (1996)"],
      production:
        "Premiered at Teatre del Mar (Palma, 1995). Published by the University of the Balearic Islands."
    }
  }
};

const TIMELINE_I18N = {
  es: [
    {
      period: "Actualmente",
      role: "Coordinador de Comunicación",
      place: "Ensenyaments Artístics Superiors de les Illes Balears (EASIB)"
    },
    {
      period: "Desde 2025",
      role: "Miembro del jurado",
      place: "Premi de la Crítica dels Escriptors Valencians"
    },
    {
      period: "Desde 2023",
      role: "Miembro del jurado",
      place: "Premi Born de Teatre"
    },
    {
      period: "2019–2023",
      role: "Director gerente",
      place: "Fundació Teatre Principal de Palma"
    },
    {
      period: "2017–2019",
      role: "Diseñador y coordinador de programas educativos",
      place: "Veus emergents, Ficcions y Tutories teatrals en el Teatre Principal de Palma"
    },
    {
      period: "2015–2017",
      role: "Director",
      place: "Institut d'Estudis Baleàrics (IEB)"
    },
    {
      period: "2013–2015",
      role: "Coordinador del festival",
      place: "Jardí desolat (Palma)"
    },
    {
      period: "2007–2011",
      role: "Delegado de Artes Escénicas",
      place: "Govern de les Illes Balears y representante en el Consejo Estatal de las Artes Escénicas y de la Música (INAEM)"
    },
    {
      period: "Desde 1995",
      role: "Profesor de lengua y literatura catalana",
      place: "Enseñanza secundaria pública (funcionario docente)"
    },
    {
      period: "1993–2008",
      role: "Cofundador y miembro",
      place: "Compañía profesional Teatredequè"
    }
  ],
  en: [
    {
      period: "Present",
      role: "Communications Coordinator",
      place: "Higher Artistic Education of the Balearic Islands (EASIB)"
    },
    {
      period: "Since 2025",
      role: "Jury member",
      place: "Premi de la Crítica dels Escriptors Valencians"
    },
    {
      period: "Since 2023",
      role: "Jury member",
      place: "Premi Born de Teatre"
    },
    {
      period: "2019–2023",
      role: "Managing Director",
      place: "Fundació Teatre Principal de Palma"
    },
    {
      period: "2017–2019",
      role: "Designer & coordinator of educational programmes",
      place: "Veus emergents, Ficcions & Tutories teatrals at Teatre Principal de Palma"
    },
    {
      period: "2015–2017",
      role: "Director",
      place: "Institut d'Estudis Baleàrics (IEB)"
    },
    {
      period: "2013–2015",
      role: "Festival Coordinator",
      place: "Jardí desolat (Palma)"
    },
    {
      period: "2007–2011",
      role: "Performing Arts Delegate",
      place: "Government of the Balearic Islands & representative on the National Performing Arts and Music Council (INAEM)"
    },
    {
      period: "Since 1995",
      role: "Teacher of Catalan Language and Literature",
      place: "Public secondary education (tenured teacher)"
    },
    {
      period: "1993–2008",
      role: "Co-founder & member",
      place: "Professional theatre company Teatredequè"
    }
  ]
};

const PRESS_I18N = {
  es: [
    {
      quote:
        "Una historia de la Historia de este país, una pincelada cargada de muchos elementos y tantos otros rincones y ángulos que, de alguna manera, dibujan con precisión el origen de lo que somos.",
      date: "10 noviembre 2025",
      work: "El arquitecto"
    },
    {
      date: "17 noviembre 2025",
      work: "El arquitecto"
    },
    {
      date: "2025",
      work: "El arquitecto"
    },
    {
      date: "2025",
      work: "El arquitecto"
    },
    {
      date: "20 noviembre 2025",
      work: "El arquitecto"
    },
    {
      quote:
        "Un texto vigoroso, preciso como un bisturí en la disección de las relaciones humanas, ágil en cuanto al ritmo, hábil en la combinación de humor patético, dramatismo sentimental y denuncia social.",
      date: "9 julio 2013",
      work: "Vània"
    }
  ],
  en: [
    {
      quote:
        "A story of the History of this country, a brushstroke packed with elements, corners, and angles that somehow trace with precision the origin of who we are.",
      date: "10 November 2025",
      work: "The Architect"
    },
    {
      quote:
        "We are looking at a polymorphic production that embraces a diversity of forms to fictionalise a true story whose consequences we walk through every day: the streets of Palma.",
      date: "17 November 2025",
      work: "The Architect"
    },
    {
      quote:
        "Overwhelming. How to label it? Better not to, and simply let yourself be carried away. Impeccable cast.",
      date: "2025",
      work: "The Architect"
    },
    {
      quote:
        "The four performers cross the space as if drawing on a scale model: minimal movements, gazes that are inner architecture, gestures containing history.",
      date: "2025",
      work: "The Architect"
    },
    {
      quote:
        "Pep Ramon Cerdà wrote a dramaturgy one might call classic—let's call it 'well-built'—about the life and work of Josep Ferragut, an architect ahead of his time who died in strange circumstances. The actors, impeccable. Everything seamlessly integrated. The pieces fit. Go see it.",
      date: "20 November 2025",
      work: "The Architect"
    },
    {
      quote:
        "A vigorous text, sharp as a scalpel in dissecting human relationships, agile in rhythm, skilful in blending pathetic humour, emotional drama, and social critique.",
      date: "9 July 2013",
      work: "Vània"
    }
  ]
};

const PUBLIC_LINKS_I18N = {
  es: [
    { description: "Perfil de autor y traducciones" },
    { description: "Ficha de autor" },
    { description: "Archivo de obras" },
    { description: "El arquitecto" },
    { label: "Premio Àngel Guimerà 2026", description: "Nit de les Lletres Catalanes" },
    { description: "Histórico Premio Àngel Guimerà" },
    { description: "Aplicación de escritura teatral de software libre" },
    { description: "Edición y prólogo (Lleonard Muntaner Editor)" },
    { description: "Edición (Institut Menorquí d'Estudis)" },
    { description: "Novela infantil (Dolmen Editorial)" },
    { label: "Víctor y el monstruo (libro)", description: "Edición impresa" },
    { description: "Cómic (Disset Edició)" },
    { description: "Blog y archivo del festival" }
  ],
  en: [
    { description: "Author profile & translations" },
    { description: "Author profile" },
    { description: "Archive of plays" },
    { description: "The Architect" },
    { label: "Àngel Guimerà Award 2026", description: "Nit de les Lletres Catalanes" },
    { description: "Àngel Guimerà Award archive" },
    { description: "Open-source playwriting web app" },
    { description: "Edited & introduced (Lleonard Muntaner Editor)" },
    { description: "Edition (Institut Menorquí d'Estudis)" },
    { description: "Children's novel (Dolmen Editorial)" },
    { label: "Victor and the Monster (book)", description: "Print edition" },
    { description: "Graphic novel (Disset Edició)" },
    { description: "Festival blog & archive" }
  ]
};

export function localizeWorks(works, lang) {
  if (lang === "ca") return works;
  const map = WORKS_I18N[lang] || {};
  return works.map((w) => {
    const ov = map[w.id];
    if (!ov) return w;
    const links =
      w.links && (ov.linkLabels || ov.linkDescriptions)
        ? w.links.map((item, idx) => ({
            ...item,
            label: ov.linkLabels?.[idx] ?? item.label,
            description: ov.linkDescriptions?.[idx] ?? item.description
          }))
        : w.links;
    return {
      ...w,
      title: ov.title ?? w.title,
      year: ov.year ?? w.year,
      awardLabel: ov.awardLabel ?? w.awardLabel,
      format: ov.format ?? w.format,
      synopsis: ov.synopsis ?? w.synopsis,
      awards: ov.awards ?? w.awards,
      production: ov.production ?? w.production,
      links
    };
  });
}

export function localizeTimeline(timeline, lang) {
  if (lang === "ca") return timeline;
  return TIMELINE_I18N[lang] || timeline;
}

export function localizePress(pressQuotes, lang) {
  if (lang === "ca") return pressQuotes;
  const overrides = PRESS_I18N[lang];
  if (!overrides) return pressQuotes;
  return pressQuotes.map((item, i) => ({
    ...item,
    ...(overrides[i] || {})
  }));
}

export function localizePublicLinks(publicLinks, lang) {
  if (lang === "ca") return publicLinks;
  const overrides = PUBLIC_LINKS_I18N[lang];
  if (!overrides) return publicLinks;
  return publicLinks.map((item, i) => ({
    ...item,
    ...(overrides[i] || {})
  }));
}
