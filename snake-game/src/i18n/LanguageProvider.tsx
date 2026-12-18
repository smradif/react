import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { Language, TranslationKey } from './types';
import { getStatsService } from '../services/statsService';

type TranslationValues = Record<string, string | number>;
interface TranslationData {
  [key: string]: string | TranslationData;
}

type LanguageContextValue = {
  language: Language | undefined;
  setLanguage: (language: Language) => void;
  t: (key: TranslationKey, values?: TranslationValues) => string;
};

const statsService = getStatsService();

const LanguageContext = createContext<LanguageContextValue | null>(null);

const getInitialLanguage = (): Language => {
  const storedLanguage = localStorage.getItem('neon-snake-language');
  if (storedLanguage === 'en' || storedLanguage === 'fr') return storedLanguage;

  try {
    const parsedLanguage = JSON.parse(storedLanguage ?? '') as unknown;
    if (parsedLanguage === 'en' || parsedLanguage === 'fr') return parsedLanguage;
  } catch {
    // Invalid stored values fall back to the browser language.
  }

  if (typeof navigator !== 'undefined') {
    const browserLanguage = navigator.language.toLowerCase().split('-')[0];
    if (browserLanguage === 'en' || browserLanguage === 'fr') return browserLanguage;
  }
  return 'en';
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language | undefined>(getInitialLanguage);
  const [translations, setTranslations] = useState<TranslationData | null>(null);
  const [error, setError] = useState<Error | null>(null);

  const setInitialLanguage = async () => {
    try {
      const storedLanguage = await statsService.getItem<Language>('neon-snake-language');
      if (storedLanguage === 'en' || storedLanguage === 'fr') {
        setLanguage(storedLanguage);
        return;
      }
    } catch {
      // The synchronous initializer above already handles invalid or missing storage.
    }
  };

  const getTranslations = async (language: Language) => {
    try {
      const response = await fetch(`/locales/${language}.json`);
      if (!response.ok) {
        throw new Error(`Failed to load ${language} translations (${response.status})`);
      }

      let data: unknown;
      try {
        data = await response.json();
      } catch {
        throw new Error(`Invalid ${language} translation file`);
      }
      if (!isTranslation(data)) {
        throw new Error(`Invalid ${language} translation file`);
      }

      setTranslations(data);
      setError(null);
    } catch (error: unknown) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      setError(error instanceof Error ? error : new Error('Failed to load translations'));
    }
  }

  useEffect(() => {
    if (language) {
      document.documentElement.lang = language;
      statsService.setItem('neon-snake-language', language);
    } else {
      setInitialLanguage();
    }
  }, [language]);

  useEffect(() => {
    if (language)
      getTranslations(language);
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
