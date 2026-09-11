export type Capability = {
  id: string;
  title: string;
  summary: string;
  detail: string;
  metric: string;
  image: string;
  alt: string;
};

export const capabilities: Capability[] = [
  {
    id: "web",
    title: "Ingeniería Web de Alto Rendimiento",
    summary:
      "Arquitecturas React y Next.js construidas para escalar: carga sub-segundo, SEO técnico de nivel empresarial y una base de código que tu equipo puede mantener durante años.",
    detail:
      "Cada proyecto parte de una auditoría de arquitectura de la información antes de escribir una sola línea de código. Trabajo con renderizado híbrido (SSR/SSG), integración de CMS headless y despliegue continuo, priorizando Core Web Vitals como métrica de negocio, no como checklist técnico.",
    metric: "Core Web Vitals 95+",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1400&q=80",
    alt: "Estación de desarrollo con múltiples monitores mostrando código en un entorno oscuro",
  },
  {
    id: "uiux",
    title: "Diseño de Producto e Interacción",
    summary:
      "Sistemas de diseño en Figma que traducen la estrategia de negocio en interfaces intuitivas, validadas con investigación de usuarios reales, no con suposiciones.",
    detail:
      "El proceso incluye investigación cualitativa, arquitectura de flujos, prototipado de alta fidelidad y pruebas de usabilidad iterativas. El entregable no es una pantalla bonita: es un sistema de componentes documentado que reduce la fricción de decisión en cada punto de contacto.",
    metric: "+40% tasa de conversión",
    image:
      "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1400&q=80",
    alt: "Prototipos de una aplicación móvil desplegados sobre una mesa de trabajo",
  },
  {
    id: "brand",
    title: "Identidad Visual y Producción Audiovisual",
    summary:
      "Sistemas de marca y piezas audiovisuales que sostienen una narrativa coherente en cada canal, desde el logotipo hasta el video institucional.",
    detail:
      "Defino la identidad visual completa —tipografía, paleta, sistema de íconos y tono fotográfico— y la extiendo a piezas de video y contenido social, garantizando que la marca se reconozca en tres segundos, sin importar el formato.",
    metric: "Consistencia en 12+ formatos",
    image:
      "https://images.unsplash.com/photo-1611162617263-4ec3060a058e?auto=format&fit=crop&w=1400&q=80",
    alt: "Mesa de edición de video profesional con paneles de color y una línea de tiempo",
  },
];

export type Tier = {
  id: "esencial" | "profesional" | "integral";
  name: string;
  price: string;
  glow: "glow-blue" | "glow-cyan" | "glow-gold";
  tagline: string;
  features: string[];
};

export type ServiceCategory = {
  id: "web" | "uiux" | "brand";
  label: string;
  tiers: Tier[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "web",
    label: "Desarrollo Web",
    tiers: [
      {
        id: "esencial",
        name: "Esencial",
        price: "Desde USD 450",
        glow: "glow-blue",
        tagline: "Landing o sitio pequeño, listo para lanzar en 2 semanas.",
        features: [
          "Landing page o sitio de hasta 3 secciones",
          "Diseño responsivo mobile-first",
          "Formulario de contacto integrado",
          "SEO técnico básico",
        ],
      },
      {
        id: "profesional",
        name: "Profesional",
        price: "Desde USD 950",
        glow: "glow-cyan",
        tagline: "Sitio corporativo completo o aplicación pequeña con lógica de negocio real.",
        features: [
          "Sitio corporativo de hasta 6 secciones o app web sencilla",
          "Integración con CMS headless o backend propio",
          "SEO on-page y schema markup",
          "Analítica configurada (GA4)",
        ],
      },
      {
        id: "integral",
        name: "Integral",
        price: "Desde USD 2,200",
        glow: "glow-gold",
        tagline: "Aplicación web a medida con arquitectura escalable.",
        features: [
          "Aplicación web a medida (React / Next.js)",
          "Panel de administración de contenido",
          "Integración con APIs o ERP existentes",
          "Optimización de Core Web Vitals",
        ],
      },
    ],
  },
  {
    id: "uiux",
    label: "Diseño UI/UX",
    tiers: [
      {
        id: "esencial",
        name: "Esencial",
        price: "Desde USD 380",
        glow: "glow-blue",
        tagline: "Rediseño enfocado de un flujo o pantalla clave que ya sabes que está fallando.",
        features: [
          "Auditoría UX de un flujo específico",
          "Rediseño de alta fidelidad en Figma",
          "Guía de estilos básica",
          "Una ronda de ajustes",
        ],
      },
      {
        id: "profesional",
        name: "Profesional",
        price: "Desde USD 900",
        glow: "glow-cyan",
        tagline: "Sistema de diseño documentado para un producto digital completo.",
        features: [
          "Investigación con usuarios reales",
          "Arquitectura de flujos completa",
          "Prototipo interactivo de alta fidelidad",
          "Sistema de componentes documentado",
        ],
      },
      {
        id: "integral",
        name: "Integral",
        price: "Desde USD 1,900",
        glow: "glow-gold",
        tagline: "Producto digital completo: investigación, diseño y validación con usuarios.",
        features: [
          "Investigación cualitativa y pruebas de usabilidad",
          "Sistema de diseño escalable (tokens, componentes)",
          "Prototipo navegable completo",
          "Acompañamiento durante el desarrollo",
        ],
      },
    ],
  },
  {
    id: "brand",
    label: "Marca & Video",
    tiers: [
      {
        id: "esencial",
        name: "Esencial",
        price: "Desde USD 280",
        glow: "glow-blue",
        tagline: "Identidad visual básica para lanzar tu marca con una imagen coherente.",
        features: [
          "Logotipo y variaciones",
          "Paleta de color y tipografía",
          "Manual de marca simplificado (PDF)",
          "Plantillas para redes sociales (5)",
        ],
      },
      {
        id: "profesional",
        name: "Profesional",
        price: "Desde USD 650",
        glow: "glow-cyan",
        tagline: "Sistema de marca completo, listo para escalar a cualquier canal.",
        features: [
          "Sistema de marca completo (logo, íconos, fotografía)",
          "Manual de marca extendido",
          "Plantillas editables para redes y presentaciones",
          "Aplicación en papelería digital",
        ],
      },
      {
        id: "integral",
        name: "Integral",
        price: "Desde USD 1,600",
        glow: "glow-gold",
        tagline: "Marca y producción audiovisual: una narrativa coherente en cada formato.",
        features: [
          "Sistema de marca completo",
          "Video institucional o pieza de lanzamiento (hasta 60s)",
          "Producción fotográfica de producto o marca",
          "Guion, animación y postproducción",
        ],
      },
    ],
  },
];

export type PortfolioItem = {
  id: string;
  category: "web" | "uiux" | "brand";
  page: 1 | 2;
  client: string;
  title: string;
  summary: string;
  result: string;
  stack: string;
  image: string;
};

export const portfolio: PortfolioItem[] = [
  // --- Desarrollo Web — página 1 ---
  {
    id: "portfolio-web-1",
    category: "web",
    page: 1,
    client: "Nortech Logística",
    title: "Portal corporativo con cotizador en tiempo real",
    summary:
      "Migración de un sitio WordPress lento a Next.js, con un cotizador de envíos integrado a su ERP interno y páginas de servicio optimizadas para búsquedas B2B.",
    result: "Tiempo de carga de 4.1s a 0.9s · +62% leads calificados en 3 meses",
    stack: "Next.js · API REST propia · SEO técnico",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "portfolio-web-2",
    category: "web",
    page: 1,
    client: "Aura Wellness Studio",
    title: "E-commerce de membresías y productos",
    summary:
      "Tienda con checkout de un solo paso, gestión de membresías recurrentes y sincronización de inventario con su punto de venta físico.",
    result: "Checkout completado 38% más rápido · abandono de carrito -21%",
    stack: "Shopify Hydrogen · Stripe Billing · GA4",
    image:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "portfolio-web-3",
    category: "web",
    page: 1,
    client: "Estudio Jurídico Bracamonte & Asoc.",
    title: "Plataforma de gestión de casos para clientes",
    summary:
      "Aplicación privada donde los clientes del bufete consultan el estado de sus procesos legales sin llamar a la oficina.",
    result: "Reducción de 70% en llamadas de seguimiento al equipo legal",
    stack: "React · Node.js · PostgreSQL · JWT",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
  },
  // --- Desarrollo Web — página 2 ---
  {
    id: "portfolio-web-4",
    category: "web",
    page: 2,
    client: "Fintra Capital",
    title: "Landing de captación para fondo de inversión",
    summary:
      "Página de conversión con calculadora de rendimiento interactiva y formulario de calificación de inversionistas en dos pasos.",
    result: "Tasa de conversión de formulario: 9.4% (vs. 2.1% previo)",
    stack: "Next.js · Framer Motion · HubSpot",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "portfolio-web-5",
    category: "web",
    page: 2,
    client: "Colegio Bilingüe Altos del Norte",
    title: "Portal de admisiones con seguimiento de solicitud",
    summary:
      "Sistema donde las familias postulan en línea y siguen el estado de la admisión, reemplazando un proceso 100% por correo electrónico.",
    result: "Ciclo de admisión completado 5 días más rápido en promedio",
    stack: "Next.js · Supabase · React Hook Form",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "portfolio-web-6",
    category: "web",
    page: 2,
    client: "Manso Café de Especialidad",
    title: "Catálogo y pedidos para distribuidores mayoristas",
    summary:
      "Portal B2B donde los distribuidores ven precios por volumen, hacen pedidos recurrentes y descargan facturas.",
    result: "80% de pedidos migrados de WhatsApp/Excel a la plataforma",
    stack: "Next.js · Neon Postgres · Resend",
    image:
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1200&q=80",
  },

  // --- UI/UX — página 1 ---
  {
    id: "portfolio-uiux-1",
    category: "uiux",
    page: 1,
    client: "Aura Wellness Studio",
    title: "App móvil de seguimiento de bienestar",
    summary:
      "Prototipo de alta fidelidad con un sistema de micro-interacciones que refuerza el hábito diario del usuario mediante progreso visual.",
    result: "Retención a 30 días proyectada: +27% sobre el benchmark del sector",
    stack: "Figma · Investigación con 14 usuarios",
    image:
      "https://images.unsplash.com/photo-1587440871875-191322ee64b0?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "portfolio-uiux-2",
    category: "uiux",
    page: 1,
    client: "Fintra Capital",
    title: "Sistema de diseño para producto financiero",
    summary:
      "Librería de componentes documentada en Figma y código, usada por un equipo de 4 desarrolladores para escalar el producto sin perder consistencia.",
    result: "Tiempo de entrega de nuevas pantallas reducido en 45%",
    stack: "Figma · Tokens de diseño · Storybook",
    image:
      "https://images.unsplash.com/photo-1522125670776-3c7abb882bc2?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "portfolio-uiux-3",
    category: "uiux",
    page: 1,
    client: "Nortech Logística",
    title: "Dashboard analítico para operaciones",
    summary:
      "Interfaz de visualización de rutas, costos y tiempos de entrega, simplificada para que un gerente de operaciones decida en segundos.",
    result: "Tiempo de análisis diario del equipo: de 40 a 12 minutos",
    stack: "Figma · Data Viz",
    image:
      "https://images.unsplash.com/photo-1579548122080-c35fd6820ecb?auto=format&fit=crop&w=1200&q=80",
  },
  // --- UI/UX — página 2 ---
  {
    id: "portfolio-uiux-4",
    category: "uiux",
    page: 2,
    client: "Colegio Bilingüe Altos del Norte",
    title: "Rediseño del portal para padres de familia",
    summary:
      "Simplificación de un portal con 6 años de deuda técnica de UX: se redujeron los flujos de pago y consulta de notas a 3 pasos.",
    result: "Tickets de soporte por confusión de interfaz: -55%",
    stack: "Figma · Pruebas de usabilidad moderadas",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "portfolio-uiux-5",
    category: "uiux",
    page: 2,
    client: "Estudio Jurídico Bracamonte & Asoc.",
    title: "Flujo de onboarding para nuevos clientes",
    summary:
      "Rediseño del primer contacto digital del bufete con sus clientes, desde la firma de contrato hasta la carga de documentos.",
    result: "Documentación completa recibida a tiempo: +64%",
    stack: "Figma · Mapeo de user journey",
    image:
      "https://images.unsplash.com/photo-1454165833767-027b3fb15ce1?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "portfolio-uiux-6",
    category: "uiux",
    page: 2,
    client: "Manso Café de Especialidad",
    title: "Wireframes de tienda en línea mobile-first",
    summary:
      "Arquitectura de información y wireframes de baja fidelidad para validar el flujo de compra antes de invertir en desarrollo.",
    result: "3 rondas de validación completadas antes de escribir código",
    stack: "Figma · Balsamiq",
    image:
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=1200&q=80",
  },

  // --- Marca & Video — página 1 ---
  {
    id: "portfolio-brand-1",
    category: "brand",
    page: 1,
    client: "Manso Café de Especialidad",
    title: "Identidad de marca completa",
    summary:
      "Sistema visual desde el logotipo hasta el empaque y la señalética de punto de venta, con un manual de marca para su equipo interno.",
    result: "Reconocimiento de marca en encuesta post-lanzamiento: 71%",
    stack: "Illustrator · Photoshop · Manual de marca",
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "portfolio-brand-2",
    category: "brand",
    page: 1,
    client: "Aura Wellness Studio",
    title: "Campaña audiovisual de lanzamiento",
    summary:
      "Pieza animada de 30 segundos para el lanzamiento de la app, con guion, animación y postproducción de sonido para redes y pauta digital.",
    result: "1.2M reproducciones orgánicas en el primer mes",
    stack: "After Effects · Premiere Pro",
    image:
      "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "portfolio-brand-3",
    category: "brand",
    page: 1,
    client: "Fintra Capital",
    title: "Sistema editorial para redes sociales",
    summary:
      "Plantillas y lineamientos gráficos para que el equipo interno produzca contenido consistente sin depender de un diseñador externo.",
    result: "Producción de contenido interna: de 2 a 12 piezas por semana",
    stack: "Figma · Canva Pro (plantillas)",
    image:
      "https://images.unsplash.com/photo-1611162617263-4ec3060a058e?auto=format&fit=crop&w=1200&q=80",
  },
  // --- Marca & Video — página 2 ---
  {
    id: "portfolio-brand-4",
    category: "brand",
    page: 2,
    client: "Colegio Bilingüe Altos del Norte",
    title: "Video institucional para admisiones",
    summary:
      "Pieza de 90 segundos usada en el proceso de admisión, con testimonios de familias y tomas del campus.",
    result: "Usado en el 100% de las reuniones de admisión desde su entrega",
    stack: "Premiere Pro · Producción en locación",
    image:
      "https://images.unsplash.com/photo-1601580574670-71a3937de6c2?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "portfolio-brand-5",
    category: "brand",
    page: 2,
    client: "Estudio Jurídico Bracamonte & Asoc.",
    title: "Rebranding corporativo",
    summary:
      "Actualización de una identidad de 15 años de antigüedad hacia un lenguaje visual más contemporáneo, sin perder la percepción de seriedad del sector legal.",
    result: "Renovado en papelería, sitio web y fachada de oficina",
    stack: "Illustrator · Manual de marca",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "portfolio-brand-6",
    category: "brand",
    page: 2,
    client: "Nortech Logística",
    title: "Infografías de reporte anual",
    summary:
      "Visualización de datos operativos y de sostenibilidad para el informe anual dirigido a inversionistas y aliados comerciales.",
    result: "Reporte citado por 2 medios especializados del sector",
    stack: "Illustrator · Data Viz editorial",
    image:
      "https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&w=1200&q=80",
  },
];

export type BlogPost = {
  id: string;
  title: string;
  summary: string;
  image: string;
  date: string;
};

export const blogPosts: BlogPost[] = [
  {
    id: "post-1",
    title: "Por qué el rendimiento web ya es una métrica de negocio",
    summary:
      "Cómo Core Web Vitals impacta directamente la tasa de conversión y el posicionamiento orgánico.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
    date: "Ago 2026",
  },
  {
    id: "post-2",
    title: "Diseñar sistemas, no pantallas",
    summary:
      "La diferencia entre un mockup bonito y un sistema de diseño que escala con tu producto.",
    image:
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=900&q=80",
    date: "Jul 2026",
  },
  {
    id: "post-3",
    title: "SEO técnico para equipos sin equipo de SEO",
    summary:
      "Fundamentos accionables para que cualquier producto digital sea encontrado por su audiencia correcta.",
    image:
      "https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?auto=format&fit=crop&w=900&q=80",
    date: "Jun 2026",
  },
  {
    id: "post-4",
    title: "El costo real de una mala primera impresión digital",
    summary:
      "Datos sobre cómo la percepción visual afecta la confianza de un comprador B2B en los primeros 3 segundos.",
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=900&q=80",
    date: "May 2026",
  },
];

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Marcela Rincón",
    role: "Directora de Operaciones",
    company: "Nortech Logística",
    quote:
      "Antes tomábamos decisiones con datos de la semana pasada. Ahora el equipo mira el dashboard cada mañana y decide con datos de hoy.",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "t2",
    name: "Daniel Ospina",
    role: "Fundador",
    company: "Aura Wellness Studio",
    quote:
      "Victor no entregó solo una app. Entregó un sistema completo: diseño, desarrollo y la campaña que lo lanzó. Un solo interlocutor, cero fricción.",
    avatar:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "t3",
    name: "Laura Bracamonte",
    role: "Socia Directora",
    company: "Bracamonte & Asoc.",
    quote:
      "El proceso fue tan ordenado como esperaríamos de nuestros propios clientes: fases claras, presupuesto por bloques y sin sorpresas.",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
  },
];
