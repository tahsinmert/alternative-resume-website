export const personalInfo = {
  name: "Tahsin Mert Mutlu",
  role: "Full-Stack Developer & AI Enthusiast",
  tagline: "I design and build modern, AI-powered web experiences.",
  bio: "I'm a passionate full-stack developer specializing in modern web technologies and AI integration. With expertise in React, Next.js, Python, and Computer Vision, I create elegant interfaces powered by intelligent systems. I believe that every pixel should have purpose and every animation should tell a story.",
  location: "Istanbul, Turkey",
  email: "contact@tahsinmert.dev",
  resumeUrl: "/resume.pdf",
};

export const socialLinks = {
  github: "https://github.com/tahsinmert",
  linkedin: "https://linkedin.com/in/tahsinmertmutlu",
  twitter: "https://x.com/tahsinmertmutlu",
};

export const skills = [
  {
    category: "Front-End",
    items: [
      { name: "HTML", level: 98 },
      { name: "CSS", level: 96 },
      { name: "JavaScript", level: 94 },
      { name: "TypeScript", level: 90 },
      { name: "React", level: 95 },
      { name: "Next.js", level: 92 },
    ],
  },
  {
    category: "Backend & Databases",
    items: [
      { name: "Python", level: 91 },
      { name: "Flask", level: 88 },
      { name: "Node.js", level: 85 },
      { name: "SQL Server", level: 83 },
    ],
  },
  {
    category: "AI & Computer Vision",
    items: [
      { name: "TensorFlow.js", level: 86 },
      { name: "MediaPipe", level: 89 },
      { name: "OpenCV", level: 84 },
      { name: "Three.js", level: 87 },
    ],
  },
  {
    category: "UI/UX & Animation",
    items: [
      { name: "Tailwind CSS", level: 93 },
      { name: "Framer Motion", level: 88 },
      { name: "GSAP", level: 88 },
      { name: "Figma", level: 85 },
    ],
  },
  {
    category: "Tools & Others",
    items: [
      { name: "Git", level: 90 },
      { name: "Vite", level: 87 },
      { name: "VS Code", level: 95 },
      { name: "Vercel", level: 89 },
    ],
  },
];

// Project categories
export const projectCategories = [
  "All Projects",
  "AI & Machine Learning",
  "Web Applications",
  "Computer Vision",
  "Weather Apps",
  "Full-Stack",
] as const;

export type ProjectCategory = typeof projectCategories[number];

export interface Project {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  category: ProjectCategory;
  year?: string;
}

export const projects: Project[] = [
  // AI & Machine Learning Projects
  {
    id: 1,
    title: "AI Agent Vision",
    subtitle: "3D Avatar with Real-Time Vision AI",
    description:
      "An advanced AI system featuring a 3D interactive avatar powered by Three.js, real-time video processing with WebRTC, voice input/output, emotion recognition using MediaPipe, and dark/light theme support. A complete PWA experience.",
    tech: ["React", "Three.js", "MediaPipe", "TensorFlow.js", "WebRTC", "Tailwind CSS"],
    image: "/images/ai-agent-vision.jpg",
    liveUrl: "https://ai-agent-vision.netlify.app",
    githubUrl: "https://github.com/tahsinmert/ai-agent-vision",
    featured: true,
    category: "AI & Machine Learning",
    year: "2024",
  },
  {
    id: 2,
    title: "TasoCreateAI",
    subtitle: "Hand Gesture Drawing Application",
    description:
      "Create art with your hands! Advanced hand landmark detection using MediaPipe for real-time drawing with your index finger. Features 12 colors, custom color picker, adjustable brush sizes (1-20px), and PNG export functionality.",
    tech: ["React 18", "Vite", "MediaPipe", "Tailwind CSS", "Framer Motion"],
    image: "/images/tasocreateai.jpg",
    liveUrl: "https://tasocreateai.netlify.app",
    githubUrl: "https://github.com/tahsinmert/tasocreateai",
    featured: true,
    category: "AI & Machine Learning",
    year: "2024",
  },
  {
    id: 3,
    title: "AI Apple Classifier",
    subtitle: "Computer Vision Apple Recognition",
    description:
      "Real-time apple variety classification using advanced computer vision. Identifies 7 different apple types (Granny Smith, Red Delicious, Golden Delicious, Fuji, Gala, Braeburn, Honeycrisp) with sophisticated color analysis algorithms and confidence scoring.",
    tech: ["Python", "OpenCV", "Flask", "NumPy", "PIL", "Tailwind CSS"],
    image: "/images/ai-apple.jpg",
    liveUrl: "https://ai-apple-classifier.herokuapp.com",
    githubUrl: "https://github.com/tahsinmert/ai-apple",
    featured: true,
    category: "Computer Vision",
    year: "2024",
  },
  {
    id: 4,
    title: "AI Agent WebApp",
    subtitle: "Modern AI-Powered Web Application",
    description:
      "A modern AI web application featuring cutting-edge UI/UX design with Tailwind CSS, responsive mobile-first approach, AI integration, optimized performance, and enterprise-grade security standards.",
    tech: ["React", "Vite", "Tailwind CSS", "JavaScript", "Netlify"],
    image: "/images/ai-agent-webapp.jpg",
    liveUrl: "https://ai-agent-webapp.netlify.app",
    githubUrl: "https://github.com/tahsinmert/ai-agent-webapp",
    featured: true,
    category: "AI & Machine Learning",
    year: "2024",
  },
  {
    id: 5,
    title: "AI Agent Vite",
    subtitle: "Lightning-Fast AI Application with Vite",
    description:
      "Vite-powered AI application with blazing-fast build times, 3D interactive avatar using Three.js, voice input via Web Speech API, emotion recognition with MediaPipe, and seamless dark/light mode switching.",
    tech: ["React", "Vite", "Three.js", "MediaPipe", "Web Speech API", "Tailwind CSS"],
    image: "/images/ai-agent-vite.jpg",
    liveUrl: "https://ai-agent-vite.netlify.app",
    githubUrl: "https://github.com/tahsinmert/ai-agent-vite",
    featured: false,
    category: "AI & Machine Learning",
    year: "2024",
  },
  
  // Weather Applications
  {
    id: 6,
    title: "WeatherTahsin Pro",
    subtitle: "Advanced Weather Forecasting Platform",
    description:
      "Professional-grade weather application with 16-day forecasts, hourly predictions, agricultural recommendations for apple farming, advanced analytics dashboard, and full PWA support with offline capabilities.",
    tech: ["HTML5", "CSS3", "JavaScript", "OpenWeatherMap API", "Tailwind CSS", "PWA"],
    image: "/images/weather-tahsin.jpg",
    liveUrl: "https://weathertahsin.netlify.app",
    githubUrl: "https://github.com/tahsinmert/weathertahsin",
    featured: true,
    category: "Weather Apps",
    year: "2024",
  },
  {
    id: 7,
    title: "Weather Tracker",
    subtitle: "Real-Time Weather Monitoring",
    description:
      "Elegant weather tracking application with real-time updates, GPS-based automatic location detection, 5-day weather forecasting, interactive weather charts, and multi-city tracking capabilities.",
    tech: ["React", "OpenWeatherMap API", "Chart.js", "Tailwind CSS", "Geolocation API"],
    image: "/images/weather-tracker.jpg",
    liveUrl: "https://weather-tahsin.netlify.app",
    githubUrl: "https://github.com/tahsinmert/weather-tahsin-github",
    featured: false,
    category: "Weather Apps",
    year: "2024",
  },
  
  // Full-Stack Web Applications
  {
    id: 8,
    title: "Mershop",
    subtitle: "Modern E-Commerce Platform",
    description:
      "A sleek, full-featured e-commerce platform built with Flask and Bootstrap. Includes comprehensive product management, secure Stripe payment integration, real-time order tracking, user authentication, and admin dashboard.",
    tech: ["Flask", "Bootstrap", "SQLite", "Stripe API", "Python"],
    image: "/images/mershop.jpg",
    liveUrl: "https://mershop-demo.vercel.app",
    githubUrl: "https://github.com/tahsinmert/mershop",
    featured: true,
    category: "Full-Stack",
    year: "2023",
  },
  {
    id: 9,
    title: "Sinter",
    subtitle: "Next-Gen Social Media Platform",
    description:
      "Twitter-inspired social networking platform with real-time messaging powered by WebSocket, interactive polls, push notifications, RESTful API integration, user profiles, and activity feeds.",
    tech: ["Flask", "Bootstrap", "WebSocket", "SQLAlchemy", "Redis"],
    image: "/images/sinter.jpg",
    liveUrl: "https://sinter-demo.vercel.app",
    githubUrl: "https://github.com/tahsinmert/sinter",
    featured: true,
    category: "Full-Stack",
    year: "2023",
  },
  {
    id: 10,
    title: "Tahsin Portal",
    subtitle: "Unified Web Portal System",
    description:
      "Comprehensive web portal featuring user management, dashboard analytics, content management system, role-based access control, and modular architecture for scalability.",
    tech: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "PHP"],
    image: "/images/tahsin-portal.jpg",
    liveUrl: "https://tahsinportal.io",
    githubUrl: "https://github.com/tahsinmert/tahsinportal.io",
    featured: false,
    category: "Web Applications",
    year: "2023",
  },
  {
    id: 11,
    title: "Tahsin Drive",
    subtitle: "Cloud Storage Solution",
    description:
      "Personal cloud storage platform with file upload/download, folder organization, file sharing with access control, preview functionality, and secure authentication.",
    tech: ["HTML5", "CSS3", "JavaScript", "Node.js", "MongoDB"],
    image: "/images/tahsin-drive.jpg",
    liveUrl: "https://tahsindrive.io",
    githubUrl: "https://github.com/tahsinmert/tahsindrive.io",
    featured: false,
    category: "Web Applications",
    year: "2023",
  },
  {
    id: 12,
    title: "Forum Tahsin",
    subtitle: "Community Discussion Platform",
    description:
      "Feature-rich forum system with threaded discussions, user reputation system, categories and tags, markdown support, and moderation tools.",
    tech: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
    image: "/images/forum-tahsin.jpg",
    liveUrl: "https://forumtahsin.io",
    githubUrl: "https://github.com/tahsinmert/forumtahsin.io",
    featured: false,
    category: "Web Applications",
    year: "2023",
  },
  
  // Portfolio & Templates
  {
    id: 13,
    title: "Devfolio",
    subtitle: "Developer Portfolio Template",
    description:
      "Reusable, modern developer portfolio template with dynamic project data management, GSAP-powered smooth animations, responsive design, and easy customization.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion", "GSAP", "TypeScript"],
    image: "/images/devfolio.jpg",
    liveUrl: "https://devfolio-demo.vercel.app",
    githubUrl: "https://github.com/tahsinmert/devfolio",
    featured: true,
    category: "Web Applications",
    year: "2024",
  },
  {
    id: 14,
    title: "Tahsin Bet 2.0",
    subtitle: "Gaming Platform Interface",
    description:
      "Modern gaming platform interface with real-time updates, user dashboard, game statistics, responsive design, and smooth animations.",
    tech: ["JavaScript", "HTML5", "CSS3", "Bootstrap"],
    image: "/images/tahsinbet2.jpg",
    liveUrl: "https://tahsinbet2.github.io",
    githubUrl: "https://github.com/tahsinmert/tahsinbet2.github.io",
    featured: false,
    category: "Web Applications",
    year: "2023",
  },
  
  // Desktop Applications
  {
    id: 15,
    title: "ChatLink",
    subtitle: "Real-Time Desktop Chat Application",
    description:
      "Full-stack Windows desktop chat system built with C# and SQL Server. Features real-time messaging, user authentication, message history, smooth UI transitions, and database integration.",
    tech: ["C#", "SQL Server", "Windows Forms", ".NET Framework"],
    image: "/images/chatlink.jpg",
    githubUrl: "https://github.com/tahsinmert/chatlink",
    featured: false,
    category: "Full-Stack",
    year: "2023",
  },
];

export const experience = [
  {
    id: 1,
    title: "Full-Stack Developer & AI Specialist",
    company: "Freelance",
    period: "2022 – Present",
    description:
      "Developing AI-powered web applications with expertise in Computer Vision, Machine Learning, and modern full-stack technologies. Specializing in React, Next.js, Python, TensorFlow.js, and MediaPipe integration.",
    current: true,
  },
  {
    id: 2,
    title: "Computer Engineering Student",
    company: "Istanbul",
    period: "2020 – 2024",
    description:
      "Studied computer networks, database systems, AI/ML, and web technologies. Specialized in Computer Vision, Deep Learning, and modern full-stack development with 15+ completed projects.",
    current: false,
  },
];

