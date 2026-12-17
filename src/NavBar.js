import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSun, faMoon, faBars, faXmark } from '@fortawesome/free-solid-svg-icons';
import { ReactComponent as Logo } from './icon.svg';
import { sections } from './content';
import { useLang } from './LangContext';
import './NavBar.css';

function NavBar({ theme, current, onToggleTheme }) {
  const { lang, t, toggleLang } = useLang();
  const [open, setOpen] = useState(false);

  return (
    <header className="NavBar">
      <div className="nav-bar">
        <a href="#header" className="nav-logo" aria-label="Thomas Langlois" onClick={() => setOpen(false)}>
          <Logo aria-hidden="true" />
        </a>
        <nav id="menu" className={open ? 'nav-links open' : 'nav-links'} aria-label={t.menu}>
          {sections.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className={current === id ? 'active' : undefined}
              aria-current={current === id ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {t.nav[id]}
            </a>
          ))}
        </nav>
        <div className="nav-tools">
          <button type="button" onClick={toggleLang} aria-label={t.switchLang} title={t.switchLang}>
            {lang === 'fr' ? 'EN' : 'FR'}
          </button>
          <button type="button" onClick={onToggleTheme} aria-label={t.theme} title={t.theme}>
            <FontAwesomeIcon icon={theme === 'day' ? faMoon : faSun} size="lg" />
          </button>
          <button
            type="button"
            className="nav-burger"
            aria-label={t.menu}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
          >
            <FontAwesomeIcon icon={open ? faXmark : faBars} size="lg" />
          </button>
        </div>
      </div>
    </header>
  );
}

export default NavBar;
