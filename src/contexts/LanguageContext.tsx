import React, { createContext, useContext, useState, useEffect } from 'react';
import { getDirection, type Language } from '@/lib/language';
import { graphicPortfolioCopy } from '@/lib/graphic-portfolio-copy';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  direction: 'ltr' | 'rtl';
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const readSavedLanguage = (): Language => {
  try {
    const saved = localStorage.getItem('portfolio-language');
    return saved === 'en' || saved === 'fr' || saved === 'ar' ? saved : 'en';
  } catch {
    return 'en';
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(readSavedLanguage);
  const direction = getDirection(language);
  const copy = graphicPortfolioCopy[language];

  useEffect(() => {
    try {
      localStorage.setItem('portfolio-language', language);
    } catch {
      // The language still works for the current visit when storage is unavailable.
    }
    document.documentElement.dir = direction;
    document.documentElement.lang = language;
    document.title = copy.documentTitle;
    document.querySelector<HTMLMetaElement>('meta[name="description"]')?.setAttribute('content', copy.documentDescription);
    document.querySelector<HTMLMetaElement>('meta[property="og:title"]')?.setAttribute('content', copy.documentTitle);
    document.querySelector<HTMLMetaElement>('meta[property="og:description"]')?.setAttribute('content', copy.documentDescription);
  }, [language, direction, copy]);

  const value = {
    language,
    setLanguage,
    direction,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
