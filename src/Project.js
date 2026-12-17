import { useEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark, faGlobe } from '@fortawesome/free-solid-svg-icons';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import Title from './Title';
import { projects } from './content';
import { useLang } from './LangContext';
import './Project.css';

function ProjectDialog({ project, onClose }) {
  const { lang, t } = useLang();
  const ref = useRef(null);
  const text = project[lang];

  useEffect(() => {
    const dialog = ref.current;
    if (dialog.showModal && !dialog.open) dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className="project-dialog"
      aria-labelledby="project-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === ref.current) ref.current.close();
      }}
    >
      <div className="project-dialog-body">
        <div className="project-dialog-head">
          <h3 id="project-title">{text.title}</h3>
          <button type="button" aria-label={t.close} onClick={() => ref.current.close()}>
            <FontAwesomeIcon icon={faXmark} size="xl" />
          </button>
        </div>
        <img className="project-dialog-cover" src={project.cover} alt="" />
        <p className="project-dialog-summary">{text.summary}</p>
        <ul>
          {text.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        {text.images.length > 0 && (
          <div className="project-dialog-images">
            {text.images.map(([src, caption]) => (
              <figure key={src}>
                <img src={src} alt={caption} loading="lazy" />
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
        )}
        {text.note && <p className="project-dialog-note">{text.note}</p>}
        <dl>
          <dt>{t.context}</dt>
          <dd>{text.context}</dd>
          <dt>{t.date}</dt>
          <dd>{text.date}</dd>
          <dt>{t.tech}</dt>
          <dd>{project.tech}</dd>
        </dl>
        {project.link && (
          <a className="project-dialog-link" href={project.link[1]} target="_blank" rel="noopener noreferrer">
            <FontAwesomeIcon icon={project.link[0] === 'github' ? faGithub : faGlobe} size="lg" />
            <span>{project.link[1].replace('https://', '').split('?')[0]}</span>
          </a>
        )}
      </div>
    </dialog>
  );
}

function Project() {
  const { lang, t } = useLang();
  const [selected, setSelected] = useState(null);

  return (
    <div className="container-wide">
      <Title>{t.nav.project}</Title>
      <div className="project-grid">
        {projects.map((project, index) => {
          const text = project[lang];
          return (
            <button
              type="button"
              key={project.id}
              className={index === 0 ? 'project-card featured' : 'project-card'}
              onClick={() => setSelected(project)}
            >
              <img src={project.cover} alt="" loading="lazy" />
              <span className="project-card-text">
                <span className="project-card-title">{text.title}</span>
                <span className="project-card-meta">
                  {text.context} · {text.date}
                </span>
                <span className="project-card-summary">{text.summary}</span>
                <span className="project-card-more">{t.open}</span>
              </span>
            </button>
          );
        })}
      </div>
      {selected && <ProjectDialog project={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}

export default Project;
