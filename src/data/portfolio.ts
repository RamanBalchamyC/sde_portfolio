export const profile = {
  name: 'Raman Balchamy',
  pronouns: 'He/Him',
  role: 'Frontend & Mobile App Developer',
  aiRole: 'AI Engineer',
  tagline: 'Building EdTech for 1M+ Learners — Now Expanding into AI',
  location: 'Chennai, Tamil Nadu, India',
  email: 'ramanbalchamy26@gmail.com',        // ← update
  linkedin: 'https://linkedin.com/in/ramanbalchamy26', // ← update
  github: 'https://github.com/RamanBalchamyC',        // ← update
  about: [
    "I'm a Frontend & Mobile App Developer working on large-scale EdTech for the Department of School Education, Government of Tamil Nadu — products that have reached over 1 million students.",
    "I build fast, accessible web and mobile experiences using Angular, Ionic, React and TypeScript. I'm now expanding into Artificial Intelligence, integrating conversational and adaptive learning features to improve student engagement at scale.",
    "I enjoy solving real-world problems through technology and delivering products that create measurable impact.",
  ],
}

export const stats = [
  { value: '1M+',  label: 'App Downloads' },
  { value: '3+',   label: 'Years Experience' },
  { value: '2+',   label: 'Years @ Govt EdTech' },
  { value: '8wk',  label: 'AI Transition Track' },
]

export const skills = {
  Frontend: ['React.js', 'Angular', 'TypeScript', 'JavaScript', 'Bootstrap', 'Ionic Framework', 'Capacitor'],
  Mobile:   ['Ionic + Capacitor', 'Android SDK', 'Kotlin', 'React Native'],
  'AI / ML':['Python', 'FastAPI', 'NLP', 'LangChain', 'Vector DBs', 'Groq API'],
  Tools:    ['Figma', 'Git', 'Vercel', 'REST APIs', 'JSON'],
}

export const skillColors: Record<string, string> = {
  Frontend: '#4FC3F7',
  Mobile:   '#81C784',
  'AI / ML':'#00d2aa',
  Tools:    '#FFB74D',
}

export const experience = [
  {
    company: 'Dept. of School Education, Govt of TN',
    emoji: '🏛️',
    location: 'Chennai · On-site',
    duration: '2 yrs 1 mo',
    roles: [
      {
        title: 'Artificial Intelligence Engineer',
        period: 'Nov 2025 – Present',
        current: true,
        points: [
          'Developing an AI-powered chatbot for TNSED Manarkeni to enhance student engagement and personalised learning.',
          'Experimenting with modern AI frameworks and optimising interactive learning components across the app ecosystem.',
          'Driving adaptive learning feature expansion across web and mobile platforms.',
        ],
        tags: ['Python', 'NLP', 'FastAPI'],
      },
      {
        title: 'Senior Software Engineer',
        period: 'Jan 2025 – Oct 2025',
        current: false,
        points: [
          'Led UI modernisation for TNSED Manarkeni mobile app, contributing to 1M+ Play Store downloads.',
          'Built dynamic quizzes with session continuity, new video slider experience, and high-quality animations.',
          'Upgraded Capacitor and resolved Gradle/Kotlin compatibility issues for Android 8–16.',
        ],
        tags: ['Kotlin', 'Android SDK', 'Ionic'],
      },
      {
        title: 'Software Engineer',
        period: 'Mar 2024 – Dec 2024',
        current: false,
        points: [
          'Delivered key frontend features for Manarkeni LMS (Grades 1–12) using Angular, TypeScript, and Bootstrap.',
          'Built core modules: auth, homepage, Career Guidance, and NEET/JEE/CLAT quiz integrations.',
          'Developed and released the TNSED Manarkeni mobile app with Angular + Ionic + Capacitor, bilingual support.',
          'Created custom icons in Figma and designed a scalable UI architecture for future module expansion.',
        ],
        tags: ['Angular', 'Ionic', 'TypeScript', 'Figma'],
      },
    ],
  },
  {
    company: 'mieupro systems',
    emoji: '💼',
    location: 'Chennai · On-site',
    duration: '1 yr 3 mos',
    roles: [
      {
        title: 'Software Engineer',
        period: 'Dec 2022 – Feb 2024',
        current: false,
        points: [
          'Built a real-time cryptocurrency price tracking app with React.js using the CoinGecko API.',
          'Developed price charts, market cap, 24h change, market rank, and currency search features.',
        ],
        tags: ['React.js', 'JavaScript', 'CoinGecko API'],
      },
    ],
  },
]

export const projects = [
  {
    title: 'TNSED Manarkeni App',
    badge: '1M+ Downloads',
    desc: 'Large-scale EdTech mobile app for Tamil Nadu government schools serving 1M+ students across Grades 1–12. Bilingual learning, quizzes, career guidance, and adaptive content.',
    tech: ['Angular', 'Ionic', 'Capacitor', 'TypeScript'],
    link: 'https://play.google.com/store/apps/details?id=com.tnsed.manarkeni',
    linkLabel: 'Play Store',
  },
  {
    title: 'AI Recruiter Assistant',
    badge: 'AI Automation',
    desc: 'Chatbot that helps recruiters instantly access key profile details — domain, experience, frameworks — making hiring communication faster and more efficient.',
    tech: ['AI', 'Zapier', 'Chatbot'],
    link: 'https://lnkd.in/gYbmzVkf',
    linkLabel: 'Try It',
  },
  {
    title: 'Crypto Price Tracker',
    badge: 'Live on Vercel',
    desc: 'Real-time cryptocurrency tracking app with price charts, market cap, 24h change, and currency search. Powered by the CoinGecko API.',
    tech: ['React.js', 'CoinGecko API', 'Chart.js'],
    link: 'https://cryptoplace-indol.vercel.app/',
    linkLabel: 'Live Demo',
  },
  {
    title: 'FastAPI Quote Server',
    badge: 'AI Engineering',
    desc: 'Week 1 AI Engineering assignment — FastAPI server using the Groq LLM API to generate AI-powered motivational quotes across 6 categories with a clean browser UI.',
    tech: ['FastAPI', 'Python', 'Groq API', 'LLM'],
    link: '#',
    linkLabel: 'GitHub',
  },
]

export const education = [
  {
    school: 'Madras Institute of Technology',
    degree: 'Bachelor of Engineering — Mechanical Engineering',
    period: 'Aug 2017 – Jun 2021',
  },
]

export const certifications = [
  { name: 'JavaScript (Basic)',       issuer: 'HackerRank', date: 'Jul 2025' },
  { name: 'JavaScript Fundamentals', issuer: 'GreatStack',  date: 'Mar 2025' },
]

export const aiJourney = [
  { label: 'Python & AI Basics',   done: true,  active: false },
  { label: 'RAG & LangChain',      done: true,  active: false },
  { label: 'Agentic AI',           done: false, active: true  },
  { label: 'Deployment & MLOps',   done: false, active: false },
  { label: 'Multi-Agent Systems',  done: false, active: false },
  { label: 'Advanced AI Eng.',     done: false, active: false },
]