import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const LanguageContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio-lang');
      return saved === 'id' || saved === 'en' ? saved : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    document.title =
      lang === 'en'
        ? 'DHIVA | Fullstack Web Developer Portfolio'
        : 'DHIVA | Portfolio Fullstack Web Developer';
    try {
      localStorage.setItem('portfolio-lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'id' : 'en'));
  }, []);

  const t = useCallback(
    (enText, idText) => (lang === 'en' ? enText : idText),
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t, isEnglish: lang === 'en' }}>
      {children}
    </LanguageContext.Provider>
  );
};

export default LanguageContext;
