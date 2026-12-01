import ImgHTML from "../../Images/HTML.png";
import ImgNode from "../../Images/NodeJs.png";
import ImgCloud from "../../Images/Cloud Fundamental.png";
import ImgDesign from "../../Images/Design Thinking.jpg";
import ImgOracle from "../../Images/Oracle.jpg";
import ImgSE from "../../Images/Software Engineering.png";
import ImgWS from "../../Images/Web Service.png";
import ImgJS from "../../Images/JavaScript.png";

export const SITE_URL = "https://portfolio-xi-gules-z35l4vhvla.vercel.app";

export const profile = {
  name: "Prakhar Bansal",
  firstName: "Prakhar",
  headline:
    "Software Developer | Frontend & MERN Stack Developer | SEO Specialist",
  email: "prakharbansal977@gmail.com",
  image: "/hero-developer.jpg",
  imageAlt: "A team collaborating around laptops in a workspace",
  resumeUrl:
    "https://drive.google.com/file/d/1g0Ebo_iv-yDZJH3EF7W4sb8Mo3dxEzr9/view?usp=sharing",
  location: "India",
};

/**
 * WhatsApp: digits only, country code first, no +, spaces, or dashes.
 * 91 + 9772264521 from the project brief.
 */
export const WHATSAPP_NUMBER = "919772246521";

export const WHATSAPP_MESSAGE =
  "Hi Prakhar, I visited your portfolio and would like to discuss a job opportunity, website development project, or SEO services.";

export function getWhatsAppUrl() {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
}

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "SEO", href: "#seo" },
  { label: "Contact", href: "#contact" },
];

export const socials = {
  github: "https://github.com/Prakharbansall",
  linkedin: "https://www.linkedin.com/in/prakhar-m03/",
  twitter: "https://x.com/PrakharBan16313",
  instagram: "https://www.instagram.com/bansal.prakharr/",
};

export const hero = {
  intro:
    "I build responsive web experiences with the MERN stack and improve their organic visibility through practical SEO. I care about clean interfaces, dependable functionality, and making products easier to find.",
};

export const about = {
  paragraphs: [
    "I'm Prakhar, a software developer focused on frontend and MERN stack work. I enjoy turning ideas into responsive, user-friendly applications that feel clear and work reliably across devices.",
    "I build interfaces with React and JavaScript, work across Node.js and Express APIs, and use MongoDB or SQL for data. I pay attention to the details that make an app comfortable to use: visual hierarchy, responsive layouts, and straightforward interactions.",
    "Alongside development, I work in SEO and digital marketing to improve organic visibility. This includes technical SEO, on-page and off-page work, local SEO, keyword research, audits, and internal linking.",
  ],
};

export const skillGroups = [
  {
    title: "Frontend",
    items: [
      { name: "HTML5", icon: "html" },
      { name: "CSS3", icon: "css" },
      { name: "JavaScript", icon: "js" },
      { name: "React.js", icon: "react" },
      { name: "TypeScript", icon: "ts" },
    ],
  },
  {
    title: "Styling & UI",
    items: [
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "Sass", icon: "sass" },
      { name: "Bootstrap", icon: "bootstrap" },
      { name: "Responsive Web Design", icon: "responsive" },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", icon: "node" },
      { name: "Express.js", icon: "express" },
      { name: "REST APIs", icon: "api" },
    ],
  },
  {
    title: "Database",
    items: [
      { name: "MongoDB", icon: "mongo" },
      { name: "SQL", icon: "sql" },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "VS Code", icon: "vscode" },
      { name: "Postman", icon: "postman" },
    ],
  },
];

export const seo = {
  intro:
    "I help websites grow organic visibility through a practical mix of technical SEO, search intent, content optimization, and data-led improvements. My focus is to make every page easier for search engines to understand and more valuable for users.",
  skills: [
    "Technical SEO",
    "On-Page",
    "Off-Page",
    "Local SEO",
    "Keyword Research",
    "Competitor Analysis",
    "SEO Audits",
    "Internal Linking",
    "Technical Issue Identification",
    "AEO",
    "GEO",
  ],
  tools: [
    "Google Search Console",
    "GA4",
    "SEMrush",
    "Ahrefs",
    "Ubersuggest",
    "Screaming Frog",
  ],
  stats: [
    {
      id: "keywords-ranking",
      value: null,
      label: "Keywords ranking",
      claimed: "400+ keywords ranking",
      verified: false,
      todo: "Confirm keyword count and reporting period (Search Console / rank tracker).",
    },
    {
      id: "gsc-growth",
      value: null,
      label: "Search Console growth",
      claimed: "~3K to 103K",
      verified: false,
      todo: "Confirm metric (clicks vs impressions), start/end values, and date range.",
    },
  ],
  projects: [
    {
      title: "Blueberry Travel",
      description: "A corporate travel services platform. Worked on search-focused on-page optimization, structured content, and improving technical discoverability for an easier-to-understand website experience.",
      link: "https://blueberrytravel.com/",
      image: "https://blueberrytravel.com/static/media/NEWBBTWHITEHORIZONTAL.e872265cdd5ac6d3a75fa106b9cf79d1.svg",
      work: ["On-page SEO", "Technical SEO", "Content optimization"],
    },
    {
      title: "Vefogix",
      description: "A marketplace for buying and selling guest posts. SEO work included organic visibility improvements, search-focused page optimization, and strengthening internal discoverability across the platform.",
      link: "https://www.vefogix.com/",
      image: "/vefogix.png",
      work: ["On-page SEO", "Organic visibility", "Internal linking"],
    },
  ],
};

export const projects = [
  {
    title: "AAGAJ",
    subtitle: "Business Website Experience",
    overview:
      "A polished business-focused website experience designed with a clean visual identity and structured content flow for better engagement and trust.",
    features: [
      "Modern, premium UI presentation with smooth section flow.",
      "Clear service communication with focused call-to-actions.",
      "Responsive layout optimized across desktop and mobile.",
      "Strong visual hierarchy for quick readability.",
    ],
    technologies: ["React", "Tailwind CSS", "JavaScript", "Vite"],
    liveLink: "https://www.aagajtech.in/",
    sourceLink: "https://github.com/Prakharbansall/AAGAJ",
    image: "/aagaj-preview.png",
  },
  {
    title: "Protico Technology",
    subtitle: "IT Solutions Landing Platform",
    overview:
      "A forward-looking technology company website crafted to present services, value propositions, and brand positioning through a confident, conversion-friendly interface.",
    features: [
      "Service-first layout designed for business clarity.",
      "Balanced typography and spacing for premium readability.",
      "Responsive components with smooth interaction states.",
      "Structured sections that improve user journey.",
    ],
    technologies: ["React", "Tailwind CSS", "JavaScript", "Vite"],
    liveLink: "https://protico.vercel.app/",
    sourceLink: "https://github.com/Prakharbansall/PROTICO",
    image: "/protico-preview.jpg",
  },
  {
    title: "RESONERAAI",
    subtitle: "AI Brand Showcase Website",
    overview:
      "An AI-focused web presence built to communicate innovation and technical credibility with bold visuals, concise messaging, and immersive section transitions.",
    features: [
      "Brand-aligned visual theme for an AI-first identity.",
      "Interactive content blocks with engaging hover states.",
      "Performance-conscious responsive layout.",
      "Clean storytelling structure for product communication.",
    ],
    technologies: ["React", "Tailwind CSS", "JavaScript", "Vite"],
    liveLink: "https://resoneraa.vercel.app/",
    sourceLink: "https://github.com/Prakharbansall/RESONERAA",
    image: "/resonerai-preview.jpg",
  },
  {
    title: "Aali Construction",
    subtitle: "Construction Portfolio Website",
    overview:
      "A robust and elegant construction business portfolio that highlights projects and services with strong visuals and straightforward information architecture.",
    features: [
      "Project-centric layout for easy portfolio browsing.",
      "Professional visual tone with clear content sections.",
      "Mobile-friendly responsive behavior.",
      "Consistent design language across all pages.",
    ],
    technologies: ["React", "Tailwind CSS", "JavaScript", "Vite"],
    liveLink: "https://aali-const.vercel.app/",
    sourceLink: "https://github.com/Prakharbansall/Aali-Const",
    image: "/aali-preview.jpg",
  },
  {
    title: "AISamurai AI",
    subtitle: "AI Automation & Business Solutions Platform",
    overview:
      "A modern AI-powered business automation platform designed to help organizations streamline operations through intelligent automation, AI chatbots, workflow optimization, and scalable digital solutions. The project demonstrates expertise in building responsive, high-performance web applications with a strong focus on user experience and business growth.",
    features: [
      "Modern and responsive UI optimized for all devices.",
      "AI-powered business automation and workflow solutions.",
      "Interactive service showcase with intuitive navigation.",
      "Fast-loading, SEO-friendly architecture for better performance.",
      "Professional contact and lead generation system.",
    ],
    technologies: ["React", "TypeScript", "Tailwind CSS", "Vite", "JavaScript"],
    liveLink: "https://aisamuraiai.in/",
    sourceLink: "https://github.com/Prakharbansall/Samurai-AI",
    image: "/aisamurai-preview.svg",
  },
  {
    title: "Tic-Tac-Toe Master",
    subtitle: "Interactive Web-Based Game",
    overview:
      "An interactive and responsive web-based game developed with vanilla JavaScript. This project demonstrates the ability to create engaging, user-friendly applications with smooth gameplay and real-time state management.",
    features: [
      "Seamless and intuitive gameplay experience.",
      "Immediate feedback on player actions for enhanced engagement.",
      "Responsive design optimized for all screen sizes.",
      "Real-time score tracking for wins, losses, and draws.",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "Git"],
    liveLink: "https://prakharbansall.github.io/tictactoe/",
    sourceLink: "https://github.com/Prakharbansall/tictactoe",
    image: "/tictactoe-preview.jpg",
  },
  {
    title: "Weather Wizard",
    subtitle: "Real-Time Weather Forecast App",
    overview:
      "A real-time weather forecasting web application utilizing the OpenWeatherMap API. This project showcases the ability to integrate third-party APIs and create dynamic applications that deliver accurate, live data.",
    features: [
      "Fetches current weather details: temperature, humidity, wind speed.",
      "City search functionality for instant weather information worldwide.",
      "Robust error handling for invalid city names or API issues.",
      "Sleek, responsive design for a great experience on any device.",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "REST API", "Git"],
    liveLink: "https://weather-app-sooty-one-52.vercel.app/",
    sourceLink: "https://github.com/Prakharbansall/Weather-App",
    image: "/weather-preview.jpg",
  },
];

export const certificates = [
  { img: ImgHTML, name: "HTML Certificate" },
  { img: ImgNode, name: "NodeJS Certificate" },
  { img: ImgCloud, name: "Cloud Fundamental Certificate" },
  { img: ImgDesign, name: "Design Thinking Certificate" },
  { img: ImgOracle, name: "Oracle Certificate" },
  { img: ImgSE, name: "Software Engineering Certificate" },
  { img: ImgWS, name: "Web Service Certificate" },
  { img: ImgJS, name: "JavaScript Certificate" },
];

export const emailjsConfig = {
  serviceId: "service_u2ad988",
  templateId: "template_j7xe2hl",
  publicKey: "S3ut-kjyknLhb4w2H",
};

export const seoMeta = {
  title: "Prakhar Bansal | Frontend & MERN Developer | SEO Specialist",
  description:
    "Portfolio of Prakhar Bansal, a frontend and MERN stack developer specializing in responsive web applications and SEO. View projects and get in touch.",
};
