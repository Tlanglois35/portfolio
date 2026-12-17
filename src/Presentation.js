import Title from './Title';
import IconLinks from './IconLinks';
import { about } from './content';
import { useLang } from './LangContext';
import './Presentation.css';

function Presentation() {
  const { lang, t } = useLang();
  return (
    <div className="pres-card">
      <Title>{t.nav.presentation}</Title>
      <div className="pres-content">
        <img className="pres-photo" src="img/pic_M.jpg" alt={t.photoAlt} width="280" height="280" />
        <div className="pres-text">
          {about[lang].map((text) => (
            <p key={text}>{text}</p>
          ))}
          <IconLinks />
        </div>
      </div>
    </div>
  );
}

export default Presentation;
