import { useEffect, useState } from 'react';
import NavBar from './NavBar';
import Header from './Header';
import Presentation from './Presentation';
import Project from './Project';
import Career from './Career';
import Skill from './Skill';
import Certif from './Certif';
import Footer from './Footer';
import useDayNight from './Clock';
import { sections } from './content';
import './App.css';

const components = {
  presentation: Presentation,
  project: Project,
  career: Career,
  skill: Skill,
  certification: Certif,
  contact: Footer,
};

function App() {
  const automaticTheme = useDayNight();
  const [manualTheme, setManualTheme] = useState(null);
  const [current, setCurrent] = useState(null);
  const theme = manualTheme || automaticTheme;

  // La section qui passe au milieu de l'écran devient l'onglet actif
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ['header', ...sections].forEach((id) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`App ${theme}`}>
      <NavBar
        theme={theme}
        current={current}
        onToggleTheme={() => setManualTheme(theme === 'day' ? 'night' : 'day')}
      />
      <Header />
      <main>
        {sections.map((id) => {
          const Section = components[id];
          return (
            <section key={id} id={id}>
              <Section />
            </section>
          );
        })}
      </main>
    </div>
  );
}

export default App;
