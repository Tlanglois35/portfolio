import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { ui } from './content';

const LangContext = createContext(null);

// Langue choisie : ?lang=en dans l'adresse, sinon dernier choix, sinon langue du navigateur
function initialLang() {
  const asked = new URLSearchParams(window.location.search).get('lang');
  if (ui[asked]) return asked;
  try {
    const saved = window.localStorage.getItem('lang');
    if (ui[saved]) return saved;
  } catch (e) {
    // stockage indisponible : on continue sans
  }
  return (navigator.language || 'fr').toLowerCase().startsWith('fr') ? 'fr' : 'en';
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = ui[lang].title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', ui[lang].description);
  }, [lang]);

  const toggleLang = useCallback(() => {
    const next = lang === 'fr' ? 'en' : 'fr';
    setLang(next);
    try {
      window.localStorage.setItem('lang', next);
      const url = new URL(window.location.href);
      url.searchParams.set('lang', next);
      window.history.replaceState(null, '', url);
    } catch (e) {
      // non bloquant
    }
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, toggleLang, t: ui[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
