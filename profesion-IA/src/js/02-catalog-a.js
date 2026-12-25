/* ============================================================
   profesion-IA · catálogo de profesiones (parte A)
   Las respuestas sugeridas son una lectura inicial editable,
   no una medición oficial ni una predicción individual.
   ============================================================ */
'use strict';

const GROUPS = [
  { id: 'salud', label: 'Salud y cuidado' },
  { id: 'oficios', label: 'Oficios e infraestructura' },
  { id: 'campo', label: 'Campo y alimentos' },
  { id: 'educacion', label: 'Educación y sociedad' },
  { id: 'negocios', label: 'Derecho, gestión y negocios' },
  { id: 'tech', label: 'Tecnología, ingeniería y diseño' },
  { id: 'servicios', label: 'Servicios y bienestar' }
];

const PROFESSIONS_A = [
  {
    id: 'enfermeria', group: 'salud', name: 'Enfermería',
    aliases: ['enfermero', 'enfermera', 'auxiliar de enfermeria', 'licenciatura en enfermeria'],
    m: 3, p: 3, d: 3,
    auto: 'Registros clínicos, control de dosis, monitoreo de rutina y parte del papeleo.',
    stay: 'Canalizar una vía a las 3 de la mañana, darte cuenta con solo mirar al paciente de que algo anda mal y coordinar al equipo.',
    move: 'Busca formación y práctica real en cuidados críticos, geriatría o gestión de casos. La tecnología te ayuda a registrar; no reemplaza el juicio junto a la cama.',
    matiz: 'La IA ya ayuda a monitorear y registrar; el cuello de botella sigue siendo el cuidado humano.'
  },
  {
    id: 'cuidado-adultos-mayores', group: 'salud', name: 'Cuidado de adultos mayores',
    aliases: ['cuidador', 'cuidadora', 'gerontologia', 'cuidado de ancianos', 'acompanante', 'cuidado de personas mayores'],
    m: 3, p: 3, d: 3,
    auto: 'Agendas, recordatorios de medicación, reportes de turno y seguimiento administrativo.',
    stay: 'El contacto humano, la movilización, la compañía y el trato con las emociones y el cuerpo de otra persona.',
    move: 'Certifícate en cuidado domiciliario, geriatría o manejo de movilidad. Aprende a coordinar entre la familia, los médicos y la tecnología.',
    matiz: 'Es una de las demandas que más crece por el envejecimiento de la población.'
  },
  {
    id: 'fisioterapia-terapias', group: 'salud', name: 'Fisioterapia y terapias',
    aliases: ['fisioterapeuta', 'terapia fisica', 'terapia de lenguaje', 'terapia ocupacional', 'rehabilitacion', 'fonoaudiologia'],
    m: 3, p: 3, d: 3,
    auto: 'Planes de ejercicios genéricos, informes, recordatorios y tareas administrativas.',
    stay: 'Poner las manos en una rodilla operada, ajustar el plan según cómo responde el cuerpo y trabajar con un niño que todavía no habla.',
    move: 'Gana experiencia presencial en neuro, geriatría, pediatría o rehabilitación deportiva. La IA puede sugerir el plan; tú tienes que sentirlo y corregirlo en vivo.'
  },
  {
    id: 'odontologia', group: 'salud', name: 'Odontología',
    aliases: ['odontologo', 'odontologa', 'dentista'],
    m: 3, p: 2, d: 3,
    auto: 'Lectura inicial de radiografías, diseño de coronas, fichas y presupuestos.',
    stay: 'Meter las manos en la boca, resolver el dolor y decidir cuándo y cómo intervenir.',
    move: 'Prioriza clínica presencial y urgencias. La estética es sensible a la crisis; el dolor y la función se siguen pagando.',
    matiz: 'Pasa el filtro del pago a medias: el dolor se atiende siempre, pero la estética es de lo primero que se recorta.'
  },
  {
    id: 'medicina', group: 'salud', name: 'Medicina',
    aliases: ['medico', 'medica', 'doctor', 'doctora', 'cirugia', 'medicina general'],
    m: 2, p: 3, d: 3, split: true,
    auto: 'Parte del diagnóstico, lectura de exámenes e imágenes, historias clínicas y búsqueda de información.',
    stay: 'Operar, suturar, atender una emergencia, recibir un bebé, tranquilizar a una familia y firmar la decisión.',
    move: 'Elige desde ya el lado de las manos y las personas: cirugía, emergencias, cuidados críticos o atención primaria con vínculo. Aprende a supervisar y firmar lo que propone la IA.',
    matiz: 'No es una carrera uniforme: tiene una mitad diagnóstica muy expuesta y una mitad clínica muy protegida.'
  },
  {
    id: 'psicologia', group: 'salud', name: 'Psicología',
    aliases: ['psicologo', 'psicologa', 'psicoterapia', 'salud mental'],
    m: 2, p: 2, d: 2,
    auto: 'Primera escucha, psicoeducación, registros de sesión y respuestas básicas de acompañamiento.',
    stay: 'El vínculo terapéutico, leer lo que no se dice, sostener el conflicto y responder éticamente por el proceso.',
    move: 'Especialízate en clínica presencial y vínculo terapéutico; usa la IA para lo administrativo. La gente ya conversa con IA sobre lo que le pasa: tu diferencia es el lazo humano y el criterio clínico.',
    matiz: 'La psicoterapia con vínculo resiste; la consulta informativa y el acompañamiento básico ya compiten con IA.'
  },
  {
    id: 'electricidad-infraestructura', group: 'oficios', name: 'Electricidad y técnicas de infraestructura',
    aliases: ['electricista', 'electromecanica', 'telecomunicaciones', 'refrigeracion', 'climatizacion', 'tecnico electrico', 'energia solar', 'data center', 'tecnico en refrigeracion'],
    m: 3, p: 3, d: 3,
    auto: 'Cálculos preliminares, presupuestos, diagnósticos simples y reportes de mantenimiento.',
    stay: 'Cablear, instalar, enfriar, mantener y resolver fallas en el mundo real. Los centros de datos, la energía solar y las redes necesitan manos que los construyan y los cuiden.',
    move: 'Hazte técnico certificado y especialízate en energía solar, refrigeración, automatización o mantenimiento crítico. No necesitas cinco años de universidad para entrar.'
  },
  {
    id: 'plomeria-instalaciones', group: 'oficios', name: 'Plomería e instalaciones',
    aliases: ['plomero', 'plomera', 'fontaneria', 'instalaciones sanitarias', 'gasfiteria', 'gasfitero', 'instalaciones de gas'],
    m: 3, p: 3, d: 2,
    auto: 'Presupuestos, agenda, detección inicial de fugas y documentación técnica.',
    stay: 'Instalar, reparar y responder urgencias donde el agua o el gas no pueden esperar. La infraestructura envejece y alguien tiene que meter las manos.',
    move: 'Certifícate en instalaciones de gas, agua, calefacción o eficiencia hídrica. La urgencia y la confianza del cliente son tu mejor publicidad.'
  },
  {
    id: 'construccion-obra', group: 'oficios', name: 'Construcción en obra',
    aliases: ['ingenieria civil', 'maestro de obra', 'residente de obra', 'constructor', 'constructora', 'obra civil', 'arquitectura tecnica'],
    m: 3, p: 3, d: 3, split: true,
    auto: 'Planos, cálculos, presupuestos, programación y reportes de avance.',
    stay: 'Estar en la obra, resolver imprevistos, responder si la losa se fisura y coordinar a la gente que construye.',
    move: 'Muévete hacia la obra y la residencia. Aprende a usar drones, sensores y software para planificar mejor, pero haz que tu valor esté en el terreno.',
    matiz: 'El diseño y el cálculo en oficina están mucho más expuestos; la obra se queda.'
  },
  {
    id: 'mecanica-automotriz', group: 'oficios', name: 'Mecánica automotriz',
    aliases: ['mecanico', 'mecanica', 'mecanico automotriz', 'taller', 'electricidad automotriz'],
    m: 3, p: 2, d: 1,
    auto: 'Diagnóstico por escáner, historial del vehículo, presupuestos y búsqueda de repuestos.',
    stay: 'Manos en el vehículo, diagnóstico con olfato y oído, y la confianza de que tu arreglo responda.',
    move: 'Especialízate en vehículos híbridos y eléctricos, diagnóstico avanzado o maquinaria pesada. La parte simple se automatiza; la confianza no.'
  },
  {
    id: 'soldadura-metalmecanica', group: 'oficios', name: 'Soldadura y metalmecánica',
    aliases: ['soldador', 'soldadora', 'metalmecanica', 'torneria', 'cnc', 'mantenimiento industrial'],
    m: 3, p: 2, d: 2,
    auto: 'Diseño de piezas simples, programación básica de corte y cotizaciones.',
    stay: 'Soldar en obra o taller, montar, ajustar y responder por una unión que tiene que resistir.',
    move: 'Aprende soldadura certificada en nichos exigentes (tuberías, estructuras, alimentos) y maneja máquinas CNC como herramientas, no como competencia.'
  },
  {
    id: 'agronomia-agro', group: 'campo', name: 'Agronomía y agro',
    aliases: ['agronomo', 'agronoma', 'agricultura', 'agropecuario', 'tecnico agricola', 'campo', 'ganaderia'],
    m: 3, p: 3, d: 3,
    auto: 'Reportes, monitoreo básico de cultivos, registros y planes de riego genéricos.',
    stay: 'Estar en el campo, leer el clima y el suelo, manejar drones y sensores, y decidir con las botas puestas.',
    move: 'Combina agro con datos, drones y sensores. El título solo no basta: el valor está en el agrónomo que entiende el terreno y usa tecnología para decidir mejor.',
    matiz: 'La demanda de alimentos es firme, pero el crecimiento fuerte del empleo agrícola no es solo para agrónomos con título.'
  },
  {
    id: 'gastronomia-chef', group: 'campo', name: 'Gastronomía y chef',
    aliases: ['chef', 'cocina', 'gastronomia', 'cocinero', 'cocinera', 'pasteleria'],
    m: 3, p: 1, d: 1,
    auto: 'Recetas, menús, listas de compras, costos, contenido y atención automatizada.',
    stay: 'Cocinar en vivo, resolver un servicio lleno, liderar la cocina y crear una experiencia que la gente quiera pagar.',
    move: 'Diferénciate por técnica, producto local, gestión de cocina o experiencia presencial. El empleo de servicio de comida crece; la carrera de chef, sin diferenciación, se recorta en crisis.',
    matiz: 'Pasa el filtro de las manos, pero falla el del pago en crisis: el restaurante es de lo primero que se recorta.'
  },
  {
    id: 'deporte-entrenamiento', group: 'servicios', name: 'Deporte y entrenamiento físico',
    aliases: ['entrenador', 'entrenadora', 'deporte', 'gimnasio', 'educacion fisica', 'personal trainer'],
    m: 3, p: 1, d: 1,
    auto: 'Rutinas genéricas, planes de alimentación básicos, seguimiento por app y contenido.',
    stay: 'Corregir la técnica en vivo, motivar, adaptar el entrenamiento al cuerpo y la historia de cada persona.',
    move: 'Especialízate en grupos que siguen pagando aunque la economía apriete: rehabilitación, adultos mayores, deporte formativo o salud. El ocio deportivo se recorta; la salud se cuida.'
  },
  {
    id: 'turismo-hoteleria', group: 'servicios', name: 'Turismo y hotelería',
    aliases: ['turismo', 'hotel', 'hoteleria', 'guia de turistas', 'agencia de viajes', 'hosteleria'],
    m: 2, p: 1, d: 1,
    auto: 'Reservas, itinerarios, respuestas a huéspedes, precios y contenido.',
    stay: 'La experiencia presencial, resolver imprevistos, leer al viajero y dar un servicio que se recuerde.',
    move: 'Especialízate en turismo de naturaleza, experiencias locales o gestión de crisis; no compitas con una IA armando itinerarios genéricos.'
  },
  {
    id: 'peluqueria-estetica', group: 'servicios', name: 'Peluquería y estética',
    aliases: ['peluquero', 'peluquera', 'estilista', 'estetica', 'belleza', 'barbero', 'unas', 'cosmetologia'],
    m: 3, p: 1, d: 1,
    auto: 'Agenda, catálogo de estilos, contenido y recomendaciones básicas.',
    stay: 'El servicio frente a frente, la precisión de las manos y la relación de confianza con el cliente.',
    move: 'Construye clientela fiel y especialízate en servicios de mantenimiento o cuidado personal. En crisis, la estética es de lo primero que se recorta; tu comunidad de clientes es tu colchón.'
  },
  {
    id: 'educacion-inicial-primaria', group: 'educacion', name: 'Educación inicial y primaria',
    aliases: ['docente', 'profesor', 'profesora', 'maestra', 'maestro', 'educacion', 'pedagogia', 'parvularia', 'profesora de primaria'],
    m: 3, p: 3, d: 1,
    auto: 'Material didáctico, planificaciones, corrección de tareas simples y comunicación administrativa.',
    stay: 'Cuidar y enseñar a niños en persona, manejar el aula, contener emociones y detectar lo que no se ve en una pantalla.',
    move: 'Especialízate en primera infancia, educación inclusiva o gestión escolar. La demanda crece más lento porque nacen menos niños; tu ventaja será el vínculo y la calidad, no dictar la misma clase.',
    matiz: 'Pasa manos y crisis, pero la demografía juega en contra: nacen menos niños y el crecimiento del empleo es el más bajo de las profesiones protegidas.'
  },
  {
    id: 'docencia-secundaria-universitaria', group: 'educacion', name: 'Docencia secundaria y universitaria',
    aliases: ['profesor de colegio', 'docente universitario', 'bachillerato', 'educacion media', 'catedratico', 'profesor de universidad'],
    m: 2, p: 2, d: 1, split: true,
    auto: 'Preparar la misma clase, material, exámenes y retroalimentación básica.',
    stay: 'Hacer que los estudiantes enfrenten sus ideas en persona, debatir, acompañar y evaluar con criterio.',
    move: 'Deja de competir por dictar contenido: diseña experiencias, evaluación por procesos y mentoría. El profesor que solo lee diapositivas es el más expuesto.',
    matiz: 'No es lo mismo que inicial y primaria: aquí la pantalla pesa más y el modelo de clases expositivas ya está siendo reemplazado.'
  },
  {
    id: 'trabajo-social', group: 'educacion', name: 'Trabajo social',
    aliases: ['trabajador social', 'trabajadora social', 'servicio social', 'acompanamiento social', 'gestion social'],
    m: 2, p: 2, d: 3,
    auto: 'Fichas, informes, búsqueda de recursos y seguimiento administrativo.',
    stay: 'Entrar en la casa, leer el contexto, acompañar a una familia y coordinar redes de apoyo.',
    move: 'Aprende gestión de casos y especialízate en adultos mayores, niñez o emergencias. Su límite es el presupuesto público; tu valor es el acompañamiento que no se llena con un formulario.',
    matiz: 'Crece por el envejecimiento y la convulsión laboral, pero depende mucho del gasto público.'
  }
];
