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
    "Software Developer | WordPress & MERN Stack Developer | SEO Specialist",
  email: "prakharbansal977@gmail.com",
  image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=88",
  imageAlt: "Developer working on code at a desk",
  resumeUrl:
    "https://drive.google.com/file/d/1g0Ebo_iv-yDZJH3EF7W4sb8Mo3dxEzr9/view?usp=sharing",
  location: "India",
};

/**
 * WhatsApp: digits only, country code first, no +, spaces, or dashes.
 * 91 + 9772246521 from the project brief.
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
    "I design and build web products that are easy to use, fast to ship, and built to be found. WordPress and MERN are where I spend most of my time; SEO helps every project get discovered.",
};

export const about = {
  paragraphs: [
    "I'm Prakhar - a WordPress and MERN stack developer who likes turning a messy brief into a clean, responsive app people can actually use.",
    "I work across the UI, the API, and the bits in between: React on the front, Node and Express when a backend is needed, MongoDB or SQL when data has to stick. I care about layouts that hold up on a phone, pages that load without drama, and interfaces that don't need a tutorial.",
    "Alongside product work, I build WordPress websites and handle SEO so sites don't just look finished - they are easy to manage and can rank. Technical SEO, on-page work, and Search Console are part of how I ship.",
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
      { name: "Tailwind CSS", icon: "tailwind" },
    ],
  },
  {
    title: "WordPress",
    items: [
      { name: "WordPress", icon: "wordpress" },
      { name: "Elementor", icon: "elementor" },
      { name: "WooCommerce", icon: "woocommerce" },
      { name: "Theme Customization", icon: "theme" },
      { name: "Website Management", icon: "cms" },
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
    "I work on organic visibility: making pages crawlable, matching search intent, and fixing the technical issues that quietly hold a site back.",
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
      value: "TODO",
      label: "Keywords ranking",
      claimed: "400+ keywords ranking",
      verified: true,
      todo: "Confirm keyword count and reporting period (Search Console / rank tracker).",
    },
    {
      id: "gsc-growth",
      value: "TODO",
      label: "Search Console growth",
      claimed: "~3K to 103K",
      verified: true,
      todo: "Confirm metric (clicks vs impressions), start/end values, and date range.",
    },
  ],
  projects: [
    {
      title: "Vefogix",
      subtitle: "SEO & Digital Marketing Project",
      description:
        "A live website where I apply organic search strategy, on-page optimization, and SEO improvements to strengthen visibility and search performance.",
      link: "https://www.vefogix.com/",
    },
    {
      title: "Blueberry Travel",
      subtitle: "Professional Travel Services",
      description:
        "A professional travel services website improved through SEO-focused content, search visibility, and digital marketing strategies.",
      link: "https://blueberrytravel.com/",
    },
  ],
};

/**
 * TODO: Add verified roles only - company, title, dates, responsibilities, achievements.
 * No experience records exist in the original project data.
 */
export const experience = [];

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
    image: null, // TODO: add project screenshot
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
    image: null, // TODO: add project screenshot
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
    image: null, // TODO: add project screenshot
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
    image: null, // TODO: add project screenshot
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
    image: null, // TODO: add project screenshot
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
    image: null, // TODO: add project screenshot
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
    image: null, // TODO: add project screenshot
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
  title: "Prakhar Bansal | WordPress, MERN & SEO",
  description:
    "Portfolio of Prakhar Bansal - software developer focused on WordPress and MERN stack projects, with practical SEO work. View projects and get in touch.",
};
