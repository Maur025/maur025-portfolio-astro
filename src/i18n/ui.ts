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
    "footer.title": "¿Hablamos?",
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
    "footer.title": "Let's talk?",
    "footer.cv": "Download CV (PDF)",
    "footer.madeWith": "made with Astro",
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UiKey = keyof (typeof ui)[typeof defaultLang];
