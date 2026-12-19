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
  },
  en: {
    "site.title": "[Full Name] · [Role]",
    "site.description": "[Portfolio description]",
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UiKey = keyof (typeof ui)[typeof defaultLang];
