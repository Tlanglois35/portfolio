// Tous les textes du site, en français et en anglais.
// Pour ajouter un projet ou une étape du parcours, il suffit de compléter les listes ci-dessous.

export const links = {
  cv: 'docs/CV_Thomas_Langlois_EN.pdf',
  linkedin: 'https://www.linkedin.com/in/thomas-langlois-ba904b226/',
  github: 'https://github.com/Tlanglois35',
  email: 'thomas.langlois35@gmail.com',
  phone: '+33 6 18 72 67 96',
};

// Ordre des sections, utilisé par le menu et par la page
export const sections = ['presentation', 'project', 'career', 'skill', 'certification', 'contact'];

export const ui = {
  fr: {
    title: 'Thomas Langlois, élève ingénieur en électronique',
    description:
      "Portfolio de Thomas Langlois, élève ingénieur à l'ISEN Ouest : cartes électroniques, systèmes embarqués et développement web.",
    nav: {
      presentation: 'Présentation',
      project: 'Projets',
      career: 'Parcours',
      skill: 'Compétences',
      certification: 'Certifications',
      contact: 'Contact',
    },
    subtitle: 'Élève ingénieur en électronique et systèmes embarqués',
    typed: [
      'Conception de cartes électroniques',
      'Programmation embarquée en C et C++',
      'Tests et mesures',
      'Développement web',
    ],
    cv: 'CV (anglais)',
    open: 'Voir le projet',
    close: 'Fermer',
    menu: 'Menu',
    theme: 'Changer de thème',
    switchLang: 'Switch to English',
    context: 'Cadre',
    date: 'Date',
    tech: 'Technologies',
    place: 'Bretagne, France',
    photoAlt: 'Portrait de Thomas Langlois',
  },
  en: {
    title: 'Thomas Langlois, electronics engineering student',
    description:
      'Portfolio of Thomas Langlois, engineering student at ISEN Ouest, France: electronic boards, embedded systems and web development.',
    nav: {
      presentation: 'About',
      project: 'Projects',
      career: 'Background',
      skill: 'Skills',
      certification: 'Certifications',
      contact: 'Contact',
    },
    subtitle: 'Engineering student in electronics and embedded systems',
    typed: [
      'Electronic board design',
      'Embedded programming in C and C++',
      'Testing and measurement',
      'Web development',
    ],
    cv: 'CV',
    open: 'View project',
    close: 'Close',
    menu: 'Menu',
    theme: 'Change theme',
    switchLang: 'Passer en français',
    context: 'Context',
    date: 'Date',
    tech: 'Technologies',
    place: 'Brittany, France',
    photoAlt: 'Portrait of Thomas Langlois',
  },
};

export const about = {
  fr: [
    "Bonjour ! Je suis en deuxième année du cycle ingénieur à l'ISEN Ouest, à Brest, et en alternance chez MBDA, à Bourges, dans une équipe de bancs de test.",
    "J'aime suivre un projet de bout en bout : dessiner la carte, la souder, écrire le programme, puis trouver pourquoi ça ne marche pas. À côté, je répare des manettes et des drones et je développe des outils web.",
    'Je cherche un stage de recherche à l’étranger du 5 juillet au 24 septembre 2027, en électronique, systèmes embarqués ou robotique.',
  ],
  en: [
    "Hello! I am in the fourth year of a five-year engineering degree (Master's level) at ISEN Ouest in Brest, France. I alternate between school and my apprenticeship in a test-bench team at MBDA.",
    'I like to follow a project from start to finish: draw the board, solder it, write the program, then find out why it does not work. I also repair game controllers and drones, and I build web tools.',
    'I am looking for a research internship abroad from 5 July to 24 September 2027, in electronics, embedded systems or robotics.',
  ],
};

export const projects = [
  {
    id: 'rouzic',
    cover: 'img/rouzic-test.jpg',
    tech: 'ATmega328P, MCP2515, MCP2561, AL8860, Proteus, C++ (Arduino)',
    fr: {
      title: 'Éclairage de bateau piloté par bus CAN',
      context: "Projet de BTS, d'après un produit de Breizelec",
      date: '2024 – 2025',
      summary:
        "Un spot LED rouge et blanc pour timonerie, dont plusieurs exemplaires se commandent ensemble sur un bus CAN. Je suis parti du schéma fourni, puis j'ai conçu la carte, je l'ai assemblée, programmée et testée.",
      points: [
        'Schéma simplifié pour tenir sur une carte ronde double face de 46 mm.',
        'Une carte brasée au four à refusion avec un pochoir, une autre à la main.',
        'Une carte de test séparée, à pointes à ressort (lit à clous), pour mesurer les signaux sans ajouter de points de test sur la carte.',
        'Programme : variation par appui long, changement de couleur par double appui, réglages gardés en EEPROM, synchronisation des cartes à 500 kbit/s.',
        "Pannes trouvées et corrigées : un contrôleur CAN défectueux, une mauvaise brasure du microcontrôleur et une LED prévue pour une autre tension.",
      ],
      images: [
        ['img/rouzic-can.jpg', 'Deux cartes reliées par le bus CAN : la première commande la seconde.'],
        ['img/rouzic-pointes.jpg', 'La carte de test posée sur la carte du spot, vue de côté.'],
        ['img/rouzic-pcb.jpg', 'Routage de la face arrière, sous Proteus.'],
        ['img/rouzic-trame.jpg', "Une trame CAN décodée à l'oscilloscope."],
      ],
    },
    en: {
      title: 'CAN bus light for ships',
      context: 'Technical diploma project, based on a product by Breizelec',
      date: '2024 – 2025',
      summary:
        'A red and white LED light for ship wheelhouses. Several lights can be controlled together over a CAN bus. I started from a supplied schematic, then designed, assembled, programmed and tested the board.',
      points: [
        'Simplified the schematic to fit a round two-sided board, 46 mm across.',
        'Soldered one board in a reflow oven with a stencil, and one by hand.',
        'Built a separate test board with spring-loaded pins (bed of nails) to measure signals without adding test points to the board.',
        'Firmware: long press to dim, double press to change colour, settings kept in EEPROM, boards synchronised at 500 kbit/s.',
        'Faults found and fixed: a faulty CAN controller, a bad solder joint on the microcontroller and an LED rated for another voltage.',
      ],
      images: [
        ['img/rouzic-can.jpg', 'Two boards linked by the CAN bus: the first controls the second.'],
        ['img/rouzic-pointes.jpg', 'The test board sitting on the light board, seen from the side.'],
        ['img/rouzic-pcb.jpg', 'Routing of the back side, in Proteus.'],
        ['img/rouzic-trame.jpg', 'A CAN frame decoded on the oscilloscope.'],
      ],
    },
  },
  {
    id: 'hera',
    cover: 'img/hera.svg',
    tech: 'Node.js, MySQL, JavaScript, HTML, CSS, Ubuntu',
    fr: {
      title: 'HERA Stock : gestion de stock',
      context: 'Alternance chez MBDA',
      date: '2025 – 2026',
      summary:
        "L'application web qui remplace le fichier Excel du magasin de mon équipe. Je l'ai développée seul en un peu plus d'un an, et je continue de la maintenir.",
      points: [
        'Serveur en Node.js et base de données MySQL.',
        'Lecture des articles avec une douchette à codes-barres.',
        "Reprise des données de l'ancien fichier Excel, avec recherche des incohérences.",
        'Passage du serveur de Windows à Ubuntu.',
      ],
      images: [],
      note: "Outil interne : je n'affiche pas de capture d'écran.",
    },
    en: {
      title: 'HERA Stock: inventory management',
      context: 'Apprenticeship at MBDA',
      date: '2025 – 2026',
      summary:
        "The web application that replaced my team's Excel stock file. I developed it alone in just over a year, and I still maintain it.",
      points: [
        'Node.js server and MySQL database.',
        'Items read with a barcode scanner.',
        'Data moved from the old Excel file, with a search for inconsistencies.',
        'Server moved from Windows to Ubuntu.',
      ],
      images: [],
      note: 'This is an internal tool, so no screenshots are shown.',
    },
  },
  {
    id: 'fpga',
    cover: 'img/fpga.svg',
    tech: 'Intel MAX 10 (DE10-Lite), Quartus, STM32, C, STM32CubeIDE',
    fr: {
      title: 'FPGA et STM32 : travaux pratiques',
      context: "Cours à l'ISEN Ouest",
      date: '2026',
      summary:
        'Une serrure à code câblée dans un FPGA, et des programmes en C sur microcontrôleur STM32.',
      points: [
        "FPGA : les chiffres saisis avancent dans une chaîne de registres à chaque appui, s'affichent sur trois afficheurs 7 segments, et une LED s'allume si le code est bon.",
        'STM32 : compteur sur afficheur relié en SPI, commandé par interruptions.',
        "STM32 : commande d'un servomoteur en PWM et mélodies sur un buzzer avec les timers.",
      ],
      images: [],
    },
    en: {
      title: 'FPGA and STM32 coursework',
      context: 'Classes at ISEN Ouest',
      date: '2026',
      summary: 'A code lock wired inside an FPGA, and C programs on an STM32 microcontroller.',
      points: [
        'FPGA: each button press shifts the digits through a chain of registers. They appear on three 7-segment displays, and an LED lights up when the code is right.',
        'STM32: a counter on an SPI display, driven by interrupts.',
        'STM32: servo motor control with PWM, and melodies on a buzzer using timers.',
      ],
      images: [],
    },
  },
  {
    id: 'domotique',
    cover: 'img/Domotique.png',
    tech: 'Raspberry Pi, Arduino, XBee, Python, PHP, JavaScript',
    fr: {
      title: 'Système domotique sans fil',
      context: 'Projet de première année de BTS',
      date: 'Février – mai 2024',
      summary:
        'Trois capteurs sans fil envoient leurs mesures à une centrale Raspberry Pi, qui les affiche sur une page web.',
      points: [
        'Trois cartes différentes : température et humidité, luminosité, présence.',
        "Modules radio XBee et protocole maison : une lettre pour le capteur, les données, puis une lettre de fin.",
        'La centrale range les mesures dans un fichier JSON et la page se met à jour toutes les 5 secondes.',
        'Limite connue : le protocole est simple et peu sécurisé.',
      ],
      images: [],
    },
    en: {
      title: 'Wireless home automation',
      context: 'First-year project, technical diploma',
      date: 'February – May 2024',
      summary:
        'Three wireless sensors send their readings to a Raspberry Pi hub, which shows them on a web page.',
      points: [
        'Three different boards: temperature and humidity, light, presence.',
        'XBee radio modules with my own simple protocol: one letter for the sensor, the data, then an end letter.',
        'The hub stores the readings in a JSON file and the page refreshes every 5 seconds.',
        'Known limit: the protocol is simple and not very secure.',
      ],
      images: [],
    },
  },
  {
    id: 'spoti',
    cover: 'img/NZXTPic.jpg',
    tech: 'Python, JavaScript, HTML, CSS, Spotify API',
    link: ['github', 'https://github.com/Tlanglois35/Spoti-4-NZXT'],
    fr: {
      title: 'Spoti-4-NZXT : Spotify sur un écran NZXT',
      context: 'Projet personnel',
      date: 'Novembre 2024',
      summary:
        "Une page web qui affiche le morceau en cours sur l'écran rond de mon refroidisseur NZXT Kraken Z.",
      points: [
        "Pochette de l'album, barre de progression et fond assorti à la couleur dominante de la pochette.",
        "Données récupérées avec l'API de Spotify, affichage par l'intégration web de NZXT CAM.",
        'Pour l’utiliser, il faut un compte Spotify Developer et ses identifiants dans un fichier .env.',
      ],
      images: [],
    },
    en: {
      title: 'Spoti-4-NZXT: Spotify on an NZXT screen',
      context: 'Personal project',
      date: 'November 2024',
      summary:
        'A web page that shows the current song on the round screen of my NZXT Kraken Z cooler.',
      points: [
        'Album cover, progress bar, and a background matching the main colour of the cover.',
        'Data from the Spotify API, displayed through the web integration of NZXT CAM.',
        'To use it, you need a Spotify Developer account and its credentials in a .env file.',
      ],
      images: [],
    },
  },
  {
    id: 'phoner',
    cover: 'img/PhonerDev.png',
    tech: 'React, Node.js, JavaScript, HTML, CSS',
    link: ['web', 'https://devis.phoner.co/?campagne=site-menu'],
    fr: {
      title: 'Phoner : devis de reprise en ligne',
      context: 'Alternance chez Phoner, à deux',
      date: '2023',
      summary:
        "Un site où le client choisit son appareil et reçoit un devis. Je l'ai développé à partir d'un design pensé avec mon maître de stage.",
      points: [
        "Les choix s'adaptent à l'appareil et viennent de la base de données : on peut en ajouter sans toucher au code.",
        'Le devis part par email au client et au magasin, et il est enregistré dans le CRM.',
      ],
      images: [],
    },
    en: {
      title: 'Phoner: online trade-in quotes',
      context: 'Apprenticeship at Phoner, team of two',
      date: '2023',
      summary:
        'A website where customers pick their device and receive a quote. I developed it from a design made with my supervisor.',
      points: [
        'The options depend on the device and come from the database, so new ones can be added without changing the code.',
        'The quote is emailed to the customer and the shop, and saved in the CRM.',
      ],
      images: [],
    },
  },
  {
    id: 'agriculture',
    cover: 'img/Agriculture.jpg',
    tech: 'HTML, CSS, JavaScript',
    link: ['github', 'https://github.com/Tlanglois35/AG4'],
    fr: {
      title: "Site sur l'agriculture 4.0",
      context: 'Projet de BTS, à trois',
      date: 'Janvier 2024',
      summary:
        "Un site qui présente notre recherche sur l'agriculture 4.0, sous trois angles : climat, économie et numérique. Je me suis occupé de la partie économique.",
      points: ['Micro-trottoirs intégrés au site et glossaire des termes techniques.'],
      images: [],
    },
    en: {
      title: 'Website on agriculture 4.0',
      context: 'School project, team of three',
      date: 'January 2024',
      summary:
        'A website presenting our research on agriculture 4.0 from three angles: climate, economy and digital technology. I was in charge of the economic part.',
      points: ['Street interviews included in the site, and a glossary of technical terms.'],
      images: [],
    },
  },
];

export const career = [
  {
    src: 'img/MBDA.svg',
    fr: ['Alternance chez MBDA', 'Depuis 2025', "Apprenti ingénieur dans une équipe de bancs de test, à Bourges. J'ai développé seul l'application de gestion de stock de l'équipe, et je rédige le cahier des charges d'un nouveau banc."],
    en: ['Apprenticeship at MBDA', 'Since 2025', "Apprentice engineer in a test-bench team in Bourges. I developed the team's stock management application alone, and I am writing the requirements for a new bench."],
  },
  {
    src: 'img/ISEN.png',
    fr: ['ISEN Ouest', '2025 – 2028', "Diplôme d'ingénieur en alternance, à Brest : électronique, systèmes embarqués et traitement du signal."],
    en: ['ISEN Ouest', '2025 – 2028', "Engineering degree (Master's level) on a work-study basis, in Brest: electronics, embedded systems and signal processing."],
  },
  {
    src: 'img/JAV.png',
    fr: ['BTS CIEL', '2023 – 2025', "Option électronique et réseaux, au lycée Jeanne d'Arc de Vitré, avec la préparation à l'ISEN."],
    en: ['BTS CIEL', '2023 – 2025', "Two-year technical diploma in electronics and networks, at Lycée Jeanne d'Arc in Vitré, with preparation for engineering school."],
  },
  {
    src: 'img/Keolis.png',
    fr: ['Stage chez Keolis Rennes', 'Mai – juin 2024', 'Maintenance préventive et dépannage des systèmes embarqués dans les bus.'],
    en: ['Internship at Keolis Rennes', 'May – June 2024', 'Preventive maintenance and repair of the on-board systems of buses.'],
  },
  {
    src: 'img/Phoner.jpg',
    fr: ['Alternance chez Phoner', '2022 – 2023', 'Développeur web : maintenance du site et création du site de devis de reprise.'],
    en: ['Apprenticeship at Phoner', '2022 – 2023', 'Web developer: maintained the website and created the trade-in quote site.'],
  },
  {
    src: 'img/ENI.png',
    fr: ['ENI Rennes', '2022 – 2023', "Formation de développeur web et web mobile (D2WM). Elle m'a appris à coder et m'a confirmé que je voulais revenir à l'électronique."],
    en: ['ENI Rennes', '2022 – 2023', 'Web and mobile web developer course. It taught me to code and confirmed that I wanted to go back to electronics.'],
  },
  {
    src: 'img/JAV.png',
    fr: ['Bac pro Systèmes numériques', '2022', "Mention bien, au lycée Jeanne d'Arc de Vitré."],
    en: ['Vocational baccalaureate in digital systems', '2022', "With honours (mention bien), at Lycée Jeanne d'Arc in Vitré."],
  },
  {
    src: 'img/Phoner.jpg',
    fr: ['Stages puis emploi chez Phoner', '2021 – 2022', 'Réparation de smartphones et accueil des clients, en stage puis le samedi.'],
    en: ['Internships, then a job at Phoner', '2021 – 2022', 'Smartphone repair and customer service, as an intern and then on Saturdays.'],
  },
];

export const certifications = [
  {
    src: 'img/TOEIC_logo.png',
    title: 'TOEIC',
    fr: ['835 / 990, niveau B2', 'Janvier 2025'],
    en: ['835 / 990, B2 level', 'January 2025'],
  },
  {
    src: 'img/Voltaire.png',
    title: 'Voltaire',
    fr: ['524 points', 'Décembre 2024'],
    en: ['524 points, French spelling', 'December 2024'],
  },
];
