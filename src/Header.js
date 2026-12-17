import { useEffect, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown } from '@fortawesome/free-solid-svg-icons';
import Typed from 'typed.js';
import { ReactComponent as Logo } from './icon.svg';
import { useLang } from './LangContext';
import './Header.css';

function Header() {
  const { t } = useLang();
  const typedRef = useRef(null);

  useEffect(() => {
    const node = typedRef.current;
    const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still) {
      node.textContent = t.typed[0];
      return undefined;
    }
    const typed = new Typed(node, {
      strings: t.typed,
      typeSpeed: 60,
      backSpeed: 30,
      backDelay: 1600,
      loop: true,
    });
    return () => typed.destroy();
  }, [t]);

  return (
    <div id="header" className="Header">
      <div className="header-content">
        <Logo className="header-logo" aria-hidden="true" />
        <div className="header-body">
          <h1>Thomas Langlois</h1>
          <p className="header-subtitle">{t.subtitle}</p>
          <p className="header-typed" aria-hidden="true">
            <span ref={typedRef} />
          </p>
        </div>
      </div>
      <a href="#presentation" className="header-arrow" aria-label={t.nav.presentation}>
        <FontAwesomeIcon icon={faChevronDown} size="3x" />
      </a>
    </div>
  );
}

export default Header;
