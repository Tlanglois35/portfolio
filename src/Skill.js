import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faDatabase, faPlug, faObjectUngroup, faLayerGroup, faWaveSquare, faC,
  faMicrochip, faNetworkWired, faFire, faMemory,
} from '@fortawesome/free-solid-svg-icons';
import {
  faPython, faGithub, faJava, faHtml5, faCss3Alt, faJs, faPhp, faReact, faNodeJs, faLinux,
} from '@fortawesome/free-brands-svg-icons';
import Title from './Title';
import { useLang } from './LangContext';
import './Skill.css';

// [icône ou image, français, anglais si différent]
const categories = [
  {
    fr: 'Électronique',
    en: 'Electronics',
    skills: [
      [faObjectUngroup, 'Schéma', 'Schematics'],
      [faLayerGroup, 'Routage de carte', 'PCB routing'],
      [faFire, 'Brasure CMS', 'SMD soldering'],
      [faPlug, 'Câblage', 'Wiring'],
      [faWaveSquare, 'Oscilloscope'],
      ['img/Proteus.png', 'Proteus'],
    ],
  },
  {
    fr: 'Embarqué',
    en: 'Embedded',
    skills: [
      [faC, 'C'],
      ['img/C++.png', 'C++'],
      [faMicrochip, 'STM32'],
      [faMicrochip, 'Arduino'],
      [faMemory, 'FPGA'],
      [faNetworkWired, 'Bus CAN, SPI, I²C', 'CAN, SPI, I²C'],
    ],
  },
  {
    fr: 'Web',
    en: 'Web',
    skills: [
      [faHtml5, 'HTML'],
      [faCss3Alt, 'CSS'],
      [faJs, 'JavaScript'],
      [faReact, 'React'],
      [faNodeJs, 'Node.js'],
      [faPhp, 'PHP'],
      [faDatabase, 'SQL'],
    ],
  },
  {
    fr: 'Logiciel et outils',
    en: 'Software and tools',
    skills: [
      [faPython, 'Python'],
      [faJava, 'Java'],
      [faLinux, 'Linux'],
      [faGithub, 'GitHub'],
      ['img/Cisco.png', 'Cisco'],
    ],
  },
];

function Skill() {
  const { lang, t } = useLang();
  return (
    <div className="container-wide">
      <Title>{t.nav.skill}</Title>
      <div className="skill-grid">
        {categories.map((category) => (
          <div key={category.fr} className="skill-card">
            <h3>{category[lang]}</h3>
            <ul>
              {category.skills.map(([icon, fr, en]) => (
                <li key={fr}>
                  {typeof icon === 'string' ? (
                    <img src={icon} alt="" />
                  ) : (
                    <FontAwesomeIcon icon={icon} />
                  )}
                  <span>{lang === 'en' && en ? en : fr}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skill;
