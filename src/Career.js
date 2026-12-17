import Title from './Title';
import { career } from './content';
import { useLang } from './LangContext';
import './Career.css';

function Career() {
  const { lang, t } = useLang();
  return (
    <div className="container-narrow">
      <Title>{t.nav.career}</Title>
      <ol className="timeline">
        {career.map((item) => {
          const [title, date, text] = item[lang];
          return (
            <li key={item.fr[0]}>
              <img src={item.src} alt="" loading="lazy" />
              <div>
                <p className="timeline-date">{date}</p>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default Career;
