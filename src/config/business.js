// ─────────────────────────────────────────────────────────────
//  TURBO KING CAR WASH: todo el contenido del sitio vive aquí.
//
//  Para cambiar un texto, un horario, un color o una foto, edita
//  este archivo y guarda. No hace falta tocar nada más.
//
//  Reglas simples:
//   · Cambia solo lo que está entre comillas.
//   · Si borras un dato (por ejemplo, email: ''), ese elemento
//     desaparece del sitio sin dejar huecos.
// ─────────────────────────────────────────────────────────────

const unsplash = (id, width = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`

// ── Datos de contacto ────────────────────────────────────────
const phone = '+523331213452'
const phoneDisplay = '33 3121 3452'
// WhatsApp necesita el número con lada de país (52 = México).
const whatsapp = '523315521803'
const whatsappDisplay = '33 1552 1803'
const email = 'jgaxiola07@hotmail.com'
const mapsUrl = 'https://maps.app.goo.gl/BxhMk2ewxvDA7xe78'

export const business = {
  name: 'Turbo King Car Wash',
  logo: '/media/logo.svg',
  icon: '/media/icon.png',
  tagline: 'Autolavado y Detallado de Calidad',
  city: 'Zapopan',
  address: 'Av. Niño Obrero 766, Jardín de San Ignacio, 45040 Zapopan, Jal.',
  shortAddress: 'Av. Niño Obrero 766, Zapopan',

  contact: { phone, phoneDisplay, whatsapp, whatsappDisplay, email },

  links: {
    phone: phone ? `tel:${phone}` : '',
    whatsapp: whatsapp ? `https://wa.me/${whatsapp}` : '',
    email: email ? `mailto:${email}` : '',
    directions:
      mapsUrl ||
      'https://www.google.com/maps/search/?api=1&query=' +
        encodeURIComponent('Av. Niño Obrero 766, Jardín de San Ignacio, 45040 Zapopan, Jal.'),
  },

  hours: [
    { days: 'Lunes a sábado', time: '8am a 5pm' },
    { days: 'Domingo', time: '9am a 2pm' },
  ],
  // El mismo horario, en el formato que lee Google. Si cambias uno, cambia los dos.
  hoursForGoogle: ['Mo-Sa 08:00-17:00', 'Su 09:00-14:00'],
  hoursShort: 'Lunes a sábado de 8am a 5pm, domingo de 9am a 2pm',

  // ── Colores ────────────────────────────────────────────────
  colors: {
    primary: '#0F4FC9', // azul de botones y enlaces
    primaryDark: '#0B3C9B', // azul al pasar el cursor
    white: '#FFFFFF',
    ink: '#0C1B2E', // casi negro, para textos y fondos oscuros
    background: '#F7F9FC', // blanco suave de fondo
    neutral: '#EAF0F7', // gris claro de secciones alternas
    accent: '#8F6200', // dorado "King" sobre fondos claros
    accentOnDark: '#F2B93B', // el mismo dorado sobre fondos oscuros
  },

  // ── Buscadores ─────────────────────────────────────────────
  seo: {
    title: 'Turbo King Car Wash | Autolavado y detallado en Chapalita',
    description:
      'Autolavado y detallado en Av. Niño Obrero 766, Zapopan. Lavado desde $145, motor, chasis, encerado y detallado. Abierto los siete días.',
    language: 'es-MX',
    // Dirección del sitio ya publicado (por ejemplo, 'https://midominio.com').
    // Con ella, al compartir el enlace también aparece una foto.
    siteUrl: '',
  },

  // ── Barra de navegación ────────────────────────────────────
  nav: {
    links: [
      { label: 'Servicios', href: '#servicios' },
      { label: 'Detallado', href: '#detallado' },
      { label: 'Nosotros', href: '#nosotros' },
      { label: 'Preguntas', href: '#preguntas' },
      { label: 'Contacto', href: '#contacto' },
    ],
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    skipToContent: 'Saltar al contenido',
  },

  // Botones principales
  cta: {
    primary: 'Visítanos',
    secondary: 'Ver servicios',
    call: 'Llamar',
    whatsapp: 'WhatsApp',
    email: 'Correo',
    directions: 'Cómo llegar',
    askPackage: 'Preguntar por', // se completa con el nombre: "Preguntar por King 2"
    askDetailing: 'Preguntar por detallado',
    barLabel: 'Contacto rápido',
  },

  // Mensajes que ya aparecen escritos al abrir WhatsApp.
  // {paquete} se reemplaza por el nombre del paquete.
  messages: {
    general: 'Hola, vi su sitio web y quiero información.',
    package: 'Hola, vi su sitio web y me interesa el {paquete}. ¿Cuánto tardaría hoy?',
    detailing: 'Hola, vi su sitio web y me interesa el detallado. ¿Qué incluye y cuánto tarda?',
  },

  // ── Portada ────────────────────────────────────────────────
  hero: {
    eyebrow: 'Autolavado en Zapopan',
    title: 'Limpio hasta donde no se ve.',
    text: 'Lavado desde $145, motor, chasis y detallado en Jardín de San Ignacio. Déjanos tu auto y sigue con tu día.',
    // La foto se ve mientras carga el video. Las versiones "movil" son verticales.
    image: '/media/hero.jpg',
    imageMobile: '/media/hero-movil.jpg',
    imageAlt: 'Autos en servicio en Turbo King',
    video: '/media/hero.mp4',
    videoMobile: '/media/hero-movil.mp4',
    pauseVideo: 'Pausar video',
    playVideo: 'Reproducir video',
  },

  // ── Servicios ──────────────────────────────────────────────
  servicesSection: {
    eyebrow: 'Servicios',
    title: 'Cuatro paquetes, con precio a la vista',
    text: 'Todos incluyen lavado, aspirado y Armor All exterior. De ahí vas agregando tolvas, motor y chasis.',
    compareTitle: 'Qué incluye y cuánto cuesta cada King',
    from: 'Desde',
    priceHeading: 'Precio según tu vehículo',
    compareFeatureHeading: 'Servicio',
    included: 'Incluido',
    notIncluded: 'No incluido',
    note: 'Precios con IVA incluido. El servicio de motor es bajo responsabilidad del cliente.',
    helpText: '¿No sabes cuál te conviene? Escríbenos y te ayudamos a elegir.',
  },

  // Tamaños de vehículo, en el orden en que van todos los precios.
  vehicleTypes: ['Auto', 'Pick-up o SUV de 2 filas', 'King cab, minivan o SUV de 3 filas'],

  // Cada paquete muestra una foto de lo que agrega.
  // Los precios van en el orden de vehicleTypes, sin signo de pesos ni comas.
  services: [
    {
      name: 'King 1',
      prices: [145, 155, 165],
      adds: 'La base',
      description: 'Tu auto limpio por fuera y por dentro: lavado, aspirado y Armor All exterior.',
      includes: ['Lavado', 'Aspirado', 'Armor All exterior'],
      image: '/media/king-1.jpg',
      imageAlt: 'Trabajador de Turbo King limpiando la llanta de una camioneta blanca',
    },
    {
      name: 'King 2',
      prices: [165, 170, 185],
      adds: '+ Tolvas',
      description: 'Todo lo del King 1, más las tolvas, donde se junta el lodo y la tierra.',
      includes: ['Lavado', 'Aspirado', 'Armor All exterior', 'Tolvas'],
      image: '/media/king-2.jpg',
      imageAlt: 'Acercamiento a la llanta y la tolva de una camioneta durante la limpieza',
    },
    {
      name: 'King 3',
      prices: [450, 550, 600],
      adds: '+ Motor',
      description: 'Todo lo del King 2, y el motor también queda limpio.',
      includes: ['Lavado', 'Aspirado', 'Armor All exterior', 'Tolvas', 'Motor'],
      image: unsplash('1486262715619-67b85e0b08d3', 800),
      imageAlt: 'Acercamiento a las poleas y bandas de un motor',
    },
    {
      name: 'King 4',
      prices: [600, 700, 800],
      adds: '+ Chasis',
      description: 'De arriba a abajo: todo lo del King 3, más el chasis.',
      includes: ['Lavado', 'Aspirado', 'Armor All exterior', 'Tolvas', 'Motor', 'Chasis'],
      image: unsplash('1769218401807-5495675a2eb1', 800),
      imageAlt: 'Vista desde abajo de la suspensión y el eje de un auto',
    },
  ],

  // Filas de la tabla comparativa, en orden.
  serviceFeatures: ['Lavado', 'Aspirado', 'Armor All exterior', 'Tolvas', 'Motor', 'Chasis'],

  // ── Detallado ──────────────────────────────────────────────
  // Borra todos los servicios para ocultar la sección.
  detailing: {
    eyebrow: 'Detallado',
    title: 'Encerado y detallado',
    text: 'Para cuando el lavado no basta: por dentro, por fuera o completo.',
    serviceHeading: 'Servicio',
    items: [
      { name: 'Encerado express', prices: [300, 350, 350] },
      { name: 'Encerado premium', prices: [550, 600, 650] },
      { name: 'Abrillantado', prices: [1300, 1400, 1550] },
      { name: 'Detallado interior', prices: [1600, 1750, 1900] },
      { name: 'Detallado exterior', prices: [1800, 1900, 2100] },
      { name: 'Full: interior y exterior', prices: [2500, 2650, 2800] },
    ],
    note: 'Precios más IVA.',
    helpText: '¿Quieres saber qué incluye o cuánto tarda? Pregúntanos.',
  },

  // ── Nosotros ───────────────────────────────────────────────
  about: {
    eyebrow: 'Nosotros',
    title: 'Autolavado y detallado de calidad, en Zapopan',
    paragraphs: [
      'Turbo King es un autolavado sobre Av. Niño Obrero, en Jardín de San Ignacio. Lavamos, aspiramos y detallamos autos los siete días de la semana.',
      'Nos gusta que las cosas sean claras: son cuatro paquetes y sabes qué incluye cada uno antes de pedirlo. Si tienes una duda, nos puedes llamar o escribir por WhatsApp.',
    ],
    image: '/media/local.jpg',
    imageAlt: 'Entrada de Turbo King sobre Av. Niño Obrero, con autos en servicio',
  },

  // ── El tiempo de espera ────────────────────────────────────
  waiting: {
    eyebrow: 'Mientras lo lavamos',
    title: 'Déjanos tu auto y sigue con tu día',
    text: 'Un lavado bien hecho toma de 2 a 3 horas, según la demanda. No tienes que esperar aquí: estás en una de las mejores zonas para aprovecharlas.',
    points: [
      {
        title: 'Desayuna o come sin prisa',
        text: 'Chapalita está al lado, llena de cafés y restaurantes.',
      },
      {
        title: '¿Trabajas por aquí?',
        text: 'Deja el auto al llegar y recógelo limpio cuando salgas, antes de que cerremos.',
      },
      {
        title: '¿Vives cerca?',
        text: 'Regresa a casa y vuelve cuando esté listo.',
      },
      {
        title: 'Nos tomamos el tiempo',
        text: 'Preferimos entregarlo impecable que entregarlo rápido.',
      },
    ],
  },

  // ── Reseñas ────────────────────────────────────────────────
  // Copiadas tal cual de Google, completas. Para agregar otra:
  // { quote: 'Texto de la reseña', author: 'Nombre', stars: 5 }
  testimonialsSection: {
    eyebrow: 'Clientes',
    title: 'Lo que dicen de nosotros',
    source: 'Reseña de Google',
    starsLabel: 'de 5 estrellas',
    seeAll: 'Ver todas en Google',
  },
  testimonials: [
    {
      quote:
        'Excelente servicio, queda el coche limpio como pocos lugares, se rifan en verdad 🙌🏻\n\nOjo no es un servicio express, ellos mismos te dicen que puede tardar de 2 a 3 horas, si quieres que te lo tengan en una hora no es el lugar, si lo que buscas es que quede reluciente este es el lugar indicado',
      author: 'AKGD',
      stars: 5,
    },
    {
      quote:
        'Este lugar siempre dejas los autos impecables! 100% la atención, si es tardado debido a la alta demanda, pero creo qué por la calidad del servicio que siempre estar al pendiente de no dejar ni una mancha... vale la pena, y esta en chapalita hay mil cafés, súper y restaurantes para aprovechar el tiempo',
      author: 'Veronnica Higabet',
      stars: 5,
    },
    {
      quote:
        'Nomas se tardan pero les queda todo muy chido, la verdad he llevado el coche en estados deplorables y logran la misión',
      author: 'fernando orduño',
      stars: 5,
    },
    {
      quote:
        'Mi lugar favorito para lavar mi carro, excelente servicio y profesionalismo, hay una fondita con comida casera deliciosa, un buen lugar para esperar tu coche.',
      author: 'Estefania Rodriguez',
      stars: 5,
    },
  ],

  // ── Preguntas frecuentes ───────────────────────────────────
  // Borra todas las preguntas para ocultar la sección.
  faqSection: {
    eyebrow: 'Preguntas',
    title: 'Lo que más nos preguntan',
  },
  faq: [
    {
      question: '¿Qué son las tolvas?',
      answer:
        'Es el hueco de la carrocería donde van las llantas. Ahí se junta el lodo y la tierra. Las lavamos desde el King 2.',
    },
    {
      question: '¿Qué paquete incluye motor y chasis?',
      answer: 'El motor se incluye desde el King 3. El chasis, en el King 4.',
    },
    {
      question: '¿Abren los domingos?',
      answer: 'Sí, los domingos abrimos de 9am a 2pm. De lunes a sábado, de 8am a 5pm.',
    },
    {
      question: '¿Cuánto tardan?',
      answer:
        'Un lavado toma de 2 a 3 horas, según la demanda. Si quieres saber cómo está el día, escríbenos por WhatsApp antes de venir.',
    },
    {
      question: '¿El precio depende de mi vehículo?',
      answer:
        'Sí. Hay un precio para autos, otro para pick-ups y SUV de 2 filas, y otro para king cab, minivans y SUV de 3 filas. Los encuentras en la tabla de cada servicio.',
    },
  ],

  // ── Contacto ───────────────────────────────────────────────
  contactSection: {
    eyebrow: 'Contacto',
    title: 'Ven cuando quieras, o escríbenos antes',
    addressLabel: 'Dirección',
    hoursLabel: 'Horario',
    contactLabel: 'Llámanos o escríbenos',
  },

  // El sitio no tiene servidor: el formulario abre WhatsApp (o el correo, si
  // no hay WhatsApp) con el mensaje ya escrito, y la persona lo envía desde ahí.
  form: {
    title: 'Mándanos un mensaje',
    nameLabel: 'Nombre',
    phoneLabel: 'Teléfono',
    packageLabel: 'Paquete',
    packagePlaceholder: 'Todavía no lo sé',
    messageLabel: 'Mensaje',
    messagePlaceholder: '¿En qué te podemos ayudar?',
    submitWhatsapp: 'Continuar en WhatsApp',
    submitEmail: 'Continuar en el correo',
    note: 'Se abre con tu mensaje ya escrito. Solo falta que lo envíes.',
    confirmTitle: 'Falta un paso: envía el mensaje que te abrimos.',
    confirmText: 'Nos llega hasta que lo envíes. Si no se abrió nada, usa el botón de abajo o llámanos.',
    sendWhatsapp: 'Abrir WhatsApp',
    sendEmail: 'Abrir el correo',
    greeting: 'Hola, soy',
    emailSubject: 'Mensaje desde el sitio web',
  },

  footer: {
    rights: 'Todos los derechos reservados.',
  },
}
