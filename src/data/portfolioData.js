export const PORTFOLIO = {
  name: 'Priyanshu Kumar',
  shortName: 'Priyanshu',
  initials: 'PK',
  roles: [
    'Web Developer',
    'MERN Stack Developer',
    'React.js Developer',
    'BCA Student @ SGVU',
  ],
  tagline:
    'I turn complex ideas into seamless, high-impact web experiences — building modern, scalable, and lightning-fast applications with React, Tailwind CSS, Node.js & MongoDB.',
  location: 'Jaipur, Rajasthan, India',
  university: 'Suresh Gyan Vihar University, Jaipur',
  degree: 'Bachelor of Computer Applications (BCA)',
  availability: 'Open to Internships & Projects',

  // Real verified contact details
  email: 'priyanshukumar88709@gmail.com',
  phone: '+91 9905881509',
  phoneHref: 'tel:+919905881509',
  github: 'https://github.com/priyanshukumar88709-lab',
  linkedin: 'https://www.linkedin.com/in/priyanshu-kumar-59b073332',
  resumeUrl: '/Priyanshu_Kumar_Resume.pdf',

  // Optional: Web3Forms Access Key (https://web3forms.com)
  // Paste inside `.env` as VITE_WEB3FORMS_KEY to receive real emails from the form.
  web3formsKey: import.meta.env.VITE_WEB3FORMS_KEY || '',

  about: {
    intro:
      'I am a Full-Stack Developer in training currently pursuing my BCA at Suresh Gyan Vihar University, Jaipur. I focus on building clean, responsive, and high-performance web applications that feel effortless to use.',
    extra:
      'I love crafting modern UIs with HTML, CSS, JavaScript, Tailwind CSS, and React while powering backends with Node.js and MongoDB.',
    stats: [
      { label: 'Core Skills', value: '7+' },
      { label: 'Primary Stack', value: 'MERN' },
      { label: 'University', value: 'SGVU' },
    ],
  },

  skills: [
    { name: 'HTML5', category: 'Frontend', key: 'html' },
    { name: 'CSS3', category: 'Frontend', key: 'css' },
    { name: 'JavaScript', category: 'Frontend', key: 'js' },
    { name: 'Tailwind CSS', category: 'Frontend', key: 'tailwind' },
    { name: 'React.js', category: 'Frontend', key: 'react' },
    { name: 'Node.js', category: 'Backend', key: 'node' },
    { name: 'MongoDB', category: 'Backend', key: 'mongo' },
  ],

  projects: [
    {
      title: 'TaskFlow — MERN Workspace',
      category: 'Full-Stack',
      year: '2026',
      bgColor: 'from-[#0d3b3e] via-[#0a1f24] to-[#05080b]',
      accent: '#1cd8d2',
      summary:
        'Full-stack task & assignment organizer built for BCA students with priority filters, dark dashboard UI, and Node.js + MongoDB persistence.',
      tech: ['React', 'Tailwind CSS', 'Node.js', 'MongoDB'],
      githubUrl: 'https://github.com/priyanshukumar88709-lab',
      liveUrl: 'https://github.com/priyanshukumar88709-lab',
    },
    {
      title: 'CampusNotes SGVU Hub',
      category: 'Full-Stack',
      year: '2026',
      bgColor: 'from-[#1f1c47] via-[#13112b] to-[#06060b]',
      accent: '#818cf8',
      summary:
        'Semester-wise BCA notes, coding guides, and lab manual sharing portal featuring fast search, bookmarks, and MongoDB-ready backend API.',
      tech: ['React', 'JavaScript', 'Node.js', 'MongoDB'],
      githubUrl: 'https://github.com/priyanshukumar88709-lab',
      liveUrl: 'https://github.com/priyanshukumar88709-lab',
    },
    {
      title: 'Animated Developer Portfolio',
      category: 'Frontend',
      year: '2026',
      bgColor: 'from-[#0b3830] via-[#071f1b] to-[#050808]',
      accent: '#2dd4bf',
      summary:
        'Personal dark animated portfolio crafted with React, Vite, Tailwind CSS, and Framer Motion — featuring custom cursor, particles canvas, intro curtain, and full-screen overlay menu.',
      tech: ['React', 'Tailwind CSS', 'Framer Motion', 'JavaScript'],
      githubUrl: 'https://github.com/priyanshukumar88709-lab',
      liveUrl: '#home',
    },
  ],

  education: [
    {
      level: 'BCA',
      title: 'Bachelor of Computer Applications (BCA)',
      institution: 'Suresh Gyan Vihar University, Jaipur',
      score: 'Pursuing',
      description:
        'Studying core computer science subjects including programming, DBMS, data structures, and web development while building practical MERN stack projects.',
    },
    {
      level: '12th',
      title: 'Higher Secondary (12th)',
      institution: 'Kasdevra Bangra High School, Maharajganj',
      score: '45%',
      description:
        'Completed Higher Secondary education (Class 12th) from Kasdevra Bangra High School, Maharajganj.',
    },
    {
      level: '10th',
      title: 'Secondary School (10th)',
      institution: 'Sihauta Bangra High School, Maharajganj',
      score: '60%',
      description:
        'Completed Secondary School education (Class 10th) from Sihauta Bangra High School, Maharajganj.',
    },
  ],

  experience: [
    {
      role: 'Full-Stack MERN Learner & Builder',
      company: 'Self-Driven Projects',
      period: '2025 — 2026',
      description:
        'Designing responsive interfaces with React & Tailwind CSS and creating REST APIs backed by Node.js and MongoDB.',
    },
    {
      role: 'Frontend Foundations',
      company: 'HTML5, CSS3 & JavaScript',
      period: '2024 — 2025',
      description:
        'Mastered semantic HTML, responsive layouts with CSS Flexbox & Grid, modern ES6+ JavaScript, and DOM interactions.',
    },
  ],

  testimonials: [
    {
      name: 'Peer Developer',
      role: 'SGVU Study Group',
      quote:
        'Priyanshu builds clean, responsive UIs quickly and always explains his React and JavaScript logic clearly.',
    },
    {
      name: 'Project Collaborator',
      role: 'Web Team',
      quote:
        'Great eye for dark modern design and smooth animations — always focused on getting the layout right on mobile too.',
    },
  ],
};
