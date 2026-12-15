import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { Language, TranslationKey } from './types';

type TranslationValues = Record<string, string | number>;
interface TranslationData {
  [key: string]: string | TranslationData;
}

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: TranslationKey, values?: TranslationValues) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const getInitialLanguage = (): Language => {
  const storedLanguage = localStorage.getItem('neon-snake-language');
  if (storedLanguage === 'en' || storedLanguage === 'fr') return storedLanguage;
  return navigator.language.toLowerCase().startsWith('fr') ? 'fr' : 'en';
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [translations, setTranslations] = useState<TranslationData | null>(null);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem('neon-snake-language', language);
  }, [language]);

  useEffect(() => {
    const controller = new AbortController();

    fetch(`/locales/${language}.json`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`Failed to load ${language} translations (${response.status})`);
        }
        const data: unknown = await response.json();
        if (!isTranslation(data)) {
          throw new Error(`Invalid ${language} translation file`);
        }
        setTranslations(data);
        setError(null);
      })
      .catch((cause: unknown) => {
        if (cause instanceof DOMException && cause.name === 'AbortError') return;
        setError(cause instanceof Error ? cause : new Error('Failed to load translations'));
      });

    return () => controller.abort();
  }, [language]);

  const value = useMemo<LanguageContextValue>(() => ({
    language,
    setLanguage,
    t: (key, values) => {
      if (!translations) throw new Error('Translations have not loaded');
      const template = resolveTranslation(translations, key);
      if (template === undefined) throw new Error(`Missing translation for "${key}"`);
      let text = template;
      if (values) {
        Object.entries(values).forEach(([name, value]) => {
          text = text.replaceAll(`{{${name}}}`, String(value));
        });
      }
      return text;
    },
  }), [language, translations]);

  if (error) throw error;
  if (!translations) return null;

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};

const isTranslation = (data: unknown): data is TranslationData => {
  if (!isRecord(data) || Object.keys(data).length === 0) return false;
  return Object.values(data).every((value) =>
    typeof value === 'string' || isTranslationData(value)
  );
};

const isTranslationData = (data: unknown): data is TranslationData =>
  isRecord(data) && Object.values(data).every((value) =>
    typeof value === 'string' || isTranslationData(value)
  );

const isRecord = (data: unknown): data is Record<string, unknown> =>
  typeof data === 'object' && data !== null && !Array.isArray(data);

const resolveTranslation = (translations: TranslationData, key: string): string | undefined => {
  let value: unknown = translations;

  for (const segment of key.split('.')) {
    if (!isRecord(value) || !Object.hasOwn(value, segment)) return undefined;
    value = value[segment];
  }

  return typeof value === 'string' ? value : undefined;
};
