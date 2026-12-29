export const languages = {
  es: "Español",
  en: "English",
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = "es";

export const ui = {
  es: {
    "site.title": "Mauro Moya · Desarrollador Backend Java y Spring Boot",
    "site.description":
      "Portafolio de Mauro Moya, desarrollador backend con Java y Spring Boot en La Paz, Bolivia. Proyectos, experiencia y habilidades.",

    "nav.main": "Principal",
    "nav.floating": "Navegación rápida",
    "nav.home": "Inicio",
    "nav.projects": "Proyectos",
    "nav.about": "Sobre mí",
    "nav.skills": "Habilidades",
    "nav.language": "Idioma",
    "nav.openMenu": "Abrir menú",
    "nav.closeMenu": "Cerrar menú",
    "nav.cv": "CV",
    "nav.skip": "Saltar al contenido",

    "hero.contact": "Escríbeme",
    "hero.downloadCv": "Descargar CV",
    "hero.posterLabel":
      "Ilustración de la habitación: escritorio con laptop y lámpara, ventana con luna, estante con libros",

    "projects.title": "Proyectos destacados",
    "projects.screenshot": "Captura del proyecto",
    "projects.viewAll": "Ver todos los proyectos",
    "projects.list.title": "Proyectos",
    "projects.list.metaTitle": "Proyectos web y móviles · Mauro Moya",
    "projects.list.description":
      "Proyectos de trabajo, personales, casos de estudio y cursos de Mauro Moya.",
    "projects.list.metaDescription":
      "Proyectos de Mauro Moya, desarrollador de software en La Paz, Bolivia: ERP, facturación, gestión de clínicas, sitios web y una app móvil.",
    "projects.list.empty": "Todavía no hay proyectos publicados.",

    "notFound.metaTitle": "Página no encontrada · Mauro Moya",
    "notFound.title": "Página no encontrada",
    "notFound.text": "La página que buscas no existe o cambió de dirección.",
    "notFound.home": "Volver al inicio",

    "project.breadcrumb": "Migas de pan",
    "project.home": "inicio",
    "project.projects": "proyectos",
    "project.demo": "Ver demo",
    "project.repo": "Repositorio",
    "project.role": "Rol",
    "project.duration": "Duración",
    "project.team": "Equipo",
    "project.stack": "Stack",
    "project.toc": "En esta página",
    "project.decisions": "Decisiones",
    "project.architecture": "Arquitectura",
    "project.outcome": "Resultado y aprendizajes",
    "project.gallery.label": "Capturas",
    "project.gallery.previous": "Imagen anterior",
    "project.gallery.next": "Imagen siguiente",
    "project.gallery.cover": "Portada",
    "project.more": "Más proyectos",
    "project.previous": "anterior",
    "project.next": "siguiente",

    "pagination.projects": "Paginación de proyectos",
    "pagination.certs": "Paginación de certificados",
    "pagination.previous": "Página anterior",
    "pagination.next": "Página siguiente",

    "projects.category.work": "Trabajo",
    "projects.category.personal": "Personal",
    "projects.category.case-study": "Caso de estudio",
    "projects.category.course": "Curso",

    "skills.title": "Biblioteca de tecnologías",
    "skills.description":
      "Tecnologías que he aprendido y utilizado en proyectos. Cada libro representa una tecnología.",
    "skills.category.language": "Lenguajes",
    "skills.category.framework": "Frameworks y librerías",
    "skills.category.tool": "Herramientas y DevOps",
    "skills.category.test": "Testing",
    "skills.category.database": "Bases de datos",
    "skills.level.basic": "Básico",
    "skills.level.intermediate": "Medio",
    "skills.level.advanced": "Avanzado",
    "skills.viewMore": "Ver todas las habilidades",
    "skills.page.title": "Biblioteca de tecnologías",
    "skills.page.metaTitle":
      "Habilidades: Java, Spring Boot y más · Mauro Moya",
    "skills.page.description":
      "Lenguajes, frameworks, herramientas, testing y bases de datos que usa Mauro Moya, desarrollador backend con Java y Spring Boot.",
    "skills.page.intro":
      "Elige un libro para abrirlo. Cada libro representa una tecnología que he aprendido o utilizado.",
    "skills.card.since": "Desde",
    "skills.card.close": "Cerrar",

    "about.title": "Información general",
    "about.intro":
      "Soy un profesional al que le apasiona el desarrollo de software, me gusta participar en proyectos poco convencionales, en un entorno donde se pueda aprender y desarrollarse profesionalmente. Estoy interesado en aprender sobre nuevas tecnologías y metodologías de desarrollo.",
    "about.photo": "[Foto]",
    "about.page.metaTitle": "Sobre mí · Mauro Moya, desarrollador backend",
    "about.page.description":
      "Perfil, experiencia y certificados de Mauro Moya, desarrollador backend con Java y Spring Boot en La Paz, Bolivia.",
    "about.page.experience": "Experiencia",
    "about.page.certifications": "Certificados y menciones",
    "about.kind.certificate": "certificado",
    "about.kind.award": "mención",
    "about.credential": "Ver credencial",
    "about.viewMore": "Ver más sobre mí",
    "about.class": "Clase",
    "about.base": "Base",
    "about.languages": "Idiomas",
    "about.mode": "Modalidad",
    "about.experience": "EXPERIENCIA",
    "about.certifications": "CERTIFICADOS",

    "cv.about": "Sobre mí",
    "cv.experience": "Experiencia",
    "cv.education": "Educación",
    "cv.skills": "Habilidades",
    "cv.languages": "Idiomas",
    "cv.portfolio": "Portafolio",
    "cv.photoAlt": "Foto de",
    "cv.downloading": "Descargando CV…",

    "footer.title": "¿Te gustaría conversar? Contáctame",
    "footer.cv": "Descargar CV (PDF)",
    "footer.madeWith": "hecho con Astro",
  },
  en: {
    "site.title": "Mauro Moya · Java & Spring Boot Backend Developer",
    "site.description":
      "Portfolio of Mauro Moya, a Java and Spring Boot backend developer in La Paz, Bolivia. Projects, experience and skills.",

    "nav.main": "Main",
    "nav.floating": "Quick navigation",
    "nav.home": "Home",
    "nav.projects": "Projects",
    "nav.about": "About me",
    "nav.skills": "Skills",
    "nav.language": "Language",
    "nav.openMenu": "Open menu",
    "nav.closeMenu": "Close menu",
    "nav.cv": "CV",
    "nav.skip": "Skip to content",

    "hero.contact": "Email me",
    "hero.downloadCv": "Download CV",
    "hero.posterLabel":
      "Illustration of the room: desk with laptop and lamp, window with moon, shelf with books",

    "projects.title": "Featured projects",
    "projects.screenshot": "Project screenshot",
    "projects.viewAll": "View all projects",
    "projects.list.title": "Projects",
    "projects.list.metaTitle": "Web and mobile projects · Mauro Moya",
    "projects.list.description":
      "Work, personal, case study and course projects by Mauro Moya.",
    "projects.list.metaDescription":
      "Projects by Mauro Moya, a software developer in La Paz, Bolivia: ERP, billing, clinic management, websites and a mobile app.",
    "projects.list.empty": "There are no published projects yet.",

    "notFound.metaTitle": "Page not found · Mauro Moya",
    "notFound.title": "Page not found",
    "notFound.text":
      "The page you are looking for does not exist or has moved.",
    "notFound.home": "Back to home",

    "project.breadcrumb": "Breadcrumb",
    "project.home": "home",
    "project.projects": "projects",
    "project.demo": "View demo",
    "project.repo": "Repository",
    "project.role": "Role",
    "project.duration": "Duration",
    "project.team": "Team",
    "project.stack": "Stack",
    "project.toc": "On this page",
    "project.decisions": "Decisions",
    "project.architecture": "Architecture",
    "project.outcome": "Outcome and learnings",
    "project.gallery.label": "Screenshots",
    "project.gallery.previous": "Previous image",
    "project.gallery.next": "Next image",
    "project.gallery.cover": "Cover",
    "project.more": "More projects",
    "project.previous": "previous",
    "project.next": "next",

    "pagination.projects": "Projects pagination",
    "pagination.certs": "Certificates pagination",
    "pagination.previous": "Previous page",
    "pagination.next": "Next page",

    "projects.category.work": "Work",
    "projects.category.personal": "Personal",
    "projects.category.case-study": "Case study",
    "projects.category.course": "Course",

    "skills.title": "Technology library",
    "skills.description":
      "Technologies I've learned and used in projects. Each book represents a technology.",
    "skills.category.language": "Languages",
    "skills.category.framework": "Frameworks & libraries",
    "skills.category.tool": "Tools & DevOps",
    "skills.category.test": "Testing",
    "skills.category.database": "Databases",
    "skills.level.basic": "Basic",
    "skills.level.intermediate": "Intermediate",
    "skills.level.advanced": "Advanced",
    "skills.viewMore": "View all skills",
    "skills.page.title": "Technology library",
    "skills.page.metaTitle": "Skills: Java, Spring Boot and more · Mauro Moya",
    "skills.page.description":
      "Languages, frameworks, tools, testing and databases used by Mauro Moya, a Java and Spring Boot backend developer.",
    "skills.page.intro":
      "Pick a book to open it. Each book represents a technology I've learned or used.",
    "skills.card.since": "Since",
    "skills.card.close": "Close",

    "about.title": "General information",
    "about.intro":
      "I'm a professional passionate about software development. I enjoy taking part in unconventional projects, in an environment where I can learn and grow professionally. I'm interested in learning about new technologies and development methodologies.",
    "about.photo": "[Photo]",
    "about.page.metaTitle": "About me · Mauro Moya, backend developer",
    "about.page.description":
      "Profile, experience and certificates of Mauro Moya, a Java and Spring Boot backend developer in La Paz, Bolivia.",
    "about.page.experience": "Experience",
    "about.page.certifications": "Certificates and awards",
    "about.kind.certificate": "certificate",
    "about.kind.award": "award",
    "about.credential": "View credential",
    "about.viewMore": "More about me",
    "about.class": "Class",
    "about.base": "Base",
    "about.languages": "Languages",
    "about.mode": "Work mode",
    "about.experience": "EXPERIENCE",
    "about.certifications": "CERTIFICATES",

    "cv.about": "About me",
    "cv.experience": "Experience",
    "cv.education": "Education",
    "cv.skills": "Skills",
    "cv.languages": "Languages",
    "cv.portfolio": "Portfolio",
    "cv.photoAlt": "Photo of",
    "cv.downloading": "Downloading CV…",

    "footer.title": "Would you like to talk? Contact me",
    "footer.cv": "Download CV (PDF)",
    "footer.madeWith": "made with Astro",
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UiKey = keyof (typeof ui)[typeof defaultLang];
