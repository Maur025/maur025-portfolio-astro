export const languages = {
  es: "Español",
  en: "English",
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = "es";

export const ui = {
  es: {
    "site.title": "[Nombre Apellido] · [Rol]",
    "site.description": "[Descripción del portafolio]",
    "nav.main": "Principal",
    "nav.projects": "Proyectos",
    "nav.about": "Sobre mí",
    "nav.skills": "Skills",
    "nav.language": "Idioma",
    "nav.cv": "CV",
    "hero.explore3d": "Explorar en 3D",
    "hero.downloadCv": "Descargar CV",
    "hero.posterLabel":
      "Ilustración de la habitación: escritorio con laptop y lámpara, ventana con luna, estante con libros",
    "projects.label": "01 / proyectos",
    "projects.title": "Proyectos destacados",
    "projects.caseStudy": "caso de estudio",
    "projects.project": "proyecto",
    "skills.label": "02 / skills",
    "skills.title": "Biblioteca de tecnologías",
    "skills.description":
      "Tecnologías que he aprendido y utilizado en proyectos. Cada libro representa una tecnología.",
    "skills.category.language": "Lenguajes",
    "skills.category.framework": "Frameworks y librerías",
    "skills.category.tool": "Herramientas",
    "skills.category.infra": "Infraestructura",
    "about.label": "03 / sobre mí",
    "about.title": "Información general",
    "about.intro":
      "Soy un profesional al que le apasiona el desarrollo de software, me gusta participar en proyectos poco convencionales, en un entorno donde se pueda aprender y desarrollarse profesionalmente. Estoy interesando en aprender sobre nuevas tecnologías y metodologías de desarrollo.",
    "about.photo": "[Foto]",
    "about.sheet": "PERFIL",
    "about.class": "Clase",
    "about.base": "Base",
    "about.languages": "Idiomas",
    "about.mode": "Modalidad",
    "about.experience": "EXPERIENCIA",
    "about.certifications": "CERTIFICADOS",
    "footer.title": "¿Te gustaría conversar? contáctame",
    "footer.cv": "Descargar CV (PDF)",
    "footer.madeWith": "hecho con Astro",
  },
  en: {
    "site.title": "[Full Name] · [Role]",
    "site.description": "[Portfolio description]",
    "nav.main": "Main",
    "nav.projects": "Projects",
    "nav.about": "About me",
    "nav.skills": "Skills",
    "nav.language": "Language",
    "nav.cv": "CV",
    "hero.explore3d": "Explore in 3D",
    "hero.downloadCv": "Download CV",
    "hero.posterLabel":
      "Illustration of the room: desk with laptop and lamp, window with moon, shelf with books",
    "projects.label": "01 / projects",
    "projects.title": "Featured projects",
    "projects.caseStudy": "case study",
    "projects.project": "project",
    "skills.label": "02 / skills",
    "skills.title": "The shelf",
    "skills.description":
      "Each book is a technology. The shelf has free space on purpose: it keeps growing.",
    "skills.category.language": "Languages",
    "skills.category.framework": "Frameworks & libraries",
    "skills.category.tool": "Tools",
    "skills.category.infra": "Infrastructure",
    "about.label": "03 / about me",
    "about.title": "The desk sheets",
    "about.intro":
      "[Short paragraph: who you are, how you work and what you want to learn.]",
    "about.photo": "[Photo]",
    "about.sheet": "CHARACTER SHEET",
    "about.class": "Class",
    "about.base": "Base",
    "about.languages": "Languages",
    "about.mode": "Work mode",
    "about.experience": "EXPERIENCE",
    "about.certifications": "CERTIFICATES",
    "footer.title": "Let's talk?",
    "footer.cv": "Download CV (PDF)",
    "footer.madeWith": "made with Astro",
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UiKey = keyof (typeof ui)[typeof defaultLang];
