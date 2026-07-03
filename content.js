// All bilingual copy for the site, kept separate from rendering logic (script.js).
// Edit text here — English under `en`, Arabic under `ar`.

const CONTENT = {
  en: {
    dir: 'ltr',
    langBtn: 'العربية',
    displayFont: "'Newsreader', serif",
    nav: { about: 'About', skills: 'Skills', experience: 'Experience', work: 'Work', contact: 'Contact' },
    hero: {
      kicker: 'Data Science & Analytics · University of Jeddah',
      headline: 'I design data pipelines that turn numbers into decisions.',
      sub: 'Data Engineering · Business Intelligence · Artificial Intelligence — building scalable data solutions from raw data to real insight.',
      cta1: 'View work',
      cta2: 'Get in touch',
    },
    about: {
      title: 'About',
      p1: "Hi, I'm Rimas Alomari — a Data Science & Analytics student at the University of Jeddah, specializing in Data Engineering and Business Intelligence. I'm passionate about building scalable data solutions, designing ETL pipelines, and turning complex data into meaningful insights.",
      p2: 'I work with SQL, Python, Power BI and Big Data technologies, and keep growing through real-world projects, hackathons and community leadership — organizing workshops and mentoring aspiring data enthusiasts.',
    },
    headings: { skills: 'Skills', experience: 'Experience', work: 'Selected Work' },
    contact: {
      title: "Let's talk.",
      sub: 'Open to internships, collaborations and data projects. Reach out — I usually reply within a day.',
    },
  },
  ar: {
    dir: 'rtl',
    langBtn: 'EN',
    displayFont: "'Thmanyah', 'Amiri', serif",
    nav: { about: 'نبذة', skills: 'المهارات', experience: 'الخبرات', work: 'الأعمال', contact: 'تواصل' },
    hero: {
      kicker: 'علوم وتحليل البيانات · جامعة جدة',
      headline: 'أصمّم مسارات بيانات تُحوّل الأرقام إلى قرارات.',
      sub: 'هندسة البيانات · ذكاء الأعمال · الذكاء الاصطناعي — أبني حلول بيانات قابلة للتوسّع من البيانات الخام إلى رؤى حقيقية.',
      cta1: 'تصفّح الأعمال',
      cta2: 'تواصل معي',
    },
    about: {
      title: 'نبذة عني',
      p1: 'مرحباً، أنا ريماس العمري — طالبة علوم وتحليل بيانات في جامعة جدة، متخصّصة في هندسة البيانات وذكاء الأعمال. شغوفة ببناء حلول بيانات قابلة للتوسّع، وتصميم مسارات ETL، وتحويل البيانات المعقّدة إلى رؤى ذات معنى.',
      p2: 'أعمل بـ SQL وPython وPower BI وتقنيات البيانات الضخمة، وأطوّر نفسي عبر مشاريع واقعية وهاكاثونات وقيادة مجتمعية — من تنظيم ورش العمل وإرشاد المهتمين بالبيانات.',
    },
    headings: { skills: 'المهارات', experience: 'الخبرات', work: 'أعمال مختارة' },
    contact: {
      title: 'لنتحدّث.',
      sub: 'متاحة للتدريب والتعاون ومشاريع البيانات. تواصلي معي — عادةً أرد خلال يوم.',
    },
  },
};

const SKILLS_SRC = [
  { en: { title: 'Data Engineering', items: ['ETL Pipelines', 'SQL', 'Big Data', 'Data Warehousing', 'Data Modeling'] },
    ar: { title: 'هندسة البيانات', items: ['مسارات ETL', 'SQL', 'البيانات الضخمة', 'مستودعات البيانات', 'نمذجة البيانات'] } },
  { en: { title: 'Programming', items: ['Python', 'Pandas', 'NumPy', 'SQL'] },
    ar: { title: 'البرمجة', items: ['Python', 'Pandas', 'NumPy', 'SQL'] } },
  { en: { title: 'BI & Visualization', items: ['Power BI', 'DAX', 'Dashboards', 'Data Storytelling'] },
    ar: { title: 'ذكاء الأعمال والتصوير', items: ['Power BI', 'DAX', 'لوحات المعلومات', 'سرد البيانات'] } },
  { en: { title: 'Machine Learning', items: ['Classification', 'Clustering', 'Feature Engineering', 'Forecasting'] },
    ar: { title: 'تعلّم الآلة', items: ['التصنيف', 'التجميع', 'هندسة السمات', 'التنبّؤ'] } },
];

const EXPERIENCE_SRC = [
  { en: { period: '2022 — Present', role: 'B.Sc. Data Science & Analytics', org: 'University of Jeddah', note: 'Specializing in Data Engineering and Business Intelligence.' },
    ar: { period: '2022 — الآن', role: 'بكالوريوس علوم وتحليل البيانات', org: 'جامعة جدة', note: 'تخصّص في هندسة البيانات وذكاء الأعمال.' } },
  { en: { period: '2025', role: '1st Place — Hajj Logistics Hackathon', org: 'Team Tadbeer', note: 'Predictive models to optimize Hajj food supply and distribution.' },
    ar: { period: '2025', role: 'المركز الأول — هاكاثون لوجستيات الحج', org: 'فريق تدبير', note: 'نماذج تنبؤية لتحسين إمداد وتوزيع غذاء الحج.' } },
  { en: { period: 'Ongoing', role: 'Community Lead & Mentor', org: 'Student Tech Initiatives', note: 'Leading initiatives, organizing workshops and mentoring aspiring data enthusiasts.' },
    ar: { period: 'مستمر', role: 'قائدة مجتمع ومرشدة', org: 'مبادرات طلابية تقنية', note: 'قيادة مبادرات، تنظيم ورش عمل، وإرشاد المهتمين بالبيانات.' } },
];

const PROJECTS_SRC = [
  { slotId: 'proj-mudar', cats: ['etl', 'bi', 'ml'], hasImage: true,
    en: { title: 'Mudar — AI Marketing Advisor', desc: 'ETL pipelines and interactive Power BI dashboards for an AI-powered marketing analytics platform — monitoring performance and surfacing data-driven recommendations.', tags: ['ETL', 'Power BI', 'AI'], award: '', slotHint: 'Mudar screenshot' },
    ar: { title: 'مُدار — مستشار تسويق بالذكاء الاصطناعي', desc: 'مسارات ETL ولوحات Power BI تفاعلية لمنصّة تحليلات تسويقية مدعومة بالذكاء الاصطناعي — لمتابعة الأداء وتقديم توصيات مبنية على البيانات.', tags: ['ETL', 'Power BI', 'ذكاء اصطناعي'], award: '', slotHint: 'صورة مُدار' } },
  { slotId: 'proj-tadbeer', cats: ['ml'], hasImage: true,
    en: { title: 'Tadbeer — Hajj Food Supply Chain', desc: 'Data workflows and predictive models to optimize food distribution for Hajj pilgrims through real-time processing and demand forecasting.', tags: ['ML', 'Forecasting'], award: '1st Place', slotHint: 'Tadbeer screenshot' },
    ar: { title: 'تدبير — سلسلة إمداد غذاء الحج', desc: 'تدفّقات بيانات ونماذج تنبؤية لتحسين توزيع الغذاء لضيوف الرحمن عبر المعالجة الآنية وتوقّع الطلب.', tags: ['تعلم آلة', 'تنبّؤ'], award: 'المركز الأول', slotHint: 'صورة تدبير' } },
  { slotId: 'proj-stress', cats: ['ml'], hasImage: false,
    en: { title: 'Student Stress Classification Pipeline', desc: 'A complete data-mining pipeline over 7,000+ records — preprocessing, feature engineering, clustering and classification to identify student stress patterns.', tags: ['Data Mining', 'Clustering'], award: '', slotHint: 'Pipeline diagram' },
    ar: { title: 'مسار تصنيف ضغط الطلاب', desc: 'مسار تنقيب بيانات متكامل لأكثر من 7,000 سجل — تنظيف، هندسة سمات، تجميع وتصنيف لاكتشاف أنماط الضغط لدى الطلاب.', tags: ['تنقيب بيانات', 'تجميع'], award: '', slotHint: 'مخطط المسار' } },
  { slotId: 'proj-sales', cats: ['bi', 'etl'], hasImage: false,
    en: { title: 'Power BI — Sales & Umrah Analytics', desc: 'ETL workflows and interactive dashboards analyzing sales performance and Umrah visitor data, delivering actionable business insights.', tags: ['Power BI', 'ETL', 'Dashboards'], award: '', slotHint: 'Dashboard screenshot' },
    ar: { title: 'Power BI — تحليلات المبيعات والعمرة', desc: 'تدفّقات ETL ولوحات تفاعلية لتحليل أداء المبيعات وبيانات زوّار العمرة، لتقديم رؤى عملية لاتخاذ القرار.', tags: ['Power BI', 'ETL', 'لوحات'], award: '', slotHint: 'صورة اللوحة' } },
];

const SOCIALS = [
  { label: 'Email', sub: 'Rimas.a.alomari@gmail.com', href: 'mailto:Rimas.a.alomari@gmail.com' },
  { label: 'LinkedIn', sub: 'rimas-alomari', href: 'https://linkedin.com/in/rimas-alomari-9832bb324' },
  { label: 'X / Twitter', sub: '@rimas1ah', href: 'https://x.com/rimas1ah' },
  { label: 'GitHub', sub: 'rimas1a', href: 'https://github.com/rimas1a' },
];

const FILTERS_SRC = {
  en: [['all', 'All'], ['bi', 'BI'], ['etl', 'ETL'], ['ml', 'ML & AI']],
  ar: [['all', 'الكل'], ['bi', 'ذكاء الأعمال'], ['etl', 'ETL'], ['ml', 'تعلم الآلة']],
};
