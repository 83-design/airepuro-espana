export type Language = 'es' | 'en' | 'ru';

export type PartId = 'casing' | 'filters' | 'evaporator' | 'turbine' | 'drain';

export type SymptomId =
  | 'smell'
  | 'weak_cooling'
  | 'leaking'
  | 'noise'
  | 'preventive'
  | 'allergies';

export type UnitType = 'split' | 'conductos';

export interface RegionConfig {
  id: string;
  name: string;
  province: string;
  responseTime: Record<Language, string>;
}

/**
 * Easily editable list of service coverage regions in Spain.
 */
export const SERVICE_REGIONS: RegionConfig[] = [
  {
    id: 'valencia',
    name: 'Valencia',
    province: 'Comunidad Valenciana',
    responseTime: {
      es: 'Hoy / Mañana',
      en: 'Today / Tomorrow',
      ru: 'Сегодня / Завтра',
    },
  },
  {
    id: 'alicante',
    name: 'Alicante',
    province: 'Costa Blanca',
    responseTime: {
      es: '24h',
      en: '24h',
      ru: '24ч',
    },
  },
  {
    id: 'malaga',
    name: 'Málaga',
    province: 'Costa del Sol',
    responseTime: {
      es: '24h',
      en: '24h',
      ru: '24ч',
    },
  },
  {
    id: 'barcelona',
    name: 'Barcelona',
    province: 'Cataluña',
    responseTime: {
      es: 'Hoy / Mañana',
      en: 'Today / Tomorrow',
      ru: 'Сегодня / Завтра',
    },
  },
  {
    id: 'madrid',
    name: 'Madrid',
    province: 'Comunidad de Madrid',
    responseTime: {
      es: 'Hoy / Mañana',
      en: 'Today / Tomorrow',
      ru: 'Сегодня / Завтра',
    },
  },
];

export const PART_TO_SYMPTOM: Record<PartId, SymptomId[]> = {
  casing: ['preventive'],
  filters: ['allergies'],
  evaporator: ['weak_cooling'],
  turbine: ['smell', 'noise'],
  drain: ['leaking'],
};

export interface PartInfo {
  id: PartId;
  name: Record<Language, string>;
  shortLabel: Record<Language, string>;
  accumulates: Record<Language, string>;
  healthImpact: Record<Language, string>;
  acImpact: Record<Language, string>;
  severity: 'high' | 'critical' | 'medium';
}

export const AC_PARTS: Record<PartId, PartInfo> = {
  casing: {
    id: 'casing',
    name: {
      es: 'Carcasa y lamas',
      en: 'Front Panel & Louvers',
      ru: 'Передняя панель и жалюзи',
    },
    shortLabel: {
      es: '1. Carcasa',
      en: '1. Casing',
      ru: '1. Корпус',
    },
    accumulates: {
      es: 'Polvo fino, grasa ambiental y esporas adheridas a las rejillas de salida.',
      en: 'Fine dust, airborne grease, and spores clinging to the air outlet louvers.',
      ru: 'Мелкая пыль, бытовой жир и споры, оседающие на жалюзи и верхней решетке.',
    },
    healthImpact: {
      es: 'Dispersa micropartículas irritantes directamente hacia la zona de descanso.',
      en: 'Blows irritating microparticles directly toward your living and sleeping area.',
      ru: 'Разносит раздражающие микрочастицы прямо в зону отдыха и сна.',
    },
    acImpact: {
      es: 'Obstruye el flujo de salida y fuerza los motores de las lamas.',
      en: 'Restricts airflow direction and strains the louver stepper motors.',
      ru: 'Нарушает направление потока и перегружает приводы шторок.',
    },
    severity: 'medium',
  },
  filters: {
    id: 'filters',
    name: {
      es: 'Filtros de malla',
      en: 'Mesh Filters',
      ru: 'Сетчатые фильтры',
    },
    shortLabel: {
      es: '2. Filtros',
      en: '2. Filters',
      ru: '2. Фильтры',
    },
    accumulates: {
      es: 'Capas densas de polvo doméstico, ácaros, polen y pelo de mascotas.',
      en: 'Thick layers of household dust, dust mites, pollen, and pet dander.',
      ru: 'Плотный слой бытовой пыли, пылевых клещей, пыльцы и шерсти животных.',
    },
    healthImpact: {
      es: 'Desencadena alergias, rinitis, picor de ojos y crisis de asma.',
      en: 'Triggers allergies, rhinitis, itchy eyes, and asthma flare-ups.',
      ru: 'Вызывает аллергию, ринит, раздражение глаз и обострение астмы.',
    },
    acImpact: {
      es: 'Reduce la entrada de aire hasta un 40% y dispara el consumo eléctrico.',
      en: 'Cuts air intake by up to 40% and spikes electricity consumption.',
      ru: 'Снижает приток воздуха до 40% и резко повышает расход энергии.',
    },
    severity: 'high',
  },
  evaporator: {
    id: 'evaporator',
    name: {
      es: 'Evaporador (Radiador)',
      en: 'Evaporator Coil',
      ru: 'Испаритель (Радиатор)',
    },
    shortLabel: {
      es: '3. Evaporador',
      en: '3. Evaporator',
      ru: '3. Испаритель',
    },
    accumulates: {
      es: 'Biopelícula húmeda, bacterias, hongos y suciedad incrustada entre las aletas de aluminio.',
      en: 'Damp biofilm, bacteria, fungi, and compacted grime between aluminum fins.',
      ru: 'Влажная биопленка, бактерии, грибок и грязь между алюминиевыми ребрами.',
    },
    healthImpact: {
      es: 'Riesgo de proliferación bacteriana (incl. Legionella) en ambiente húmedo.',
      en: 'Risk of bacterial growth (including Legionella) in damp coils.',
      ru: 'Риск размножения бактерий (вкл. легионеллу) во влажной среде.',
    },
    acImpact: {
      es: 'Pérdida de frío, +30% en la factura de luz y sobrecalentamiento del compresor.',
      en: 'Weak cooling, +30% electricity bill, and compressor overheating/failure.',
      ru: 'Потеря холода, +30% к счету за свет и риск поломки компрессора.',
    },
    severity: 'critical',
  },
  turbine: {
    id: 'turbine',
    name: {
      es: 'Turbina (Ventilador)',
      en: 'Blower Turbine',
      ru: 'Турбина (Вентилятор)',
    },
    shortLabel: {
      es: '4. Turbina',
      en: '4. Turbine',
      ru: '4. Турбина',
    },
    accumulates: {
      es: 'Colonias de moho negro en cada álabe del rotor por condensación constante.',
      en: 'Black mold colonies on every rotor blade due to constant condensation.',
      ru: 'Колонии черной плесени на каждой лопасти ротора из-за конденсата.',
    },
    healthImpact: {
      es: 'Esparce esporas de moho y mal olor a humedad por toda la habitación.',
      en: 'Spreads mold spores and musty, sour odors across the entire room.',
      ru: 'Разбрасывает споры плесени и кислый запах сырости по всей комнате.',
    },
    acImpact: {
      es: 'Desequilibra el rotor provocando vibraciones, ruido y pérdida de caudal.',
      en: 'Unbalances the rotor, causing noise, vibration, and weak airflow.',
      ru: 'Разбалансирует ротор: появляется гул, вибрация и падает поток.',
    },
    severity: 'critical',
  },
  drain: {
    id: 'drain',
    name: {
      es: 'Bandeja de drenaje',
      en: 'Drain Pan & Line',
      ru: 'Дренажный поддон',
    },
    shortLabel: {
      es: '5. Drenaje',
      en: '5. Drain Pan',
      ru: '5. Дренаж',
    },
    accumulates: {
      es: 'Lodo viscoso (biofilm), algas verdes y tapones que bloquean el desagüe.',
      en: 'Slimy biofilm sludge, green algae, and clogs blocking the drain outlet.',
      ru: 'Вязкая слизь (биофильм), зеленоватый налет и пробки в стоке.',
    },
    healthImpact: {
      es: 'Foco de malos olores persistentes y humedad en paredes.',
      en: 'Source of persistent foul odors and dampness on interior walls.',
      ru: 'Источник стойкого запаха и сырости на стенах.',
    },
    acImpact: {
      es: 'Desbordamiento y goteo de agua sucia por la pared y el suelo.',
      en: 'Overflow and dirty water leaking down your wall and floor.',
      ru: 'Перелив и протечка грязной воды прямо по стене.',
    },
    severity: 'high',
  },
};

export interface SymptomOption {
  id: SymptomId;
  label: Record<Language, string>;
  tag: Record<Language, string>;
}

export const SYMPTOMS: SymptomOption[] = [
  {
    id: 'smell',
    label: {
      es: 'Mal olor al encender',
      en: 'Bad smell on startup',
      ru: 'Неприятный запах',
    },
    tag: {
      es: 'Moho en turbina',
      en: 'Mold in turbine',
      ru: 'Плесень на турбине',
    },
  },
  {
    id: 'weak_cooling',
    label: {
      es: 'Enfría poco',
      en: 'Weak cooling',
      ru: 'Слабо охлаждает',
    },
    tag: {
      es: '+30% consumo luz',
      en: '+30% power bill',
      ru: '+30% к счету за свет',
    },
  },
  {
    id: 'leaking',
    label: {
      es: 'Gotea agua',
      en: 'Water leaking',
      ru: 'Течет вода',
    },
    tag: {
      es: 'Drenaje atascado',
      en: 'Clogged drain',
      ru: 'Засор дренажа',
    },
  },
  {
    id: 'noise',
    label: {
      es: 'Hace ruido / vibra',
      en: 'Noisy / vibrating',
      ru: 'Шумит / вибрирует',
    },
    tag: {
      es: 'Rotor sucio',
      en: 'Dirty rotor',
      ru: 'Грязь на лопастях',
    },
  },
  {
    id: 'preventive',
    label: {
      es: 'Hace tiempo sin limpiar',
      en: 'Preventive cleaning',
      ru: 'Давно не чистили',
    },
    tag: {
      es: 'Revisión anual',
      en: 'Annual care',
      ru: 'Профилактика',
    },
  },
  {
    id: 'allergies',
    label: {
      es: 'Alergias en casa',
      en: 'Allergies at home',
      ru: 'Аллергия дома',
    },
    tag: {
      es: 'Filtros y ácaros',
      en: 'Filters & mites',
      ru: 'Пыль и аллергены',
    },
  },
];

export const TRANSLATIONS: Record<
  Language,
  {
    nav: {
      anatomy: string;
      calculator: string;
      process: string;
      coverage: string;
      cta: string;
    };
    hero: {
      badge: string;
      title: string;
      titleAccent: string;
      subtitle: string;
      ctaInspect: string;
      ctaAssemble: string;
      ctaClean: string;
      ctaDirty: string;
      sliderLabel: string;
      orbitHint: string;
      clickToOpenHint: string;
      statusDirty: string;
      statusClean: string;
      partsPrompt: string;
      cardAccumulates: string;
      cardHealth: string;
      cardAcImpact: string;
      cardSelectBtn: string;
      cardSelectedBtn: string;
      closeCard: string;
      angles: {
        front: string;
        left: string;
        right: string;
        top: string;
        auto: string;
      };
    };
    calculator: {
      badge: string;
      title: string;
      subtitle: string;
      step1Title: string;
      step1Synced: string;
      step2Title: string;
      unitsLabel: string;
      typeLabel: string;
      splitLabel: string;
      conductosLabel: string;
      step3Title: string;
      estimatedTotal: string;
      perUnit: string;
      discountApplied: string;
      savingsTitle: string;
      savingsDesc: string;
      savingsPerYear: string;
      whatsappCta: string;
      whatsappNote: string;
      warrantyBadge: string;
    };
    process: {
      badge: string;
      title: string;
      subtitle: string;
      steps: { title: string; desc: string }[];
    };
    coverage: {
      badge: string;
      title: string;
      subtitle: string;
      available: string;
    };
    trust: {
      badge: string;
      title: string;
      guarantees: { title: string; desc: string }[];
      reviews: { name: string; city: string; text: string }[];
    };
    footer: {
      tagline: string;
      rights: string;
      schedule: string;
    };
    whatsappFloat: string;
  }
> = {
  es: {
    nav: {
      anatomy: 'Ver 3D',
      calculator: 'Presupuesto',
      process: 'Cómo trabajamos',
      coverage: 'Zonas',
      cta: 'Pedir cita',
    },
    hero: {
      badge: 'Tecnología de desinfección sin desmontar de la pared',
      title: '¿Qué respiras cuando enciendes',
      titleAccent: 'tu aire acondicionado?',
      subtitle:
        'Explora el interior de un split en 360°. Gira el modelo, sepáralo por piezas y descubre dónde se esconden el moho negro y las bacterias.',
      ctaInspect: 'Desmontar ahora',
      ctaAssemble: 'Montar equipo',
      ctaClean: 'Limpiar ahora',
      ctaDirty: 'Ver suciedad',
      sliderLabel: 'Despiece 2.5D',
      orbitHint: 'Mueve el cursor o desliza para inclinar · Arrastra cada pieza',
      clickToOpenHint: 'Haz clic para desmontar',
      statusDirty: 'Estado: Sin limpiar (12+ meses)',
      statusClean: 'Estado: Desinfectado con AirePuro',
      partsPrompt: 'Toca cualquier pieza en el modelo 3D para diagnosticar su problema:',
      cardAccumulates: 'Qué se acumula aquí',
      cardHealth: 'Impacto en tu salud',
      cardAcImpact: 'Daño al equipo y consumo',
      cardSelectBtn: 'Tengo este problema',
      cardSelectedBtn: 'Añadido al presupuesto',
      closeCard: 'Cerrar',
      angles: {
        front: 'Frontal',
        left: 'Izquierda',
        right: 'Derecha',
        top: 'Arriba',
        auto: 'Auto 360°',
      },
    },
    calculator: {
      badge: 'Presupuesto instantáneo',
      title: 'Calcula tu limpieza en 3 clics',
      subtitle:
        'Precio transparente sin sorpresas. Si ya seleccionaste piezas arriba, tus síntomas ya están marcados.',
      step1Title: '1. ¿Qué síntomas notas?',
      step1Synced: 'Sincronizado con el visor 3D',
      step2Title: '2. Cantidad y tipo de equipo',
      unitsLabel: 'Número de unidades',
      typeLabel: 'Tipo de sistema',
      splitLabel: 'Split de pared',
      conductosLabel: 'Conductos',
      step3Title: '3. Resumen y ahorro estimado',
      estimatedTotal: 'Precio total estimado',
      perUnit: '/ unidad',
      discountApplied: 'Descuento del 15% por 2+ equipos aplicado',
      savingsTitle: 'Ahorro en tu factura de luz',
      savingsDesc:
        'Un evaporador y turbina limpios recuperan hasta un 30% de eficiencia energética.',
      savingsPerYear: '/ año aprox.',
      whatsappCta: 'Reservar por WhatsApp',
      whatsappNote: 'Respuesta en menos de 10 min · Sin compromiso',
      warrantyBadge: 'Garantía de limpieza: ni una gota en tu pared',
    },
    process: {
      badge: 'Protocolo profesional',
      title: 'Limpieza profunda en 4 pasos',
      subtitle: 'Trabajamos con funda estanca protectora para dejar tu salón impecable.',
      steps: [
        {
          title: 'Protección total',
          desc: 'Cubrimos paredes, muebles y suelo con una funda impermeable profesional.',
        },
        {
          title: 'Desmontaje y química',
          desc: 'Retiramos carcasa, filtros y aplicamos espuma antibacteriana certificada.',
        },
        {
          title: 'Lavado a presión',
          desc: 'Limpiamos turbina, evaporador y bandeja con hidrolimpiadora controlada.',
        },
        {
          title: 'Desinfección y chequeo',
          desc: 'Eliminamos el 99,9% de hongos y comprobamos presión de gas y drenaje.',
        },
      ],
    },
    coverage: {
      badge: 'Cobertura nacional',
      title: 'Técnicos propios en toda España',
      subtitle: 'Desplazamiento gratuito en áreas metropolitanas principales.',
      available: 'Disponible',
    },
    trust: {
      badge: 'Confianza AirePuro',
      title: 'Por qué nos eligen miles de hogares',
      guarantees: [
        {
          title: 'Ni una gota en la pared',
          desc: 'Funda recolectora sellada. Tu pintura y muebles quedan intactos.',
        },
        {
          title: '7 días a la semana',
          desc: 'Atendemos sábados, domingos y festivos sin recargo adicional.',
        },
        {
          title: 'Química biodegradable',
          desc: 'Productos seguros para bebés, embarazadas y mascotas.',
        },
      ],
      reviews: [
        {
          name: 'Carlos Mendoza',
          city: 'Valencia',
          text: 'El agua que salió de la turbina era negra. Ahora enfría el doble y desapareció el olor a humedad.',
        },
        {
          name: 'Elena Navarro',
          city: 'Málaga',
          text: 'Muy cuidadosos con la pared blanca. En 45 minutos dejaron los dos splits como nuevos.',
        },
        {
          name: 'David Ruiz',
          city: 'Madrid',
          text: 'Tenía el drenaje atascado y goteaba. Vinieron el mismo domingo y lo solucionaron al momento.',
        },
      ],
    },
    footer: {
      tagline: 'Especialistas en higienización y eficiencia de climatización.',
      rights: 'Todos los derechos reservados.',
      schedule: 'Lun – Dom: 08:00 – 21:00',
    },
    whatsappFloat: 'WhatsApp directo',
  },
  en: {
    nav: {
      anatomy: '3D View',
      calculator: 'Quote',
      process: 'Process',
      coverage: 'Areas',
      cta: 'Book now',
    },
    hero: {
      badge: 'Deep sanitization without removing the unit from your wall',
      title: 'What are you breathing when you turn on',
      titleAccent: 'your air conditioner?',
      subtitle:
        'Explore a split AC in full 360° 3D. Rotate, explode all 5 internal parts, and see where black mold and bacteria hide.',
      ctaInspect: 'Explode View',
      ctaAssemble: 'Assemble Unit',
      ctaClean: 'Clean Now',
      ctaDirty: 'Show Dirt',
      sliderLabel: '2.5D Explode',
      orbitHint: 'Move cursor or swipe to tilt · Drag any part to inspect',
      clickToOpenHint: 'Click to inspect inside',
      statusDirty: 'Status: Uncleaned (12+ months)',
      statusClean: 'Status: Sanitized by AirePuro',
      partsPrompt: 'Tap any 3D component to inspect its contamination & impact:',
      cardAccumulates: 'What builds up here',
      cardHealth: 'Health impact',
      cardAcImpact: 'AC damage & energy bill',
      cardSelectBtn: 'I have this issue',
      cardSelectedBtn: 'Added to quote',
      closeCard: 'Close',
      angles: {
        front: 'Front',
        left: 'Left',
        right: 'Right',
        top: 'Top',
        auto: 'Auto 360°',
      },
    },
    calculator: {
      badge: 'Instant Quote',
      title: 'Build your cleaning request in 3 clicks',
      subtitle:
        'Transparent pricing with volume discounts. Parts selected in the 3D view sync automatically.',
      step1Title: '1. Select your symptoms',
      step1Synced: 'Synced from 3D inspector',
      step2Title: '2. Units & system type',
      unitsLabel: 'Number of units',
      typeLabel: 'System type',
      splitLabel: 'Wall Split',
      conductosLabel: 'Ducted AC',
      step3Title: '3. Summary & estimated savings',
      estimatedTotal: 'Estimated total price',
      perUnit: '/ unit',
      discountApplied: '15% multi-unit discount applied (2+ units)',
      savingsTitle: 'Electricity bill savings',
      savingsDesc:
        'A clean evaporator and turbine restore up to 30% of cooling efficiency.',
      savingsPerYear: '/ year approx.',
      whatsappCta: 'Book via WhatsApp',
      whatsappNote: 'Reply in under 10 mins · No obligation',
      warrantyBadge: 'Cleanliness guarantee: zero drops on your walls',
    },
    process: {
      badge: 'Certified Protocol',
      title: 'Deep cleaning in 4 steps',
      subtitle: 'We use a sealed waterproof catchment bag so your room stays spotless.',
      steps: [
        {
          title: 'Full wall protection',
          desc: 'We wrap the unit, walls, and nearby furniture with a waterproof cover.',
        },
        {
          title: 'Disassembly & foam',
          desc: 'We remove casing & filters and apply certified antibacterial foam.',
        },
        {
          title: 'Pressure rinsing',
          desc: 'Controlled high-pressure wash of the turbine, coil, and drain pan.',
        },
        {
          title: 'Sanitization & check',
          desc: '99.9% mold & bacteria removal plus refrigerant & drain line check.',
        },
      ],
    },
    coverage: {
      badge: 'Spain Coverage',
      title: 'Local technicians across Spain',
      subtitle: 'Zero travel fee in major metropolitan areas.',
      available: 'Available',
    },
    trust: {
      badge: 'AirePuro Guarantee',
      title: 'Why thousands of homes trust us',
      guarantees: [
        {
          title: 'Zero mess on walls',
          desc: 'Sealed catchment funnel keeps your paint and furniture completely dry.',
        },
        {
          title: 'Open 7 days a week',
          desc: 'We work Saturdays, Sundays, and holidays with no extra surcharge.',
        },
        {
          title: 'Eco-safe formulas',
          desc: 'Biodegradable disinfectants safe for babies, pets, and allergy sufferers.',
        },
      ],
      reviews: [
        {
          name: 'Carlos Mendoza',
          city: 'Valencia',
          text: 'The water coming off the turbine was pitch black. Now it cools twice as fast with zero smell.',
        },
        {
          name: 'Elena Navarro',
          city: 'Málaga',
          text: 'Super careful with our white walls. Two split units cleaned like brand new in 45 minutes.',
        },
        {
          name: 'David Ruiz',
          city: 'Madrid',
          text: 'Our drain was clogged and leaking. They came on Sunday and fixed it on the spot.',
        },
      ],
    },
    footer: {
      tagline: 'Specialists in AC sanitization and energy efficiency.',
      rights: 'All rights reserved.',
      schedule: 'Mon – Sun: 08:00 – 21:00',
    },
    whatsappFloat: 'WhatsApp',
  },
  ru: {
    nav: {
      anatomy: '3D-разбор',
      calculator: 'Калькулятор',
      process: 'Этапы',
      coverage: 'Города',
      cta: 'Заказать',
    },
    hero: {
      badge: 'Глубокая дезинфекция без демонтажа со стены',
      title: 'Чем вы дышите, когда включаете',
      titleAccent: 'свой кондиционер?',
      subtitle:
        'Изучите сплит-систему в 360° 3D. Вращайте модель, разберите её на 5 слоёв и посмотрите, где прячутся чёрная плесень и бактерии.',
      ctaInspect: 'Разобрать',
      ctaAssemble: 'Собрать блок',
      ctaClean: 'Очистить сейчас',
      ctaDirty: 'Показать грязь',
      sliderLabel: 'Разборка 2.5D',
      orbitHint: 'Двигайте курсор или палец для наклона · Тяните детали с физикой',
      clickToOpenHint: 'Нажми, чтобы заглянуть внутрь',
      statusDirty: 'Состояние: Без чистки (12+ мес.)',
      statusClean: 'Состояние: Очищено AirePuro',
      partsPrompt: 'Нажмите на любую 3D-деталь, чтобы узнать о проблеме:',
      cardAccumulates: 'Что здесь скапливается',
      cardHealth: 'Влияние на здоровье',
      cardAcImpact: 'Вред технике и счёт за свет',
      cardSelectBtn: 'Выбрать эту проблему',
      cardSelectedBtn: 'Добавлено в заявку',
      closeCard: 'Закрыть',
      angles: {
        front: 'Спереди',
        left: 'Слева',
        right: 'Справа',
        top: 'Сверху',
        auto: 'Авто-обзор',
      },
    },
    calculator: {
      badge: 'Конструктор заявки',
      title: 'Рассчитайте стоимость за 3 клика',
      subtitle:
        'Честная цена со скидкой от 2 блоков. Детали, выбранные в 3D-сцене, уже учтены.',
      step1Title: '1. Выберите симптомы',
      step1Synced: 'Синхронизировано с 3D',
      step2Title: '2. Количество и тип блоков',
      unitsLabel: 'Количество кондиционеров',
      typeLabel: 'Тип системы',
      splitLabel: 'Настенный Split',
      conductosLabel: 'Канальный (Conductos)',
      step3Title: '3. Итоговый расчёт и выгода',
      estimatedTotal: 'Ориентировочная цена',
      perUnit: '/ блок',
      discountApplied: 'Применена скидка 15% при заказе от 2 блоков',
      savingsTitle: 'Экономия на счете за свет',
      savingsDesc:
        'Чистый испаритель и турбина возвращают до 30% холодопроизводительности.',
      savingsPerYear: '/ год примерно',
      whatsappCta: 'Отправить в WhatsApp',
      whatsappNote: 'Ответ за 10 минут · Без предоплаты',
      warrantyBadge: 'Гарантия чистоты: ни капли грязи на стенах',
    },
    process: {
      badge: 'Технология работы',
      title: 'Профессиональная чистка за 4 шага',
      subtitle: 'Используем герметичный сервисный чехол — обои и мебель останутся сухими.',
      steps: [
        {
          title: 'Защита стен и мебели',
          desc: 'Надеваем специальный водонепроницаемый чехол с отводом воды в ёмкость.',
        },
        {
          title: 'Разборка и антибактериальная химия',
          desc: 'Снимаем панель, фильтры и наносим сертифицированную пену от плесени.',
        },
        {
          title: 'Промывка под давлением',
          desc: 'Вымываем турбину, радиатор и дренажный поддон контролируемой струёй.',
        },
        {
          title: 'Дезинфекция и проверка фреона',
          desc: 'Уничтожаем 99,9% бактерий и проверяем давление фреона и дренаж.',
        },
      ],
    },
    coverage: {
      badge: 'География работы',
      title: 'Работаем по главным регионам Испании',
      subtitle: 'Бесплатный выезд мастера в черте города.',
      available: 'Выезд сегодня',
    },
    trust: {
      badge: 'Гарантии качества',
      title: 'Почему выбирают AirePuro España',
      guarantees: [
        {
          title: 'Ни капли на стенах',
          desc: 'Герметичный кожух защищает покраску, шторы и мебель.',
        },
        {
          title: 'Работаем без выходных',
          desc: 'Выезжаем в субботу, воскресенье и праздники без наценки.',
        },
        {
          title: 'Безопасная химия',
          desc: 'Биоразлагаемые составы без резкого запаха, безопасны для детей.',
        },
      ],
      reviews: [
        {
          name: 'Карлос Мендоса',
          city: 'Валенсия',
          text: 'Вода с турбины текла просто чёрная. После чистки холод стал мощнее, запах ушёл сразу.',
        },
        {
          name: 'Елена Наварро',
          city: 'Малага',
          text: 'Очень аккуратно закрыли белую стену чехлом. За 45 минут два сплита стали как новые.',
        },
        {
          name: 'Давид Руис',
          city: 'Мадрид',
          text: 'Подтекал дренаж на пол. Приехали в воскресенье и всё прочистили за один визит.',
        },
      ],
    },
    footer: {
      tagline: 'Профессиональная чистка и дезинфекция кондиционеров в Испании.',
      rights: 'Все права защищены.',
      schedule: 'Пн – Вс: 08:00 – 21:00',
    },
    whatsappFloat: 'Написать в WhatsApp',
  },
};
