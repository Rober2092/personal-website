// Spanish text for the whole site. Same shape as content.en.js.

const es = {
  ui: {
    bookCall: 'Agendar una llamada',
    seeWork: 'Ver el trabajo',
    menu: 'Menú',
    close: 'Cerrar',
    running: 'activo',
    problem: 'El problema',
    built: 'Lo que construimos',
    result: 'El resultado',
    step: 'Paso',
    orWrite: 'O escriba a',
    name: 'Nombre',
    companyField: 'Empresa',
    email: 'Correo electrónico',
    message: '¿En qué podemos ayudarle?',
    send: 'Enviar mensaje',
    switchTo: 'English',
    switchCode: 'EN',
    trademark: 'Los nombres de productos son marcas de sus dueños. Sin afiliación con Microsoft ni Open Dental.',
    backHome: 'Volver al sitio principal',
    tagline: 'Aplicaciones de negocio, automatización e IA en Microsoft 365 y Azure.',
    iconCredit: 'Ícono de cerebro por Icons8',
    backToTop: 'Volver arriba',
    openDentalNav: 'Open Dental',
    openDentalLink: 'Para consultorios con Open Dental',
  },

  nav: [
    { label: 'Servicios', href: '#services' },
    { label: 'Proyectos', href: '#work' },
    { label: 'Ingeniería', href: '#engineering' },
    { label: 'Nosotros', href: '#about' },
  ],

  hero: {
    eyebrow: 'Microsoft 365 · Azure · IA',
    title: 'Las aplicaciones y la automatización con las que trabaja su equipo.',
    body:
      'Alvarado AI Systems diseña, construye y mantiene software de negocio en la plataforma de Microsoft: Power Apps, SharePoint, Azure e IA. Reemplazamos las hojas de cálculo y la doble captura con sistemas que su personal usa todos los días.',
    diagram: {
      caption: 'Cómo encaja un sistema que construimos',
      layers: [
        { label: 'Su equipo', title: 'Aplicaciones que abren todos los días', items: ['Power Apps', 'SharePoint', 'Teams'] },
        { label: 'Detrás de escena', title: 'Automatización que nunca olvida', items: ['Azure Functions', 'Procesos automáticos', 'Asistentes de IA'] },
        { label: 'Sus otros sistemas', title: 'Siempre de acuerdo', items: ['Facturación', 'Expedientes', 'Reportes'] },
      ],
    },
  },

  proof: [
    { figure: '300+', label: 'proyectos entregados a negocios: sitios web y aplicaciones de negocio' },
    { figure: '20,000+', label: 'registros migrados en un solo proyecto, sin duplicados' },
    { figure: '2 empresas', label: 'en una sola aplicación, cada una con sus propios datos y procesos' },
    { figure: '100%', label: 'de las cargas con respaldo antes y verificación después' },
  ],

  servicesHead: {
    eyebrow: 'Servicios',
    title: 'Lo que hacemos',
    body: 'Cada servicio funciona por separado. La mayoría de los clientes usa dos o tres juntos.',
  },
  services: [
    {
      code: '01',
      title: 'Power Apps y SharePoint',
      body: 'Aplicaciones a la medida para agenda, registro, seguimiento de casos y aprobaciones, sobre las licencias de Microsoft 365 que usted ya paga.',
      points: ['Aplicaciones de lienzo y listas de SharePoint', 'Pantallas a la medida en SharePoint con React (SPFx)', 'Flujos de Power Automate'],
    },
    {
      code: '02',
      title: 'Integraciones en Azure y procesos automáticos',
      body: 'Su aplicación hablando con sus otros sistemas, en horario, sin que nadie copie datos a mano.',
      points: ['Azure Functions y WebJobs', 'Integraciones con Open Dental y otras API de proveedores', 'Monitoreo, alertas y revisión diaria'],
    },
    {
      code: '03',
      title: 'Migración de datos y reportes',
      body: 'Movemos años de registros a un sistema nuevo de forma segura y los convertimos en reportes confiables para la dirección.',
      points: ['Primero una prueba, después producción', 'Respaldo antes, verificación después', 'Tableros de Power BI y reportes programados'],
    },
    {
      code: '04',
      title: 'Asistentes de IA y automatización',
      body: 'IA práctica dentro de las herramientas que su equipo ya usa: redactar, resumir, revisar y dirigir el trabajo.',
      points: ['Asistentes basados en sus propios documentos', 'Agentes programados que preparan reportes', 'Siempre con una persona revisando'],
    },
  ],
  websites: {
    code: '05',
    title: 'Sitios web y portales para miembros',
    body: 'Sitios web rápidos y modernos para negocios y asociaciones, hechos para que su propio personal los actualice. Cuando necesita más que páginas, agregamos accesos, pagos y áreas privadas.',
    points: ['Sitios web para negocios y asociaciones', 'Acceso de miembros, suscripciones y recursos privados', 'Hospedaje, dominios y un plan mensual de mantenimiento'],
    stat: { figure: '300+', label: 'sitios web y aplicaciones de negocio entregados' },
  },
  dentalBanner: {
    text: '¿Usa Open Dental? Vea lo que construimos para grupos dentales.',
    cta: 'Servicios para Open Dental',
  },

  calculator: {
    eyebrow: 'Calculadora',
    title: '¿Cuánto le cuesta la doble captura?',
    body: 'Mueva los controles según su equipo. A la mayoría de los dueños les sorprende la cifra anual.',
    staff: 'Personas que vuelven a capturar o copian datos',
    minutes: 'Minutos que cada una dedica a eso por día',
    wage: 'Costo promedio por hora de esa persona',
    perYear: 'al año en volver a capturar',
    hours: 'horas al año',
    note: 'Calculado con 250 días laborales al año. Es una estimación, no una cotización.',
    cta: 'Hablemos de recuperar ese tiempo',
  },

  workHead: {
    eyebrow: 'Proyectos seleccionados',
    title: 'Sistemas en uso todos los días',
    body: 'Proyectos reales que hoy están en producción, descritos sin los datos privados del cliente.',
  },
  work: [
    {
      dental: true,
      tag: 'Migración y diseño multiempresa',
      title: 'Más de 20,000 pacientes migrados a una sola plataforma multiempresa',
      client: 'Proveedor de atención dental con múltiples sedes',
      metrics: [
        { figure: '20,000+', label: 'expedientes de pacientes migrados' },
        { figure: '117', label: 'centros trasladados' },
        { figure: '0', label: 'duplicados' },
        { figure: '1', label: 'fin de semana para el cambio' },
      ],
      problem: 'Una segunda empresa trabajaba con su propio software y hojas de cálculo. La dirección quería a las dos empresas en las mismas aplicaciones de agenda y coordinación de atención, sin mezclar nunca sus datos.',
      built: 'Un diseño multiempresa: una sola aplicación y un solo código, donde cada registro pertenece a una empresa y cada empresa tiene sus propios procesos automáticos, llaves de integración y reportes. Después, una migración por etapas, ensayada en un ambiente de pruebas, cargada centro por centro y revisada contra duplicados después de cada lote.',
      result: 'Hoy dos empresas trabajan en una sola plataforma. La primera siguió trabajando durante todo el cambio.',
      stack: ['Power Apps', 'SharePoint', 'Azure WebJobs', 'C#', 'Python'],
      tenancy: {
        title: 'Qué significa multiempresa aquí',
        shared: { label: 'Compartido por todos', items: ['Una aplicación', 'Un solo código', 'Un proceso de publicación'] },
        tenants: [
          { label: 'Empresa A', items: ['Sus propios registros', 'Sus propios procesos automáticos', 'Sus propias llaves de integración'] },
          { label: 'Empresa B', items: ['Sus propios registros', 'Sus propios procesos automáticos', 'Sus propias llaves de integración'] },
        ],
        note: 'Agregar una tercera empresa es una configuración, no una reconstrucción.',
      },
    },
    {
      dental: true,
      tag: 'Integración con Open Dental',
      title: 'Se captura una vez y se ve en todas partes',
      client: 'Proveedor de atención dental con múltiples sedes',
      metrics: [{ figure: '~1 min', label: 'de la aplicación a Open Dental' }],
      problem: 'El personal capturaba dos veces a cada paciente nuevo: una en la aplicación de operaciones y otra en Open Dental.',
      built: 'Una sincronización en ambos sentidos por la API de Open Dental, con llaves y procesos separados para cada región y una revisión diaria de que ambos lados coinciden.',
      result: 'Un solo lugar para capturar a un paciente.',
      stack: ['Open Dental API', 'Azure WebJobs', 'Azure Functions', 'C#', 'Microsoft Graph'],
    },
    {
      dental: true,
      tag: 'Ingeniería de datos',
      title: 'Historial cargado de noche, verificado por la mañana',
      client: 'Proveedor de atención dental con múltiples sedes',
      metrics: [{ figure: '4,125 de 4,125', label: 'registros verificados después de la carga' }],
      problem: 'Años de historial de tratamientos existían solo en Open Dental, así que la aplicación no podía aplicar sus propias reglas de agenda en una región.',
      built: 'Programas en Python que leen el historial por la API de Open Dental, lo relacionan con el paciente correcto, respaldan los valores actuales, escriben y luego leen cada registro de vuelta. Ensayado en pruebas y después ejecutado sin supervisión fuera de horario.',
      result: 'La regla funcionó para la nueva región desde el primer día, con un respaldo al cual regresar.',
      stack: ['Python', 'Open Dental API', 'Microsoft Graph', 'SQL'],
    },
    {
      tag: 'Aplicación a la medida',
      title: 'Agenda integrada en SharePoint',
      client: 'Proveedor de atención dental con múltiples sedes',
      metrics: [{ figure: '1 pantalla', label: 'para armar, confirmar y enviar por correo un día de visitas' }],
      problem: 'Armar un día de visitas en muchos centros requería demasiadas pantallas y demasiados clics.',
      built: 'Una pantalla de agenda a la medida dentro de SharePoint, hecha en React y TypeScript, con listas de llamadas, confirmaciones y vista previa de correos.',
      result: 'El personal de agenda hace todo el trabajo en un solo lugar.',
      stack: ['SPFx', 'React', 'TypeScript', 'Microsoft Graph'],
    },
    {
      tag: 'Entrega',
      title: 'Publicaciones sin sorpresas',
      client: 'Proveedor de atención dental con múltiples sedes',
      metrics: [{ figure: 'Cada cambio', label: 'se compila y se publica en el ambiente de pruebas' }],
      problem: 'Los cambios llegaban a producción a mano y era difícil saber qué versión estaba en cada lugar.',
      built: 'Pipelines de Azure DevOps que compilan y publican en pruebas automáticamente, una rama controlada para correcciones de producción y una guía escrita para cada publicación.',
      result: 'Las correcciones las prueba quien las pidió antes de salir a producción.',
      stack: ['Azure DevOps', 'Pipelines', 'Git', 'SPFx'],
    },
    {
      dental: true,
      tag: 'Reportes',
      title: 'Cifras que la dirección puede comprobar',
      client: 'Proveedor de atención dental con múltiples sedes',
      metrics: [{ figure: '5 años', label: 'de producción reportados directamente de la fuente' }],
      problem: 'Dueños y gerentes hacían las mismas preguntas cada mes, y las respuestas salían de exportaciones y hojas de cálculo hechas a mano.',
      built: 'Reportes de Power BI sobre los datos en vivo de la aplicación, más reportes de producción y visitas consultados directamente en Open Dental, cada uno con la regla de cada cifra por escrito.',
      result: 'Una sola versión de las cifras, y cualquiera puede rastrear un total hasta sus registros.',
      stack: ['Power BI', 'SQL', 'Open Dental API', 'SharePoint', 'Excel'],
    },
  ],

  engineering: {
    eyebrow: 'Ingeniería',
    title: 'Ingeniería senior, de principio a fin',
    body: 'Una persona que puede diseñar el sistema, escribir el código, dirigir la publicación y responder por ello después.',
    items: [
      { title: 'Arquitectura y diseño de datos', body: 'Cómo se organizan los datos, quién puede ver qué y cómo crece el sistema cuando se agrega un equipo o una región.' },
      { title: 'Automatización en Python y C#', body: 'Programas y servicios para migraciones, integraciones y trabajo programado, escritos para repetirse con seguridad.' },
      { title: 'CI/CD con Azure DevOps', body: 'Control de versiones, revisiones y pipelines, para que cada cambio se compile, se pruebe y se pueda rastrear.' },
      { title: 'Reportes y Power BI', body: 'Tableros y reportes programados donde cada total se puede rastrear hasta sus registros.' },
      { title: 'Monitoreo y confiabilidad', body: 'Registros, alertas y una revisión diaria de que cada proceso corrió y cada cifra cuadra.' },
      { title: 'Seguridad y accesos', body: 'Accesos con el mínimo privilegio, secretos fuera del código y revisiones de quién tiene permisos de administrador.' },
      { title: 'Revisión de código y liderazgo', body: 'Revisar el trabajo de otros desarrolladores, fijar estándares y destrabar a un equipo mixto.' },
      { title: 'Documentación y entrega', body: 'Una guía que su próximo desarrollador puede seguir: cómo funciona, cómo se publica y qué hacer cuando falla.' },
    ],
  },
  stackGroups: [
    { label: 'Plataforma Microsoft', items: ['Power Apps', 'Power Automate', 'SharePoint', 'SPFx', 'Microsoft Graph', 'Power BI'] },
    { label: 'Azure', items: ['Azure Functions', 'Azure WebJobs', 'App Service', 'Storage', 'Application Insights'] },
    { label: 'Código', items: ['Python', 'C# / .NET', 'TypeScript', 'React', 'Node.js', 'SQL'] },
    { label: 'Integraciones y entrega', items: ['Open Dental API', 'API REST y de proveedores', 'Azure DevOps', 'Git y pipelines de CI/CD', 'Claude y API de modelos de lenguaje'] },
  ],

  approachHead: {
    eyebrow: 'Método',
    title: 'Primero se prueba. Después se publica con cuidado.',
    body: 'Los mismos cuatro pasos en cada proyecto, ya sea de dos semanas o de seis meses.',
  },
  approach: [
    { title: 'Entender el trabajo', body: 'Nos sentamos con quienes hacen el trabajo y anotamos lo que realmente pasa, incluida la hoja de cálculo que nadie menciona.' },
    { title: 'Construir en un ambiente de pruebas', body: 'Usted prueba una versión funcional con sus propios datos antes de tocar el sistema real.' },
    { title: 'Publicar con cuidado', body: 'Primero el respaldo, después el cambio y luego una revisión de que cada registro llegó. Fuera de horario cuando hace falta.' },
    { title: 'Seguir presentes', body: 'Revisiones diarias, correcciones y mejoras por una cuota mensual fija o por hora.' },
  ],

  promise: {
    eyebrow: 'Nuestra promesa de publicación',
    title: 'Nada llega a su sistema real hasta que está comprobado.',
    body: 'Un mal lanzamiento cuesta más que el proyecto. Por eso ponemos por escrito cómo trabajamos.',
    items: [
      { title: 'Primero se prueba', body: 'Cada cambio corre en un ambiente de pruebas con sus datos antes de publicarse.' },
      { title: 'Primero se respalda', body: 'Guardamos lo que hay antes de cambiarlo, siempre.' },
      { title: 'Después se verifica', body: 'Leemos el resultado de vuelta y le mostramos la cuenta: lo que se escribió y lo que coincidió.' },
      { title: 'Si no cuadra, se revierte', body: 'Si una carga no pasa la revisión, restauramos el respaldo antes de que su equipo empiece a trabajar.' },
    ],
  },

  about: {
    eyebrow: 'Nosotros',
    title: 'Dirigido por un ingeniero que ha trabajado en la operación',
    role: 'Fundador e ingeniero principal',
    paragraphs: [
      'Alvarado AI Systems está dirigido por Hugo Alvarado. Antes del software, Hugo trabajó diez años en atención a pacientes en UCLA Health, así que sabe lo que es depender de un sistema a mitad de un turno.',
      'Hoy es el ingeniero principal de una plataforma de operaciones de salud que funciona en dos regiones: Power Apps, SharePoint, funciones y procesos automáticos en Azure, integraciones y reportes.',
      'Usted trabaja con la persona que construye su sistema, desde la primera llamada hasta el día de la publicación y después.',
    ],
    facts: [
      { label: 'Entregados', value: 'Más de 300 sitios web y aplicaciones de negocio' },
      { label: 'Ubicación', value: 'Los Ángeles, California' },
      { label: 'Trabaja con', value: 'Salud, asociaciones y negocios pequeños y medianos' },
      { label: 'Idiomas', value: 'Inglés y español' },
    ],
  },

  faqHead: { eyebrow: 'Preguntas', title: 'Lo primero que preguntan los clientes' },
  faq: [
    { q: '¿Necesitamos licencias nuevas?', a: 'Por lo general no. Casi todo lo que construimos funciona con las cuentas de Microsoft 365 y Azure que usted ya tiene. Si algo requiere un complemento de pago, usted ve el costo antes de empezar.' },
    { q: '¿De quién son el código y las cuentas?', a: 'De usted. Todo se construye en su propio entorno y sus propios repositorios, así que nunca queda atado a nosotros.' },
    { q: '¿Cómo cotizan un proyecto?', a: 'Una tarifa fija por un alcance definido, pagada por etapas, más una cuota mensual opcional de soporte. El trabajo fuera del alcance se cotiza por hora.' },
    { q: '¿Pueden hacerse cargo de un sistema que hizo alguien más?', a: 'Sí. Empezamos por leer lo que existe y documentar cómo funciona, y después resolvemos primero lo urgente.' },
    { q: '¿Están seguros nuestros datos durante una migración?', a: 'Cada carga se ensaya en un ambiente de pruebas, se respalda antes de ejecutarse y se verifica registro por registro después.' },
    { q: '¿Trabajan en español?', a: 'Sí. Las llamadas, los documentos y la capacitación pueden ser en inglés o en español.' },
  ],

  contact: {
    eyebrow: 'Contacto',
    title: 'Cuéntenos qué está frenando a su equipo',
    body: 'Una llamada de 30 minutos, sin costo. Usted se lleva una idea clara de lo que haría falta, aunque lo construya con alguien más.',
  },

  dental: {
    metaTitle: 'Integraciones y aplicaciones para Open Dental | Alvarado AI Systems',
    eyebrow: 'Para grupos dentales con Open Dental',
    title: 'Aplicaciones, integraciones y reportes a la medida para consultorios con Open Dental.',
    body: 'Conectamos Open Dental con las aplicaciones donde trabaja su equipo, movemos datos de pacientes con seguridad y construimos los reportes que las pantallas estándar no ofrecen. Pensado para grupos con varias sedes, odontología móvil y más de una empresa.',
    proof: [
      { figure: '20,000+', label: 'pacientes migrados sin duplicados' },
      { figure: '~1 min', label: 'de su aplicación a Open Dental' },
      { figure: '2', label: 'bases de Open Dental detrás de una sola aplicación' },
      { figure: '5 años', label: 'de producción reportados desde la fuente' },
    ],
    servicesHead: {
      eyebrow: 'Lo que construimos',
      title: 'Todo lo que rodea a Open Dental',
      body: 'Open Dental sigue siendo su sistema principal. Nosotros construimos lo que va alrededor.',
    },
    services: [
      { title: 'Sincronización de pacientes en ambos sentidos', body: 'Los pacientes creados o modificados en su aplicación llegan a Open Dental en cerca de un minuto, y los cambios hechos en Open Dental regresan.' },
      { title: 'Migraciones y fusiones', body: 'Integre una nueva sede, región o consultorio adquirido a su plataforma, con ensayo en pruebas y revisión contra duplicados.' },
      { title: 'Reportes de producción y visitas', body: 'Reportes consultados directamente en Open Dental, con la regla de cada cifra por escrito, en Power BI o Excel.' },
      { title: 'Aplicaciones de agenda y atención a la medida', body: 'Pantallas en Power Apps y SharePoint para agenda, seguimiento de casos y coordinación de atención que Open Dental no cubre.' },
      { title: 'Cargas únicas de historial', body: 'Saque años de historial de procedimientos de Open Dental hacia su aplicación, con respaldo antes y verificación después.' },
      { title: 'Revisión diaria', body: 'Una revisión cada mañana de que toda sincronización corrió y ambos sistemas coinciden, para encontrar los problemas antes que el personal.' },
    ],
    workHead: {
      eyebrow: 'Evidencia',
      title: 'Hecho en producción, no en una demostración',
      body: 'Proyectos con Open Dental que funcionan hoy, descritos sin los datos privados del cliente.',
    },
    faqHead: { eyebrow: 'Preguntas', title: 'Lo que preguntan los grupos dentales' },
    faq: [
      { q: '¿Son parte de Open Dental?', a: 'No. Somos una firma independiente que construye sobre la API oficial de Open Dental.' },
      { q: '¿Importa nuestra versión de Open Dental?', a: 'Sí. Lo que la API puede hacer depende de su versión, así que lo primero que hacemos es revisar la suya y decirle qué es posible hoy y qué requiere una actualización.' },
      { q: '¿Qué necesitamos para empezar?', a: 'Acceso a la API habilitado para su base de Open Dental y alguien que conozca cómo la usa su equipo. Le acompañamos en ambos pasos.' },
      { q: '¿Cómo protegen los datos de los pacientes?', a: 'Leemos solo lo que la tarea necesita, mantenemos las llaves fuera del código y del correo, probamos primero en una copia y respaldamos antes de cualquier escritura.' },
      { q: 'Tenemos más de una base de Open Dental. ¿Es un problema?', a: 'No. Hemos construido una aplicación que trabaja con dos bases de Open Dental separadas, cada una con sus propias llaves y procesos.' },
    ],
    contact: {
      eyebrow: 'Contacto',
      title: 'Cuéntenos qué necesita que haga Open Dental',
      body: 'Una llamada de 30 minutos, sin costo. Le diremos con claridad si la API puede hacerlo en su versión.',
    },
  },
};

export default es;
