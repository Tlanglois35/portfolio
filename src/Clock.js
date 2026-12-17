import { useState, useEffect } from 'react';

// Thème clair de 8 h à 17 h 59, sombre le reste du temps
const themeNow = () => {
  const hours = new Date().getHours();
  return hours >= 8 && hours <= 17 ? 'day' : 'night';
};

export default function useDayNight() {
  const [theme, setTheme] = useState(themeNow);
  useEffect(() => {
    const id = setInterval(() => setTheme(themeNow()), 60000);
    return () => clearInterval(id);
  }, []);
  return theme;
}
