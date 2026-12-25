/* ============================================================
   profesion-IA · datos del test (opciones, textos y perfiles)
   ============================================================ */
'use strict';

const WEIGHTS = { m: 0.35, p: 0.30, d: 0.35 };

const OPTIONS = {
  m: [
    { value: 3, title: 'Con las manos, el cuerpo o en terreno', desc: 'Obra, clínica, taller, campo o atención presencial: sin tu presencia física, el trabajo no ocurre.' },
    { value: 2, title: 'Híbrido: presencia + pantalla', desc: 'Parte del trabajo ocurre con personas, equipos o en terreno; otra parte, frente a la pantalla.' },
    { value: 1, title: 'Mayormente frente a la pantalla', desc: 'Hay algo de presencia o terreno, pero el núcleo de tu trabajo es digital.' },
    { value: 0, title: 'Casi todo remoto y digital', desc: 'Lo que haces viaja por internet: no necesitas tocar nada ni estar en el lugar.' }
  ],
  p: [
    { value: 3, title: 'Se sigue pagando aunque haya crisis', desc: 'Es salud, comida, techo, luz, seguridad o cuidado de alguien. No se puede dejar de lado.' },
    { value: 2, title: 'Es importante, pero se puede postergar', desc: 'Se valora, aunque familias y empresas pueden recortarlo o aplazarlo cuando la economía aprieta.' },
    { value: 1, title: 'Es de lo primero que se recorta', desc: 'Ocio, estética, restaurantes o servicios que pueden esperar. En crisis, cae la demanda.' },
    { value: 0, title: 'Solo si sobra presupuesto', desc: 'Depende del gasto discrecional: si hay dinero, hay trabajo; si no, casi desaparece.' }
  ],
  d: [
    { value: 3, title: 'Crece fuerte', desc: 'Envejecimiento, infraestructura, alimentos o necesidades que van en aumento.' },
    { value: 2, title: 'Crece o se mantiene firme', desc: 'Hay necesidad estructural; puede crecer más lento o depender del ciclo económico.' },
    { value: 1, title: 'Estable, con presión', desc: 'No desaparece, pero hay mucha oferta, menos gente que la necesita o un cambio demográfico en contra.' },
    { value: 0, title: 'Va a caer', desc: 'Depende de algo que se está reduciendo o de una demanda que se contrae.' }
  ],
  routine: [
    { value: 0, title: 'Casi nada', desc: 'Mi día es sobre todo presencia, manos, relaciones o decisiones en el mundo real.' },
    { value: 1, title: 'Una parte', desc: 'Hay algo de redactar, resumir, buscar, registrar o completar información.' },
    { value: 2, title: 'Más o menos la mitad', desc: 'Bastante de mi día es producir, revisar o procesar información frente a una pantalla.' },
    { value: 3, title: 'Casi todo', desc: 'Si una IA hiciera mis tareas repetitivas, quedaría muy poco de mi día.' }
  ],
  stage: [
    { value: 'estudiante', title: 'Estudiando o a punto de empezar', desc: 'Todavía no trabajo o estoy en los primeros ciclos y prácticas.' },
    { value: 'buscando', title: 'Buscando mi primer empleo', desc: '0–2 años de experiencia: estoy tocando la puerta.' },
    { value: 'experiencia', title: 'Con experiencia', desc: '3–8 años trabajando en mi profesión.' },
    { value: 'senior', title: 'Senior, independiente o con equipo', desc: 'Más de 8 años, trabajo por mi cuenta o lidero un equipo.' }
  ],
  anchor: [
    { value: 'manos', title: 'Manos y presencia física', desc: 'Tocar, operar, construir, moverme en el mundo real.' },
    { value: 'personas', title: 'Trato y confianza', desc: 'Leer a alguien, negociar, acompañar, calmar.' },
    { value: 'firma', title: 'Responsabilidad y criterio', desc: 'Firmar, decidir y responder por las consecuencias.' },
    { value: 'contexto', title: 'Experiencia y contexto', desc: 'Saber qué pregunta hacer y adaptar el conocimiento a cada caso.' },
    { value: 'ninguna', title: 'Todavía ninguna clara', desc: 'Siento que la IA ya hace gran parte de lo que hago.' }
  ]
};

const FILTERS = [
  {
    key: 'm',
    num: '01',
    label: 'Manos, cuerpo o presencia',
    weightLabel: '35%',
    notes: {
      3: 'Ocurre sobre todo en el mundo físico o frente a personas.',
      2: 'Híbrido: parte presencial, parte pantalla.',
      1: 'Mayormente pantalla, con algo de presencia.',
      0: 'Casi todo digital y a distancia.'
    }
  },
  {
    key: 'p',
    num: '02',
    label: 'Pago en crisis',
    weightLabel: '30%',
    notes: {
      3: 'Esencial: se sigue pagando aunque la economía apriete.',
      2: 'Importante, pero se puede postergar.',
      1: 'De lo primero que se recorta en una crisis.',
      0: 'Solo se paga si sobra presupuesto.'
    }
  },
  {
    key: 'd',
    num: '03',
    label: 'Demanda futura',
    weightLabel: '35%',
    notes: {
      3: 'Crece fuerte por envejecimiento o necesidad estructural.',
      2: 'Firme o en crecimiento moderado.',
      1: 'Estable, con presión demográfica o de oferta.',
      0: 'Demanda en caída.'
    }
  }
];

const STEP_META = [
  {
    kicker: 'Paso 1 de 7 · Tu punto de partida',
    title: '¿Cuál es tu profesión u oficio?',
    help: 'Elige la que más se parezca a lo que haces o quieres hacer. Con eso preparamos una lectura inicial que puedes ajustar.'
  },
  {
    kicker: 'Paso 2 de 7 · Filtro 1 de 3',
    title: '¿Dónde ocurre la mayor parte de tu trabajo?',
    help: 'Piensa en tu día real, no en el nombre del título. ¿Cuánto ocurre en el mundo físico o frente a personas?'
  },
  {
    kicker: 'Paso 3 de 7 · Filtro 2 de 3',
    title: 'Si la economía entra en crisis, ¿qué pasa con lo que haces?',
    help: 'Imagina que las familias y las empresas tienen que recortar. ¿Qué lugar ocupa tu trabajo en esa lista?'
  },
  {
    kicker: 'Paso 4 de 7 · Filtro 3 de 3',
    title: '¿Qué le va a pasar a la demanda en 10 o 20 años?',
    help: 'Mira la tendencia de fondo: envejecimiento, natalidad, infraestructura, alimentos, tecnología. ¿Va a haber más o menos gente que lo necesite?'
  },
  {
    kicker: 'Paso 5 de 7 · Tu puerta de entrada',
    title: '¿Cuánto de tu día es trabajo que una IA ya podría hacer?',
    help: 'Piensa en tareas concretas: redactar, resumir, revisar, llenar planillas, buscar información, responder mensajes. No en lo que sabes, sino en cómo se ve un día normal.'
  },
  {
    kicker: 'Paso 6 de 7 · Tu momento',
    title: '¿En qué etapa estás hoy?',
    help: 'La misma profesión no se juega igual al entrar que después de años de experiencia. Esto cambia el consejo, no el puntaje.'
  },
  {
    kicker: 'Paso 7 de 7 · Tu ancla',
    title: '¿Qué parte de tu trabajo te cuesta más imaginar delegando a una IA?',
    help: 'Elige la que más pesa en tu caso. Si hoy no ves ninguna, también es una respuesta valiosa.'
  }
];

const ZONES = {
  high: {
    label: 'Exposición alta',
    bright: 'var(--red-bright)',
    diagnosis: 'Tu profesión está en la zona más expuesta. No significa que desaparezca: significa que una parte grande del trabajo tal como existe hoy puede ser absorbida por la IA. Tu prioridad es moverte hacia la parte de manos, personas o responsabilidad.'
  },
  gray: {
    label: 'Zona gris',
    bright: 'var(--amber-bright)',
    diagnosis: 'Hay una parte de tu profesión que se automatiza y otra que puede resistir. El resultado depende mucho de la rama, del puesto y de cuánto te muevas hacia el lado humano, físico o de responsabilidad.'
  },
  mid: {
    label: 'Resistencia con matices',
    bright: 'var(--teal-bright)',
    diagnosis: 'Tu profesión tiene un ancla fuerte, pero no es un escudo completo. La IA puede comerse las tareas de entrada; tu ventaja está en desarrollar criterio, presencia y especialización.'
  },
  strong: {
    label: 'Alta resistencia',
    bright: 'var(--green-bright)',
    diagnosis: 'Tu profesión pasa bien los tres filtros. Eso te da tiempo, no una garantía: si todos corren hacia lo mismo, la saturación y los sueldos bajos también son un riesgo.'
  },
  split: {
    label: 'Alta resistencia, pero dividida',
    bright: 'var(--green-bright)',
    diagnosis: 'Tu profesión tiene un núcleo fuerte, pero no toda la carrera resiste igual: una parte ya está muy expuesta y otra se queda. Tu resultado depende de hacia qué lado te muevas.'
  }
};

const EXPOSURE_LEVELS = [
  { label: 'Baja', short: 'Baja' },
  { label: 'Media', short: 'Media' },
  { label: 'Alta', short: 'Alta' },
  { label: 'Muy alta', short: 'Muy alta' }
];

const STAGE_LABELS = {
  estudiante: 'Estudiando o por empezar',
  buscando: 'Primer empleo (0–2 años)',
  experiencia: 'Con experiencia (3–8 años)',
  senior: 'Senior / independiente'
};

const ENTRY_LEADS = {
  estudiante: 'Estás por entrar: tu riesgo no es la profesión completa, sino la puerta junior.',
  buscando: 'Estás en la etapa donde la puerta de entrada se cierra más rápido.',
  experiencia: 'Tu experiencia te da margen, pero no te aísla.',
  senior: 'Estás del lado protegido de la puerta; tu riesgo es que tu trabajo se vuelva burocracia delegable.'
};

const ENTRY_BODIES = [
  'Casi nada de tu día es información repetitiva: tu valor está en el mundo físico, las personas o la decisión.',
  'Una parte de tu día es información repetible. La IA puede absorberla, pero el núcleo de tu trabajo no.',
  'Más o menos la mitad de tu día es producir o revisar información. Automatiza esa parte antes de que lo haga otro.',
  'Casi todo tu día es trabajo de información repetitivo. Es el puesto más expuesto: muévete hacia la parte de tu profesión que exige presencia, trato o responsabilidad.'
];

const STAGE_PLAN = {
  estudiante: 'No elijas solo por el nombre de la carrera. Revisa la malla, si usan IA en clase y qué porcentaje de graduados trabaja en lo que estudió al año. Y busca práctica real desde el primer semestre.',
  buscando: 'No esperes el puesto perfecto: busca uno donde aprendas al lado de alguien con experiencia y toques la parte real del trabajo. Tu primer empleo es una pasantía extendida.',
  experiencia: 'Tu ventaja es el criterio. Úsala para dirigir agentes de IA y hacer más rápido lo repetitivo; no compitas en velocidad con una máquina.',
  senior: 'No vendas solo horas: empaqueta tu criterio en especialización, servicios o un equipo que use IA para producir más. Tu experiencia vale más cuando decides qué se hace y qué no.'
};

const ANCHOR_PLAN = {
  manos: 'Aumenta tu exposición al mundo físico: práctica supervisada, terreno, turnos reales o certificaciones técnicas. Lo que se hace con las manos se aprende haciéndolo.',
  personas: 'Entrena lo que más cuesta reemplazar: conversaciones difíciles, negociación, cuidado y trato con clientes o pacientes. La confianza se construye en persona.',
  firma: 'Acércate a los puestos donde alguien tiene que firmar, decidir y hacerse cargo. Asume más responsabilidad y aprende a supervisar lo que produce la IA.',
  contexto: 'Especialízate en un nicho donde el contexto lo sea todo. Usa la IA para informarte mejor y decidir más rápido, no para tercerizar tu criterio.',
  ninguna: 'Construye un ancla desde ya: elige una tarea de tu campo que pase por manos, personas, responsabilidad o contexto, y empieza a practicarla esta semana.'
};

const ROUTINE_PLAN = [
  'Aprende a usar IA como apoyo para agenda, reportes y comunicación. No dejes que otros ganen velocidad a tu costa.',
  'Usa IA para resolver lo administrativo y pide más tareas de terreno, trato o decisión. La parte repetitiva no debería ser tu trabajo principal.',
  'Automatiza tu parte repetitiva ahora: aprende a usar IA para hacerla en minutos y dedica ese tiempo a la parte que sí te diferencia.',
  'Tu puesto actual es el más expuesto. Pon fecha a un movimiento concreto hacia la parte de tu profesión que exige presencia, trato o responsabilidad; no esperes a que el cambio te alcance.'
];

const ANCHOR_TEXT = {
  manos: 'Tu presencia física y las tareas que se hacen con las manos en el mundo real.',
  personas: 'El trato humano: leer, negociar, acompañar, calmar y generar confianza.',
  firma: 'La responsabilidad de decidir y responder por las consecuencias.',
  contexto: 'Tu experiencia para leer situaciones y adaptar el conocimiento a cada caso.',
  ninguna: 'Todavía no identificas una parte claramente tuya. Eso es una alerta: necesitas construir un ancla.'
};

const CUSTOM_AUTO = [
  'Aunque tu día no es de pantalla, la IA ya puede apoyar la planificación, la redacción, los presupuestos y la administración alrededor de tu trabajo.',
  'Las tareas administrativas y de información que rodean tu trabajo: mensajes, presupuestos, reportes, agenda o documentación.',
  'La parte rutinaria de tu día: redactar, resumir, revisar, llenar, buscar o procesar información frente a una pantalla.',
  'Casi todo lo que haces frente a una pantalla: redactar, resumir, revisar, llenar, buscar o procesar información repetitiva.'
];

const CUSTOM_MOVE = 'Busca la versión de tu trabajo que ocurre en el mundo físico, con personas o donde alguien tiene que firmar y responder. Si tu tarea principal se puede hacer en 10 segundos con un buen prompt, especialízate en la parte que no.';

const TRAP_COPY = {
  high: {
    lead: 'Que tu profesión pase los filtros no te vuelve invulnerable.',
    body: 'Si todos corren hacia las mismas carreras «seguras», se llenan y pagan peor. Y lo que hoy las protege —que la IA todavía no tiene manos— puede cambiar con los robots. La protección te da tiempo; lo que hagas con ese tiempo es lo que importa.'
  },
  base: {
    lead: 'Si todos corren hacia las mismas carreras «seguras», se llenan y pagan peor.',
    body: 'Varias de las profesiones más protegidas son históricamente de las que menos pagan. Y lo que hoy las protege —que la IA todavía no tiene manos— puede cambiar con los robots. La protección te da tiempo; lo que hagas con ese tiempo es lo que importa.'
  }
};
