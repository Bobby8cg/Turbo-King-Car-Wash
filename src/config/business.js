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
  wordmark: 'Turbo King',
  wordmarkSuffix: 'Car Wash',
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
      'Autolavado y detallado en Av. Niño Obrero 766, Zapopan. Cuatro paquetes, desde lavado y aspirado hasta motor y chasis. Abierto los siete días.',
    language: 'es-MX',
  },

  // ── Barra de navegación ────────────────────────────────────
  nav: {
    links: [
      { label: 'Servicios', href: '#servicios' },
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
    askPackage: 'Cotizar', // se completa con el nombre: "Cotizar King 2"
    barLabel: 'Contacto rápido',
  },

  // Mensajes que ya aparecen escritos al abrir WhatsApp.
  // {paquete} se reemplaza por el nombre del paquete.
  messages: {
    general: 'Hola, vi su sitio web y quiero información.',
    package: 'Hola, vi su sitio web y me interesa el {paquete}. ¿Qué precio tiene para mi auto?',
  },

  // ── Portada ────────────────────────────────────────────────
  hero: {
    eyebrow: 'Autolavado en Zapopan',
    title: 'Limpio hasta donde no se ve.',
    text: 'Cuatro paquetes de lavado en Jardín de San Ignacio, desde lavado y aspirado hasta motor y chasis.',
    image: unsplash('1520340356584-f9917d1eea6f'),
    imageAlt: 'Auto negro cubierto de agua a presión durante el lavado',
  },

  // ── Servicios ──────────────────────────────────────────────
  servicesSection: {
    eyebrow: 'Servicios',
    title: 'Cuatro paquetes. Cada uno suma algo más.',
    text: 'Todos incluyen lavado, aspirado y Armor All exterior. De ahí vas agregando tolvas, motor y chasis.',
    compareTitle: 'Qué incluye cada King',
    compareFeatureHeading: 'Servicio',
    included: 'Incluido',
    notIncluded: 'No incluido',
    helpText: '¿No sabes cuál te conviene? Escríbenos y te ayudamos a elegir.',
  },

  // Cada paquete muestra una foto de lo que agrega.
  // Para mostrar el precio, escríbelo en price (por ejemplo, 'Desde $000').
  // Mientras esté vacío, no aparece.
  services: [
    {
      name: 'King 1',
      price: '',
      adds: 'La base',
      description: 'Tu auto limpio por fuera y por dentro: lavado, aspirado y Armor All exterior.',
      includes: ['Lavado', 'Aspirado', 'Armor All exterior'],
      image: unsplash('1608506375591-b90e1f955e4b', 800),
      imageAlt: 'Persona rociando espuma sobre un auto deportivo negro',
    },
    {
      name: 'King 2',
      price: '',
      adds: '+ Tolvas',
      description: 'Todo lo del King 1, más las tolvas, donde se junta el lodo y la tierra.',
      includes: ['Lavado', 'Aspirado', 'Armor All exterior', 'Tolvas'],
      image: unsplash('1708805283017-c662be2c7a44', 800),
      imageAlt: 'Llanta y tolva de un auto negro cubiertas de espuma',
    },
    {
      name: 'King 3',
      price: '',
      adds: '+ Motor',
      description: 'Todo lo del King 2, y el motor también queda limpio.',
      includes: ['Lavado', 'Aspirado', 'Armor All exterior', 'Tolvas', 'Motor'],
      image: unsplash('1486262715619-67b85e0b08d3', 800),
      imageAlt: 'Acercamiento a las poleas y bandas de un motor',
    },
    {
      name: 'King 4',
      price: '',
      adds: '+ Chasis',
      description: 'De arriba a abajo: todo lo del King 3, más el chasis.',
      includes: ['Lavado', 'Aspirado', 'Armor All exterior', 'Tolvas', 'Motor', 'Chasis'],
      image: unsplash('1769218401807-5495675a2eb1', 800),
      imageAlt: 'Vista desde abajo de la suspensión y el eje de un auto',
    },
  ],

  // Filas de la tabla comparativa, en orden.
  serviceFeatures: ['Lavado', 'Aspirado', 'Armor All exterior', 'Tolvas', 'Motor', 'Chasis'],

  // ── Nosotros ───────────────────────────────────────────────
  about: {
    eyebrow: 'Nosotros',
    title: 'Autolavado y detallado de calidad, en Zapopan',
    paragraphs: [
      'Turbo King es un autolavado sobre Av. Niño Obrero, en Jardín de San Ignacio. Lavamos, aspiramos y detallamos autos los siete días de la semana.',
      'Nos gusta que las cosas sean claras: son cuatro paquetes y sabes qué incluye cada uno antes de pedirlo. Si tienes una duda, nos puedes llamar o escribir por WhatsApp.',
    ],
    image: unsplash('1607860108855-64acf2078ed9'),
    imageAlt: 'Persona lavando a mano un auto oscuro cubierto de espuma',
  },

  // ── Por qué elegirnos ──────────────────────────────────────
  whyChooseUs: {
    eyebrow: 'Por qué Turbo King',
    title: 'Sin vueltas',
    points: [
      {
        title: 'Paquetes claros',
        text: 'Cada King suma un servicio al anterior, así sabes qué incluye el tuyo.',
      },
      {
        title: 'Más que la carrocería',
        text: 'También lavamos tolvas, motor y chasis, según el paquete que elijas.',
      },
      {
        title: 'Abierto los siete días',
        text: 'De lunes a sábado de 8am a 5pm, y los domingos de 9am a 2pm.',
      },
      {
        title: 'Sobre Av. Niño Obrero',
        text: 'Estamos en el 766, en Jardín de San Ignacio, Zapopan.',
      },
    ],
  },

  // ── Testimonios ────────────────────────────────────────────
  // La sección aparece sola cuando agregas testimonios reales:
  // { quote: 'Texto de la reseña', author: 'Nombre' }
  testimonialsSection: {
    eyebrow: 'Clientes',
    title: 'Lo que dicen de nosotros',
  },
  testimonials: [],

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
      answer: 'El motor se incluye desde el King 3. El chasis, en el King 4, que trae todo.',
    },
    {
      question: '¿Abren los domingos?',
      answer: 'Sí, los domingos abrimos de 9am a 2pm. De lunes a sábado, de 8am a 5pm.',
    },
    {
      question: '¿Cuánto cuesta cada paquete?',
      answer: 'Llámanos o escríbenos por WhatsApp y te pasamos el precio del King que te interese.',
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
