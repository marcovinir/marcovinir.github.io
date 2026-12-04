// Página de servicios para negocios pequeños (/servicios y /en/services).
// Los precios son de entrada ("desde"): cada trabajo se cotiza por escrito antes de empezar.
import type { Lang } from './index';

export type Paquete = {
  id: string;
  name: string;
  forWho: string;
  includes: string[];
  /** Precio de entrada en colones; sin precio, se cotiza tras una reunión. */
  from?: number;
  time: string;
  /** Proyecto real o de portafolio que sirve de ejemplo. */
  example?: { name: string; href: string; image: string; alt: string };
  featured?: boolean;
};
export type Paso = { title: string; text: string };
export type Pregunta = { q: string; a: string };

export type Servicios = {
  meta: { title: string; description: string };
  kicker: string;
  title: string;
  lead: string;
  ctaWhatsapp: string;
  ctaPackages: string;
  trust: string[];
  packagesTitle: string;
  packagesLead: string;
  fromLabel: string;
  quoteLabel: string;
  timeLabel: string;
  timeNote: string;
  exampleLabel: string;
  featuredLabel: string;
  askLabel: string;
  paquetes: Paquete[];
  extrasTitle: string;
  extras: string[];
  processTitle: string;
  process: Paso[];
  paymentNote: string;
  faqTitle: string;
  faq: Pregunta[];
  closingTitle: string;
  closingText: string;
  emailLabel: string;
  backLabel: string;
  /** Mensaje que llega escrito al abrir WhatsApp. */
  whatsappText: string;
  whatsappPackageText: (name: string) => string;
};

export const WHATSAPP_NUMERO = '50686877280';

export function enlaceWhatsapp(texto: string): string {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`;
}

/** ₡120 000 con espacio fino como separador de miles. */
export function colones(monto: number): string {
  return '₡' + monto.toLocaleString('en-US').replace(/,/g, ' ');
}

const garaje = { href: '/proyectos/garaje-ruta/', image: 'garaje-ruta/inicio-1280.jpg' };
const coffee = { href: '/proyectos/coffee-tour-pura-vista/', image: 'coffee-tour-pura-vista/sitio-escritorio.png' };

const es: Servicios = {
  meta: {
    title: 'Páginas y sistemas para negocios · Marco Rojas',
    description: 'Páginas web, catálogos con WhatsApp y sistemas de reservas para negocios pequeños. Precio claro, entrega por etapas y capacitación.',
  },
  kicker: 'Servicios para negocios',
  title: 'Tu negocio en internet, listo para recibir clientes por WhatsApp.',
  lead: 'Hago páginas web, catálogos y sistemas sencillos para negocios pequeños. Te explico todo sin palabras técnicas, el precio queda por escrito antes de empezar y te enseño a usarlo.',
  ctaWhatsapp: 'Escríbeme por WhatsApp',
  ctaPackages: 'Ver paquetes',
  trust: [
    'Se ve bien en el celular',
    'El dominio y la página quedan a tu nombre',
    'Precio cerrado por escrito',
    'Te enseño a actualizarla',
  ],
  packagesTitle: 'Paquetes',
  packagesLead: 'Precios de entrada. Cada trabajo se cotiza según lo que necesites, siempre por escrito y antes de empezar.',
  fromLabel: 'Desde',
  quoteLabel: 'Se cotiza',
  timeLabel: 'Entrega',
  timeNote: 'Los tiempos de entrega son aproximados: según el proyecto, pueden ser menores.',
  exampleLabel: 'Ver ejemplo',
  featuredLabel: 'El más pedido',
  askLabel: 'Consultar',
  paquetes: [
    {
      id: 'pagina',
      name: 'Página para tu negocio',
      forWho: 'Para emprendimientos, servicios y profesionales que quieren aparecer en Google y dejar de depender solo de las redes sociales.',
      includes: [
        'Una página con tus servicios, fotos, horario y ubicación en el mapa.',
        'Botón de WhatsApp para que te escriban con un toque.',
        'Se ve con foto y título cuando compartes el enlace.',
        'Lista para aparecer en Google.',
      ],
      from: 120000,
      time: '1 a 2 semanas',
    },
    {
      id: 'catalogo',
      name: 'Catálogo con WhatsApp',
      forWho: 'Para tiendas que venden por Facebook o Instagram y pierden tiempo respondiendo «¿precio?» y «¿todavía lo tiene?».',
      includes: [
        'Tus productos con fotos, precio y búsqueda por categoría.',
        'Cada producto tiene su enlace para compartir en estados y grupos.',
        'El cliente consulta por WhatsApp con el producto ya escrito en el mensaje.',
        'Un panel para subir productos desde el celular y marcarlos como vendidos o agotados.',
      ],
      from: 350000,
      time: '3 a 5 semanas',
      example: { name: 'Garaje Ruta', alt: 'Inicio de Garaje Ruta, un catálogo de autos y repuestos', ...garaje },
      featured: true,
    },
    {
      id: 'reservas',
      name: 'Reservas o citas en línea',
      forWho: 'Para tours, clínicas, salones y talleres que agendan por mensajes y se les cruzan los horarios.',
      includes: [
        'Tus clientes eligen fecha y hora entre los espacios disponibles.',
        'Confirmación por WhatsApp o correo.',
        'Un panel para ver la agenda, confirmar y cancelar.',
        'Resumen de reservas y clientes del mes.',
      ],
      from: 400000,
      time: '3 a 5 semanas',
      example: { name: 'Coffee Tour Pura Vista', alt: 'Página de Coffee Tour Pura Vista con su tienda de café y reservas', ...coffee },
    },
    {
      id: 'medida',
      name: 'Sistema a la medida',
      forWho: 'Para negocios que llevan el inventario, los pedidos o el control interno en papel o en hojas de Excel.',
      includes: [
        'Una reunión para entender cómo trabajas hoy.',
        'Propuesta por escrito con lo que incluye, el precio y el plazo.',
        'Entrega por etapas, para que lo uses desde la primera.',
        'Usuarios con permisos e historial de quién hizo cada cambio.',
      ],
      time: 'Según el alcance',
    },
  ],
  extrasTitle: 'Lo que se paga aparte',
  extras: [
    'Dominio propio (tunegocio.com): alrededor de $12 a $35 al año.',
    'Alojamiento: desde $0 hasta unos $25 al mes, según el paquete y las visitas. Te lo explico antes de empezar.',
    `Soporte mensual opcional desde ${colones(20000)}: respaldos, cambios pequeños y ayuda cuando la necesites.`,
  ],
  processTitle: 'Cómo trabajamos',
  process: [
    { title: 'Conversamos', text: 'Me cuentas qué necesita tu negocio, por WhatsApp o en una reunión. No tiene costo.' },
    { title: 'Propuesta', text: 'Te envío por escrito qué incluye, cuánto cuesta y cuándo lo entrego.' },
    { title: 'Avances', text: 'Ves la página mientras la construyo y me dices qué cambiar.' },
    { title: 'Entrega', text: 'La publico con tu dominio y te enseño a usarla y actualizarla.' },
    { title: 'Acompañamiento', text: 'Quedo disponible para dudas y, si quieres, para el soporte mensual.' },
  ],
  paymentNote: 'Pago: 50 % para empezar y 50 % al entregar. En proyectos más grandes, por etapas.',
  faqTitle: 'Preguntas frecuentes',
  faq: [
    { q: '¿Qué necesito para empezar?', a: 'Tu logo si tienes, fotos de tus productos o del local, y los datos de contacto. Si te falta algo, lo resolvemos juntos.' },
    { q: '¿Puedo actualizarla yo?', a: 'Sí. Los catálogos y las reservas traen un panel para cambiar productos, precios y horarios desde el celular, sin tocar código.' },
    { q: '¿Tengo que dejar Facebook o Instagram?', a: 'No. Sigues usándolos y compartes ahí los enlaces de tu página. La diferencia es que tu página es tuya y no depende de una red social.' },
    { q: '¿Y si después quiero agregar algo?', a: 'Se cotiza aparte, por escrito, antes de hacerlo. Así siempre sabes cuánto vas a pagar.' },
  ],
  closingTitle: '¿Lo hablamos?',
  closingText: 'Cuéntame de tu negocio y te digo qué paquete te conviene y cuánto costaría. Sin compromiso.',
  emailLabel: 'o escríbeme al correo',
  backLabel: 'Ver mi portafolio',
  whatsappText: 'Hola Marco, vi tu página de servicios y quiero información para mi negocio.',
  whatsappPackageText: name => `Hola Marco, me interesa el paquete «${name}» para mi negocio.`,
};

const en: Servicios = {
  meta: {
    title: 'Websites and systems for small businesses · Marco Rojas',
    description: 'Websites, WhatsApp catalogs and booking systems for small businesses. Clear pricing, delivery in stages and training included.',
  },
  kicker: 'Services for businesses',
  title: 'Your business online, ready to get customers on WhatsApp.',
  lead: 'I build websites, catalogs and simple systems for small businesses. I explain everything without technical jargon, the price is agreed in writing before I start, and I teach you how to use it.',
  ctaWhatsapp: 'Message me on WhatsApp',
  ctaPackages: 'See packages',
  trust: [
    'Looks great on phones',
    'The domain and the site are yours',
    'Fixed price in writing',
    'I teach you how to update it',
  ],
  packagesTitle: 'Packages',
  packagesLead: 'Starting prices. Every project is quoted for what you need, always in writing and before I start.',
  fromLabel: 'From',
  quoteLabel: 'Quoted',
  timeLabel: 'Delivery',
  timeNote: 'Delivery times are estimates: depending on the project, they can be shorter.',
  exampleLabel: 'See example',
  featuredLabel: 'Most requested',
  askLabel: 'Ask about it',
  paquetes: [
    {
      id: 'pagina',
      name: 'A website for your business',
      forWho: 'For small businesses, services and professionals who want to show up on Google and stop relying only on social media.',
      includes: [
        'One page with your services, photos, opening hours and location on the map.',
        'A WhatsApp button so customers can message you with one tap.',
        'Shows a photo and title when you share the link.',
        'Ready to show up on Google.',
      ],
      from: 120000,
      time: '1 to 2 weeks',
    },
    {
      id: 'catalogo',
      name: 'Catalog with WhatsApp',
      forWho: 'For shops that sell on Facebook or Instagram and waste time answering “how much?” and “is it still available?”.',
      includes: [
        'Your products with photos, prices and search by category.',
        'Every product has its own link to share in statuses and groups.',
        'Customers ask on WhatsApp with the product already in the message.',
        'A dashboard to add products from your phone and mark them as sold or out of stock.',
      ],
      from: 350000,
      time: '3 to 5 weeks',
      example: { name: 'Garaje Ruta', alt: 'Garaje Ruta home page, a catalog of cars and auto parts', ...garaje, href: '/en/projects/garaje-ruta/' },
      featured: true,
    },
    {
      id: 'reservas',
      name: 'Online bookings or appointments',
      forWho: 'For tours, clinics, salons and workshops that book through messages and end up with overlapping times.',
      includes: [
        'Customers pick a date and time from the available slots.',
        'Confirmation by WhatsApp or email.',
        'A dashboard to see the schedule, confirm and cancel.',
        'A monthly summary of bookings and customers.',
      ],
      from: 400000,
      time: '3 to 5 weeks',
      example: { name: 'Coffee Tour Pura Vista', alt: 'Coffee Tour Pura Vista website with its coffee shop and bookings', ...coffee, href: '/en/projects/coffee-tour-pura-vista/' },
    },
    {
      id: 'medida',
      name: 'Custom system',
      forWho: 'For businesses that keep inventory, orders or internal records on paper or in spreadsheets.',
      includes: [
        'A meeting to understand how you work today.',
        'A written proposal with the scope, price and timeline.',
        'Delivery in stages, so you can use it from the first one.',
        'Users with permissions and a history of who changed what.',
      ],
      time: 'Depends on the scope',
    },
  ],
  extrasTitle: 'Paid separately',
  extras: [
    'Your own domain (yourbusiness.com): about $12 to $35 a year.',
    'Hosting: from $0 up to about $25 a month, depending on the package and traffic. I explain it before we start.',
    `Optional monthly support from ${colones(20000)}: backups, small changes and help whenever you need it.`,
  ],
  processTitle: 'How we work',
  process: [
    { title: 'We talk', text: 'You tell me what your business needs, on WhatsApp or in a meeting. Free of charge.' },
    { title: 'Proposal', text: 'I send you in writing what is included, how much it costs and when I deliver it.' },
    { title: 'Progress', text: 'You see the site while I build it and tell me what to change.' },
    { title: 'Delivery', text: 'I publish it on your domain and teach you how to use and update it.' },
    { title: 'Follow-up', text: 'I stay available for questions and, if you want, for monthly support.' },
  ],
  paymentNote: 'Payment: 50% to start and 50% on delivery. Larger projects are paid in stages.',
  faqTitle: 'Frequently asked questions',
  faq: [
    { q: 'What do I need to start?', a: 'Your logo if you have one, photos of your products or place, and your contact details. If something is missing, we sort it out together.' },
    { q: 'Can I update it myself?', a: 'Yes. Catalogs and bookings come with a dashboard to change products, prices and schedules from your phone, without touching code.' },
    { q: 'Do I have to leave Facebook or Instagram?', a: 'No. You keep using them and share your site’s links there. The difference is that your site is yours and does not depend on a social network.' },
    { q: 'What if I want to add something later?', a: 'It is quoted separately, in writing, before I do it. That way you always know what you will pay.' },
  ],
  closingTitle: 'Shall we talk?',
  closingText: 'Tell me about your business and I will tell you which package fits and how much it would cost. No commitment.',
  emailLabel: 'or email me',
  backLabel: 'See my portfolio',
  whatsappText: 'Hi Marco, I saw your services page and I would like information for my business.',
  whatsappPackageText: name => `Hi Marco, I am interested in the “${name}” package for my business.`,
};

export const servicios: Record<Lang, Servicios> = { es, en };

export function serviciosPath(lang: Lang): string {
  return lang === 'en' ? '/en/services/' : '/servicios/';
}
