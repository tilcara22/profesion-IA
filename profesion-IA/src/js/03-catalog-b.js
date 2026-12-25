/* ============================================================
   profesion-IA · catálogo de profesiones (parte B)
   ============================================================ */
'use strict';

const PROFESSIONS_B = [
  {
    id: 'derecho', group: 'negocios', name: 'Derecho y abogacía',
    aliases: ['abogado', 'abogada', 'derecho', 'jurisprudencia', 'notaria', 'ciencias juridicas'],
    m: 1, p: 2, d: 1, split: true,
    auto: 'Revisar contratos de 80 páginas buscando una cláusula, resumir expedientes, buscar jurisprudencia y redactar borradores.',
    stay: 'La firma y la responsabilidad, la estrategia, la negociación y el juicio en una audiencia.',
    move: 'Deja de vender horas de revisión: aprende a dirigir agentes que revisan y redactan, y especialízate en litigio, regulación o transacciones complejas. La puerta de entrada se cierra para asistentes; se abre para quien firma con criterio.',
    matiz: 'No es que desaparezca la abogacía: hace falta menos gente para revisar documentos y casi ningún asistente.'
  },
  {
    id: 'contabilidad-auditoria', group: 'negocios', name: 'Contabilidad y auditoría',
    aliases: ['contador', 'contadora', 'contabilidad', 'auditor', 'auditoria', 'tributacion', 'contador publico'],
    m: 0, p: 2, d: 1,
    auto: 'Ingresar facturas, conciliar cuentas, clasificar gastos y armar reportes.',
    stay: 'Criterio contable, auditoría forense, planeación tributaria y la firma que responde ante el fisco.',
    move: 'Pasa de capturar datos a interpretarlos: aprende automatización, auditoría de sistemas y asesoría tributaria. El que solo cuadra cuentas compite con un agente que no se cansa.'
  },
  {
    id: 'administracion-empresas', group: 'negocios', name: 'Administración de empresas',
    aliases: ['administracion', 'administrador', 'administradora', 'gestion de empresas', 'negocios', 'gerencia'],
    m: 0, p: 1, d: 1,
    auto: 'Reportes, indicadores, documentación, seguimiento de tareas y coordinación básica.',
    stay: 'Decisiones con contexto, liderazgo de personas, negociación y responsabilidad por resultados.',
    move: 'No vendas un título genérico: especialízate en operaciones, personas, ventas consultivas o dirección de equipos con agentes de IA. La administración generalista es la más expuesta.'
  },
  {
    id: 'economia', group: 'negocios', name: 'Economía y finanzas',
    aliases: ['economista', 'economia', 'finanzas', 'analisis economico', 'finanzas corporativas'],
    m: 0, p: 1, d: 1,
    auto: 'Limpieza de datos, informes, proyecciones estándar y resúmenes de coyuntura.',
    stay: 'Formular las preguntas correctas, interpretar el contexto y asesorar decisiones donde el modelo se equivoca.',
    move: 'Combina economía con datos y comunicación: sé quien cuestiona el resultado del modelo y lo traduce en decisiones. El análisis de rutina se automatiza.'
  },
  {
    id: 'comercio-exterior', group: 'negocios', name: 'Comercio exterior',
    aliases: ['comercio internacional', 'exportacion', 'importacion', 'logistica internacional', 'aduanas'],
    m: 1, p: 2, d: 1,
    auto: 'Cotizaciones, trámites, documentación, clasificación arancelaria inicial y seguimiento.',
    stay: 'Destrabar un contenedor en el puerto, negociar con proveedores y resolver imprevistos que ninguna IA firmó.',
    move: 'Aprende logística internacional, negociación y gestión aduanera práctica. Tu valor está en destrabar problemas reales, no en llenar formularios.'
  },
  {
    id: 'marketing-publicidad', group: 'negocios', name: 'Marketing y publicidad',
    aliases: ['marketing', 'publicidad', 'redes sociales', 'community manager', 'contenido', 'comunicacion social', 'mercadotecnia'],
    m: 0, p: 1, d: 2,
    auto: 'Producir contenido masivo, copys, variaciones, segmentación y reportes.',
    stay: 'Estrategia, dirección creativa, entender a la gente y decidir qué mensaje tiene sentido en cada contexto.',
    move: 'Deja de vender volumen de contenido: aprende a dirigir equipos creativos con IA, medir resultados y construir marcas. Lo genérico vale cada vez menos; el criterio, más.'
  },
  {
    id: 'ventas-atencion-cliente', group: 'negocios', name: 'Ventas y atención al cliente',
    aliases: ['vendedor', 'vendedora', 'ventas', 'atencion al cliente', 'call center', 'servicio al cliente', 'ejecutivo comercial'],
    m: 1, p: 1, d: 2,
    auto: 'Responder mensajes, cotizaciones simples, seguimiento y preguntas frecuentes.',
    stay: 'Cerrar un negocio mirando a los ojos, entender lo que el cliente no dice y resolver un reclamo con criterio.',
    move: 'Muévete de atender consultas a vender soluciones: negociación, visitas presenciales, cuentas clave y postventa. El que solo responde mensajes ya está compitiendo con un bot.'
  },
  {
    id: 'recursos-humanos', group: 'negocios', name: 'Recursos Humanos',
    aliases: ['recursos humanos', 'rrhh', 'talento humano', 'reclutamiento', 'psicologia laboral', 'gestion humana'],
    m: 0, p: 1, d: 1,
    auto: 'Filtros de currículum, encuestas, programación de entrevistas y tareas administrativas.',
    stay: 'Negociación, cultura, relaciones laborales, manejo de conflictos y decisiones que afectan la vida de las personas.',
    move: 'Especialízate en relaciones laborales, desarrollo de talento o gestión del cambio. La selección masiva se automatiza; el juicio sobre las personas, no.'
  },
  {
    id: 'logistica-transporte', group: 'negocios', name: 'Logística y transporte',
    aliases: ['logistica', 'transporte', 'bodega', 'cadena de suministro', 'chofer', 'distribucion'],
    m: 2, p: 2, d: 2,
    auto: 'Ruteo, inventario, documentación y planificación de entregas.',
    stay: 'Operar en el mundo real, resolver imprevistos, coordinar personas y responder por la mercancía.',
    move: 'Aprende gestión de cadena de suministro y operación de almacenes con automatización. El tablero lo puede armar una IA; la operación en el piso es tuya.'
  },
  {
    id: 'sistemas-software', group: 'tech', name: 'Ingeniería en sistemas y software',
    aliases: ['programador', 'programadora', 'desarrollador', 'desarrolladora', 'desarrollo web', 'software', 'sistemas', 'computacion', 'aplicaciones', 'ingenieria de software'],
    m: 0, p: 1, d: 2, split: true,
    auto: 'Escribir código estándar, páginas web simples, pruebas básicas, documentación y tareas repetitivas de desarrollo.',
    stay: 'Diseñar la solución completa, entender el problema del negocio, decidir la arquitectura y responder cuando algo se cae.',
    move: 'No te quedes en «aprendo a programar y consigo trabajo»: esa puerta es la que más rápido se cerró. Aprende a dirigir agentes, diseñar sistemas completos y especialízate en infraestructura, seguridad o producto.',
    matiz: 'La demanda de perfiles senior y de quien maneja un proyecto completo crece; el desarrollo web simple y el rol junior son los más expuestos.'
  },
  {
    id: 'ciberseguridad-infraestructura', group: 'tech', name: 'Ciberseguridad e infraestructura',
    aliases: ['ciberseguridad', 'redes', 'infraestructura', 'devops', 'cloud', 'nube', 'soporte tecnico', 'seguridad informatica', 'telecomunicaciones'],
    m: 0, p: 3, d: 3,
    auto: 'Monitoreo básico, alertas, parches repetitivos y reportes de incidentes.',
    stay: 'Diseñar defensas, responder a un ataque en tiempo real, entender el negocio y asumir la responsabilidad de que los sistemas sigan de pie.',
    move: 'Aprende en laboratorios reales y especialízate en seguridad, nube o infraestructura crítica. La demanda es firme, pero el trabajo es de pantalla: tu valor estará en el criterio y la respuesta bajo presión.'
  },
  {
    id: 'ciencia-datos-actuaria', group: 'tech', name: 'Ciencia de datos y actuaría',
    aliases: ['ciencia de datos', 'analista de datos', 'data science', 'actuaria', 'actuario', 'estadistica', 'business intelligence', 'analitica'],
    m: 0, p: 2, d: 2,
    auto: 'Limpieza de datos, reportes, dashboards, modelos estándar y análisis descriptivo.',
    stay: 'Saber qué pregunta vale la pena hacer, modelar el riesgo, cuestionar el dato y comunicar decisiones.',
    move: 'Pasa de hacer reportes a resolver problemas de negocio y comunicar decisiones. La IA hace el análisis de rutina; el criterio para preguntar y para desconfiar del resultado se queda.'
  },
  {
    id: 'diseno-animacion-audiovisual', group: 'tech', name: 'Diseño gráfico, animación y audiovisual',
    aliases: ['disenador', 'disenadora', 'diseno grafico', 'animacion', 'audiovisual', 'produccion audiovisual', 'edicion', 'ilustracion', 'diseno'],
    m: 0, p: 1, d: 1, split: true,
    auto: 'Borradores, variaciones, ilustraciones genéricas, edición básica, guiones y contenido a escala.',
    stay: 'Criterio, buen gusto, dirección de arte, contar una historia y decidir qué no hacer.',
    move: 'Deja de vender piezas sueltas: aprende a dirigir proyectos creativos con IA, especialízate en un estilo o nicho y desarrolla criterio. La IA reemplaza al junior y potencia al que tiene buen ojo; queda un mercado más pequeño para los mejores.',
    matiz: 'El mercado no desaparece, pero se achica para los juniors y se concentra en quien tiene criterio y buen gusto.'
  },
  {
    id: 'arquitectura', group: 'tech', name: 'Arquitectura',
    aliases: ['arquitecto', 'arquitecta', 'diseno arquitectonico', 'urbanismo'],
    m: 1, p: 2, d: 1, split: true,
    auto: 'Renders, planos base, variaciones de diseño, cálculo preliminar y documentación.',
    stay: 'Entender el sitio y a quienes lo van a habitar, resolver la obra, cumplir la normativa y firmar la responsabilidad.',
    move: 'No te quedes en el render: aprende gestión de obra, normativa y diseño sustentable. La IA acelera la parte gráfica; el arquitecto que responde por lo construido se queda.',
    matiz: 'La carrera tiene una parte creativa muy expuesta y una parte de obra y responsabilidad que resiste.'
  },
  {
    id: 'ingenieria-industrial', group: 'tech', name: 'Ingeniería industrial',
    aliases: ['industrial', 'ingenieria industrial', 'procesos', 'produccion', 'calidad'],
    m: 1, p: 2, d: 1, split: true,
    auto: 'Optimización de procesos, reportes, indicadores, documentación y análisis de datos.',
    stay: 'Implementar cambios en el piso, coordinar personas y responder por la operación real.',
    move: 'Sal del escritorio: gestión de operaciones, calidad, seguridad o cadena de suministro. Optimizar procesos es justo lo que mejor hacen los agentes; tu valor está en ejecutar en la planta.',
    matiz: 'Es una de las ingenierías más expuestas si tu trabajo es solo optimizar procesos frente a una pantalla.'
  },
  {
    id: 'ingenieria-mecanica-electrica', group: 'tech', name: 'Ingeniería mecánica, eléctrica y mecatrónica',
    aliases: ['ingenieria mecanica', 'ingenieria electrica', 'electronica', 'mecatronica', 'automatizacion', 'mantenimiento', 'ingenieria electronica'],
    m: 2, p: 2, d: 2,
    auto: 'Diseño detallado, planos, cálculos, simulación y reportes técnicos.',
    stay: 'Montaje, mantenimiento, puesta en marcha y resolver fallas donde los planos se encuentran con la realidad.',
    move: 'Muévete hacia mantenimiento, montaje, automatización o energía. El diseño se acelera con IA y necesita menos gente; la puesta en marcha se queda.'
  },
  {
    id: 'ingenieria-biomedica', group: 'tech', name: 'Ingeniería biomédica',
    aliases: ['biomedica', 'ingenieria biomedica', 'equipos medicos', 'tecnologia medica'],
    m: 2, p: 3, d: 3,
    auto: 'Reportes de mantenimiento, búsqueda de manuales, documentación y diagnósticos básicos.',
    stay: 'Instalar, calibrar y mantener equipos médicos que salvan vidas; entender el hospital y responder cuando un equipo falla.',
    move: 'Haz práctica real en hospitales y especialízate en mantenimiento de equipos críticos. Más adultos mayores significan más tecnología médica que instalar y mantener.'
  },
  {
    id: 'ingenieria-quimica-alimentos-minas', group: 'tech', name: 'Ingeniería química, alimentos, minas y petróleos',
    aliases: ['ingenieria quimica', 'alimentos', 'minas', 'petroleos', 'petroquimica', 'ingenieria de alimentos', 'ingenieria de minas'],
    m: 2, p: 3, d: 1,
    auto: 'Reportes, balances, documentación y ajustes de proceso basados en datos.',
    stay: 'Estar en la planta, el laboratorio o la mina: operar, cuidar la seguridad y resolver lo que ocurre en el mundo físico.',
    move: 'Aprende operación segura, mantenimiento y automatización. El reporte lo hace la IA; el reactor, la línea de producción y la mina necesitan a alguien ahí.'
  }
];
