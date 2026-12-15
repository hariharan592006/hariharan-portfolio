import { 
  LuCode, 
  LuLayers, 
  LuPaintbrush, 
  LuWrench,
  LuGithub,
  LuLinkedin,
  LuMail,
  LuActivity,
  LuHeart,
  LuCpu,
  LuDatabase,
  LuSmartphone,
  LuAward,
  LuTerminal,
  LuPhone,
  LuMapPin
} from 'react-icons/lu';

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  liveUrl: string;
  githubUrl: string;
  gradient: string;
}

export interface Skill {
  name: string;
  level: number; // For visualization / styling
  icon: any;
  category: 'programming' | 'frontend' | 'backend' | 'database' | 'ai' | 'tools';
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: any;
}

export interface Achievement {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  icon: any;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
  tech: string[];
}

export const personalInfo = {
  name: "Hariharan S",
  title: "Full Stack Developer & AI Engineer",
  headline: "Building Intelligent AI Solutions & Modern Web Experiences",
  tagline: "I build AI-powered applications, modern web platforms, and intelligent IoT solutions that solve real-world problems. As an Artificial Intelligence and Data Science undergraduate, I focus on creating scalable, user-friendly software while continuously exploring machine learning, computer vision, and full-stack development.",
  aboutText: [
    "I am currently pursuing my B.Tech in Artificial Intelligence and Data Science at PSNA College of Engineering and Technology.",
    "I enjoy building AI applications, full-stack web platforms, computer vision systems, and IoT solutions that solve practical problems.",
    "I continuously learn modern technologies while improving my software engineering, machine learning, and frontend development skills.",
    "My goal is to become an AI Engineer and Full Stack Software Developer while building innovative products that create real-world impact."
  ],
  email: "hariharanselvam2006@gmail.com",
  phone: "+91 6385326324",
  location: "Dindigul, Tamil Nadu",
  resumeUrl: "#resume",
  availabilityBadge: "🟢 Available for Freelance & Internship Opportunities",
  socials: [
    { name: "GitHub", url: "https://github.com/hariharan592006", icon: LuGithub },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/hariharan-s-472190339", icon: LuLinkedin },
    { name: "Email", url: "mailto:hariharanselvam2006@gmail.com", icon: LuMail }
  ],
  stats: [
    { label: "CGPA", value: "8.95+", icon: LuActivity },
    { label: "Major Projects", value: "5+", icon: LuCode },
    { label: "Technologies", value: "10+", icon: LuWrench },
    { label: "Hackathons", value: "1+", icon: LuCpu },
    { label: "Prize Won", value: "₹6000", icon: LuHeart }
  ],
  animatedRoles: [
    "Full Stack Developer",
    "AI & Machine Learning Enthusiast",
    "React Developer",
    "IoT Innovator",
    "Computer Vision Developer"
  ]
};

export const projectsData: Project[] = [
  {
    id: "smart-waste",
    title: "AI-Based Smart Waste Segregation System (E-Bin)",
    category: "AI & IoT",
    description: "Developed an AI-powered waste segregation system using Computer Vision and IoT technologies to automatically classify waste and improve recycling efficiency.",
    tech: ["Python", "OpenCV", "AI", "IoT"],
    liveUrl: "https://github.com/hariharan592006",
    githubUrl: "https://github.com/hariharan592006",
    gradient: "linear-gradient(135deg, rgba(255, 107, 0, 0.4) 0%, rgba(255, 138, 61, 0.1) 100%)"
  },

  {
    id: "inksense-ai",
    title: "InkSense AI – Smart Handwriting Digitization System",
    category: "AI & Computer Vision",
    description: "Developed an AI-powered smart clip-on device that captures handwritten content from ordinary paper and converts it into editable digital text. The system uses image preprocessing, AI-based handwriting recognition, and document management to support English and Tamil digitization.",
    tech: ["React", "Vite", "FastAPI", "Python", "PaddleOCR-VL", "Supabase", "Raspberry Pi Camera Module 3", "ESP32-S3"],
    liveUrl: "https://github.com/hariharan592006",
    githubUrl: "https://github.com/hariharan592006",
    gradient: "linear-gradient(135deg, rgba(102, 126, 234, 0.4) 0%, rgba(118, 75, 162, 0.1) 100%)"
  },

  {
    id: "timetable-gen",
    title: "Automated Timetable Generator",
    category: "AI / Machine Learning",
    description: "Built an intelligent timetable generation system using Machine Learning concepts to optimize scheduling and reduce conflicts.",
    tech: ["Python", "Machine Learning"],
    liveUrl: "https://github.com/hariharan592006",
    githubUrl: "https://github.com/hariharan592006",
    gradient: "linear-gradient(135deg, rgba(255, 138, 61, 0.4) 0%, rgba(255, 209, 102, 0.1) 100%)"
  },
  {
    id: "projenius",
    title: "ProJenius Freelancing Platform",
    category: "Full Stack",
    description: "Developed a modern freelancing platform with authentication, project management, Firebase integration, and responsive UI.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Firebase"],
    liveUrl: "https://github.com/hariharan592006",
    githubUrl: "https://github.com/hariharan592006",
    gradient: "linear-gradient(135deg, rgba(255, 209, 102, 0.4) 0%, rgba(255, 107, 0, 0.1) 100%)"
  },
  {
    id: "iot-academy",
    title: "IoT Academy Learning Platform",
    category: "Full Stack",
    description: "Developed a scalable IoT learning platform with authentication, video management, and backend APIs.",
    tech: ["React", "Node.js", "MongoDB"],
    liveUrl: "https://github.com/hariharan592006",
    githubUrl: "https://github.com/hariharan592006",
    gradient: "linear-gradient(135deg, rgba(255, 107, 0, 0.3) 0%, rgba(255, 255, 255, 0.05) 100%)"
  },
  {
    id: "isro-hackathon",
    title: "ISRO Hackathon Project",
    category: "AI / Security",
    description: "Developing an AI-assisted offline predictive co-pilot for secure network operations with anomaly detection, visualization, and intelligent reporting.",
    tech: ["Python", "Machine Learning", "React", "Node.js"],
    liveUrl: "https://github.com/hariharan592006",
    githubUrl: "https://github.com/hariharan592006",
    gradient: "linear-gradient(135deg, rgba(255, 138, 61, 0.3) 0%, rgba(255, 255, 255, 0.05) 100%)"
  }
];

export const skillsData: Skill[] = [
  // Programming
  { name: "Python", level: 95, icon: LuTerminal, category: "programming" },
  { name: "Java", level: 88, icon: LuTerminal, category: "programming" },
  { name: "C", level: 85, icon: LuTerminal, category: "programming" },
  { name: "C++", level: 85, icon: LuTerminal, category: "programming" },
  { name: "JavaScript", level: 90, icon: LuTerminal, category: "programming" },
  { name: "SQL", level: 88, icon: LuTerminal, category: "programming" },
  
  // Frontend
  { name: "HTML", level: 95, icon: LuCode, category: "frontend" },
  { name: "CSS", level: 90, icon: LuCode, category: "frontend" },
  { name: "React", level: 92, icon: LuCode, category: "frontend" },
  { name: "Vite", level: 90, icon: LuCode, category: "frontend" },
  
  // Backend
  { name: "Node.js", level: 85, icon: LuLayers, category: "backend" },
  { name: "Express.js", level: 85, icon: LuLayers, category: "backend" },
  
  // Database
  { name: "MongoDB", level: 85, icon: LuDatabase, category: "database" },
  { name: "Firebase Firestore", level: 88, icon: LuDatabase, category: "database" },
  { name: "Firebase Realtime DB", level: 86, icon: LuDatabase, category: "database" },
  { name: "SQL", level: 88, icon: LuDatabase, category: "database" },
  
  // Artificial Intelligence
  { name: "Machine Learning", level: 90, icon: LuCpu, category: "ai" },
  { name: "Computer Vision", level: 92, icon: LuCpu, category: "ai" },
  { name: "OpenCV", level: 92, icon: LuCpu, category: "ai" },
  { name: "NumPy", level: 90, icon: LuCpu, category: "ai" },

  // Tools
  { name: "Git", level: 90, icon: LuWrench, category: "tools" },
  { name: "GitHub", level: 92, icon: LuWrench, category: "tools" },
  { name: "VS Code", level: 95, icon: LuWrench, category: "tools" },
  { name: "Cloudinary", level: 85, icon: LuWrench, category: "tools" },
  { name: "EmailJS", level: 85, icon: LuWrench, category: "tools" },
  { name: "Twilio", level: 80, icon: LuWrench, category: "tools" }
];

export const servicesData: Service[] = [
  {
    id: "service-1",
    title: "Portfolio Website Development",
    description: "Crafting beautiful, high-performance, and custom-styled personal portfolios that reflect your brand identity with buttery smooth animations.",
    icon: LuSmartphone
  },
  {
    id: "service-2",
    title: "Business Website Development",
    description: "Building responsive, modern, and SEO-optimized sites that elevate business trust and drive lead conversions smoothly.",
    icon: LuLayers
  },
  {
    id: "service-3",
    title: "Full Stack Web Applications",
    description: "Designing end-to-end applications with secure user login flows, highly scalable architectures, and custom state logic.",
    icon: LuCode
  },
  {
    id: "service-4",
    title: "React Frontend Development",
    description: "Translating sophisticated designer specs into highly polished modular React templates utilizing modern state management patterns.",
    icon: LuPaintbrush
  },
  {
    id: "service-5",
    title: "Firebase Integration",
    description: "Integrating secure Cloud Firestore, Realtime Database structures, and seamless client-side authentication mechanisms.",
    icon: LuDatabase
  },
  {
    id: "service-6",
    title: "AI & IoT Prototype Development",
    description: "Building custom prototypes involving intelligent models, Computer Vision routines, and microcontroller integrations for smart automation.",
    icon: LuCpu
  }
];

export const achievementsData: Achievement[] = [
  {
    id: "ach-1",
    title: "Second Prize (₹6000)",
    subtitle: "VISAI International Project Expo",
    description: "Awarded at Vel Tech, Chennai for demonstrating exceptional engineering innovation in automation and software.",
    icon: LuAward
  },
  {
    id: "ach-2",
    title: "Selected Participant",
    subtitle: "ISRO Hackathon",
    description: "Selected to build an AI-assisted offline predictive co-pilot for secure network operations and anomaly reporting.",
    icon: LuCpu
  },
  {
    id: "ach-3",
    title: "Built Multiple AI, IoT & Full Stack Projects",
    subtitle: "Personal Innovation Portfolio",
    description: "Successfully designed and deployed multiple end-to-end modern tools solving complex waste, scheduling, and learning issues.",
    icon: LuHeart
  }
];

export const experienceData: Experience[] = [
  {
    id: "exp-1",
    role: "B.Tech Undergraduate in AI & DS",
    company: "PSNA College of Engineering and Technology",
    period: "2024 - Present",
    description: [
      "Actively learning core principles of Artificial Intelligence, Data Science, and Computer Engineering structures.",
      "Developing high-impact projects combining machine learning pipelines, full-stack frameworks, and hardware prototypes.",
      "Engaging in national level hackathons, project presentations, and research explorations to build scalable tools."
    ],
    tech: ["Python", "Machine Learning", "IoT", "SQL", "React", "Node.js"]
  }
];
