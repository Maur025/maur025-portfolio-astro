export const languages = {
  es: "Español",
  en: "English",
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = "es";

export const ui = {
  es: {
    "site.title": "Mauro Moya · Backend Developer",
    "site.description":
      "Perfil de Mauro Moya, desarrollador de software, con experiencia en desarrollo backend y frontend.",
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
    "projects.screenshot": "Captura del proyecto",
    "projects.list.title": "Proyectos",
    "projects.list.metaTitle": "Proyectos · Mauro Moya",
    "projects.list.description":
      "Proyectos de trabajo, personales, casos de estudio y cursos de Mauro Moya.",
    "projects.list.empty": "Todavía no hay proyectos publicados.",
    "projects.category.work": "Trabajo",
    "projects.category.personal": "Personal",
    "projects.category.case-study": "Caso de estudio",
    "projects.category.course": "Curso",
    "skills.label": "02 / skills",
    "skills.title": "Biblioteca de tecnologías",
    "skills.description":
      "Tecnologías que he aprendido y utilizado en proyectos. Cada libro representa una tecnología.",
    "skills.category.language": "Lenguajes",
    "skills.category.framework": "Frameworks y librerías",
    "skills.category.tool": "Herramientas",
    "skills.category.test": "Testing",
    "about.label": "03 / sobre mí",
    "about.title": "Información general",
    "about.intro":
      "Soy un profesional al que le apasiona el desarrollo de software, me gusta participar en proyectos poco convencionales, en un entorno donde se pueda aprender y desarrollarse profesionalmente. Estoy interesado en aprender sobre nuevas tecnologías y metodologías de desarrollo.",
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
    "site.title": "Mauro Moya · Backend Developer",
    "site.description":
      "Profile of Mauro Moya, a software developer with experience in backend and frontend development.",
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
    "projects.screenshot": "Project screenshot",
    "projects.list.title": "Projects",
    "projects.list.metaTitle": "Projects · Mauro Moya",
    "projects.list.description":
      "Work, personal, case study and course projects by Mauro Moya.",
    "projects.list.empty": "There are no published projects yet.",
    "projects.category.work": "Work",
    "projects.category.personal": "Personal",
    "projects.category.case-study": "Case study",
    "projects.category.course": "Course",
    "skills.label": "02 / skills",
    "skills.title": "Technology library",
    "skills.description":
      "Technologies I've learned and used in projects. Each book represents a technology.",
    "skills.category.language": "Languages",
    "skills.category.framework": "Frameworks & libraries",
    "skills.category.tool": "Tools",
    "skills.category.test": "Testing",
    "about.label": "03 / about me",
    "about.title": "General information",
    "about.intro":
      "I'm a professional passionate about software development. I enjoy taking part in unconventional projects, in an environment where I can learn and grow professionally. I'm interested in learning about new technologies and development methodologies.",
    "about.photo": "[Photo]",
    "about.sheet": "CHARACTER SHEET",
    "about.class": "Class",
    "about.base": "Base",
    "about.languages": "Languages",
    "about.mode": "Work mode",
    "about.experience": "EXPERIENCE",
    "about.certifications": "CERTIFICATES",
    "footer.title": "Would you like to talk? Contact me",
    "footer.cv": "Download CV (PDF)",
    "footer.madeWith": "made with Astro",
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UiKey = keyof (typeof ui)[typeof defaultLang];
