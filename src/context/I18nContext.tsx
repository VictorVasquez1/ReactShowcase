import { createContext, useState, ReactNode, useContext } from "react";

type Language = "en" | "es" | "fr"; // Aquí puedes agregar más idiomas
type Translations = Record<string, string>;

interface I18nContextProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

interface I18nProviderProps {
  children: ReactNode;
}

const translations: Record<Language, Translations> = {
  en: {
    title: "My Page",
    welcome: "Welcome",
  },
  es: {
    title: "Mi Página",
    welcome: "Bienvenido",
  },
  fr: {
    title: "Ma Page",
    welcome: "Bienvenue",
  },
};

const I18nContext = createContext<I18nContextProps | undefined>(undefined);

export function I18nProvider({ children }: I18nProviderProps) {
  const [language, setLanguage] = useState<Language>("en");

  function t(key: string): string {
    return translations[language][key] || key;
  }

  return (
    <I18nContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nContextProps {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n debe usarse dentro de un I18nProvider");
  }
  return context;
}
