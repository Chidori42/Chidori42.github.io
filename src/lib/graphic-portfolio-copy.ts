import type { Language } from './language';

export type PortfolioCopy = {
  documentTitle: string;
  documentDescription: string;
  languageLabel: string;
  languageShort: string;
  role: string;
  aboutPortraitAlt: string;
  aboutTitle: string;
  greeting: string;
  intro: [string, string];
  educationTitle: string;
  education: { title: string; place: string }[];
  skillsTitle: string;
  experienceTitle: string;
  experience: { when: string; title: string; place: string };
  setupEyebrow: string;
  setupTitle: string;
  setupCaptions: string[];
  chapterProjects: [string, string];
  chapterEngineer: [string, string];
  chapterDescriptor: string;
  coords: string;
  location: string;
  workLabel: string;
  works: { kind: string; caption: string }[];
  projectsLabel: string;
  openProject: string;
  projects: { tag: string; points: string[] }[];
  contactEyebrow: string;
  contactTitle: string;
  copyright: string;
};

export const graphicPortfolioCopy: Record<Language, PortfolioCopy> = {
  en: {
    documentTitle: 'Abdellatif El Fagrouch | Full-Stack Developer',
    documentDescription: 'Portfolio of Abdellatif El Fagrouch, a full-stack developer from Morocco.',
    languageLabel: 'Choose language',
    languageShort: 'Language',
    role: 'FULL-STACK / DEVELOPER',
    aboutPortraitAlt: 'Abdellatif outdoors beneath the sky',
    aboutTitle: 'Hello',
    greeting: 'Hi, I’m Abdellatif El Fagrouch.',
    intro: [
      'I’m a full-stack developer trained at 1337 Coding School in Morocco, building practical products across web, mobile, and systems work.',
      'I completed my graduation internship at Somayar, contributing to ETICKETPRO, an e-ticketing and real-time transit platform for a BRT network.',
    ],
    educationTitle: 'Education',
    education: [
      { title: 'Software Engineering Training', place: '1337 Coding School · Morocco · Nov 2023 — Jan 2027' },
      { title: 'DEUG in Law', place: 'Faculty of Law · Agadir · Jan 2020 — Jun 2022' },
    ],
    skillsTitle: 'Skills',
    experienceTitle: 'Experience',
    experience: { when: '2026 — COMPLETED', title: 'Full-Stack Developer Intern (PFE)', place: 'Somayar · ETICKETPRO transit platform' },
    setupEyebrow: 'A FEW NOTES FROM THE PROCESS',
    setupTitle: 'The Setup',
    setupCaptions: ['AFTER HOURS · KEEP BUILDING', 'TAKE A STEP BACK · FIND THE SIGNAL', 'FOCUS · CURIOSITY · CRAFT'],
    chapterProjects: ['Projects', '& Builds'],
    chapterEngineer: ['Engineer', 'Full-Stack Systems'],
    chapterDescriptor: 'Full-stack builder & product thinker',
    coords: 'MOROCCO · 1337 / 42 NETWORK',
    location: 'Morocco',
    workLabel: 'Project marks and highlights',
    works: [
      { kind: 'TRANSIT PLATFORM', caption: 'Four-zone fares · 288 stops' },
      { kind: 'OFFLINE RETAIL', caption: 'Point of sale · Inventory' },
      { kind: 'JOB SEARCH', caption: 'Applications · Outreach' },
      { kind: 'RECRUITING', caption: 'Candidate tracking' },
      { kind: 'UI / UX DESIGN', caption: 'Responsive prototype' },
      { kind: 'C++ · NETWORKING', caption: 'Multi-client TCP chat server' },
      { kind: 'C · GRAPHICS', caption: 'Retro 3D raycasting engine' },
      { kind: 'CODING SCHOOL', caption: '42 Network · Morocco' },
    ],
    projectsLabel: 'Selected projects',
    openProject: 'Open project',
    projects: [
      { tag: 'TRANSIT · INTERNSHIP', points: [
        'Designed a four-zone fare engine with runtime configuration validation.',
        'Integrated GTFS data for 288 stops into six Prisma models.',
        'Built real-time vehicle tracking with Redis, Socket.IO, and Leaflet.',
        'Improved map and stop-search accessibility with keyboard navigation and ARIA.',
      ] },
      { tag: 'RETAIL · MOBILE APP', points: [
        'Built an offline-ready point-of-sale and shop-management app for small retailers.',
        'Covers sales, inventory, customer credit, cash register, reports, and backups.',
      ] },
      { tag: 'CAREER · WEB APP', points: [
        'Created a local-first job-search workspace with a seven-stage application tracker.',
        'Includes a CV and cover-letter library, recruiter discovery, scheduled outreach, and reply tracking.',
      ] },
      { tag: 'PRODUCT · FIGMA PROTOTYPE', points: [
        'Designed and prototyped a responsive interface with a focus on usability and clear navigation.',
      ] },
      { tag: 'HIRING · WEB APP', points: [
        'Built a smart applicant-tracking system connecting recruiters and candidates.',
        'Developed collaboratively with a multi-person team.',
      ] },
      { tag: 'COMMUNITY · WEB APP', points: [
        'Community platform with real-time chat, Quran reading, Hadith collection, Qurra directory, and Q&A.',
      ] },
      { tag: 'C++ · NETWORKING', points: [
        'Implemented an IRC server supporting multiple client connections and real-time communication.',
      ] },
      { tag: 'C · GRAPHICS', points: [
        'Built a retro-inspired 3D raycasting engine with a first-person perspective.',
      ] },
    ],
    contactEyebrow: 'LET’S BUILD SOMETHING',
    contactTitle: 'Contact',
    copyright: 'All rights reserved.',
  },
  fr: {
    documentTitle: 'Abdellatif El Fagrouch | Développeur Full-Stack',
    documentDescription: 'Portfolio d’Abdellatif El Fagrouch, développeur full-stack au Maroc.',
    languageLabel: 'Choisir la langue',
    languageShort: 'Langue',
    role: 'DÉVELOPPEUR FULL-STACK',
    aboutPortraitAlt: 'Portrait d’Abdellatif en extérieur, sous le ciel',
    aboutTitle: 'Bonjour',
    greeting: 'Bonjour, je suis Abdellatif El Fagrouch.',
    intro: [
      'Je suis développeur full-stack, formé à 1337 Coding School au Maroc. Je crée des produits utiles pour le web, le mobile et les systèmes.',
      'J’ai effectué mon stage de fin d’études chez Somayar, où j’ai contribué à ETICKETPRO, une plateforme de billetterie et de transport en temps réel pour un réseau BRT.',
    ],
    educationTitle: 'Formation',
    education: [
      { title: 'Formation en génie logiciel', place: '1337 Coding School · Maroc · nov. 2023 — janv. 2027' },
      { title: 'DEUG en droit', place: 'Faculté de droit · Agadir · janv. 2020 — juin 2022' },
    ],
    skillsTitle: 'Compétences',
    experienceTitle: 'Expérience',
    experience: { when: '2026 — TERMINÉ', title: 'Stagiaire développeur full-stack (PFE)', place: 'Somayar · plateforme de transport ETICKETPRO' },
    setupEyebrow: 'QUELQUES NOTES SUR LE PROCESSUS',
    setupTitle: 'Mon espace de travail',
    setupCaptions: ['APRÈS LE TRAVAIL · CONTINUER À CRÉER', 'PRENDRE DU RECUL · TROUVER LE BON SIGNAL', 'CONCENTRATION · CURIOSITÉ · SAVOIR-FAIRE'],
    chapterProjects: ['Projets', '& Réalisations'],
    chapterEngineer: ['Ingénieur', 'Systèmes full-stack'],
    chapterDescriptor: 'Développeur full-stack et concepteur produit',
    coords: 'MAROC · RÉSEAU 1337 / 42',
    location: 'Maroc',
    workLabel: 'Logos et projets marquants',
    works: [
      { kind: 'PLATEFORME DE TRANSPORT', caption: 'Tarification à quatre zones · 288 arrêts' },
      { kind: 'COMMERCE HORS LIGNE', caption: 'Caisse · Inventaire' },
      { kind: 'RECHERCHE D’EMPLOI', caption: 'Candidatures · Relances' },
      { kind: 'RECRUTEMENT', caption: 'Suivi des candidatures' },
      { kind: 'DESIGN UI / UX', caption: 'Prototype adaptatif' },
      { kind: 'C++ · RÉSEAU', caption: 'Serveur TCP multiclient' },
      { kind: 'C · GRAPHISMES', caption: 'Raycasting 3D rétro' },
      { kind: 'ÉCOLE DE PROGRAMMATION', caption: 'Réseau 42 · Maroc' },
    ],
    projectsLabel: 'Projets sélectionnés',
    openProject: 'Voir le projet',
    projects: [
      { tag: 'TRANSPORT · STAGE', points: [
        'Conception d’un moteur tarifaire à quatre zones avec validation de configuration à l’exécution.',
        'Intégration des données GTFS de 288 arrêts dans six modèles Prisma.',
        'Suivi des véhicules en temps réel avec Redis, Socket.IO et Leaflet.',
        'Amélioration de l’accessibilité de la carte et de la recherche d’arrêts avec la navigation clavier et ARIA.',
      ] },
      { tag: 'COMMERCE · APPLICATION MOBILE', points: [
        'Création d’une application de caisse et de gestion de boutique utilisable hors ligne pour les petits commerces.',
        'Gestion des ventes, du stock, du crédit client, de la caisse, des rapports et des sauvegardes.',
      ] },
      { tag: 'CARRIÈRE · APPLICATION WEB', points: [
        'Création d’un espace local de recherche d’emploi avec un suivi des candidatures en sept étapes.',
        'Bibliothèque de CV et lettres de motivation, recherche de recruteurs, relances planifiées et suivi des réponses.',
      ] },
      { tag: 'PRODUIT · PROTOTYPE FIGMA', points: [
        'Conception et prototypage d’une interface adaptative axée sur l’ergonomie et une navigation claire.',
      ] },
      { tag: 'RECRUTEMENT · APPLICATION WEB', points: [
        'Création d’un système de suivi des candidatures reliant recruteurs et candidats.',
        'Développement collaboratif au sein d’une équipe.',
      ] },
      { tag: 'COMMUNAUTÉ · APPLICATION WEB', points: [
        'Plateforme communautaire avec chat en temps réel, lecture du Coran, recueils de hadiths, annuaire de lecteurs et questions-réponses.',
      ] },
      { tag: 'C++ · RÉSEAUX', points: [
        'Développement d’un serveur IRC prenant en charge plusieurs connexions clientes et les échanges en temps réel.',
      ] },
      { tag: 'C · GRAPHIQUE', points: [
        'Création d’un moteur 3D de raycasting rétro en vue subjective.',
      ] },
    ],
    contactEyebrow: 'CRÉONS QUELQUE CHOSE ENSEMBLE',
    contactTitle: 'Contact',
    copyright: 'Tous droits réservés.',
  },
  ar: {
    documentTitle: 'عبداللطيف الفكروش | مطور متكامل',
    documentDescription: 'ملف أعمال عبداللطيف الفكروش، مطور متكامل من المغرب.',
    languageLabel: 'اختر اللغة',
    languageShort: 'اللغة',
    role: 'مطور متكامل',
    aboutPortraitAlt: 'صورة عبداللطيف في الهواء الطلق تحت السماء',
    aboutTitle: 'مرحبا',
    greeting: 'مرحباً، أنا عبداللطيف الفكروش.',
    intro: [
      'أنا مطور متكامل تلقيت تدريبي في مدرسة 1337 للبرمجة في المغرب، وأبني منتجات عملية للويب والهواتف والأنظمة.',
      'أنهيت تدريب نهاية الدراسة في شركة Somayar، حيث ساهمت في تطوير ETICKETPRO، منصة للتذاكر والنقل الفوري لشبكة حافلات النقل السريع.',
    ],
    educationTitle: 'التعليم',
    education: [
      { title: 'تكوين في هندسة البرمجيات', place: 'مدرسة 1337 للبرمجة · المغرب · نوفمبر 2023 — يناير 2027' },
      { title: 'دبلوم الدراسات الجامعية العامة في القانون', place: 'كلية الحقوق · أكادير · يناير 2020 — يونيو 2022' },
    ],
    skillsTitle: 'المهارات',
    experienceTitle: 'الخبرة',
    experience: { when: '2026 — مكتمل', title: 'متدرب تطوير متكامل (مشروع نهاية الدراسة)', place: 'Somayar · منصة النقل ETICKETPRO' },
    setupEyebrow: 'لمحات من طريقة العمل',
    setupTitle: 'بيئة العمل',
    setupCaptions: ['بعد ساعات العمل · أواصل البناء', 'أتراجع خطوة · أبحث عن الفكرة', 'تركيز · فضول · إتقان'],
    chapterProjects: ['المشاريع', 'والإنجازات'],
    chapterEngineer: ['مهندس', 'أنظمة متكاملة'],
    chapterDescriptor: 'مطور متكامل ومهتم بتصميم المنتجات',
    coords: 'المغرب · شبكة 1337 / 42',
    location: 'المغرب',
    workLabel: 'أبرز المشاريع والعلامات',
    works: [
      { kind: 'منصة نقل', caption: 'تسعير بأربع مناطق · 288 محطة' },
      { kind: 'تجارة دون اتصال', caption: 'نقطة بيع · مخزون' },
      { kind: 'بحث عن عمل', caption: 'طلبات · متابعة' },
      { kind: 'توظيف', caption: 'تتبع المرشحين' },
      { kind: 'تصميم واجهات وتجربة المستخدم', caption: 'نموذج تفاعلي متجاوب' },
      { kind: 'C++ · شبكات', caption: 'خادم TCP لعدة عملاء' },
      { kind: 'C · رسوميات', caption: 'محرك raycasting ثلاثي الأبعاد' },
      { kind: 'مدرسة برمجة', caption: 'شبكة 42 · المغرب' },
    ],
    projectsLabel: 'مشاريع مختارة',
    openProject: 'عرض المشروع',
    projects: [
      { tag: 'النقل · تدريب', points: [
        'تصميم محرك تسعير بأربع مناطق مع التحقق من الإعدادات أثناء التشغيل.',
        'دمج بيانات GTFS لـ 288 محطة ضمن ستة نماذج Prisma.',
        'إنشاء تتبع فوري للمركبات باستخدام Redis وSocket.IO وLeaflet.',
        'تحسين إمكانية استخدام الخريطة والبحث عن المحطات عبر لوحة المفاتيح وARIA.',
      ] },
      { tag: 'التجارة · تطبيق هاتف', points: [
        'إنشاء تطبيق نقاط بيع وإدارة متاجر يعمل دون اتصال للمتاجر الصغيرة.',
        'يشمل المبيعات والمخزون وائتمان العملاء والصندوق والتقارير والنسخ الاحتياطي.',
      ] },
      { tag: 'المسار المهني · تطبيق ويب', points: [
        'إنشاء مساحة محلية للبحث عن عمل مع متتبع طلبات من سبع مراحل.',
        'مكتبة للسيرة الذاتية ورسائل التقديم، واكتشاف مسؤولي التوظيف، وجدولة التواصل ومتابعة الردود.',
      ] },
      { tag: 'منتج · نموذج Figma', points: [
        'تصميم نموذج أولي لواجهة متجاوبة تركز على سهولة الاستخدام ووضوح التنقل.',
      ] },
      { tag: 'التوظيف · تطبيق ويب', points: [
        'إنشاء نظام ذكي لتتبع طلبات التوظيف يربط مسؤولي التوظيف بالمرشحين.',
        'تطوير المشروع بالتعاون مع فريق متعدد الأعضاء.',
      ] },
      { tag: 'مجتمع · تطبيق ويب', points: [
        'منصة مجتمعية تضم محادثة فورية وقراءة القرآن ومجموعة أحاديث ودليل القراء وأسئلة وأجوبة.',
      ] },
      { tag: 'C++ · شبكات', points: [
        'تنفيذ خادم IRC يدعم اتصالات متعددة وتواصلاً فورياً بين المستخدمين.',
      ] },
      { tag: 'C · رسوميات', points: [
        'بناء محرك ثلاثي الأبعاد بأسلوب كلاسيكي يعتمد تقنية raycasting ومنظور الشخص الأول.',
      ] },
    ],
    contactEyebrow: 'لنبنِ شيئاً معاً',
    contactTitle: 'تواصل',
    copyright: 'جميع الحقوق محفوظة.',
  },
};
