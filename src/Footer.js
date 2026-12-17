import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faPhone, faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { ReactComponent as Logo } from './icon.svg';
import Title from './Title';
import IconLinks from './IconLinks';
import { links } from './content';
import { useLang } from './LangContext';
import './Footer.css';

function Footer() {
  const { t } = useLang();
  return (
    <footer className="Footer">
      <Title>{t.nav.contact}</Title>
      <div className="footer-content">
        <Logo className="footer-logo" aria-hidden="true" />
        <div>
          <ul className="footer-info">
            <li>
              <FontAwesomeIcon icon={faEnvelope} size="2x" fixedWidth />
              <a href={`mailto:${links.email}`}>{links.email}</a>
            </li>
            <li>
              <FontAwesomeIcon icon={faPhone} size="2x" fixedWidth />
              <a href={`tel:${links.phone.replace(/ /g, '')}`}>{links.phone}</a>
            </li>
            <li>
              <FontAwesomeIcon icon={faLocationDot} size="2x" fixedWidth />
              <span>{t.place}</span>
            </li>
          </ul>
          <IconLinks />
        </div>
      </div>
    </footer>
  );
}

export default Footer;
