import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFileLines } from '@fortawesome/free-solid-svg-icons';
import { faLinkedin, faGithub } from '@fortawesome/free-brands-svg-icons';
import { links } from './content';
import { useLang } from './LangContext';

export default function IconLinks() {
  const { t } = useLang();
  const items = [
    [links.cv, faFileLines, t.cv],
    [links.linkedin, faLinkedin, 'LinkedIn'],
    [links.github, faGithub, 'GitHub'],
  ];
  return (
    <div className="icon-links">
      {items.map(([href, icon, label]) => (
        <a key={href} href={href} target="_blank" rel="noopener noreferrer">
          <FontAwesomeIcon icon={icon} size="3x" />
          <span>{label}</span>
        </a>
      ))}
    </div>
  );
}
