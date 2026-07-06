export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  extendedDescription: string[];
  techStack: string[];
  role: string;
  githubUrl: string;
  liveUrl?: string;
  tag: 'Full-Stack' | 'AI Product' | 'UI/UX' | 'Responsive';
  tagColor: string;
}

export const PROJECTS_DATA: Project[] = [
  {
    id: 'proj-1',
    title: 'EcoHubb',
    subtitle: 'Smart B2B Eco-Friendly E-Commerce Hub',
    description: 'Full-featured B2B platform with multiple role-based panels.',
    extendedDescription: [
      "Designed and developed a complete B2B eco-friendly marketplace to coordinate transactions between green suppliers and business buyers.",
      "Engineered comprehensive role-based authorization systems allowing manufacturers, warehouse admins, and buyers to operate custom tailored pipelines.",
      "Optimized database schemas ensuring fast inventory tracking, transaction logs, and performance audit controls under high query cycles."
    ],
    techStack: ['PHP', 'MySQL', 'Laravel (Basic)', 'REST APIs', 'Bootstrap 5', 'HTML5', 'CSS3'],
    role: 'Full Stack Developer & Architect',
    githubUrl: 'https://github.com/Dev33903',
    tag: 'Full-Stack',
    tagColor: '#00d2ff'
  },
  {
    id: 'proj-2',
    title: 'Pixel AI',
    subtitle: 'Personal AI Chatbot',
    description: 'Claude API integrated chatbot with context-aware responses.',
    extendedDescription: [
      "Built a state-of-the-art interactive personal helper implementing advanced prompt engineering and conversation memories.",
      "Connected secure, rate-limited Claude API endpoints backend to serve contextually sensitive and logical developer assistance.",
      "Polished with micro-animations, liquid glass layouts, and an adaptive markdown streaming presentation layer for elite user feedback."
    ],
    techStack: ['React', 'Claude AI API', 'Node.js', 'Express', 'Tailwind CSS', 'JavaScript (ES6)'],
    role: 'AI Engineer & Frontend Designer',
    githubUrl: 'https://github.com/Dev33903',
    tag: 'AI Product',
    tagColor: '#A4F4FD'
  },
  {
    id: 'proj-3',
    title: 'Pulse Clinic',
    subtitle: 'Healthcare Website',
    description: 'Responsive clinic website with appointment functionality.',
    extendedDescription: [
      "Crafted an elegant and clean interface specialized for medical clinics, ensuring a peaceful design layout for clinical users.",
      "Implemented full client-side scheduling mechanics with stateful booking calendars and specialty filter options.",
      "Tested and verified flawless cross-platform rendering across mobile, tablets, and ultra-wide corporate screens."
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5', 'Git', 'Netlify'],
    role: 'Frontend UI Developer',
    githubUrl: 'https://github.com/Dev33903',
    tag: 'Responsive',
    tagColor: '#10b981'
  },
  {
    id: 'proj-4',
    title: 'Dev Pixel',
    subtitle: 'Portfolio Website',
    description: 'Personal portfolio website with modern UI and animations.',
    extendedDescription: [
      "Dev Pixel is Dev Pathak's personal brand identity and web development workspace, serving corporate and creative clients globally.",
      "Developed customized visual design languages and vector branding assets across Adobe Creative Suite and coded responsive websites from scratch.",
      "Features rich glassmorphic frames, fluid scroll physics, and unified theme systems demonstrating top-tier design mastery."
    ],
    techStack: ['React', 'Framer Motion', 'Tailwind CSS', 'Figma', 'Photoshop', 'Illustrator'],
    role: 'UI Designer & Web Creator',
    githubUrl: 'https://github.com/Dev33903',
    tag: 'UI/UX',
    tagColor: '#f59e0b'
  }
];

export interface Experience {
  role: string;
  company: string;
  duration: string;
  description: string[];
  skillsUsed: string[];
}

export const EXPERIENCES_DATA: Experience[] = [
  {
    role: "Freelance Developer & Designer",
    company: "Dev Pixel",
    duration: "2022 – Present",
    description: [
      "Delivered web development and graphic design projects and handled client communication.",
      "Consult and deliver tailored high-fidelity web development and custom graphic designs to multiple independent clients.",
      "Oversee entire project lifecycle from custom Figma wireframes to full-stack live deployment, ensuring absolute quality control."
    ],
    skillsUsed: ["React", "PHP", "Laravel (Basic)", "MySQL", "Tailwind CSS", "Figma", "Photoshop", "Client Relations"]
  },
  {
    role: "Graphic Design Intern",
    company: "Aekam INC",
    duration: "4 Months",
    description: [
      "Designed social media creatives, branding assets, and marketing materials.",
      "Collaborated with senior copywriters and product leads to establish consistent visual assets for modern brand launches.",
      "Gained heavy speed and mastery of CorelDRAW, Adobe Photoshop, and Adobe Illustrator, reducing asset production turnaround by 25."
    ],
    skillsUsed: ["Adobe Photoshop", "Adobe Illustrator", "CorelDRAW", "Canva", "Visual Brand Systems"]
  },
  {
    role: "Web Development Intern",
    company: "Sparks to Ideas",
    duration: "15 Days",
    description: [
      "Worked with HTML, CSS, JavaScript and Bootstrap.",
      "Fast-tracked hands-on layout construction in real-world professional team sprints.",
      "Reviewed codebase standards, resolved layout alignment bottlenecks, and integrated optimized vector graphics."
    ],
    skillsUsed: ["HTML5", "CSS3", "JavaScript", "Bootstrap 5", "Responsive Debugging"]
  }
];
