// Portfolio Content Data
// Estructura centralizada para fácil mantenimiento

export const portfolioContent = {
  // Hero Section
  hero: {
    headline: "Tu negocio trabajando 24/7...",
    subheadline: "mientras tú descansas",
    description: "Automatizo tus tareas repetitivas con IA. Sin equipos técnicos. Sin complicaciones. Solo resultados.",
    cta: {
      primary: "Agendar Llamada Gratis",
      secondary: "Ver cómo funciona",
    },
    hook: {
      question: "¿Cuánto tiempo pierdes en tareas manuales?",
      answer: "El 80% puede ser automático",
    },
  },

  // Problemas-Soluciones
  problemsSolutions: [
    {
      id: 1,
      problem: {
        icon: "⏰",
        title: "Horas perdidas en tareas repetitivas",
        description: "Correo manual, reportes aburridos, datos desorganizados",
        pain: "Pierdes 20+ horas semanales en trabajo que una IA puede hacer",
      },
      solution: {
        title: "Automatización Inteligente",
        description: "Configuro flujos automáticos que trabajan mientras descansas",
        benefit: "Recupera 15+ horas semanales para enfocarte en crecer",
      },
    },
    {
      id: 2,
      problem: {
        icon: "💬",
        title: "Clientes esperando respuesta",
        description: "Consultas frecuentes, falta de atención 24/7",
        pain: "Cada cliente no atendido = $$$ perdidos",
      },
      solution: {
        title: "Asistentes IA 24/7",
        description: "Chatbots que atienden, qualifican y programan reuniones",
        benefit: "Nunca pierdas una oportunidad, incluso a las 3AM",
      },
    },
    {
      id: 3,
      problem: {
        icon: "🔗",
        title: "Herramientas que no se comunican",
        description: "Notion, WhatsApp, CRM, Sheets... todo en silos",
        pain: "Info duplicada, errores humanos, procesos lentos",
      },
      solution: {
        title: "Integraciones Mágicas",
        description: "Conecto todo para que fluya sin intervención manual",
        benefit: "Datos sincronizados, decisiones más rápidas, cero errores",
      },
    },
  ],

  // Cómo Funciona
  howItWorks: {
    title: "Así transformo tu negocio en 7 días",
    subtitle: "Proceso simple, transparente, sin sorpresas",
    steps: [
      {
        id: 1,
        icon: "🎯",
        title: "Descubrimiento",
        description: "Analizamos juntos tus procesos más ineficientes",
        duration: "Día 1-2",
        deliverable: "Mapa de oportunidades de automatización",
      },
      {
        id: 2,
        icon: "⚡",
        title: "Prototipo Funcional",
        description: "Construyo una mini-solución que muestra valor inmediato",
        duration: "Día 3-4",
        deliverable: "Demo funcional de tu primera automatización",
      },
      {
        id: 3,
        icon: "🚀",
        title: "Implementación y Training",
        description: "Despliego solución completa y capacito a tu equipo",
        duration: "Día 5-7",
        deliverable: "Sistema funcionando + manual simple",
      },
    ],
  },

  // Case Studies (Hipotéticos pero realistas)
  caseStudies: [
    {
      id: 1,
      client: {
        name: "Tienda Online FashionCo",
        industry: "E-commerce",
        size: "5 empleados",
        challenge: "Procesamiento manual de pedidos y seguimiento post-venta",
      },
      solution: {
        type: "Automatización completa de e-commerce",
        technologies: ["WhatsApp Business API", "Notion", "Stripe", "Email automático"],
        timeline: "5 días",
      },
      results: {
        timeReduction: "50% menos tiempo en procesamiento",
        costSavings: "$2,000 USD/mes en costos operativos",
        customerSatisfaction: "95% clients satisfechos con seguimiento",
        revenue: "+30% en ventas por mejor experiencia",
      },
      testimonial: {
        quote: "Ahora duermo tranquilo sabiendo que cada pedido está siendo procesado automáticamente",
        author: "María González",
        role: "CEO FashionCo",
      },
    },
    {
      id: 2,
      client: {
        name: "Consultora Digital GrowthX",
        industry: "Servicios B2B",
        size: "3 consultores",
        challenge: "Calificación manual de leads y follow-up inconsistente",
      },
      solution: {
        type: "Sistema de lead nurturing automatizado",
        technologies: ["CRM personalizado", "AI scoring", "Email secuencias", "Calendar auto-booking"],
        timeline: "4 días",
      },
      results: {
        leadConversion: "40% más conversiones de lead a cliente",
        followUp: "100% leads con seguimiento personalizado",
        timeSavings: "20 horas/semana para consultores",
        revenue: "+25K USD/mes en nuevos contratos",
      },
      testimonial: {
        quote: "Cada lead que entra ahora recibe atención inmediata y personalizada. Es como tener 5 asistentes extra",
        author: "Carlos Rodríguez",
        role: "Founder GrowthX",
      },
    },
  ],

  // CTA Final
  finalCTA: {
    title: "¿Listo para que tu negocio trabaje por ti?",
    subtitle: "Agenda una llamada gratuita de 20 minutos. Analizo tu caso y te muestro el potencial real.",
    benefits: [
      {
        icon: "✅",
        text: "Análisis completo sin costo",
      },
      {
        icon: "⚡",
        text: "Descubre oportunidades inmediatas",
      },
      {
        icon: "🎯",
        text: "Recibe propuestas concretas",
      },
      {
        icon: "💡",
        text: "Cero compromiso, solo valor",
      },
    ],
    cta: {
      primary: "Agendar Llamada Gratis",
      secondary: "WhatsApp directo",
    },
    urgency: {
      text: "Solo 5 cupones disponibles esta semana",
      reason: "Para asegurar atención personalizada",
    },
  },

  // Metadata para SEO
  seo: {
    title: "Automatización con IA para tu Negocio | Consultor Expert",
    description: "Transforma tu negocio con IA. Automatiza tareas repetitivas, chatbots 24/7 e integraciones inteligentes. Resultados en 7 días o no pagas.",
    keywords: ["automatización IA", "chatbots negocio", "consultor IA", "optimización procesos"],
    ogImage: "/og-image.jpg",
  },
};

export type PortfolioContent = typeof portfolioContent;