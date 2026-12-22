import { Injectable, signal, WritableSignal, effect } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

export type Language = 'es' | 'en';

export interface Translations {
  [key: string]: {
    es: string;
    en: string;
  };
}

@Injectable({
  providedIn: 'root',
})
export class TranslationService {
  private currentLang: WritableSignal<Language> = signal<Language>('es');
  private availableLangs: Language[] = ['es', 'en'];

  // Diccionario de traducciones
  private translations: Translations = {
    // Accesibilidad
    'a11y.skip': { es: 'Saltar al contenido', en: 'Skip to content' },
    'a11y.menu': { es: 'Abrir menú', en: 'Open menu' },
    'a11y.language': { es: 'Seleccionar idioma', en: 'Select language' },
    'a11y.close': { es: 'Cerrar', en: 'Close' },
    'a11y.profile': { es: 'Retrato de Isaac Salazar', en: 'Portrait of Isaac Salazar' },

    // Navbar
    'nav.home': { es: 'Inicio', en: 'Home' },
    'nav.projects': { es: 'Proyectos', en: 'Projects' },
    'nav.contact': { es: 'Contacto', en: 'Contact' },
    'nav.download.cv': { es: 'Descargar CV', en: 'Download CV' },
    'nav.fullstack.dev': { es: 'FULL-STACK DEV', en: 'FULL-STACK DEV' },

    // Home - Hero
    'home.available': { es: 'Disponible para oportunidades', en: 'Available for opportunities' },
    'home.hello': { es: 'Hola, soy', en: 'Hello, I am' },
    'home.title': {
      es: 'Desarrollador Full-Stack & Analista de Datos',
      en: 'Full-Stack Developer & Data Analyst',
    },
    'home.description': {
      es: 'Estudiante de Ingeniería del Software con experiencia en JavaScript, TypeScript, Angular, Laravel y Python. Especializado en crear soluciones tecnológicas eficientes que optimizan procesos y generan valor.',
      en: 'Software Engineering student with experience in JavaScript, TypeScript, Angular, Laravel and Python. Specialized in creating efficient technological solutions that optimize processes and generate value.',
    },
    'home.view.projects': { es: 'Ver Proyectos', en: 'View Projects' },
    'home.contact.me': { es: 'Contactarme', en: 'Contact Me' },
    'home.view.github': { es: 'Ver GitHub', en: 'View GitHub' },
    'home.scroll': { es: 'Desplázate para explorar', en: 'Scroll to explore' },
    'home.years.study': { es: 'Años de estudio', en: 'Years of study' },
    'home.projects.done': { es: 'Proyectos realizados', en: 'Projects completed' },
    'home.technologies.mastered': { es: 'Tecnologías dominadas', en: 'Technologies mastered' },

    // Home - Skills
    'home.skills.title': { es: 'Stack Tecnológico', en: 'Tech Stack' },
    'home.skills.subtitle': { es: 'Herramientas que domino', en: 'Tools I master' },
    'home.skills.description': {
      es: 'Tecnologías con las que he trabajado en proyectos académicos y profesionales',
      en: 'Technologies I have worked with in academic and professional projects',
    },

    // Home - Sobre mí
    'about.eyebrow': { es: 'Sobre mí', en: 'About me' },
    'about.title': {
      es: 'Construyo software que resuelve problemas reales',
      en: 'I build software that solves real problems',
    },
    'about.p1': {
      es: 'Soy estudiante de Ingeniería del Software con experiencia construyendo aplicaciones full-stack de principio a fin: desde el diseño de la base de datos hasta la interfaz que usa la persona final.',
      en: 'I am a Software Engineering student with experience building full-stack applications end to end: from database design to the interface the final user touches.',
    },
    'about.p2': {
      es: 'Disfruto convertir procesos manuales en sistemas claros y rápidos, y usar los datos para tomar mejores decisiones.',
      en: 'I enjoy turning manual processes into clear, fast systems, and using data to make better decisions.',
    },
    'about.location.label': { es: 'Ubicación', en: 'Location' },
    'about.location.value': { es: 'Costa Rica', en: 'Costa Rica' },
    'about.focus.label': { es: 'Enfoque', en: 'Focus' },
    'about.focus.value': { es: 'Full-Stack & Datos', en: 'Full-Stack & Data' },
    'about.status.label': { es: 'Estado', en: 'Status' },
    'about.status.value': { es: 'Disponible', en: 'Available' },

    // Home - Proceso
    'process.eyebrow': { es: 'Cómo trabajo', en: 'How I work' },
    'process.title': { es: 'De la idea al producto', en: 'From idea to product' },
    'process.description': {
      es: 'Un método simple y repetible para entregar valor rápido sin sacrificar calidad.',
      en: 'A simple, repeatable method to ship value fast without sacrificing quality.',
    },
    'process.1.title': { es: 'Entender', en: 'Understand' },
    'process.1.desc': {
      es: 'Analizo el problema, los datos y a quién sirve antes de escribir una sola línea.',
      en: 'I analyze the problem, the data and who it serves before writing a single line.',
    },
    'process.2.title': { es: 'Diseñar', en: 'Design' },
    'process.2.desc': {
      es: 'Defino arquitectura, modelo de datos y una interfaz clara y accesible.',
      en: 'I define the architecture, the data model and a clear, accessible interface.',
    },
    'process.3.title': { es: 'Construir', en: 'Build' },
    'process.3.desc': {
      es: 'Desarrollo por incrementos, con código tipado, versionado y fácil de mantener.',
      en: 'I develop in increments, with typed, versioned and maintainable code.',
    },
    'process.4.title': { es: 'Medir', en: 'Measure' },
    'process.4.desc': {
      es: 'Verifico resultados con datos y itero hasta que el sistema rinde de verdad.',
      en: 'I verify results with data and iterate until the system actually performs.',
    },

    // Home - CTA
    'cta.eyebrow': { es: 'Hablemos', en: "Let's talk" },
    'cta.title': { es: '¿Listo para construir algo juntos?', en: 'Ready to build something together?' },
    'cta.description': {
      es: 'Cuéntame tu idea o el problema que necesitas resolver. Respondo en menos de 24 horas.',
      en: 'Tell me your idea or the problem you need solved. I reply in less than 24 hours.',
    },
    'cta.button': { es: 'Iniciar conversación', en: 'Start a conversation' },

    // Projects
    'projects.title': { es: 'Portafolio', en: 'Portfolio' },
    'projects.subtitle': { es: 'Mis Proyectos', en: 'My Projects' },
    'projects.description': {
      es: 'Proyectos que he desarrollado para resolver problemas reales, combinando tecnología y creatividad.',
      en: 'Projects I have developed to solve real problems, combining technology and creativity.',
    },
    'projects.code': { es: 'Código', en: 'Code' },
    'projects.demo': { es: 'Demo', en: 'Live Demo' },
    'projects.professional': { es: 'Proyecto Profesional', en: 'Professional Project' },
    'projects.completed': { es: 'Completado', en: 'Completed' },
    // Proyectos - Títulos
    'projects.0.title': {
      es: 'Sistema de Gestión para Taller Mecánico',
      en: 'Management System for Auto Repair Shop',
    },
    'projects.1.title': {
      es: 'Digitalización de Ventas - Pastas Roma',
      en: 'Sales Digitalization - Pastas Roma',
    },

    // Proyectos - Descripciones
    'projects.0.description': {
      es: 'Aplicación full-stack para administrar vehículos, historial de reparaciones y clientes en entorno local. Desarrollada con Angular, TypeScript, Prisma ORM y MySQL.',
      en: 'Full-stack application to manage vehicles, repair history and customers in a local environment. Developed with Angular, TypeScript, Prisma ORM and MySQL.',
    },
    'projects.1.description': {
      es: 'Módulos funcionales para el proceso de solicitudes de promociones en el área de ventas. Desarrollo con Laravel, PHP y MySQL, mejorando la eficiencia operativa.',
      en: 'Functional modules for the promotion request process in the sales area. Developed with Laravel, PHP and MySQL, improving operational efficiency.',
    },

    // Proyectos - Fechas
    'projects.0.date': {
      es: 'Ago 2025 - Dic 2025',
      en: 'Aug 2025 - Dec 2025',
    },
    'projects.1.date': {
      es: 'May 2026 - Ago 2026',
      en: 'May 2026 - Aug 2026',
    },

    // Proyectos - Tipos y Estados
    'projects.type.fullstack': {
      es: 'Full-Stack',
      en: 'Full-Stack',
    },
    'projects.status.completed': {
      es: 'Completado',
      en: 'Completed',
    },
    'projects.status.inprogress': {
      es: 'En progreso',
      en: 'In Progress',
    },

    // Contact
    'contact.title': { es: 'Contacto', en: 'Contact' },
    'contact.subtitle': { es: '¿Tienes un proyecto en mente?', en: 'Have a project in mind?' },
    'contact.description': {
      es: 'Estoy siempre abierto a nuevas oportunidades y colaboraciones. Hablemos sobre cómo puedo ayudarte.',
      en: "I am always open to new opportunities and collaborations. Let's talk about how I can help you.",
    },
    'contact.email': { es: 'Email', en: 'Email' },
    'contact.phone': { es: 'Teléfono', en: 'Phone' },
    'contact.linkedin': { es: 'LinkedIn', en: 'LinkedIn' },
    'contact.github': { es: 'GitHub', en: 'GitHub' },
    'contact.quick.response': { es: 'Respuesta rápida', en: 'Quick response' },
    'contact.quick.response.desc': {
      es: 'Respondo en menos de 24 horas',
      en: 'I reply in less than 24 hours',
    },
    'contact.connect.linkedin': { es: 'Conectar en LinkedIn', en: 'Connect on LinkedIn' },
    'contact.view.repos': { es: 'Ver repositorios', en: 'View repositories' },
    'contact.full.name': { es: 'Nombre completo', en: 'Full name' },
    'contact.email.address': { es: 'Correo electrónico', en: 'Email address' },
    'contact.message': { es: 'Mensaje', en: 'Message' },
    'contact.send': { es: 'Enviar Mensaje', en: 'Send Message' },
    'contact.required': { es: 'Campos obligatorios', en: 'Required fields' },
    'contact.secure': {
      es: 'Tu información está segura. No comparto tus datos con terceros.',
      en: 'Your information is safe. I do not share your data with third parties.',
    },
    'contact.placeholder.name': { es: 'Ej: Juan Pérez', en: 'Ex: John Doe' },
    'contact.placeholder.email': { es: 'ejemplo@correo.com', en: 'example@email.com' },
    'contact.placeholder.message': {
      es: 'Cuéntame sobre tu proyecto, idea u oportunidad...',
      en: 'Tell me about your project, idea or opportunity...',
    },

    // Footer
    'footer.tagline': {
      es: 'Diseñado y construido con Angular y Tailwind CSS.',
      en: 'Designed and built with Angular and Tailwind CSS.',
    },
    'footer.navigation': { es: 'Navegación', en: 'Navigation' },
    'footer.elsewhere': { es: 'Redes', en: 'Elsewhere' },
    'footer.rights': { es: 'Todos los derechos reservados.', en: 'All rights reserved.' },
    'footer.back': { es: 'Volver arriba', en: 'Back to top' },

    // Notifications
    'notification.success.title': { es: '¡Mensaje enviado! 🎉', en: 'Message sent! 🎉' },
    'notification.success.message': {
      es: 'Gracias {name}, tu mensaje ha sido enviado correctamente. Te responderé en menos de 24 horas.',
      en: 'Thank you {name}, your message has been sent successfully. I will reply in less than 24 hours.',
    },
    'notification.error.title': { es: 'Error', en: 'Error' },
    'notification.error.fields': { es: 'Campos incompletos', en: 'Incomplete fields' },
    'notification.error.fields.desc': {
      es: 'Completa todos los campos.',
      en: 'Please fill all fields.',
    },
    'notification.error.email': { es: 'Email inválido', en: 'Invalid email' },
    'notification.error.email.desc': {
      es: 'Ingresa un correo válido.',
      en: 'Please enter a valid email.',
    },
    'notification.error.send': { es: 'Error al enviar', en: 'Error sending' },
    'notification.error.send.desc': {
      es: 'Hubo un problema al enviar tu mensaje. Por favor, intenta nuevamente.',
      en: 'There was a problem sending your message. Please try again.',
    },
  };

  constructor(private router: Router) {
    // Inicializar desde la URL o localStorage
    const urlLang = this.getCurrentLangFromUrl();
    if (urlLang) {
      this.currentLang.set(urlLang);
    } else {
      const savedLang = this.readStorage('lang') as Language;
      if (savedLang && this.availableLangs.includes(savedLang)) {
        this.currentLang.set(savedLang);
      }
    }

    // Guardar en localStorage cuando cambia
    effect(() => {
      this.writeStorage('lang', this.currentLang());
    });

    // El Router todavía no tiene la URL durante el arranque, así que además nos
    // suscribimos a la navegación para mantener el idioma sincronizado con la URL.
    // Sin esto, entrar directamente en /en mostraba el sitio en español.
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => {
      const lang = this.getCurrentLangFromUrl();
      if (lang) {
        this.currentLang.set(lang);
      }
    });
  }

  // localStorage no siempre existe (entornos de test / SSR)
  private readStorage(key: string): string | null {
    try {
      return typeof localStorage !== 'undefined' ? localStorage.getItem(key) : null;
    } catch {
      return null;
    }
  }

  private writeStorage(key: string, value: string): void {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(key, value);
      }
    } catch {
      // Ignorar: modo privado / cuota agotada
    }
  }

  getLang(): WritableSignal<Language> {
    return this.currentLang;
  }

  setLang(lang: Language) {
    if (this.availableLangs.includes(lang)) {
      this.currentLang.set(lang);
      const currentUrl = this.router.url;
      const pathWithoutLang = this.removeLangFromPath(currentUrl);
      this.router.navigate([`/${lang}${pathWithoutLang}`]);
    }
  }

  getCurrentLangFromUrl(): Language | null {
    // Se lee del documento y no de router.url: durante la construcción del
    // servicio el Router aún no ha completado la navegación inicial.
    const path =
      typeof document !== 'undefined' && document.location
        ? document.location.pathname
        : this.router.url;

    const firstSegment = path.split('/')[1] as Language;
    if (this.availableLangs.includes(firstSegment)) {
      return firstSegment;
    }
    return null;
  }

  removeLangFromPath(path: string): string {
    const segments = path.split('/');
    if (segments.length > 1 && this.availableLangs.includes(segments[1] as Language)) {
      segments.splice(1, 1);
    }
    return segments.join('/') || '/';
  }

  getRoute(path: string): string {
    const lang = this.currentLang();
    const cleanPath = path.startsWith('/') ? path : '/' + path;
    const pathSegments = cleanPath.split('/');
    if (pathSegments.length > 1 && this.availableLangs.includes(pathSegments[1] as Language)) {
      pathSegments.splice(1, 1);
    }
    const finalPath = pathSegments.join('/');
    return `/${lang}${finalPath}`;
  }

  // Método principal de traducción
  translate(key: string, params?: { [key: string]: string }): string {
    const lang = this.currentLang();
    const translation = this.translations[key];

    if (!translation) {
      console.warn(`⚠️ Traducción no encontrada para: "${key}"`);
      return key;
    }

    let text = translation[lang] || translation['es'] || key;

    // Reemplazar parámetros
    if (params) {
      Object.keys(params).forEach((param) => {
        text = text.replace(`{${param}}`, params[param]);
      });
    }

    return text;
  }

  // Método para traducir con parámetros
  translateWithParams(key: string, params: { [key: string]: string }): string {
    return this.translate(key, params);
  }

  // Método para usar en templates
  t(key: string): string {
    return this.translate(key);
  }

  // Verificar si está en español
  isSpanish(): boolean {
    return this.currentLang() === 'es';
  }

  // Verificar si está en inglés
  isEnglish(): boolean {
    return this.currentLang() === 'en';
  }
}
