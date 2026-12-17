import Title from './Title';
import { certifications } from './content';
import { useLang } from './LangContext';
import './Certif.css';

function Certif() {
  const { lang, t } = useLang();
  return (
    <div className="container-narrow">
      <Title>{t.nav.certification}</Title>
      <div className="certif">
        {certifications.map((item) => (
          <div key={item.title} className="certif-item">
            <img src={item.src} alt="" loading="lazy" />
            <div>
              <h3>{item.title}</h3>
              <p className="certif-score">{item[lang][0]}</p>
              <p className="certif-date">{item[lang][1]}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Certif;
