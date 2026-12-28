export type Capability = {
  id: string;
  title: string;
  summary: string;
  detail: string;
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
