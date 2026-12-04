import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, useAnimation, AnimatePresence } from 'framer-motion'
import Lenis from 'lenis'
import heroImage from './assets/hero_me.png'
import backgroundVideo from './assets/hero_background_2.mp4'
import Navbar from './components/Navbar'
import Menu from './components/Menu'
import secondpageImage from './assets/secondpage_image.png'
import signatureImage from './assets/signature_image.png'
import IntroLoader from './components/IntroLoader'
import LanyardBadge from './components/LanyardBadge'
import CertificatePass from './components/CertificatePass'
import Interest from './components/Interest'
import taskelloHeaderBg from './assets/taskello_header_bg.png'
import card1Image from './assets/card_1_image.png'
import card2Image from './assets/card_2_image.png'
import animeHeadphonesImage from './assets/spiderman_neon.jpg'
import contactCardImage from './assets/contact_card_1.png'
import experienceCardImage from './assets/Experiance_card.png'
import certificatesCardImage from './assets/certificates_card.png'
import githubCardImage from './assets/github_card.png'
import toolsCardImage from './assets/tools_card.png'
import achievementsCardImage from './assets/achivements_cards.png'
import linkedinCardImage from './assets/Linked_card.png'
import myPhoto from './assets/my_photo.png'
import antigravityLogo from './assets/antigravity_image.png'
import githubLogo from './assets/tools/github.svg'
import vscodeLogo from './assets/tools/vscode.svg'
import figmaLogo from './assets/tools/figma.svg'
import stitchLogo from './assets/tools/stitch.svg'
import postmanLogo from './assets/tools/postman.svg'
import vercelLogo from './assets/tools/vercel.svg'
import mongodbLogo from './assets/tools/mongodb.svg'
import splineLogo from './assets/tools/spline.svg'
import chatgptLogo from './assets/chatgpt_logo.png'
import geminiLogo from './assets/gemini_logo.png'
import claudeLogo from './assets/Clude_image.png'
import tcsCertJpg from './assets/TCS_certificare.jpg'
import salCertPng from './assets/sal_participate_certificate.png'
import microsoftCertJpg from './assets/Microsoft_certificate.jpg'
import sem4TopperJpg from './assets/sem_4_topper.jpg'
import sem5TopperJpeg from './assets/sem_5_topper.jpeg'
import socialImage1 from './assets/social_image_1.jpeg'
import socialImage2 from './assets/social_image_2.png'
import socialImage3 from './assets/social_image_3.jpeg'
import socialImage4 from './assets/social_image_4.jpeg'


const SOCIAL_CARDS = [
  {
    id: 'linkedin',
    image: linkedinCardImage,
    alt: 'LinkedIn Card',
    className: '',
    isLinkedIn: true,
    isContact: false,
    url: 'https://www.linkedin.com/in/nisarg-darji-008106343?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    quote: 'See my LinkedIn,',
    name: 'Nisarg Darji',
    role: 'Full Stack Developer',
    location: 'India',
    flagType: 'in'
  },
  {
    id: 'tools',
    image: toolsCardImage,
    alt: 'Tools Card',
    className: '',
    isTools: true,
    isContact: false,
    quote: 'TOOLS I USE',
    name: 'Nisarg Darji',
    role: 'Full Stack Developer',
    location: 'India',
    flagType: 'in'
  },
  {
    id: 'experience',
    image: experienceCardImage,
    alt: 'Experience Card',
    className: '',
    isExperience: true,
    isContact: false,
    quote: '15 DAYS. REAL-WORLD EXPERIENCE.',
    name: 'Nisarg Darji',
    role: 'Full Stack Developer',
    location: 'India',
    flagType: 'in'
  },
  {
    id: 'contact',
    image: contactCardImage,
    alt: 'Contact Card',
    className: 'is-contact-card-w',
    isContact: true,
    quote: 'Connect with me.',
    phone: '8320377379',
    email: 'darjinisarg49@gmail.com',
    name: 'Nisarg Darji',
    role: 'Full Stack Developer',
    location: 'India',
    flagType: 'in'
  },
  {
    id: 'certificates',
    image: certificatesCardImage,
    alt: 'Certificates Card',
    className: '',
    isCertificates: true,
    isContact: false,
    quote: 'Continuous learning is the cornerstone of my development craft. Pursuing rigorous certifications across full-stack ecosystems, generative AI, and algorithms ensures every solution I design is modern, robust, and industry-proven.',
    name: 'Nisarg Darji',
    role: 'Full Stack Developer',
    location: 'India',
    flagType: 'in'
  },
  {
    id: 'achievements',
    image: achievementsCardImage,
    alt: 'Achievements Card',
    className: '',
    isAchievements: true,
    isContact: false,
    quote: 'Pushing limits through hackathons, innovative web creations, and impactful technical milestones has driven my growth. These achievements represent the dedication to craft, grit, and passion I bring to every product I build.',
    name: 'Nisarg Darji',
    role: 'Full Stack Developer',
    location: 'India',
    flagType: 'in'
  },
  {
    id: 'github',
    image: githubCardImage,
    alt: 'GitHub Card',
    className: '',
    isGitHub: true,
    isContact: false,
    url: 'https://github.com/Nisarg1223',
    quote: 'See my GitHub,',
    name: 'Nisarg Darji',
    role: 'Full Stack Developer',
    location: 'India',
    flagType: 'in'
  },
]

const TOOLS_DATA = [
  {
    name: 'Antigravity',
    category: 'AI Assistant',
    logo: antigravityLogo
  },
  {
    name: 'GitHub',
    category: 'Code & Collab',
    logo: githubLogo
  },
  {
    name: 'VS Code',
    category: 'IDE / Editor',
    logo: vscodeLogo
  },
  {
    name: 'Figma',
    category: 'UI/UX Design',
    logo: figmaLogo
  },
  {
    name: 'Stitch',
    category: 'UI & Workflow',
    logo: stitchLogo
  },
  {
    name: 'Postman',
    category: 'API Testing',
    logo: postmanLogo
  },
  {
    name: 'Vercel',
    category: 'Deployment',
    logo: vercelLogo
  },
  {
    name: 'MongoDB',
    category: 'Database',
    logo: mongodbLogo
  },
  {
    name: 'Spline',
    category: '3D Design',
    logo: splineLogo
  },
  {
    name: 'ChatGPT',
    category: 'AI / LLM',
    logo: chatgptLogo
  },
  {
    name: 'Gemini',
    category: 'Multimodal AI',
    logo: geminiLogo
  },
  {
    name: 'Claude',
    category: 'AI / Reasoning',
    logo: claudeLogo
  }
]

const SKILLS_DATA = [
  "HTML",
  "CSS",
  "SCSS",
  "Javascript",
  "React js",
  "Redux js",
  "Express js",
  "Node js",
  "Mongo DB",
  "GSAP",
  "Langchain",
  "GenAI",
  "Github",
  "Rest API",
  "DESIGNING",
  "DEVELOPING",
  "EXPLAINING & technical concepts"
]

const EXPERIENCE_SLIDES = [
  {
    id: 0,
    tag: '15 DAYS. REAL-WORLD EXPERIENCE.',
    title: 'Offline Internship @ Optimal Telemedia',
    paragraphs: [
      'During my 15-day offline internship at Optimal Telemedia, I got to experience how real products move from an idea to a working digital experience. I learned to understand client requirements, map UI flows, design interfaces, think through user interactions, and turn designs into functional experiences through forward engineering.',
      'From solving real business requirements to refining the smallest details of a user interface, the experience taught me how to think beyond just writing code — to build with purpose.'
    ],
    nextCtaText: 'SWIPE RIGHT → TO SEE MY EXPERIENCE'
  },
  {
    id: 1,
    tag: '01 — Optimal Cyber Security Website',
    title: 'Awwwards-Level Cybersecurity Website Redesign',
    paragraphs: [
      "Redesigned and reimagined the Optimal Cyber Security website with a modern, immersive, and premium digital experience inspired by Awwwards-level web design. Focused on visual storytelling, smooth interactions, responsive layouts, engaging animations, and clear content hierarchy to transform the brand's online presence into a more distinctive and engaging experience."
    ],
    prevCtaText: '← SWIPE LEFT TO GO BACK',
    nextCtaText: 'SWIPE RIGHT → TO SEE MORE'
  },
  {
    id: 2,
    tag: '02 — Task Management System',
    title: 'End-to-End Task Management Platform',
    paragraphs: [
      'Developed a complete end-to-end task management system designed to streamline team workflows, task assignment, and project tracking. Built features including role-based access, task assignment, deadlines, notifications, Kanban boards, dashboards, meeting/diary management, and administrative controls, creating a centralized workspace for managing day-to-day operations.'
    ],
    prevCtaText: '← SWIPE LEFT TO GO BACK',
    projectLink: {
      url: 'https://lnkd.in/p/dkkGx6uj',
      text: 'See the project'
    }
  }
]

const CERTIFICATES_DATA = [
  {
    id: 0,
    tag: '01 — Tata Consultancy Services',
    name: 'TCS iON Career Edge - Young Professional',
    organization: 'Tata Consultancy Services (TCS iON)',
    year: '2024',
    previewImage: tcsCertJpg,
    fullCertificateUrl: tcsCertJpg,
    description: 'Comprehensive industry-readiness training covering IT foundational skills, Artificial Intelligence overview, business communication, effective presentation, and professional etiquette.',
    prevCtaText: '← PREVIOUS CERTIFICATE',
    nextCtaText: 'NEXT CERTIFICATE →'
  },
  {
    id: 1,
    tag: '02 — SAL Education',
    name: 'Ideation Poster Presentation',
    organization: 'SAL Education & Technical Institute',
    year: '2025',
    previewImage: salCertPng,
    fullCertificateUrl: salCertPng,
    description: 'Certificate of Participation for demonstrating outstanding creativity, innovation, and technical presentation skills at the Ideation Poster Presentation event at SAL Education Campus.',
    prevCtaText: '← PREVIOUS CERTIFICATE',
    nextCtaText: 'NEXT CERTIFICATE →'
  },
  {
    id: 2,
    tag: '03 — Microsoft Learn',
    name: 'Microsoft - Transform Your Everyday Work with Agents',
    organization: 'Microsoft',
    year: '2026',
    previewImage: microsoftCertJpg,
    fullCertificateUrl: microsoftCertJpg,
    description: 'Official Microsoft Learn certification recognizing practical mastery in autonomous AI agents, AI-augmented development workflows, generative AI tooling, and everyday productivity transformation.',
    prevCtaText: '← PREVIOUS CERTIFICATE',
    nextCtaText: 'NEXT CERTIFICATE →'
  }
]

const ACHIEVEMENTS_DATA = [
  {
    id: 0,
    tag: '01 — Academic Achievement',
    title: '3rd Rank — Semester 4',
    subtitle: 'Top 10 Academic Performers',
    image: sem4TopperJpg,
    description: 'Ranked 3rd among the Semester 4 students, securing a place in the Top 10 academic performers.',
    link: {
      url: 'https://www.linkedin.com/posts/nisarg-darji-008106343_toppers-learning-visit-at-adani-skill-activity-7384955010008227840-O5Q5?utm_source=share&utm_medium=member_android&rcm=ACoAAFX6pIgBvJEW2I3cWaf7Z0bbtJB__3yG3MY',
      text: 'View Post on LinkedIn'
    },
    prevCtaText: '← PREVIOUS',
    nextCtaText: 'NEXT ACHIEVEMENT →'
  },
  {
    id: 1,
    tag: '02 — Adani Skill Development Visit',
    title: 'Selected for Adani Skill Development Centre Visit',
    subtitle: 'Academic Achievers Recognition',
    image: sem4TopperJpg,
    description: "Invited to visit the Adani Skill Development Centre as part of the academic achievers' visit organized for the semester toppers.",
    link: {
      url: 'https://www.linkedin.com/posts/nisarg-darji-008106343_toppers-learning-visit-at-adani-skill-activity-7384955010008227840-O5Q5?utm_source=share&utm_medium=member_android&rcm=ACoAAFX6pIgBvJEW2I3cWaf7Z0bbtJB__3yG3MY',
      text: 'View Post on LinkedIn'
    },
    prevCtaText: '← PREVIOUS',
    nextCtaText: 'NEXT ACHIEVEMENT →'
  },
  {
    id: 2,
    tag: '03 — Academic Achievement',
    title: '6th Rank — Semester 5',
    subtitle: 'Semester 5 Topper List',
    image: sem5TopperJpeg,
    description: 'Secured 6th position in the Semester 5 Topper List, continuing consistent academic performance.',
    link: {
      url: 'https://www.linkedin.com/posts/nisarg-darji-008106343_academicexcellence-top10-engineeringstudent-activity-7428011442076958720-Y4V8?utm_source=share&utm_medium=member_android&rcm=ACoAAFX6pIgBvJEW2I3cWaf7Z0bbtJB__3yG3MY',
      text: 'View Post on LinkedIn'
    },
    prevCtaText: '← PREVIOUS',
    nextCtaText: 'NEXT ACHIEVEMENT →'
  },
  {
    id: 3,
    tag: '04 — Industry Experience',
    title: '15-Day Offline Internship',
    subtitle: 'Optimal Telemedia',
    image: experienceCardImage,
    description: 'Successfully completed a 15-day offline internship at Optimal Telemedia, gaining hands-on experience in client requirements, UI/UX design, UI flows, forward engineering, and real-world project development.',
    link: {
      url: 'https://lnkd.in/p/dkkGx6uj',
      text: 'See the project'
    },
    prevCtaText: '← PREVIOUS',
    nextCtaText: 'NEXT ACHIEVEMENT →'
  }
]

const HELMETS_DATA = [
  {
    id: "doc-01",
    title: "Daily memo",
    subtitle: "Notes & Journaling",
    year: "2025",
    theme: "purple",
    docNum: "01 Doc",
    notesCount: "1270 Notes",
    description: "An intuitive daily note-taking and journaling workspace designed for rapid thought capture, markdown syncing, and distraction-free creative writing. Features instant local persistence, ambient dark mode, and fluid micro-interactions.",
    techStack: ["React 19", "GSAP", "Framer Motion", "Tailwind CSS", "Vite"],
    githubUrl: "https://github.com/Nisarg1223",
    liveUrl: "https://github.com/Nisarg1223",
    base: "https://cdn.prod.website-files.com/67d97a68478fe87e30c67abe/68305b3e6c7ab86033cf172c_In-helm-2025-Season-base.webp",
    hover: "https://cdn.prod.website-files.com/67d97a68478fe87e30c67abe/68305b411c575b2f777125f6_In-helm-2025-Season-hover.webp"
  },
  {
    id: "doc-02",
    title: "Discoball",
    subtitle: "Audio Visualizer",
    year: "2025",
    theme: "green",
    docNum: "02 Doc",
    notesCount: "1270 Notes",
    description: "Real-time interactive audio visualizer and 3D lighting experience. Features WebGL shaders reacting dynamically to acoustic frequencies with customizable bloom thresholds and spatial reverb presets.",
    techStack: ["Three.js", "WebGL", "React", "GSAP", "Web Audio API"],
    githubUrl: "https://github.com/Nisarg1223",
    liveUrl: "https://github.com/Nisarg1223",
    base: "https://cdn.prod.website-files.com/67d97a68478fe87e30c67abe/68305b2259159e5170d2b923_In-helm-2025-Discoball-base.webp",
    hover: "https://cdn.prod.website-files.com/67d97a68478fe87e30c67abe/68305b24037a1e7681195c20_In-helm-2025-Discoball-hover.webp"
  },
  {
    id: "doc-03",
    title: "Dark Glitter",
    subtitle: "Luxury E-Commerce",
    year: "2025",
    theme: "purple",
    docNum: "03 Doc",
    notesCount: "1270 Notes",
    description: "High-fashion luxury e-commerce concept with ultra-smooth parallax reveals, dynamic particle simulations, and curated typography. Tailored for modern luxury brand identity and high conversion rates.",
    techStack: ["React 19", "GSAP 3", "Lenis", "CSS Modules", "Vite"],
    githubUrl: "https://github.com/Nisarg1223",
    liveUrl: "https://github.com/Nisarg1223",
    base: "https://cdn.prod.website-files.com/67d97a68478fe87e30c67abe/68305aff4692de3e7ea12251_In-helm-2025-DarkGlitter-base.webp",
    hover: "https://cdn.prod.website-files.com/67d97a68478fe87e30c67abe/68305b03644c91f0a8de407b_In-helm-2025-DarkGlitter-hover.webp"
  },
  {
    id: "doc-04",
    title: "Season",
    subtitle: "Telemetry Dashboard",
    year: "2024",
    theme: "green",
    docNum: "04 Doc",
    notesCount: "1270 Notes",
    description: "Motorsport telemetry dashboard displaying race sector timings, tire degradation curves, and real-time pit strategy calculations with high-precision SVG gauges.",
    techStack: ["React", "D3.js", "GSAP", "Tailwind CSS", "Vite"],
    githubUrl: "https://github.com/Nisarg1223",
    liveUrl: "https://github.com/Nisarg1223",
    base: "https://cdn.prod.website-files.com/67d97a68478fe87e30c67abe/68305aeac44aa40f7bda5460_In-helm-2024-Season-base.webp",
    hover: "https://cdn.prod.website-files.com/67d97a68478fe87e30c67abe/68305af56183c37dfd14ff3f_In-helm-2024-Season-hover.webp"
  },
  {
    id: "doc-05",
    title: "PORCELAIN",
    subtitle: "Taskello App Card Design",
    year: "2024",
    theme: "purple",
    docNum: "05 Doc",
    notesCount: "1270 Notes",
    description: "An ultra-clean, ceramic-inspired design system for Taskello App. Emphasizes tactile micro-interactions, smooth bezier folder tabs, and low-friction productivity workflows crafted for modern agile teams.",
    techStack: ["React 19", "GSAP", "Framer Motion", "CSS Variables", "Vite"],
    githubUrl: "https://github.com/Nisarg1223",
    liveUrl: "https://github.com/Nisarg1223",
    base: "https://cdn.prod.website-files.com/67d97a68478fe87e30c67abe/68305acf3fccf71c6d72607b_In-helm-2024-Porcelain-base.webp",
    hover: "https://cdn.prod.website-files.com/67d97a68478fe87e30c67abe/68305ad3a594ec37bd1d32cb_In-helm-2024-Porcelain-hover.webp"
  },
  {
    id: "doc-06",
    title: "JAPAN",
    subtitle: "Minimalist Architecture",
    year: "2024",
    theme: "green",
    docNum: "06 Doc",
    notesCount: "1270 Notes",
    description: "Minimalist architecture portfolio inspired by modern Tokyo design studios. Combines bold vertical typography, delicate line work, smooth scroll triggers, and high-contrast dark surfaces.",
    techStack: ["React", "GSAP 3", "Lenis Scroll", "Tailwind CSS", "Vite"],
    githubUrl: "https://github.com/Nisarg1223",
    liveUrl: "https://github.com/Nisarg1223",
    base: "https://cdn.prod.website-files.com/67d97a68478fe87e30c67abe/68305a980c399022066600a6_In-helm-2024-Japan-base.webp",
    hover: "https://cdn.prod.website-files.com/67d97a68478fe87e30c67abe/68305a9b1716264ea006064b_In-helm-2024-Japan-hover.webp"
  },
  {
    id: "doc-07",
    title: "GIF",
    subtitle: "Motion Studio",
    year: "2024",
    theme: "purple",
    docNum: "07 Doc",
    notesCount: "1270 Notes",
    description: "Motion graphics and frame animation workspace with instant video-to-GIF conversion, canvas rasterization, color palette quantization, and frame-by-frame timeline controls.",
    techStack: ["Canvas 2D", "React", "Web Workers", "GSAP", "Vite"],
    githubUrl: "https://github.com/Nisarg1223",
    liveUrl: "https://github.com/Nisarg1223",
    base: "https://cdn.prod.website-files.com/67d97a68478fe87e30c67abe/68305a7d4e96d5f8f44f7803_In-helm-2024-GIF%20Helmet-base.webp",
    hover: "https://cdn.prod.website-files.com/67d97a68478fe87e30c67abe/68305a8e13a9b59a5e99cafe_In-helm-2024-GIF%20Helmet-hover.webp"
  },
  {
    id: "doc-08",
    title: "DARK MODE",
    subtitle: "Ergonomic Suite",
    year: "2024",
    theme: "green",
    docNum: "08 Doc",
    notesCount: "1270 Notes",
    description: "A dark theme engineered for developer ergonomics and OLED screens. Features custom #18181A backgrounds, emerald glowing accents, and optimized contrast ratios for prolonged focus sessions.",
    techStack: ["React 19", "CSS Tokens", "GSAP", "Tailwind CSS", "Vite"],
    githubUrl: "https://github.com/Nisarg1223",
    liveUrl: "https://github.com/Nisarg1223",
    base: "https://cdn.prod.website-files.com/67d97a68478fe87e30c67abe/68305a59417d51c0a58c32c6_In-helm-2024-DarkMode-base.webp",
    hover: "https://cdn.prod.website-files.com/67d97a68478fe87e30c67abe/68305a5cdaa389d0c080afc7_In-helm-2024-DarkMode-hover.webp"
  },
  {
    id: "doc-09",
    title: "RACE",
    subtitle: "Speed Engine",
    year: "2023",
    theme: "purple",
    docNum: "09 Doc",
    notesCount: "1270 Notes",
    description: "High-velocity web application demonstrating sub-millisecond DOM updates, interactive lap comparison charts, and animated telemetry vectors built on top of GSAP ScrollTrigger.",
    techStack: ["React", "GSAP", "SVG Animation", "Tailwind CSS", "Vite"],
    githubUrl: "https://github.com/Nisarg1223",
    liveUrl: "https://github.com/Nisarg1223",
    base: "https://cdn.prod.website-files.com/67d97a68478fe87e30c67abe/68305a459178b78319e05b55_In-helm-2023-Race%20100-base.webp",
    hover: "https://cdn.prod.website-files.com/67d97a68478fe87e30c67abe/68305a47417d51c0a58c28a6_In-helm-2023-Race%20100-hover.webp"
  },
  {
    id: "doc-10",
    title: "LAS VEGAS",
    subtitle: "Night UI Hub",
    year: "2023",
    theme: "green",
    docNum: "10 Doc",
    notesCount: "1270 Notes",
    description: "Cyberpunk night race interface with neon green telemetry lines, emissive shader glows, and dynamic grid layouts capturing the electric energy of the Strip Circuit.",
    techStack: ["Three.js", "React", "GSAP", "CSS Modules", "Vite"],
    githubUrl: "https://github.com/Nisarg1223",
    liveUrl: "https://github.com/Nisarg1223",
    base: "https://cdn.prod.website-files.com/67d97a68478fe87e30c67abe/68305a2e3fccf71c6d71e5a8_In-helm-2023-Las%20Vegas-base.webp",
    hover: "https://cdn.prod.website-files.com/67d97a68478fe87e30c67abe/68305a3053985f797745cdfc_In-helm-2023-Las%20Vegas-hover.webp"
  },
  {
    id: "doc-11",
    title: "CHROME",
    subtitle: "3D Specular Sandbox",
    year: "2023",
    theme: "purple",
    docNum: "11 Doc",
    notesCount: "1270 Notes",
    description: "3D interactive specular showcase simulating liquid chrome materials, realistic Fresnel reflections, dynamic HDR environment maps, and smooth orbit controls.",
    techStack: ["Three.js", "GLSL Shaders", "React", "GSAP", "Vite"],
    githubUrl: "https://github.com/Nisarg1223",
    liveUrl: "https://github.com/Nisarg1223",
    base: "https://cdn.prod.website-files.com/67d97a68478fe87e30c67abe/68305a153de4a824d397d21d_In-helm-2023-Chrome-base.webp",
    hover: "https://cdn.prod.website-files.com/67d97a68478fe87e30c67abe/68305a175a720573cbd3000f_In-helm-2023-Chrome-hover.webp"
  },
  {
    id: "doc-12",
    title: "BASKETBALL",
    subtitle: "Kinetic Physics",
    year: "2022",
    theme: "green",
    docNum: "12 Doc",
    notesCount: "1270 Notes",
    description: "Interactive physics simulation playground featuring realistic collision dynamics, spring constraints, drag-and-shoot gesture mechanics, and responsive canvas sizing.",
    techStack: ["React", "Matter.js", "GSAP", "Tailwind CSS", "Vite"],
    githubUrl: "https://github.com/Nisarg1223",
    liveUrl: "https://github.com/Nisarg1223",
    base: "https://cdn.prod.website-files.com/67d97a68478fe87e30c67abe/683052a8a475dfa06075ca17_In-helm-2022-Basketball-base.webp",
    hover: "https://cdn.prod.website-files.com/67d97a68478fe87e30c67abe/683052ab1073a33331767d2a_In-helm-2022-Basketball-hover.webp"
  },
  {
    id: "doc-13",
    title: "Season",
    subtitle: "2021 Retrospective",
    year: "2021",
    theme: "purple",
    docNum: "13 Doc",
    notesCount: "1270 Notes",
    description: "Digital archive preserving season championship milestones, podium statistics, race weekend highlights, and interactive high-resolution gallery viewports.",
    techStack: ["React", "GSAP", "Framer Motion", "Tailwind CSS", "Vite"],
    githubUrl: "https://github.com/Nisarg1223",
    liveUrl: "https://github.com/Nisarg1223",
    base: "https://cdn.prod.website-files.com/67d97a68478fe87e30c67abe/68305038652a87f86290bf3b_ln-helm-2021-base.webp",
    hover: "https://cdn.prod.website-files.com/67d97a68478fe87e30c67abe/68305b57817f019bc368a7b6_ln-helm-2021-hover.webp"
  },
  {
    id: "doc-14",
    title: "Silverstone",
    subtitle: "Heritage Archive",
    year: "2020",
    theme: "green",
    docNum: "14 Doc",
    notesCount: "1270 Notes",
    description: "Tribute experience for the British Grand Prix featuring high-speed track topography visuals, sector breakdown animations, and vintage racing color palettes.",
    techStack: ["React", "GSAP", "SVG Filters", "Tailwind CSS", "Vite"],
    githubUrl: "https://github.com/Nisarg1223",
    liveUrl: "https://github.com/Nisarg1223",
    base: "https://cdn.prod.website-files.com/67d97a68478fe87e30c67abe/68305203f28384dcf8ef81cb_In-helm-2020-Silverstone-base.webp",
    hover: "https://cdn.prod.website-files.com/67d97a68478fe87e30c67abe/68305223cddca8f1ea359a7a_In-helm-2020-Silverstone-hover.webp"
  },
  {
    id: "doc-15",
    title: "Season",
    subtitle: "Genesis Edition",
    year: "2019",
    theme: "purple",
    docNum: "15 Doc",
    notesCount: "1270 Notes",
    description: "Debut season retrospective interface featuring early design iterations, chronological timeline navigation, and interactive retrospective documentation.",
    techStack: ["React", "GSAP", "Framer Motion", "Tailwind CSS", "Vite"],
    githubUrl: "https://github.com/Nisarg1223",
    liveUrl: "https://github.com/Nisarg1223",
    base: "https://cdn.prod.website-files.com/67d97a68478fe87e30c67abe/68305139c5020a27624aa793_In-helm-2019-base.webp",
    hover: "https://cdn.prod.website-files.com/67d97a68478fe87e30c67abe/6830513c652a87f862917de3_In-helm-2019-hover.webp"
  }
];

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

// Framer Motion Variants for Staggered Reveal
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.025,
      delayChildren: 0.1
    }
  }
}

const wordVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 110,
      damping: 14
    }
  }
}

const App = () => {
  const controls = useAnimation()
  const horizontalTrackRef = useRef(null)
  const horizontalSectionRef = useRef(null)
  const heroImageRef = useRef(null)
  const nextRaceRef = useRef(null)
  const headerRef = useRef(null)
  const videoRef = useRef(null)
  const heroPinRef = useRef(null)
  const heroCardRef = useRef(null)
  const marquee1Ref = useRef(null)
  const marquee2Ref = useRef(null)
  const leftTextRef = useRef(null)
  const heroContentRef = useRef(null)
  const statementContainerRef = useRef(null)
  const ototPinRef = useRef(null)

  const [isLoading, setIsLoading] = useState(() => {
    if (typeof window !== 'undefined') {
      const isDirectRoute = window.location.pathname === '/interest' || 
                            window.location.hash === '#interest-page' || 
                            window.location.hash === '#interest'
      return isDirectRoute ? false : true
    }
    return true
  })
  const [currentPage, setCurrentPage] = useState(() => {
    if (typeof window !== 'undefined') {
      const isInterest = window.location.pathname === '/interest' || window.location.hash === '#interest-page' || window.location.hash === '#interest'
      return isInterest ? 'interest' : 'home'
    }
    return 'home'
  })
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [selectedSocialCard, setSelectedSocialCard] = useState(null)
  const [selectedFolderIndex, setSelectedFolderIndex] = useState(null)
  const [modalLightPos, setModalLightPos] = useState({ x: 50, y: 50, px: 450, py: 300 })
  const [experienceSlide, setExperienceSlide] = useState(0)
  const [certificateSlide, setCertificateSlide] = useState(0)
  const [achievementSlide, setAchievementSlide] = useState(0)
  const lenisRef = useRef(null)

  const introRefreshTimeoutRef = useRef(null)

  useEffect(() => {
    const handlePopState = () => {
      const isInterest = window.location.pathname === '/interest' || window.location.hash === '#interest-page' || window.location.hash === '#interest'
      setCurrentPage(isInterest ? 'interest' : 'home')
    }
    window.addEventListener('popstate', handlePopState)
    window.addEventListener('hashchange', handlePopState)
    return () => {
      window.removeEventListener('popstate', handlePopState)
      window.removeEventListener('hashchange', handlePopState)
    }
  }, [])

  const handleIntroComplete = () => {
    setIsLoading(false)
    if (introRefreshTimeoutRef.current) {
      clearTimeout(introRefreshTimeoutRef.current)
    }
    introRefreshTimeoutRef.current = setTimeout(() => {
      ScrollTrigger.refresh()
    }, 100)
  }

  const handleModalMouseMove = (e) => {
    const card = e.currentTarget.classList.contains('folder-modal-card')
      ? e.currentTarget
      : e.currentTarget.querySelector('.folder-modal-card')
    if (card) {
      const rect = card.getBoundingClientRect()
      const px = e.clientX - rect.left
      const py = e.clientY - rect.top
      const percentX = (px / rect.width) * 100
      const percentY = (py / rect.height) * 100
      setModalLightPos({ x: percentX, y: percentY, px, py })
    }
  }

  const handleOpenFolderModal = (idx) => {
    setSelectedFolderIndex(idx)
  }

  const handleCloseFolderModal = () => {
    setSelectedFolderIndex(null)
  }

  const handlePrevFolderProject = (e) => {
    if (e && e.stopPropagation) e.stopPropagation()
    setSelectedFolderIndex((prev) => (prev > 0 ? prev - 1 : HELMETS_DATA.length - 1))
  }

  const handleNextFolderProject = (e) => {
    if (e && e.stopPropagation) e.stopPropagation()
    setSelectedFolderIndex((prev) => (prev < HELMETS_DATA.length - 1 ? prev + 1 : 0))
  }

  const scrollToSection = (target) => {
    let elTarget = target
    if (target === '#interest') {
      const interestEl = document.querySelector('#interest')
      if (!interestEl) {
        elTarget = '#skills'
      }
    }

    if (elTarget === '#home') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.2 })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
      return
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(elTarget, { offset: -20, duration: 1.2 })
    } else {
      const el = document.querySelector(elTarget)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  const navigateTo = (target) => {
    if (target === '/interest' || target === 'interest' || target === '#interest-page') {
      if (currentPage !== 'interest') {
        window.history.pushState({}, '', '/interest')
        setCurrentPage('interest')
      }
      return
    }

    if (currentPage !== 'home') {
      window.history.pushState({}, '', '/')
      setCurrentPage('home')
      setTimeout(() => {
        scrollToSection(target)
      }, 150)
      return
    }

    scrollToSection(target)
  }

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      prevent: (node) => {
        return Boolean(
          node && node.closest && node.closest('.interest-page-container')
        )
      },
    })

    lenisRef.current = lenis

    // Connect Lenis to GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update)

    const updateLenis = (time) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(updateLenis)

    // Disable lag smoothing in GSAP to prevent scroll syncing issues
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.destroy()
      gsap.ticker.remove(updateLenis)
    }
  }, [])

  useEffect(() => {
    if (lenisRef.current) {
      if (
        isLoading ||
        isMenuOpen ||
        selectedSocialCard ||
        selectedFolderIndex !== null ||
        currentPage === 'interest'
      ) {
        lenisRef.current.stop()
      } else {
        lenisRef.current.start()
      }
    }
  }, [isLoading, isMenuOpen, selectedSocialCard, selectedFolderIndex, currentPage])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedFolderIndex !== null) {
        if (e.key === 'Escape') {
          setSelectedFolderIndex(null)
        } else if (e.key === 'ArrowRight') {
          handleNextFolderProject()
        } else if (e.key === 'ArrowLeft') {
          handlePrevFolderProject()
        }
        return
      }

      if (!selectedSocialCard) return
      if (e.key === 'Escape') {
        setSelectedSocialCard(null)
        setExperienceSlide(0)
        setCertificateSlide(0)
        setAchievementSlide(0)
      } else if (e.key === 'ArrowRight') {
        if (selectedSocialCard.id === 'experience' || selectedSocialCard.isExperience) {
          setExperienceSlide((prev) => {
            if (prev < EXPERIENCE_SLIDES.length - 1) return prev + 1
            const currentIndex = SOCIAL_CARDS.findIndex((c) => c.id === selectedSocialCard.id)
            if (currentIndex !== -1) {
              const nextIndex = (currentIndex + 1) % SOCIAL_CARDS.length
              setSelectedSocialCard(SOCIAL_CARDS[nextIndex])
            }
            return 0
          })
        } else if (selectedSocialCard.id === 'certificates' || selectedSocialCard.isCertificates) {
          setCertificateSlide((prev) => {
            if (prev < CERTIFICATES_DATA.length - 1) return prev + 1
            const currentIndex = SOCIAL_CARDS.findIndex((c) => c.id === selectedSocialCard.id)
            if (currentIndex !== -1) {
              const nextIndex = (currentIndex + 1) % SOCIAL_CARDS.length
              setSelectedSocialCard(SOCIAL_CARDS[nextIndex])
            }
            return 0
          })
        } else if (selectedSocialCard.id === 'achievements' || selectedSocialCard.isAchievements) {
          setAchievementSlide((prev) => {
            if (prev < ACHIEVEMENTS_DATA.length - 1) return prev + 1
            const currentIndex = SOCIAL_CARDS.findIndex((c) => c.id === selectedSocialCard.id)
            if (currentIndex !== -1) {
              const nextIndex = (currentIndex + 1) % SOCIAL_CARDS.length
              setSelectedSocialCard(SOCIAL_CARDS[nextIndex])
            }
            return 0
          })
        } else {
          const currentIndex = SOCIAL_CARDS.findIndex((c) => c.id === selectedSocialCard.id)
          if (currentIndex !== -1) {
            const nextIndex = (currentIndex + 1) % SOCIAL_CARDS.length
            setSelectedSocialCard(SOCIAL_CARDS[nextIndex])
            setExperienceSlide(0)
            setCertificateSlide(0)
            setAchievementSlide(0)
          }
        }
      } else if (e.key === 'ArrowLeft') {
        if (selectedSocialCard.id === 'experience' || selectedSocialCard.isExperience) {
          setExperienceSlide((prev) => {
            if (prev > 0) return prev - 1
            const currentIndex = SOCIAL_CARDS.findIndex((c) => c.id === selectedSocialCard.id)
            if (currentIndex !== -1) {
              const prevIndex = (currentIndex - 1 + SOCIAL_CARDS.length) % SOCIAL_CARDS.length
              setSelectedSocialCard(SOCIAL_CARDS[prevIndex])
            }
            return 0
          })
        } else if (selectedSocialCard.id === 'certificates' || selectedSocialCard.isCertificates) {
          setCertificateSlide((prev) => {
            if (prev > 0) return prev - 1
            const currentIndex = SOCIAL_CARDS.findIndex((c) => c.id === selectedSocialCard.id)
            if (currentIndex !== -1) {
              const prevIndex = (currentIndex - 1 + SOCIAL_CARDS.length) % SOCIAL_CARDS.length
              setSelectedSocialCard(SOCIAL_CARDS[prevIndex])
            }
            return 0
          })
        } else if (selectedSocialCard.id === 'achievements' || selectedSocialCard.isAchievements) {
          setAchievementSlide((prev) => {
            if (prev > 0) return prev - 1
            const currentIndex = SOCIAL_CARDS.findIndex((c) => c.id === selectedSocialCard.id)
            if (currentIndex !== -1) {
              const prevIndex = (currentIndex - 1 + SOCIAL_CARDS.length) % SOCIAL_CARDS.length
              setSelectedSocialCard(SOCIAL_CARDS[prevIndex])
            }
            return 0
          })
        } else {
          const currentIndex = SOCIAL_CARDS.findIndex((c) => c.id === selectedSocialCard.id)
          if (currentIndex !== -1) {
            const prevIndex = (currentIndex - 1 + SOCIAL_CARDS.length) % SOCIAL_CARDS.length
            setSelectedSocialCard(SOCIAL_CARDS[prevIndex])
            setExperienceSlide(0)
            setCertificateSlide(0)
            setAchievementSlide(0)
          }
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedSocialCard, selectedFolderIndex])

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.35; // Slow down background video significantly
    }

    // 1. Pre-build Statement Text Block Reveal Timeline
    const statementContainer = statementContainerRef.current
    let statementTimeline = null

    if (statementContainer) {
      gsap.set(statementContainer, { xPercent: -50, yPercent: -50, left: '50%', top: '50%' })
      const sBlocks = statementContainer.querySelectorAll('.reveal-line-block')
      const sTexts = statementContainer.querySelectorAll('.reveal-line-text')
      if (sBlocks.length > 0 && sTexts.length > 0) {
        statementTimeline = gsap.timeline()
        sBlocks.forEach((block, index) => {
          const text = sTexts[index]
          const startTime = index * 0.14
          statementTimeline
            .to(block, { scaleX: 1, duration: 0.32, ease: 'power2.inOut', transformOrigin: 'left' }, startTime)
            .set(text, { opacity: 1 }, startTime + 0.3)
            .to(block, { scaleX: 0, duration: 0.32, ease: 'power2.inOut', transformOrigin: 'right' }, startTime + 0.32)
        })
      }
    }





    // 2. GSAP Animations on Load (Stable & Centered)
    gsap.fromTo(heroImageRef.current,
      { opacity: 0, y: 50, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 1.6, ease: 'power4.out', delay: 0.2 }
    )

    gsap.fromTo(headerRef.current,
      { opacity: 0, y: -30 },
      { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', delay: 0.6 }
    )

    gsap.fromTo(nextRaceRef.current,
      { opacity: 0, x: -50 },
      { opacity: 1, x: 0, duration: 1.2, ease: 'power3.out', delay: 0.8 }
    )

    // 3. Hero card scaling on scroll & automatic infinite marquees
    const pinContainer = heroPinRef.current
    const heroCard = heroCardRef.current
    const m1 = marquee1Ref.current
    const m2 = marquee2Ref.current
    let heroTimeline = null
    let m1Tween = null
    let m2Tween = null

    if (pinContainer && heroCard) {
      const video = videoRef.current
      heroTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: pinContainer,
          pin: true,
          scrub: true,
          start: 'top top',
          end: '+=450%',
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (video) {
              if (self.progress > 0.1) {
                video.pause()
              } else {
                video.play().catch(() => { })
              }
            }
          }
        }
      })

      // 1. Scale down the card (responsive scale for mobile/tablet/desktop)
      const targetScale = window.innerWidth <= 767 ? 0.7 : window.innerWidth <= 991 ? 0.55 : 0.45
      const targetRadius = window.innerWidth <= 767 ? '24px' : '40px'

      heroTimeline.fromTo(heroCard,
        {
          scale: 1,
          borderRadius: '0px',
          filter: 'grayscale(0) brightness(1)'
        },
        {
          scale: targetScale,
          borderRadius: targetRadius,
          filter: 'grayscale(0.7) brightness(0.8)',
          ease: 'none'
        }, 0)

      // 2. Fade out inner text & card early
      heroTimeline.fromTo([leftTextRef.current, nextRaceRef.current],
        { opacity: 1 },
        {
          opacity: 0,
          ease: 'none'
        }, 0)

      // 3. Scroll card & marquees upwards out of the viewport
      heroTimeline.fromTo(heroContentRef.current,
        { y: '0vh' },
        { y: '-120vh', ease: 'power1.inOut' },
        0.35
      )

      // 4. Scroll statement text container upwards into the viewport early and rapidly
      if (statementContainer) {
        heroTimeline.fromTo(statementContainer,
          { y: '35vh', opacity: 0 },
          { y: '0vh', opacity: 1, duration: 0.25, ease: 'power2.out' },
          0.45
        )

        // 5. Add staggered line block reveal timeline to scrub animation
        if (statementTimeline) {
          heroTimeline.add(statementTimeline, 0.65)
        }

        // 6. Fade out statement container and move it slightly up as horizontal track starts sliding in
        heroTimeline.to(statementContainer,
          { y: '-50vh', opacity: 0, ease: 'power1.inOut', duration: 0.4 },
          1.85
        )
      }



      // 6. Horizontal scroll animation starting off-screen
      const track = horizontalTrackRef.current
      if (track) {
        const getScrollAmount = () => {
          let trackWidth = track.scrollWidth
          return -(trackWidth - window.innerWidth)
        }

        gsap.set(track, { x: window.innerWidth, y: 0 })

        heroTimeline.fromTo(track,
          { x: window.innerWidth },
          { x: getScrollAmount, ease: 'none', duration: 2.0 },
          1.9
        )

        // Transition background to off-white and text to dark green halfway through horizontal scroll
        heroTimeline.to(pinContainer, {
          backgroundColor: '#F4F4ED',
          duration: 0.6,
          ease: 'power1.inOut'
        }, 2.5)

        // Toggle light nav class halfway through horizontal scroll
        heroTimeline.call(() => {
          document.querySelector('.nav')?.classList.add('is-light-nav')
        }, null, 2.5)

        heroTimeline.call(() => {
          document.querySelector('.nav')?.classList.remove('is-light-nav')
        }, null, 2.49)

        heroTimeline.to('.horizontal-item-text', {
          color: '#0b0f02',
          duration: 0.6,
          ease: 'power1.inOut'
        }, 2.5)

        heroTimeline.to('.horizontal-track .text-eyebrow', {
          color: '#5f634f',
          duration: 0.6,
          ease: 'power1.inOut'
        }, 2.5)

        heroTimeline.to('.span-green-off-white-1', {
          color: '#0b0f02',
          duration: 0.6,
          ease: 'power1.inOut'
        }, 2.5)

        // Vertical wavy parallax movements of the cards as we scroll (shifted to align with horizontal scroll starting at 1.9)
        heroTimeline.fromTo('.card-1', { y: '35vh' }, { y: '-5vh', ease: 'power1.out', duration: 0.8 }, 2.1)
        heroTimeline.fromTo('.card-2', { y: '50vh' }, { y: '15vh', ease: 'power1.out', duration: 0.8 }, 2.3)
        heroTimeline.fromTo('.card-3', { y: '25vh' }, { y: '5vh', ease: 'power1.out', duration: 0.8 }, 2.5)
        heroTimeline.fromTo('.card-4', { y: '45vh', scale: 0.85 }, { y: '0vh', scale: 1.05, ease: 'power1.out', duration: 0.8 }, 2.7)
        heroTimeline.fromTo('.card-5', { y: '15vh' }, { y: '-10vh', ease: 'power1.out', duration: 0.8 }, 2.9)
        heroTimeline.fromTo('.card-6', { y: '40vh' }, { y: '10vh', ease: 'power1.out', duration: 0.8 }, 3.1)
      }
    }

    // Infinite automatic scrolling for marquees
    if (m1) {
      m1Tween = gsap.to(m1, {
        xPercent: -50,
        ease: 'none',
        duration: 18,
        repeat: -1
      })
    }
    if (m2) {
      gsap.set(m2, { xPercent: -50 })
      m2Tween = gsap.to(m2, {
        xPercent: 0,
        ease: 'none',
        duration: 18,
        repeat: -1
      })
    }

    // Float and drift background SVGs
    let floatTween = gsap.to('.bg-floating-svg', {
      x: 'random(-25, 25)',
      y: 'random(-25, 25)',
      rotation: 'random(-90, 90)',
      duration: 'random(6, 10)',
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      stagger: 0.1
    })

    // Topographic paths drifting animation
    let topoTween = gsap.to('.topo-path', {
      x: 'random(-45, 45)',
      y: 'random(-45, 45)',
      rotation: 'random(-8, 8)',
      scale: 'random(0.95, 1.05)',
      duration: 'random(12, 18)',
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      stagger: {
        amount: 2,
        from: 'random'
      }
    })

    // 4. Pinned On/Off Track Scroll Trigger Timeline (Merging Cutouts into Full Scene)
    let ototTimeline = null
    const ototPin = ototPinRef.current
    if (ototPin) {
      const playOtotReveal = () => {
        const ototBlocks = ototPin.querySelectorAll('.reveal-line-block')
        const ototTexts = ototPin.querySelectorAll('.reveal-line-text')
        gsap.set(ototTexts, { opacity: 1 })
        ototBlocks.forEach((block, index) => {
          gsap.timeline()
            .to(block, { scaleX: 1, duration: 0.4, ease: 'power2.inOut', transformOrigin: 'left' }, index * 0.1)
            .to(block, { scaleX: 0, duration: 0.4, ease: 'power2.inOut', transformOrigin: 'right' }, index * 0.1 + 0.4)
        })
      }

      const resetOtotReveal = () => {
        const ototBlocks = ototPin.querySelectorAll('.reveal-line-block')
        const ototTexts = ototPin.querySelectorAll('.reveal-line-text')
        gsap.set(ototBlocks, { scaleX: 0, transformOrigin: 'left' })
        gsap.set(ototTexts, { opacity: 1 })
      }

      ototTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ototPin,
          start: 'top top',
          end: '+=150%',
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
          onEnter: playOtotReveal,
          onEnterBack: playOtotReveal,
          onLeave: resetOtotReveal,
          onLeaveBack: resetOtotReveal
        }
      })

      // 1. Slide up the text layout
      ototTimeline.to('.otot-home-layout', {
        y: -100,
        ease: 'power1.inOut',
        duration: 1.0
      }, 0)

      // 2. Translate/Slide the cutout images out of the screen
      ototTimeline.to('.otot-home-img-w.is-left', {
        x: '-100%',
        ease: 'power1.inOut',
        duration: 1.0
      }, 0)

      ototTimeline.to('.otot-home-img-w.is-right', {
        x: '100%',
        ease: 'power1.inOut',
        duration: 1.0
      }, 0)

      // 3. Slide up the full garage scene image overlay from below
      ototTimeline.to('.is-otot-end', {
        y: '0%',
        ease: 'none',
        duration: 1.2
      }, 0)

      // 4. Parallax scale on the inner image
      ototTimeline.to('.image.is-otot-home-end', {
        scale: 1.0,
        ease: 'none',
        duration: 1.2
      }, 0)

      // 5. Toggle light nav class:
      // Keep it light (dark text/icons) initially, but turn it back to white (dark background style) at 0.5 progress when Section 2 covers the viewport
      ototTimeline.call(() => {
        document.querySelector('.nav')?.classList.remove('is-light-nav')
        document.querySelector('.is-otot-end')?.classList.add('is-active')
      }, null, 0.5)

      ototTimeline.call(() => {
        document.querySelector('.nav')?.classList.add('is-light-nav')
        document.querySelector('.is-otot-end')?.classList.remove('is-active')
      }, null, 0.49)
    }

    // 5. Helmets Entry ScrollTrigger (Animating inner .helmet-grid-item)
    let helmetsTween = null
    const helmetCards = document.querySelectorAll('.helmet-grid-item')
    if (helmetCards.length > 0) {
      helmetsTween = gsap.fromTo(helmetCards, {
        opacity: 0,
        y: 40
      }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.helmet-grid',
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      })
    }

    // 6. Lando Store Parallax ScrollTrigger
    let exeTweens = []
    if (document.querySelector('.is-lando-exe')) {
      const t1 = gsap.to('.exe-cta-img-w.is-1 img', {
        y: -50,
        scrollTrigger: {
          trigger: '.is-lando-exe',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1
        }
      })
      const t2 = gsap.to('.exe-cta-img-w.is-2 img', {
        y: -40,
        scrollTrigger: {
          trigger: '.is-lando-exe',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5
        }
      })
      const t3 = gsap.to('.exe-cta-img-w.is-3 img', {
        y: -40,
        scrollTrigger: {
          trigger: '.is-lando-exe',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8
        }
      })
      const t4 = gsap.to('.exe-cta-img-w.is-4 img', {
        y: -30,
        scrollTrigger: {
          trigger: '.is-lando-exe',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2
        }
      })
      const t5 = gsap.to('.exe-cta-sticker-w', {
        rotate: 15,
        y: -25,
        scrollTrigger: {
          trigger: '.is-lando-exe',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1
        }
      })
      const t6 = gsap.fromTo('.exe-top-visor', {
        clipPath: 'ellipse(100% 0% at 50% 0%)'
      }, {
        clipPath: 'ellipse(70% 100% at 50% 0%)',
        ease: 'none',
        scrollTrigger: {
          trigger: '.is-lando-exe',
          start: 'top bottom',
          end: 'top top',
          scrub: true
        }
      })
      exeTweens.push(t1, t2, t3, t4, t5, t6)
    }

    // 7. Socials cards fanning ScrollTrigger
    const getSocialCardTargets = () => {
      const w = window.innerWidth
      if (w <= 479) {
        return [
          { x: '-8.5rem', y: '2rem', rotate: -18, scale: 0.75 },
          { x: '-5.6rem', y: '1rem', rotate: -12, scale: 0.82 },
          { x: '-2.8rem', y: '0.3rem', rotate: -6, scale: 0.9 },
          { x: '0rem', y: '0rem', rotate: 0, scale: 0.96 },
          { x: '2.8rem', y: '0.3rem', rotate: 6, scale: 0.9 },
          { x: '5.6rem', y: '1rem', rotate: 12, scale: 0.82 },
          { x: '8.5rem', y: '2rem', rotate: 18, scale: 0.75 }
        ]
      } else if (w <= 767) {
        return [
          { x: '-11.5rem', y: '2.8rem', rotate: -20, scale: 0.78 },
          { x: '-7.6rem', y: '1.4rem', rotate: -13, scale: 0.84 },
          { x: '-3.8rem', y: '0.4rem', rotate: -6, scale: 0.92 },
          { x: '0rem', y: '0rem', rotate: 0, scale: 0.98 },
          { x: '3.8rem', y: '0.4rem', rotate: 6, scale: 0.92 },
          { x: '7.6rem', y: '1.4rem', rotate: 13, scale: 0.84 },
          { x: '11.5rem', y: '2.8rem', rotate: 20, scale: 0.78 }
        ]
      } else if (w <= 991) {
        return [
          { x: '-16rem', y: '3.5rem', rotate: -21, scale: 0.8 },
          { x: '-11rem', y: '1.8rem', rotate: -14, scale: 0.86 },
          { x: '-5.5rem', y: '0.6rem', rotate: -7, scale: 0.93 },
          { x: '0rem', y: '0rem', rotate: 0, scale: 1.0 },
          { x: '5.5rem', y: '0.6rem', rotate: 7, scale: 0.93 },
          { x: '11rem', y: '1.8rem', rotate: 14, scale: 0.86 },
          { x: '16rem', y: '3.5rem', rotate: 21, scale: 0.8 }
        ]
      }
      return [
        { x: '-25rem', y: '5rem', rotate: -24, scale: 0.8 },
        { x: '-17.5rem', y: '2.5rem', rotate: -16, scale: 0.87 },
        { x: '-9rem', y: '0.8rem', rotate: -8, scale: 0.94 },
        { x: '0rem', y: '0rem', rotate: 0, scale: 1.0 },
        { x: '9rem', y: '0.8rem', rotate: 8, scale: 0.94 },
        { x: '17.5rem', y: '2.5rem', rotate: 16, scale: 0.87 },
        { x: '25rem', y: '5rem', rotate: 24, scale: 0.8 }
      ]
    }

    const cardTargets = getSocialCardTargets()

    let socialsTweens = []
    const socialsCards = document.querySelectorAll('.callout-socials-card-w')
    if (socialsCards.length > 0) {
      // Set initial state
      gsap.set(socialsCards, {
        xPercent: -50,
        yPercent: -50,
        x: 0,
        y: 0,
        rotation: 0,
        scale: 0.9,
        opacity: 0
      })

      socialsCards.forEach((card, index) => {
        const target = cardTargets[index]
        if (target) {
          const tween = gsap.to(card, {
            x: target.x,
            y: target.y,
            rotation: target.rotate,
            scale: target.scale,
            opacity: 1,
            duration: 0.5,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: '.is-callout-socials',
              start: 'top 70%',
              toggleActions: 'play none none none'
            },
            delay: index * 0.015
          })
          socialsTweens.push(tween)

          // Card Hover Animation (Exact landonorris.com splitting gap behavior)
          card.addEventListener('mouseenter', () => {
            gsap.to(card, {
              x: target.x,
              y: (parseFloat(target.y) - 3.2) + 'rem',
              scale: Math.max(target.scale * 1.14, 1.05),
              rotation: target.rotate * 0.35,
              duration: 0.15,
              ease: 'power2.out',
              overwrite: 'auto'
            })
            card.style.zIndex = 50

            socialsCards.forEach((otherCard, otherIdx) => {
              const otherTarget = cardTargets[otherIdx]
              if (otherCard !== card && otherTarget) {
                const dist = Math.abs(otherIdx - index)
                const totalShift = 9.5 + (dist - 1) * 0.8
                const shiftX = otherIdx < index ? -totalShift : totalShift
                const newX = (parseFloat(otherTarget.x) + shiftX) + 'rem'
                const extraRotate = otherIdx < index ? -3 : 3

                gsap.to(otherCard, {
                  x: newX,
                  y: otherTarget.y,
                  scale: otherTarget.scale * 0.95,
                  rotation: otherTarget.rotate + extraRotate,
                  opacity: 1,
                  duration: 0.15,
                  ease: 'power2.out',
                  overwrite: 'auto'
                })
              }
            })
          })

          card.addEventListener('mouseleave', () => {
            gsap.to(card, {
              x: target.x,
              y: target.y,
              scale: target.scale,
              rotation: target.rotate,
              duration: 0.15,
              ease: 'power2.out',
              overwrite: 'auto'
            })

            const originalZIndex = [1, 2, 3, 4, 3, 2, 1][index]
            card.style.zIndex = originalZIndex

            socialsCards.forEach((otherCard, otherIdx) => {
              const otherTarget = cardTargets[otherIdx]
              if (otherCard !== card && otherTarget) {
                gsap.to(otherCard, {
                  x: otherTarget.x,
                  y: otherTarget.y,
                  scale: otherTarget.scale,
                  rotation: otherTarget.rotate,
                  opacity: 1,
                  duration: 0.15,
                  ease: 'power2.out',
                  overwrite: 'auto'
                })
              }
            })
          })
        }
      })
    }

    // 8. Socials Header Block Reveal Animation (plays every time on scroll enter)
    let socialsHeaderTimeline = null
    const socialsHeaderBlocks = document.querySelectorAll('.is-callout-socials .reveal-line-block')
    const socialsHeaderTexts = document.querySelectorAll('.is-callout-socials .reveal-line-text')
    if (socialsHeaderBlocks.length > 0 && socialsHeaderTexts.length > 0) {
      socialsHeaderTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: '.is-callout-socials',
          start: 'top 75%',
          toggleActions: 'restart none restart none'
        }
      })

      socialsHeaderBlocks.forEach((block, index) => {
        const text = socialsHeaderTexts[index]
        socialsHeaderTimeline
          .to(block, { scaleX: 1, duration: 0.45, ease: 'power2.inOut', transformOrigin: 'left' }, index * 0.15)
          .set(text, { opacity: 1 }, index * 0.15 + 0.43)
          .to(block, { scaleX: 0, transformOrigin: 'right', duration: 0.45, ease: 'power2.inOut' }, index * 0.15 + 0.45)
      })
    }

    // 9. Lando Store Header Block Reveal Animation (plays every time on scroll enter)
    let exeHeaderTimeline = null
    const exeHeaderBlocks = document.querySelectorAll('.is-lando-exe .reveal-line-block')
    const exeHeaderTexts = document.querySelectorAll('.is-lando-exe .reveal-line-text')
    if (exeHeaderBlocks.length > 0 && exeHeaderTexts.length > 0) {
      gsap.set(exeHeaderTexts, { opacity: 1 })
      exeHeaderTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: '.is-lando-exe',
          start: 'top 75%',
          toggleActions: 'restart none restart none'
        }
      })

      exeHeaderBlocks.forEach((block, index) => {
        const text = exeHeaderTexts[index]
        exeHeaderTimeline
          .to(block, { scaleX: 1, duration: 0.45, ease: 'power2.inOut', transformOrigin: 'left' }, index * 0.15)
          .set(text, { opacity: 1 }, index * 0.15 + 0.43)
          .to(block, { scaleX: 0, transformOrigin: 'right', duration: 0.45, ease: 'power2.inOut' }, index * 0.15 + 0.45)
      })
    }

    // 10. Helmets Section Header Block Reveal Animation (plays every time on scroll enter)
    let helmetsHeaderTimeline = null
    const helmetsHeaderBlocks = document.querySelectorAll('.is-helmets .reveal-line-block')
    const helmetsHeaderTexts = document.querySelectorAll('.is-helmets .reveal-line-text')
    if (helmetsHeaderBlocks.length > 0 && helmetsHeaderTexts.length > 0) {
      gsap.set(helmetsHeaderTexts, { opacity: 1 })
      helmetsHeaderTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: '.is-helmets',
          start: 'top 75%',
          toggleActions: 'restart none restart none'
        }
      })

      helmetsHeaderBlocks.forEach((block, index) => {
        const text = helmetsHeaderTexts[index]
        helmetsHeaderTimeline
          .to(block, { scaleX: 1, duration: 0.45, ease: 'power2.inOut', transformOrigin: 'left' }, index * 0.12)
          .set(text, { opacity: 1 }, index * 0.12 + 0.43)
          .to(block, { scaleX: 0, transformOrigin: 'right', duration: 0.45, ease: 'power2.inOut' }, index * 0.12 + 0.45)
      })
    }

    // 11. Global Navbar Theme Switcher for Light Background Sections
    const navLightTriggers = []
    if (document.querySelector('.is-lando-exe') && document.querySelector('.is-footer')) {
      const lightSectionTrigger = ScrollTrigger.create({
        trigger: '.is-lando-exe',
        start: 'top 5%',
        endTrigger: '.is-footer',
        end: 'top 5%',
        onEnter: () => {
          document.querySelector('.nav')?.classList.add('is-light-nav')
        },
        onLeave: () => {
          document.querySelector('.nav')?.classList.remove('is-light-nav')
        },
        onEnterBack: () => {
          document.querySelector('.nav')?.classList.add('is-light-nav')
        },
        onLeaveBack: () => {
          document.querySelector('.nav')?.classList.remove('is-light-nav')
        }
      })
      navLightTriggers.push(lightSectionTrigger)
    }

    return () => {
      if (heroTimeline) {
        heroTimeline.scrollTrigger?.kill()
        heroTimeline.kill()
      }
      if (m1Tween) m1Tween.kill()
      if (m2Tween) m2Tween.kill()
      if (floatTween) floatTween.kill()
      if (topoTween) topoTween.kill()
      if (ototTimeline) {
        ototTimeline.scrollTrigger?.kill()
        ototTimeline.kill()
      }
      if (helmetsTween) {
        helmetsTween.scrollTrigger?.kill()
        helmetsTween.kill()
      }

      if (statementTimeline) {
        statementTimeline.kill()
      }

      if (socialsHeaderTimeline) {
        socialsHeaderTimeline.scrollTrigger?.kill()
        socialsHeaderTimeline.kill()
      }
      if (exeHeaderTimeline) {
        exeHeaderTimeline.scrollTrigger?.kill()
        exeHeaderTimeline.kill()
      }
      if (helmetsHeaderTimeline) {
        helmetsHeaderTimeline.scrollTrigger?.kill()
        helmetsHeaderTimeline.kill()
      }
      socialsTweens.forEach(t => {
        t.scrollTrigger?.kill()
        t.kill()
      })
      exeTweens.forEach(t => {
        t.scrollTrigger?.kill()
        t.kill()
      })
      navLightTriggers.forEach(t => {
        t.kill()
      })
      if (introRefreshTimeoutRef.current) {
        clearTimeout(introRefreshTimeoutRef.current)
      }
    }
  }, [])

  return (
    <div className="page-w">
      {/* Intro Video Loading Screen */}
      {isLoading && (
        <IntroLoader onComplete={handleIntroComplete} />
      )}

      {/* Header / Navbar */}
      <Navbar ref={headerRef} onOpenMenu={() => setIsMenuOpen(true)} />

      {/* Full-Screen Overlay Menu */}
      <Menu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onNavigate={(target) => navigateTo(target)}
      />

      {/* Dedicated Interest Page Overlay / View */}
      {currentPage === 'interest' && (
        <Interest
          onBack={() => navigateTo('/')}
          onNavigateSection={(section) => navigateTo(section)}
        />
      )}

      {/* Main Page Content */}
      <main className="main-w">

        {/* Hero Scroll-Pin Container */}
        <section ref={heroPinRef} id="home" className="hero-pin-container">
          {/* Fixed Topographic Background Image */}
          <img src={secondpageImage} alt="topography contour lines background" className="hero-topo-bg" />

          <div className="hero-scroll-content-w" ref={heroContentRef}>
            {/* Background Marquee */}
            <div className="hero-marquee-w">
              <div className="marquee-line line-1">
                <div ref={marquee1Ref} className="marquee-track">
                  <span>CREATIVE DEV • NISARG DARJI • DESIGNER • CODING •&nbsp;</span>
                  <span>CREATIVE DEV • NISARG DARJI • DESIGNER • CODING •&nbsp;</span>
                </div>
              </div>
              <div className="marquee-line line-2">
                <div ref={marquee2Ref} className="marquee-track">
                  <span>REACT • GSAP • WEB DEVELOPMENT • FULLSTACK •&nbsp;</span>
                  <span>REACT • GSAP • WEB DEVELOPMENT • FULLSTACK •&nbsp;</span>
                </div>
              </div>
            </div>

            {/* Floating Background SVGs */}
            <svg className="bg-floating-svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" style={{ top: '15%', left: '12%' }}>
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            <svg className="bg-floating-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" style={{ top: '78%', left: '9%' }}>
              <circle cx="12" cy="12" r="8" />
            </svg>
            <svg className="bg-floating-svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{ top: '12%', left: '85%' }}>
              <polygon points="12 2 22 22 2 22" />
            </svg>
            <svg className="bg-floating-svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" style={{ top: '82%', left: '88%' }}>
              <line x1="5" y1="5" x2="19" y2="19" />
              <line x1="19" y1="5" x2="5" y2="19" />
            </svg>
            <svg className="bg-floating-svg" width="45" height="35" viewBox="0 0 88 56" fill="none" stroke="currentColor" strokeWidth="2" style={{ top: '48%', left: '86%', opacity: 0.08 }}>
              <path d="M12 4L32 44H42L22 4H12Z" />
              <path d="M45 44L65 4H75L55 44H45Z" />
            </svg>

            {/* Scaling Hero Card */}
            <div ref={heroCardRef} className="home-hero-card-w">
              {/* Hero Section */}
              <section className="s home-hero home-hero-blue-trial" style={{ width: '100vw', height: '100vh', padding: 0 }}>
                {/* Moving Background Video */}
                <video ref={videoRef} autoPlay loop muted playsInline className="hero-bg-video">
                  <source src={backgroundVideo} type="video/mp4" />
                </video>

                {/* Hero Portrait Cutout (Preserves heroImageRef GSAP load animation) */}
                <div className="home-hero-center-img-w hero-trial-portrait-w">
                  <img ref={heroImageRef} src={heroImage} alt="Nisarg Darji" style={{ transformOrigin: 'bottom center' }} />
                </div>

                {/* Top-Left JS Shield Badge & Top-Right CODER | BUILDER Pills */}
                <div ref={nextRaceRef} className="hero-trial-top-bar">
                  <div className="hero-js-shield" aria-label="JavaScript">
                    <svg viewBox="0 0 44 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4 3C4 1.34315 5.34315 0 7 0H37C38.6569 0 40 1.34315 40 3V35.5C40 37.3 38.9 38.9 37.3 39.7L23.3 46.7C22.5 47.1 21.5 47.1 20.7 46.7L6.7 39.7C5.1 38.9 4 37.3 4 35.5V3Z" fill="#FFE600" />
                      <text x="22" y="29" textAnchor="middle" fill="#020B24" fontFamily="'Big Shoulders Display', sans-serif" fontWeight="900" fontSize="22" letterSpacing="-0.5">JS</text>
                      <rect x="14" y="34" width="16" height="3.2" rx="1.6" fill="#020B24" />
                    </svg>
                  </div>

                  <div className="hero-role-pills">
                    <span className="hero-pill-coder">CODER</span>
                    <span className="hero-pill-builder">BUILDER</span>
                  </div>
                </div>

                {/* Center Yellow Dry-Brush Swirl + Giant "NISARG DARJI" Title */}
                <div className="hero-trial-center-title-w">
                  <svg className="hero-yellow-brush" viewBox="0 0 760 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path
                      d="M95 162 C 185 110, 290 22, 342 36 C 388 48, 250 148, 304 166 C 362 184, 512 24, 566 44 C 618 64, 466 158, 528 168 C 584 176, 650 105, 695 72"
                      stroke="#FFE600"
                      strokeWidth="22"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M72 174 C 170 124, 275 34, 336 44 C 378 52, 240 156, 298 172 C 358 188, 504 34, 558 52 C 610 70, 462 164, 524 174"
                      stroke="#FFF04D"
                      strokeWidth="9"
                      strokeLinecap="round"
                      strokeDasharray="18 10"
                      opacity="0.85"
                    />
                  </svg>
                  <h1 className="hero-trial-name">NISARG DARJI</h1>
                </div>

                {/* Bottom Center Tagline + Full Stack Developer & Tech Icons */}
                <div ref={leftTextRef} className="hero-trial-bottom-stack">
                  <div className="hero-trial-divider-row">
                    <span className="trial-line"></span>
                    <span className="trial-tagline">DEVELOP &bull; INNOVATE &bull; CREATE</span>
                    <span className="trial-line"></span>
                  </div>

                  <div className="hero-trial-role-row">
                    <div className="hero-js-shield-sm" aria-hidden="true">
                      <svg viewBox="0 0 32 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M2 2.5C2 1.11929 3.11929 0 4.5 0H27.5C28.8807 0 30 1.11929 30 2.5V25.5C30 26.8 29.2 28 28 28.6L17.2 34.1C16.4 34.5 15.6 34.5 14.8 34.1L4 28.6C2.8 28 2 26.8 2 25.5V2.5Z" fill="#FFE600" />
                        <text x="16" y="21" textAnchor="middle" fill="#020B24" fontFamily="'Big Shoulders Display', sans-serif" fontWeight="900" fontSize="16">JS</text>
                        <rect x="10" y="24.5" width="12" height="2.4" rx="1.2" fill="#020B24" />
                      </svg>
                    </div>

                    <span className="hero-trial-role-title">FULL STACK DEVELOPER</span>
                    <span className="hero-trial-pipe" aria-hidden="true">|</span>

                    <div className="hero-trial-tech-icons">
                      {/* React */}
                      <svg viewBox="0 0 32 32" fill="none" className="trial-tech-icon" aria-label="React">
                        <circle cx="16" cy="16" r="2.6" fill="#61DAFB" />
                        <ellipse cx="16" cy="16" rx="12" ry="4.6" stroke="#61DAFB" strokeWidth="1.6" />
                        <ellipse cx="16" cy="16" rx="12" ry="4.6" stroke="#61DAFB" strokeWidth="1.6" transform="rotate(60 16 16)" />
                        <ellipse cx="16" cy="16" rx="12" ry="4.6" stroke="#61DAFB" strokeWidth="1.6" transform="rotate(120 16 16)" />
                      </svg>

                      {/* Node.js */}
                      <svg viewBox="0 0 32 32" fill="none" className="trial-tech-icon" aria-label="Node.js">
                        <path d="M16 3L27.5 9.6V22.4L16 29L4.5 22.4V9.6L16 3Z" stroke="#8CC84B" strokeWidth="2" fill="rgba(140, 200, 75, 0.14)" />
                        <text x="16" y="20" textAnchor="middle" fill="#8CC84B" fontFamily="'Outfit', sans-serif" fontWeight="800" fontSize="9.5">JS</text>
                      </svg>

                      {/* MongoDB */}
                      <svg viewBox="0 0 32 32" fill="none" className="trial-tech-icon" aria-label="MongoDB">
                        <path d="M16 3C16 3 9 11 9 18.5C9 23.2 12.2 26.8 15.4 28V30H16.6V28C19.8 26.8 23 23.2 23 18.5C23 11 16 3 16 3Z" fill="#47A248" />
                        <path d="M16 6V27.5" stroke="#B8E986" strokeWidth="1.2" strokeLinecap="round" />
                      </svg>

                      {/* GitHub */}
                      <svg viewBox="0 0 32 32" fill="none" className="trial-tech-icon" aria-label="GitHub">
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M16 3C8.82 3 3 8.82 3 16C3 21.75 6.73 26.62 11.89 28.34C12.54 28.46 12.78 28.06 12.78 27.72C12.78 27.41 12.77 26.59 12.76 25.51C9.14 26.3 8.38 23.77 8.38 23.77C7.79 22.27 6.94 21.87 6.94 21.87C5.76 21.06 7.03 21.08 7.03 21.08C8.33 21.17 9.02 22.42 9.02 22.42C10.18 24.41 12.06 23.83 12.8 23.5C12.92 22.66 13.25 22.09 13.62 21.77C10.73 21.44 7.7 20.32 7.7 15.34C7.7 13.92 8.21 12.76 9.04 11.85C8.9 11.52 8.46 10.2 9.17 8.4C9.17 8.4 10.26 8.05 12.75 9.73C13.79 9.44 14.9 9.3 16 9.29C17.1 9.3 18.21 9.44 19.25 9.73C21.74 8.05 22.83 8.4 22.83 8.4C23.54 10.2 23.1 11.52 22.96 11.85C23.79 12.76 24.3 13.92 24.3 15.34C24.3 20.33 21.26 21.44 18.37 21.76C18.84 22.16 19.25 22.95 19.25 24.16C19.25 25.9 19.23 27.3 19.23 27.72C19.23 28.06 19.47 28.47 20.13 28.34C25.28 26.62 29 21.75 29 16C29 8.82 23.18 3 16 3Z"
                          fill="#FFFFFF"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Geometric Electric Blue Corner Accents */}
                <div className="hero-corner-accent corner-left" aria-hidden="true"></div>
                <div className="hero-corner-accent corner-right" aria-hidden="true"></div>
              </section>
            </div>
          </div>

          {/* Statement Text Container (100% landonorris.com clone) */}
          <div
            className="c statement-container"
            ref={statementContainerRef}
            id="about"
          >
            {/* Top Laurel Icon & Badge */}
            <div className="statement-icon-w">
              <svg viewBox="0 0 100 50" fill="currentColor" className="statement-laurel-svg">
                {/* Laurel wreath left */}
                <path d="M 40 45 C 30 45, 15 35, 15 25 C 15 15, 25 10, 35 15 C 33 20, 25 22, 23 28 C 21 34, 30 38, 38 40" fill="none" stroke="currentColor" strokeWidth="2" />
                {/* Laurel wreath right */}
                <path d="M 60 45 C 70 45, 85 35, 85 25 C 85 15, 75 10, 65 15 C 67 20, 75 22, 77 28 C 79 34, 70 38, 62 40" fill="none" stroke="currentColor" strokeWidth="2" />
                {/* Center text / icon */}
                <text x="50" y="31" fontSize="11" fontWeight="800" textAnchor="middle" fill="#ffffff" style={{ fontFamily: 'Outfit' }}>N</text>
              </svg>
              <div className="statement-icon-sub">DESIGNING · DEVELOPING · CREATING</div>
            </div>

            {/* Main Statement Text matching landonorris.com 100% */}
            <h2 className="statement-text uppercase-impact">
              <div className="reveal-line-wrapper">
                <span className="reveal-line-text">
                  <span className="serif-lime">REDEFINING</span> DIGITAL EXPERIENCES,
                </span>
                <div className="reveal-line-block"></div>
              </div>

              <div className="reveal-line-wrapper">
                <span className="reveal-line-text">
                  BUILDING WITH <span className="serif-lime">PURPOSE,</span>
                </span>
                <div className="reveal-line-block"></div>
              </div>

              <div className="reveal-line-wrapper">
                <span className="reveal-line-text">
                  TURNING IDEAS INTO
                </span>
                <div className="reveal-line-block"></div>
              </div>

              <div className="reveal-line-wrapper">
                <span className="reveal-line-text">
                  <span className="serif-lime">REALITY,</span> CRAFTING A
                </span>
                <div className="reveal-line-block"></div>
              </div>

              <div className="reveal-line-wrapper">
                <span className="reveal-line-text">
                  CREATIVE <span className="serif-lime">LEGACY</span> THROUGH CODE,
                </span>
                <div className="reveal-line-block"></div>
              </div>

              <div className="reveal-line-wrapper">
                <span className="reveal-line-text">
                  PUSHING THE WEB
                </span>
                <div className="reveal-line-block"></div>
              </div>

              <div className="reveal-line-wrapper">
                <span className="reveal-line-text">
                  FORWARD EVERY <span className="serif-lime">DAY.</span>
                </span>
                <div className="reveal-line-block"></div>
              </div>
            </h2>
          </div>

          <div className="horizontal-pin-sticky">
            <div ref={horizontalTrackRef} className="horizontal-track">
              {/* Card 1 */}
              <div className="horizontal-item-w card-1">
                <div className="text-eyebrow">Editorial, 2024</div>
                <div className="horizontal-item-img-w">
                  <img src={socialImage1} alt="Editorial 2024" style={{ objectPosition: 'center 20%' }} />
                </div>
              </div>

              {/* Card 2 */}
              <div className="horizontal-item-w card-2">
                <div className="text-eyebrow">Streets, 2024</div>
                <div className="horizontal-item-img-w">
                  <img src={socialImage2} alt="Streets 2024" style={{ objectPosition: 'center 25%' }} />
                </div>
              </div>

              {/* Card 3 (Quote Card) */}
              <div className="horizontal-item-w card-3" style={{ justifyContent: 'center' }}>
                <div className="horizontal-item-text">
                  It doesn’t matter <span className="span-green-off-white-1">where</span> you start, it’s <span className="span-green-off-white-1">how</span> you progress from there.
                </div>
              </div>

              {/* Card 4 */}
              <div className="horizontal-item-w card-4">
                <div className="text-eyebrow">Film Still, 2024</div>
                <div className="horizontal-item-img-w">
                  <img src={socialImage3} alt="Film Still 2024" style={{ objectPosition: 'center center' }} />
                </div>
              </div>

              {/* Card 5 */}
              <div className="horizontal-item-w card-5">
                <div className="text-eyebrow">Moments, 2024</div>
                <div className="horizontal-item-img-w">
                  <img src={socialImage4} alt="Moments 2024" style={{ objectPosition: 'center 20%' }} />
                </div>
              </div>

              {/* Card 6 */}
              <div className="horizontal-item-w card-6">
                <div className="text-eyebrow">Studio, 2024</div>
                <div className="horizontal-item-img-w">
                  <img src={myPhoto} alt="Studio 2024" style={{ objectPosition: 'center 15%' }} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* On/Off Track Section */}
        <div ref={ototPinRef} className="otot-sticky-wrapper">
          <div className="otot-sticky-item">
            <section className="s is-otot-home">
              {/* Topographic Lines Background overlaying the section */}
              <img src={secondpageImage} alt="topography contour lines background" className="hero-topo-bg" style={{ opacity: 0.1 }} />

              <div className="c">
                <div className="otot-home-layout">
                  {/* Left Column: ON TRACK */}
                  <div className="otot-home-text-col is-1">
                    <div className="otot-home-text-w">
                      <div className="on-overlay">on</div>
                      <h2 className="text-impact-reg-brier">
                        <div className="reveal-line-wrapper">
                          <span className="reveal-line-text">ON</span>
                          <div className="reveal-line-block"></div>
                        </div>
                      </h2>
                      <h2 className="text-impact-reg-mona line-increase">
                        <div className="reveal-line-wrapper">
                          <span className="reveal-line-text">TRACK</span>
                          <div className="reveal-line-block"></div>
                        </div>
                      </h2>
                    </div>
                    <p className="otot-home-p-w">
                      Most recent <strong>results</strong>, career stats and photos from trackside.
                    </p>
                    <div>
                      <a href="/on-track" className="btn-round-arrow" title="On Track">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M9 10l-5 5 5 5" />
                          <path d="M20 4v7a4 4 0 0 1-4 4H4" />
                        </svg>
                      </a>
                    </div>
                  </div>

                  {/* Right Column: OFF TRACK */}
                  <div className="otot-home-text-col is-2">
                    <div className="otot-home-text-w">
                      <h2 className="text-impact-reg-brier">
                        <div className="reveal-line-wrapper">
                          <span className="reveal-line-text">OFF</span>
                          <div className="reveal-line-block"></div>
                        </div>
                      </h2>
                      <h2 className="text-impact-reg-mona line-increase">
                        <div className="reveal-line-wrapper">
                          <span className="reveal-line-text">TRACK</span>
                          <div className="reveal-line-block"></div>
                        </div>
                      </h2>
                    </div>
                    <p className="otot-home-p-w">
                      <strong>Campaigns</strong>, shoots and other such promotional materials for fans.
                    </p>
                    <div>
                      <a href="/off-track" className="btn-round-arrow" title="Off Track">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M9 10l-5 5 5 5" />
                          <path d="M20 4v7a4 4 0 0 1-4 4H4" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="otot-home-bg">
                <div className="otot-home-img-w is-left">
                  <img src="https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/67d18655b032045a4dc78e53_ln4-hp-lando-helmet.webp" alt="Lando Helmet" />
                </div>
                <div className="otot-home-img-w is-right">
                  <img src="https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/67d18655b032045a4dc78e56_ln4-hp-lando-head.webp" alt="Nisarg Head" />
                </div>
              </div>
            </section>
          </div>

          {/* Section 2: is-otot-end */}
          <section className="is-otot-end">
            <div className="otot-home-end-img-w">
              <img src="https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/68302ff5ff89a9a4afb8c19e_ln-home-helm-large.webp" alt="Lando lifting helmet up" className="image is-otot-home-end" />
            </div>
          </section>
        </div>

        {/* Helmets Section */}
        <section className="s home-helmets" id="projects">
          <div className="c is-helmets">
            <div className="title-layout">
              <div>
                <h2 className="text-title-lg-mona">
                  <div className="reveal-line-wrapper">
                    <span className="reveal-line-text title-helmets-white">HELMETS</span>
                    <div className="reveal-line-block"></div>
                  </div>
                  <div className="reveal-line-wrapper">
                    <span className="reveal-line-text text-title-lg-brier">HALL OF FAME</span>
                    <div className="reveal-line-block"></div>
                  </div>
                </h2>
              </div>
              <div className="title-para-w">
                <div className="reveal-line-wrapper">
                  <span className="reveal-line-text">From his iconic blobs to innovative one-off</span>
                  <div className="reveal-line-block"></div>
                </div>
                <div className="reveal-line-wrapper">
                  <span className="reveal-line-text">designs, Lando has always been</span>
                  <div className="reveal-line-block"></div>
                </div>
                <div className="reveal-line-wrapper">
                  <span className="reveal-line-text">passionate about designing innovative</span>
                  <div className="reveal-line-block"></div>
                </div>
                <div className="reveal-line-wrapper">
                  <span className="reveal-line-text">and memorable helmets.</span>
                  <div className="reveal-line-block"></div>
                </div>
              </div>
            </div>

            <div className="helmet-grid">
              {HELMETS_DATA.map((helmet, idx) => (
                <div key={idx} className="helmet-grid-item-w">
                  <div
                    className="helmet-grid-item taskello-card-wrapper"
                    data-helmet-item=""
                    onClick={() => handleOpenFolderModal(idx)}
                    role="button"
                    tabIndex={0}
                    aria-label={`Open ${idx === 0 ? "Daily memo" : helmet.title} folder details`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        handleOpenFolderModal(idx)
                      }
                    }}
                  >
                    <div className="taskello-card">
                      {/* Top Header Background Image */}
                      <div className="taskello-header-bg-w">
                        <img src={idx % 2 === 0 ? card1Image : card2Image} alt={`${helmet.title} Background`} className="taskello-header-img" />

                        <div className="taskello-header-text">
                          <div>Taskello App</div>
                          <div>Card Design</div>
                        </div>
                      </div>

                      {/* Folder Tab SVG Overlay */}
                      <div className="taskello-dark-panel-w">
                        <svg viewBox="0 0 400 411" fill="none" preserveAspectRatio="none" className="taskello-dark-panel-svg">
                          <path d="M -2,411 L -2,105 C -2,85 10,75 26,75 L 145,75 C 165,75 175,82 185,95 C 195,108 205,115 225,115 L 375,115 C 390,115 405,127 405,143 L 405,411 Z" fill="#18181a" />
                        </svg>
                      </div>

                      {/* Content Overlay */}
                      <div className="taskello-content">
                        <div className="taskello-tab-header">
                          <div>
                            <h4 className="taskello-tab-title">{idx === 0 ? "Daily memo" : helmet.title}</h4>
                            <p className="taskello-tab-subtitle">{idx === 0 ? "Notes & Journaling" : `${helmet.year} Edition`}</p>
                          </div>
                          <div className="taskello-arrow-icon">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                              <line x1="7" y1="17" x2="17" y2="7"></line>
                              <polyline points="7 7 17 7 17 17"></polyline>
                            </svg>
                          </div>
                        </div>

                        <div className="taskello-bottom-bar">
                          <div className="taskello-bottom-left">
                            <span className="taskello-num">{(idx + 1).toString().padStart(2, '0')}</span>
                            <span className="taskello-doc">Doc</span>
                          </div>
                          <div className="taskello-bottom-right">
                            1270 Notes
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Notched Text Details wrapper (same as normal cards) */}
                  <div className="helmet-grid-item-text-w">
                    <h3 className="text-title-small-label text">{helmet.title}</h3>
                    <div className="helmet-grid-item-date-w">
                      <div className="text-title-small-label date">{helmet.year}</div>
                    </div>
                    <div className="helmet-grid-extender">
                      <img src="https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/67e41c00f127bc68e2462635_ln4-2-helm-mask-extender-grey-fade.png" alt="" className="helmet-grid-extender-img" />
                      <img src="https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/67e41235ad69136bdc861b67_ln4-2-helm-mask-extender-lime-fade.png" alt="" className="helmet-grid-extender-img is-overlay" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Callout Section */}
            <div className="helmets-callout-w">
              <div className="callout-icon-w">
                <svg id="Layer_1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 97 50.1" width="80" height="41" fill="var(--color--lime)">
                  <path d="M.4 27.6s3 .9 6.1 5.9c-.4-1.1-.6-2.2-.8-3.4C1.5 27.8 1.1 25.7.8 22c.2 1 3.2 2.4 3.6 4 .4 1.3.8 2.5 1.3 3.1 0-1-.1-2 0-3v-.5c-1.3-1.1-4.3-4.3-3.5-9.1.5 1.2 3 1.6 3.7 7.4.2-1.1.5-2.1.8-3.2C5.5 19.2 3.5 15 5.6 7.9c.3 1.2 2.5 5.7 2 8.3-.2.8-.2 1.7-.3 2.6 0-.2.1-.4.2-.6.3-.9.7-1.8 1.2-2.7 0-1.4-.2-2.8-.8-4.1-.3-.6-.4-1.3-.4-2s.4-1.3.8-1.8c.6-.8.8-2.8.8-2.8s2.2 3.4 0 9.8c.4-.7.9-1.5 1.4-2.1.4-1 .4-2 .2-3.1-.4-1.8-.7-4.5 2.2-7.7-.3 1.5.4 4.2-.1 6-.4 1.3-.9 2.6-1.5 3.8.5-.6 1.1-1.2 1.7-1.8.3-1 .2-2.5.8-4.9.7-2.9 2.2-3.3 2.8-4.8.5 3.3-1 6.7-2.4 8.6l.4-.3c.4-.3.8-.6 1.1-1 .4-1.8 1.2-3.5 2.4-5 .8-.9 2.7-1.4 3-2.2-.3 3.3-2.3 5.1-4 6.3.9-.5 1.9-.7 2.9-.7s2 .4 2.8 1c0 0-2.2 1.3-3.7 1.1-1.5-.2-2.1-.5-3-.2-.3.3-.7.6-1.1.9 2.2-.6 4.8 1 5.8 2-1.9.9-3.5.3-4.3-.6-.7-.7-1.8-.4-2.3-.8-.7.6-1.3 1.2-2 1.8-.7.7-1.3 1.5-1.9 2.4 1.4-1.3 3.7-2.7 6-2.2-.3.9-1.8 2.5-3.4 3.1-1.4.4-2.7.4-3.6.9-.6 1-1 2.1-1.4 3.3 2.1-3.1 6.3-3.9 7.3-3.7 0 0-2 .9-2.4 2.4-.5 1.6-2.2 2.1-3.6 2.2-.7.1-1.4.5-1.9 1-.4 1.4-.8 2.9-1 4.4 1.9-6.5 6.4-5.5 6.4-5.5-.6.3-1 .9-1.2 1.5-.4 1.1-.9 2-2.6 3.2-1.2.8-2.2 2.1-2.7 3.5 0 1.8.4 3.5.9 5.2-.3-2.2-.2-5.2 1.4-7.4-.2 1.5 1.5 4.1 1.1 5.9-.3 1.5-1.4 3.4-1.2 4.8.2.4.4.8.6 1.1 0-1 .5-2.3.5-3.3.3.9.2 3 .2 4.4.5.8 1.1 1.5 1.7 2.2-1.3-2.4-1.4-6-.4-9 1 1.5 2.1 4.4 1.8 6.4-.2 1.5 0 2.9.4 4.3l.3.3c.3.3.7.6 1 .8-1.5-2.1-1.3-5.3-1-6.7 1.8 2 3.3 6 3.2 8.1l1.2.6c1.6.7 3.4 1.1 5.1.6v.2l.1.2v.4c-1.8.5-3.8 0-5.5-.7l-1.8-.9c-1.1 1.1-3.4 1.8-4.8 1.4-1.3-.4-2.6-1.4-3.6-1.3 1.7-1.8 3.9-1.9 5.2-1.1 1.2.7 2 1 2.7.8-.8-.5-1.6-1.1-2.3-1.7l-.3-.3c-1.9.7-4 0-5.3-.8-1.5-.9-1.7-2.6-2.8-3.5 3.5-.1 5 1.4 5.6 2.3.5.7 1.2 1.3 2 1.5-1.1-1.1-2.1-2.2-2.9-3.5-.9-.2-3 0-4.1-1.5 1.5-.1 2.6 0 3.4.5-.2-.4-.4-.8-.6-1.1-1.1-.2-3.1 0-4.4-1.1-1.1-1.1-2.2-2.3-3.1-3.6 0 0 2.5.5 3.8 1.1-1.1-1-3.8-5.7-3.8-5.8ZM96.4 27.3s-3 1-6 6c.3-1.1.6-2.2.7-3.4 4.3-2.4 4.6-4.5 4.9-8.2-.2 1-3.1 2.5-3.6 4.1-.4 1.3-.8 2.5-1.2 3.2v-3.5c1.3-1.1 4.2-4.4 3.3-9.1-.4 1.2-3 1.6-3.6 7.5-.2-1.1-.5-2.1-.8-3.2 1.2-1.5 3.1-5.8.9-12.8-.3 1.2-2.4 5.7-1.9 8.3.2.8.3 1.7.3 2.6 0-.2-.1-.4-.2-.6L88 15.5c0-1.4.2-2.8.7-4.1.3-.6.4-1.3.3-2 0-.7-.4-1.3-.9-1.8-.6-.8-.9-2.8-.9-2.8s-2.1 3.5.2 9.8c-.4-.7-.9-1.4-1.5-2.1-.4-1-.5-2-.3-3.1.4-1.8.6-4.5-2.3-7.7.3 1.5-.4 4.2.2 6 .4 1.3.9 2.5 1.5 3.8-.5-.6-1.1-1.2-1.8-1.7-.3-1-.2-2.5-.8-4.9-.8-2.9-2.2-3.2-2.9-4.8-.4 3.3 1.1 6.7 2.5 8.6l-.4-.3-1.2-.9c-.4-1.8-1.3-3.5-2.5-5-.8-.9-2.8-1.3-3-2.2.3 3.3 2.4 5 4.1 6.3-.9-.5-1.9-.7-2.9-.6-1 0-2 .4-2.8 1 0 0 2.2 1.2 3.7 1 1.5-.2 2.1-.5 3-.2.3.3.7.6 1.1.9-2.2-.6-4.8 1.1-5.8 2.1 2 .9 3.5.2 4.3-.6.7-.7 1.7-.5 2.3-.9.7.6 1.4 1.1 2 1.8.7.7 1.3 1.5 1.9 2.3-1.4-1.2-3.7-2.6-6-2.1.3.9 1.8 2.5 3.5 3 1.4.4 2.7.4 3.6.8.6 1 1.1 2.1 1.5 3.2-2.2-3.1-6.4-3.7-7.4-3.6 0 0 2 .8 2.5 2.4.5 1.6 2.2 2 3.7 2.2.7 0 1.4.4 1.9 1 .5 1.4.8 2.9 1.1 4.4-2-6.4-6.5-5.4-6.5-5.4.6.3 1 .9 1.2 1.5.4 1.1.9 2 2.7 3.2 1.3.8 2.2 2 2.8 3.4 0 1.8-.3 3.5-.8 5.2.3-2.2.1-5.2-1.5-7.4.2 1.5-1.5 4.1-1 5.9.4 1.5 1.5 3.4 1.3 4.8l-.6 1.2c0-1-.5-2.3-.5-3.3-.3.9-.1 3-.2 4.4-.5.8-1 1.5-1.6 2.2 1.2-2.5 1.3-6 .2-9-1 1.5-2 4.5-1.7 6.5.2 1.5.1 2.9-.3 4.3l-.3.3c-.3.3-.7.6-1 .9 1.5-2.2 1.2-5.3.9-6.7-1.8 2-3.2 6-3 8.1-.4.2-.8.4-1.1.6-1.6.7-3.4 1.2-5.1.7v.8c1.9.5 3.8 0 5.5-.8.6-.3 1.2-.6 1.8-1 1.1 1.1 3.5 1.7 4.8 1.3 1.3-.4 2.6-1.5 3.6-1.4-1.7-1.7-4-1.8-5.2-1-1.1.7-1.9 1.1-2.7.8.8-.5 1.6-1.1 2.3-1.8l.3-.3c1.9.6 4 0 5.3-.9 1.4-.9 1.7-2.6 2.8-3.6-3.5 0-4.9 1.5-5.5 2.4-.5.7-1.2 1.3-2 1.5 1.1-1.1 2-2.3 2.9-3.5.9-.2 3-.1 4.1-1.6-1.5-.1-2.6 0-3.4.5l.6-1.2c1.1-.2 3.1 0 4.4-1.2 1.1-1.1 2.1-2.3 3-3.6 0 0-2.5.5-3.7 1.2 1.1-1 3.7-5.8 3.7-5.9ZM67.3 20.4zM67.2 20.8zM67.3 20.4zM67.3 20.4zM67.2 20.8zM68.4 33.8c.1-.7.3-1.4.4-2.3 1.1-6.1.4-11.8-2-17-2.9-6.2-9.3-12.9-18.3-13.1-9.1 0-15.6 6.4-18.7 12.6-2.6 5.1-3.4 10.8-2.4 17 .1.9.3 1.6.4 2.3 0 .5.1.9.3 1.4.1.6.3 1.2.4 1.7v.2c.1.5.3 1 .4 1.5.3 1 .5 1.5.8 1.9 0 .2.2.4.3.7l.3.9v.3c0 .3.1.5.2.8 0 1.4.7 2.2 1.5 3.3.9 1.1 1.6 1.3 2.9 1.5.9.1 1.4.2 3 .6l2 .4c2.3.8 4.6 1.3 7.9 1.3h.4c3.1 0 5.2-.4 7.5-1.1s1.9-.4 1.9-.4c1.6-.3 2.2-.4 3.1-.5 1.3-.2 2-.3 3-1.5.9-1 1.5-1.8 1.6-3.2.1-.3.2-.5.3-.8V42c0-.4.2-.7.3-.9.1-.3.2-.5.3-.7.3-.5.5-.9.8-1.9.1-.5.3-1 .4-1.5v-.2c.1-.5.3-1.1.4-1.7.2-.4.3-.9.3-1.4Zm-1-.2v.2c0 .3-.1.6-.2.9-.4 1.2-1.6 2.1-3.5 2.8.1-.3.2-.6.3-1 .4.1.9.2 1.4-.1.3-.2.4-.5.6-.8.1-.3.2-.6.3-1 .2-.7.3-1.7.6-2.8 0 .2 0 .4.2.6.1.2.3.2.5.3 0 .3-.1.7-.2 1ZM47.9 46.5c-7.3 0-13.6-1.7-16.1-4.1.1-.1.3-.3.6-.4 4.8 2.5 12.5 2.8 15.4 2.9h.7c3.3 0 10.4-.3 14.9-2.5.3.1.5.3.6.4-2.6 2.3-8.9 3.8-16.1 3.7ZM28.7 33.3v-.2c0-.3-.1-.6-.2-1 .4 0 .6-.4.7-.8.2.8.3 1.5.4 2 .2 1.4.4 2.2 1 2.6.3.2.6.3.8.3h.5c0 .3.1.7.2 1-1.9-.7-3-1.7-3.4-2.9 0-.3-.1-.6-.2-.9Zm1.8-18.5c.2-.2.4-.4.6-.5-.4.6-.9 1.3-1.2 2 .2-.5.4-.9.6-1.4Zm35.6.5c.2.5.4 1 .6 1.4-.4-.7-.8-1.4-1.2-2 .2.2.4.3.6.6ZM68 30.4h-.2c-.2 0-.5 0-.6.3.2-.9.4-1.5.5-1.9.2-.6.3-.8.5-.9 0 .9-.2 1.8-.3 2.8Zm-4.6 10.9h-.1c-.3-.1-.7-.2-1.1-.3 1.4-.4 2.6-.9 3.4-1.5-.5.7-1.3 1.3-2.3 1.8Zm-29.4.4c1.2-.2 2.5-.2 2.6-.2 3 .5 6.8.9 11.4.9h1.3c4.2 0 7.6-.3 10.4-.8 0 0 1.1.2 2.3.4-3.7 1.4-9.1 2-14 1.9-4.9 0-10.3-.7-13.9-2.2Zm-3.7-2.6c.9.6 2 1.2 3.4 1.6-.4 0-.8.1-1.1.2h-.1c-.9-.5-1.7-1.2-2.2-1.9Zm17.6 2.3c-10.6-.1-17.1-1.8-18.4-4.7 1.2.9 3 1.6 5.4 2.1 3.9.8 8.9.9 12.9.9h3.9c3.2 0 6.6-.1 9.5-.6 2.4-.4 4.2-1.1 5.4-2-1.4 2.9-8 4.4-18.6 4.2ZM33 35.3c0-.1 0-.3.4-.4.6-.1 1.1-.2 1.6-.2.6 0 1-.1 1.5-.3.4-.2.7 0 .7 0h.1v.8c0 .1-.1.3-.1.5v1c-.2.2-.2.2-1.1.2h-.3c-.7 0-1 .1-1.3.3-.2 0-.3.2-.6.2-.5 0-.7-1.3-.8-2.1Zm30.1.4Zm0 0Zm-4.1-1Zm-11 3.4v.5-.5s-.9 0-3.7-.4c.1-.1.2-.2.3-.4.4-.6 0-1.8 0-2 0-.1 0-.2-.2-.3 1 0 2.2 0 3.5.1h3.6s-.1.2-.2.3c0 .2-.5 1.4-.1 1.9.1.3.2.4.3.5-2.8.3-3.7.3-3.7.3Zm-7-2.6c.6.1 1.3.3 2.1.4h.3v.4h-.2c-.8-.1-2.3-.6-3.2-1.1.3 0 .7.1 1 .2Zm11.7 1v-.4h.3c.8 0 1.5-.2 2.1-.3.4 0 .7-.1 1-.2-.9.4-2.4.9-3.2 1h-.2Zm-16.8 1.4c.9 0 1.4 0 1.9-.6.2-.3.3-.6.3-.8 1.3.9 3.6 1.7 5.6 2.1-2.7 0-5.5-.3-8-.7h.2Zm22-1.1c0 .3 0 .6.3.8.5.6 1 .6 1.9.6h.2c-2.5.4-5.3.5-8 .5 2-.3 4.3-1.1 5.7-2Zm2.2.4c-.8 0-.9 0-1.1-.2-.1-.2 0-.4 0-.7V36c0-.2 0-.4-.1-.5s0-.1 0-.3v-.4h.7c.4.2.9.3 1.4.3.5 0 1 .1 1.7.3.3 0 .3.2.4.2v.1c-.1.8-.4 2.1-.8 2.1-.3 0-.4 0-.6-.2-.3-.2-.6-.3-1.3-.3h-.3Zm5.1-2.9v.4c-.3.3-.5.4-.5.4 0-.4-.4-1-1.6-1.3-.7-.2-1.3-.3-1.7-.3-.5 0-.8 0-1.1-.2-.6-.3-1.1-.2-1.4 0L58 33h-.2s-2.4.8-9.6.7c-7.3 0-9.5-.9-9.6-.9h-.2l-.9.2c-.3-.1-.8-.2-1.4 0-.3.1-.7.2-1.1.2-.5 0-1.1 0-1.8.3-1.1.3-1.5.9-1.6 1.3 0 0-.2 0-.5-.4 0-.3-.1-.7-.2-1.1-.1-.7-.3-1.5-.5-2.4-.1-.6-.3-1.1-.4-1.5-.4-1.6-.5-2.3-1.2-2.8-.4-.3-.2-1.3 0-2v-.2c.2-1.1.3-1.8.3-2.6 0-.7.2-1.4.2-1.4V20c0-.2-.1-.4-.2-.5.6 0 .6 0 .7.3v.4c0 .6.2 1.2.4 2.2.3 1.2.7 1.2 3.4 1.1h1c3.8-.2 6.2-.2 13.5 0 7.6 0 10.1.1 13.9.4.9 0 1.6.1 2.2.1h1.2c.3 0 .6-.2.8-.4.2-.2.2-.5.3-.7.3-1.1.4-1.9.5-2.5v-.2h.6v2.1c0 .8 0 1.5.2 2.6 0 .5.2 1 .2 1.5 0 .4-.1.6-.2.7-.5.3-.7.8-.9 1.4-.2.6-.4 1.5-.7 2.8-.4 1.3-.6 2.4-.7 3.2Zm-37-4.4c-.1-.9-.2-1.8-.2-2.8.4.3.5.7.8 2.2 0 .2.1.5.2.7 0 0 0-.1-.1-.1-.2-.1-.3-.2-.5-.2h-.2ZM52.5 6.2c-.4.7-.8 1.5-1.1 2.3-1-.2-1.9-.3-3-.3-1 0-2 0-3 .2-.3-.8-.7-1.6-1.1-2.3 1.3-.3 2.7-.5 4.1-.5 1.4 0 2.7.2 4.1.6Zm-4.3 3h.2c.9 0 1.8.1 2.6.2-.3.8-.6 1.7-.8 2.6h-3.6c-.2-.9-.5-1.7-.8-2.6.8-.1 1.6-.2 2.4-.2Zm17.5 11.4c-1.4-2-3.2-3.8-5.3-5.1.3-.3.6-.6.9-.8 1.9 1.8 3.4 3.9 4.4 5.8ZM49.9 13c-.2.7-.3 1.5-.5 2.2h-2.2c-.1-.8-.3-1.5-.4-2.2h3.1Zm-1.6 3.2h1c-.1.7-.2 1.4-.3 2.2h-1.4c0-.7-.1-1.5-.2-2.2h1Zm15.3 5.9c-1.4-1-3.1-1.9-5.3-2.5.1-.5.3-1 .5-1.5 2.1.9 3.8 2.3 5.2 4h-.4Zm-15.5-.5h-.4c0-.8 0-1.5-.1-2.3h1.2c0 .7-.1 1.5-.2 2.3H48Zm-8.6-.1c0-.5-.1-1-.2-1.4 1.2-.3 2.6-.4 4.3-.6.1.7.2 1.3.3 2.1h-4.3Zm-1 0h-3.7c1-.5 2.1-1 3.5-1.3 0 .4.1.8.2 1.2Zm6.3.1c0-.7-.2-1.4-.3-2.1h2c0 .7 0 1.5.1 2.2h-1.9Zm5.1-2.2c.7 0 1.4 0 2 .1l-.3 2.1h-1.9c0-.8.1-1.5.2-2.2Zm3 .2c1.6.2 3 .4 4.2.7 0 .5-.2.9-.2 1.4h-4.3c0-.7.2-1.4.3-2Zm5.2.9c1.3.4 2.5.9 3.5 1.4-.9 0-1.9-.1-3.1-.2h-.6c0-.4.1-.8.2-1.2Zm-.7-1.2c-1.2-.3-2.6-.5-4.3-.7.2-.7.3-1.4.5-2 1.6.2 3 .6 4.3 1.1-.2.5-.4 1-.5 1.6Zm-5.3-.8c-.7 0-1.4 0-2.1-.1 0-.7.2-1.5.3-2.1.8 0 1.6.1 2.4.2-.2.7-.4 1.3-.5 2.1Zm-5.6-.1h-2.1c-.1-.7-.3-1.4-.5-2.1.8 0 1.6-.1 2.4-.1 0 .7.2 1.4.2 2.1Zm-3.1.1c-1.6.1-3.1.3-4.3.6-.1-.6-.3-1.1-.5-1.6 1.3-.5 2.7-.8 4.3-1 .2.6.3 1.3.5 2Zm-5.3.8c-2.2.6-3.9 1.4-5.4 2.4h-.4c1.4-1.7 3.2-3 5.3-3.9.2.4.3.9.5 1.5Zm21.2-2.1c.2-.3.4-.6.5-.9 2.3 1.5 4.2 3.4 5.6 5.8v.2c-1.6-2.2-3.6-3.9-6.1-5Zm-1-.4c-1.3-.5-2.8-.9-4.4-1.1.2-.6.5-1.2.8-1.7 1.5.5 2.9 1.1 4.2 1.8-.2.3-.4.7-.6 1ZM53 15.5c-.8-.1-1.7-.2-2.6-.2.1-.8.3-1.5.5-2.2 1 .1 1.9.3 2.9.5-.3.6-.5 1.2-.8 1.9Zm-6.8-.3c-.9 0-1.7 0-2.6.2-.2-.7-.5-1.3-.7-1.9.9-.2 1.9-.4 2.9-.5.2.7.3 1.4.4 2.2Zm-3.6.3c-1.6.2-3.1.6-4.4 1-.2-.4-.4-.7-.6-1.1 1.3-.7 2.8-1.3 4.3-1.7.3.6.5 1.2.7 1.8Zm-5.3 1.4c-2.6 1.1-4.6 2.7-6.2 4.9v-.2c1.5-2.3 3.4-4.2 5.8-5.6.2.3.4.6.5.9Zm22.3-2c-1.4-.8-2.8-1.5-4.4-1.9.4-.6.8-1.2 1.2-1.7 1.5.8 2.9 1.7 4.1 2.8-.3.3-.7.6-1 .9Zm-5.4-2.2c-1-.3-2-.5-3.1-.6.2-.9.5-1.7.8-2.5 1.2.3 2.4.7 3.5 1.2-.5.6-.9 1.2-1.3 1.9Zm-8.7-.7c-1.1.1-2.1.3-3.1.5-.4-.7-.8-1.3-1.2-1.9 1.1-.5 2.3-.8 3.6-1.1.3.8.5 1.6.8 2.5Zm-4.1.8c-1.6.5-3 1.1-4.4 1.8-.3-.4-.6-.7-.9-.9 1.3-1 2.7-1.9 4.2-2.7.4.5.8 1.1 1.2 1.8Zm-5.3 2.4c-2.1 1.3-3.9 3-5.4 5 1-2 2.6-4 4.5-5.7.3.2.6.5.9.8ZM66.7 19h-.2c-.1 0-.2.1-.3.2-1-1.7-2.3-3.5-3.9-5h.2c.4-.1.9-.2 1.3-.1 1.1 1.5 2.1 3.1 3 4.9Zm-4.6-5.8c-.2 0-.5.2-.7.3-1.3-1.1-2.7-2.2-4.3-3 .5-.5 1-.9 1.6-1.3 1.5 1.1 2.9 2.4 4.2 3.9-.3 0-.5 0-.8.2ZM56.2 10c-1.2-.6-2.5-1-3.8-1.3.3-.8.7-1.5 1.1-2.2 1.5.5 3 1.2 4.4 2.1-.6.4-1.1.9-1.6 1.5Zm-2.3-4.4c.4-.6.7-1.1 1.1-1.7 1.9.8 3.6 2 5.1 3.3-.5.2-1 .5-1.5.8-1.5-1-3.1-1.8-4.8-2.3Zm-.9-.3c-1.5-.4-3-.6-4.5-.7-1.5 0-3.1.2-4.6.5-.4-.6-.7-1.2-1.1-1.8 1.8-.6 3.7-.9 5.7-.9s3.9.4 5.7 1.1L53 5.3Zm-10.1.2c-1.7.5-3.3 1.3-4.8 2.2-.5-.3-.9-.6-1.5-.8 1.5-1.3 3.2-2.4 5.2-3.2.4.6.8 1.2 1.1 1.8Zm.5.9c.4.7.7 1.5 1 2.2-1.3.3-2.6.7-3.8 1.2-.5-.6-1-1.1-1.6-1.5 1.4-.8 2.9-1.5 4.4-1.9Zm-3.8 3.9c-1.6.8-3.1 1.8-4.4 2.9-.2-.1-.4-.2-.7-.3-.3 0-.5-.1-.8-.2C35 11.2 36.5 10 38 8.9c.6.4 1.1.9 1.5 1.4Zm-5.4 3.5h.2c-1.7 1.5-3 3.2-4.1 4.9-.1-.1-.3-.2-.5-.3.9-1.8 1.9-3.4 3.1-4.9.4 0 .9 0 1.3.2Zm-2.8 27.6s-.2.1-.2.2v-.4c.1 0 .2.2.3.2Zm33.3.7-.2-.2c.1 0 .2-.2.4-.2v.4Zm.4-28.8c-.3-.1-.5-.2-.8-.3-1.4-1.7-2.9-3.3-4.6-4.5.4-.2.9-.4 1.4-.6 1.7 1.6 3 3.5 4.1 5.4ZM35.8 7.6c.5.2.9.4 1.4.7-1.7 1.2-3.3 2.7-4.7 4.4-.3 0-.6.1-.8.2 1.1-1.9 2.5-3.7 4.2-5.3Zm-2.9 38.1c.6.4 1.2.7 1.9 1-.9-.1-1.3-.3-1.9-1Zm15 3.4c-4.1 0-6.5-.7-9.5-2l-.9-.4c-2.2-.9-3.6-1.5-4.7-2.4 3.2 1.9 8.8 3.2 15.2 3.2h.7c6.1 0 11.5-1.1 14.6-2.9-1.1.9-2.5 1.5-4.8 2.3l-.9.4c-3.1 1.2-5.5 1.8-9.6 1.8Zm13-2.1c.7-.3 1.4-.6 1.9-1-.6.7-1.1.8-1.9 1Z" fill="currentColor" />
                </svg>
              </div>
              <h2 className="callout-title font-brier">
                See more helmets and highlights<br />
                from Lando on the track
              </h2>
              <a href="https://landonorris.com/on-track" target="_blank" rel="noopener noreferrer" className="btn-w is-callout">
                VIEW ON TRACK
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginLeft: '10px' }}>
                  <path d="M1 13L13 1M13 1H4M13 1V10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>
        </section>

        {/* Lando Store World Drivers' Champion Section */}
        <section className="s is-lando-exe">
          <div className="exe-top-visor"></div>

          <div className="c is-lando-exe">
            <div className="spacer is-exe" style={{ height: '8rem' }}></div>
            <div className="exe-grid">

              {/* Left Column: Text & Store Info */}
              <div className="exe-text-w">
                <div className="exe-eyebrow">
                  <svg width="16" height="17" viewBox="0 0 17 18" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginRight: '8px' }}>
                    <path d="m10.931 5.783-.759.812c-1.132 1.212-2.89 1.212-4.022 0l-.76-.812C4.313 4.637 2.568 5.29 2.275 6.928l-1.238 7.18c-.227 1.318.652 2.543 1.838 2.543h10.588c1.185 0 2.064-1.225 1.838-2.544l-1.239-7.179c-.28-1.638-2.037-2.29-3.116-1.145h-.014ZM10.839 3.048 9.84 1.849C8.894.717 7.43.717 6.484 1.85l-1 1.199" stroke="currentColor" strokeWidth="1.949" strokeMiterlimit="10" />
                  </svg>
                  <span>NISARG DARJI</span>
                </div>

                <h2 className="exe-headline">
                  <div className="reveal-line-wrapper">
                    <span className="reveal-line-text">WORLD</span>
                    <div className="reveal-line-block"></div>
                  </div>
                  <div className="reveal-line-wrapper">
                    <span className="reveal-line-text">WIDE WEB</span>
                    <div className="reveal-line-block"></div>
                  </div>
                  <div className="reveal-line-wrapper">
                    <span className="reveal-line-text span-font-brier">CRAFTER</span>
                    <div className="reveal-line-block"></div>
                  </div>
                </h2>

                <p className="exe-para">
                  Where creativity meets technology. Exploring ideas, crafting experiences, and bringing the digital world to life.
                </p>

                <a href="https://landonorris.store/" target="_blank" rel="noopener noreferrer" className="btn-w is-store">
                  RESUME
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginLeft: '10px' }}>
                    <path d="M1 8H15M15 8L8 1M15 8L8 15" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>

                {/* Floating Image 4 (#1 NORRIS Black T-shirt) */}
                <div className="exe-cta-img-w is-4">
                  <img src="https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/69458be88faa89137717632c_lando-store-gold-2.webp" alt="Lando Store Gold Shirt" className="image is-exe-scroll" />
                </div>
              </div>

              {/* Right Column: Parallax Image Composition */}
              <div className="exe-col-2">
                {/* Main Center Image: Lando Hoodie */}
                <div className="exe-cta-img-w is-1">
                  <img src="https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/69458be7e803d4123abb47dd_lando-store-gold-5.webp" alt="Lando Champion Hoodie" className="image is-exe-scroll" />
                </div>

                {/* Top Right Image: Gold Collection graphic */}
                <div className="exe-cta-img-w is-2">
                  <img src="https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/69458be8f7e939c143a9bed6_lando-store-gold-3.webp" alt="Gold Collection" className="image is-exe-scroll" />
                </div>

                {/* Bottom Center Image: White Helmet Shirt */}
                <div className="exe-cta-img-w is-3">
                  <img src="https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/69458be7e4ccfdba84b69d27_lando-store-gold-1.webp" alt="White Helmet Shirt" className="image is-exe-scroll" />
                </div>

                {/* Floating Sticker: LN1 Gold Logo */}
                <div className="exe-cta-sticker-w">
                  <img src="https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/69458c78c9825ebb795d2e81_LN1.webp" alt="LN1 Sticker" className="image is-exe-sticker" />
                </div>
              </div>

            </div>
            <div className="spacer _2rem" style={{ height: '2rem' }}></div>
          </div>
        </section>

        {/* Partners & Campaigns Section */}
        <section className="s is-home-collabs" id="skills">
          <div id="interest" style={{ position: 'relative', top: '-60px', pointerEvents: 'none' }}></div>
          {/* Diagonal "collabs" watermark in background */}
          <div className="home-collab-rive-w">
            <img src={signatureImage} alt="" className="image is-collab-placeholder" />
          </div>

          <div className="c is-home-collabs">
            <div className="collabs-grid">
              {/* Left Column: Heading */}
              <div className="collabs-title-w">
                <h2 className="collabs-title-main">SKILLS</h2>
                <h2 className="collabs-title-sub">
                  <span className="span-font-brier">&amp;expertise</span>
                </h2>
              </div>

              {/* Right Column: Paragraph */}
              <div className="collabs-para-w">
                <p className="collabs-para">
                  I combine creative thinking with modern technology to build meaningful digital experiences, blending thoughtful design, clean code, and powerful interactions across the web.
                </p>
              </div>
            </div>

            <div className="spacer _4rem" style={{ height: '4rem' }}></div>

            {/* Infinite Horizontal Marquee Scroll for Skills */}
            <div className="collabs-marquee-container">
              <div className="collabs-marquee-track">
                {/* Track has two lists side by side to loop infinitely */}
                <div className="collabs-marquee-list">
                  {SKILLS_DATA.map((skill, idx) => (
                    <div key={idx} className="skill-pill">
                      <span className="skill-dot"></span>
                      <span className="skill-text">{skill}</span>
                    </div>
                  ))}
                </div>
                <div className="collabs-marquee-list" aria-hidden="true">
                  {SKILLS_DATA.map((skill, idx) => (
                    <div key={`dup-${idx}`} className="skill-pill">
                      <span className="skill-dot"></span>
                      <span className="skill-text">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>


            <div className="spacer _6rem" style={{ height: '6rem' }}></div>
          </div>
        </section>

        {/* What's Up On Socials Section */}
        <section className="s is-callout-socials" id="contact">
          <div className="c is-callout-socials">
            <div className="callout-socials-layout">
              {/* Controller Icon */}
              <div className="callout-socials-rive-w">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: '2.75rem', height: '2.75rem', color: '#0b0f02' }}>
                  <rect x="2" y="6" width="20" height="12" rx="4" />
                  <line x1="6" y1="12" x2="10" y2="12" />
                  <line x1="8" y1="10" x2="8" y2="14" />
                  <circle cx="15" cy="10.5" r="0.5" fill="currentColor" stroke="none" />
                  <circle cx="17.5" cy="12.5" r="0.5" fill="currentColor" stroke="none" />
                  <circle cx="15" cy="14.5" r="0.5" fill="currentColor" stroke="none" />
                </svg>
              </div>

              {/* Title matching landonorris.com 100% */}
              <h2 className="callout-socials-title">
                <div className="reveal-line-wrapper">
                  <span className="reveal-line-text title-whats-up">LET’S CONNECT</span>
                  <div className="reveal-line-block"></div>
                </div>
                <div className="reveal-line-wrapper">
                  <span className="reveal-line-text title-on-socials">& GET TO KNOW ME</span>
                  <div className="reveal-line-block"></div>
                </div>
              </h2>

              {/* Cards Fan */}
              <div className="callout-socials-card-layout">
                {SOCIAL_CARDS.map((card) => (
                  <div
                    key={card.id}
                    className={`callout-socials-card-w ${card.className || ''}`}
                    onClick={() => {
                      setSelectedSocialCard(card)
                      setExperienceSlide(0)
                      setCertificateSlide(0)
                      setAchievementSlide(0)
                    }}
                  >
                    <div className="video-stream">
                      <img
                        src={card.image}
                        loading="lazy"
                        alt={card.alt}
                        className={`image is-social-card ${card.isContact ? 'is-contact-card' : ''}`}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Subtext */}
              <div className="callout-socials-intro-w">
                <div className="text-cta-short-intro font-brier">Follow Nisarg on social media</div>
              </div>

              {/* Social Links */}
              <div className="callout-socials-links-layout">
                <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="text-link-w">
                  instagram
                </a>
                <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" className="text-link-w">
                  Youtube
                </a>
                <a href="https://www.twitch.tv" target="_blank" rel="noopener noreferrer" className="text-link-w">
                  Twitch
                </a>
              </div>
            </div>
            <div className="spacer _4rem" style={{ height: '4rem' }}></div>
          </div>
        </section>

      </main>

      {/* Footer SVG Clip Path Definition */}
      <svg width="0" height="0" style={{ position: 'absolute', pointerEvents: 'none' }} aria-hidden="true">
        <defs>
          <clipPath id="footer-clip" clipPathUnits="objectBoundingBox">
            <path d="M 0,0.96
                     L 0,0.16
                     Q 0,0.12 0.02,0.12
                     L 0.33,0.12
                     C 0.40,0.12 0.44,0.01 0.5,0.01
                     C 0.56,0.01 0.60,0.12 0.67,0.12
                     L 0.98,0.12
                     Q 1,0.12 1,0.16
                     L 1,0.96
                     Q 1,1 0.98,1
                     L 0.02,1
                     Q 0,1 0,0.96
                     Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Footer Section */}
      <section className="s is-footer">
        <div className="c is-footer">
          <div className="footer-layout-w">
            <div className="footer-layout-clip">
              <div className="footer-inner-layout">

                {/* Statement overlay with signature */}
                <div className="footer-statement-w">
                  <div className="footer-statement-layout">
                    <div className="footer-rive-w">
                      <img
                        src="https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/67cecea4e9d311047dcb51e5_ln4-hw-signature2.svg"
                        alt="Lando signature"
                      />
                    </div>
                    <h2 className="text-impact-sm-mona footer">
                      <span>ALWAYS </span>
                      <span className="text-impact-sm-brier c-lime-off">BRINGING</span>
                      <br />
                      <span>THE </span>
                      <span className="text-impact-sm-brier c-lime-off">FIGHT.</span>
                    </h2>
                  </div>
                </div>

                {/* Left and Right navigation link columns */}
                <div className="footer-links-w">
                  <div className="footer-links-col">
                    <div className="text-eyebrow">pages</div>
                    <div className="footer-links-layout">
                      <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('#home'); }} className="text-link-w">Home</a>
                      <a href="https://github.com/Nisarg1223/my-live-projects" target="_blank" rel="noopener noreferrer" className="text-link-w">Live Projects</a>
                      <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('#about'); }} className="text-link-w">About</a>
                      <a href="/interest" onClick={(e) => { e.preventDefault(); navigateTo('/interest'); }} className="text-link-w">Interest</a>
                      <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('#contact'); }} className="text-link-w c-lime">Contact</a>
                    </div>
                  </div>

                  <div className="footer-links-col">
                    <div className="text-eyebrow">Follow On</div>
                    <div className="footer-links-layout">
                      <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="text-link-w">Instagram</a>
                      <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" className="text-link-w">Youtube</a>
                      <a href="https://www.twitch.tv" target="_blank" rel="noopener noreferrer" className="text-link-w">Twitch</a>
                    </div>
                  </div>
                </div>

                {/* Center Business enquiries button */}
                <div className="footer-bg-helmet-w">
                  <div className="footer-bg-helmet-layout">
                    <div className="footer-bg-bottom-btn-w">
                      <a
                        href="https://mail.google.com/mail/?view=cm&fs=1&to=darjinisarg49@gmail.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-w"
                      >
                        <span>business enquiries</span>
                        <span>↗</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Topographic pattern overlay */}
                <div className="footer-bg-pattern-w">
                  <img src="https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/67dbeba158707fa1cd5e5e45_blobs_footer_1.svg" alt="Background pattern" />
                </div>
              </div>
            </div>
          </div>

          {/* Legal bottom row */}
          <div className="footer-legal-links-w">
            <div className="footer-legal-links-col">
              <span style={{ fontWeight: 700 }}>© 2026 NISARG DARJI.</span>
              <span>All rights reserved</span>
            </div>
            <div className="footer-legal-links-col">
              <a href="/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>
              <a href="/legal/terms-conditions" target="_blank" rel="noopener noreferrer">Terms</a>
            </div>
          </div>
        </div>
        <div className="footer-bg-gradient"></div>
      </section>

      {/* Centered Social Card Modal Lightbox */}
      <AnimatePresence>
        {selectedSocialCard && (
          selectedSocialCard.isContact ? (
            /* Contact Me: Lanyard ID Badge */
            <LanyardBadge
              key="contact-lanyard-badge"
              onClose={() => setSelectedSocialCard(null)}
              photo={myPhoto}
              phone={selectedSocialCard.phone || '8320377379'}
              email={selectedSocialCard.email || 'darjinisarg49@gmail.com'}
            />
          ) : (selectedSocialCard.id === 'certificates' || selectedSocialCard.isCertificates) ? (
            /* Certificates: VIP Ticket Admit Pass Modal matching Image 2 */
            <CertificatePass
              key="certificates-ticket-pass"
              onClose={() => setSelectedSocialCard(null)}
              initialIndex={certificateSlide}
              onSlideChange={setCertificateSlide}
            />
          ) : (
            <motion.div
              className="social-card-modal-backdrop"
              data-lenis-prevent="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
              onClick={() => setSelectedSocialCard(null)}
            >
            {/* Close Button */}
            <button
              className="social-card-modal-close"
              onClick={(e) => {
                e.stopPropagation()
                setSelectedSocialCard(null)
              }}
              aria-label="Close modal"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            {/* Centered Modal Card matching Image 2 */}
            <motion.div
              key={selectedSocialCard.id}
              className="testimonial-modal-card"
              data-lenis-prevent="true"
              initial={{ scale: 0.88, opacity: 0, y: 24 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.88, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 26, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
              onWheel={(e) => e.stopPropagation()}
            >
              {/* Quote / Statement Body Text or Experience / GitHub / LinkedIn / Contact / Tools Details */}
              {selectedSocialCard.id === 'experience' || selectedSocialCard.isExperience ? (
                <div className="experience-modal-content">
                  {/* Top Bar with Tag and Arrow Navigation Controls */}
                  <div className="experience-modal-topbar">
                    <div className="experience-modal-tag-badge">
                      <span className="experience-modal-tag-dot"></span>
                      <span className="experience-modal-tag-text">
                        {EXPERIENCE_SLIDES[experienceSlide].tag}
                      </span>
                    </div>

                    <div className="experience-modal-controls">
                      <div className="experience-dots">
                        {EXPERIENCE_SLIDES.map((_, idx) => (
                          <button
                            key={idx}
                            type="button"
                            className={`experience-dot ${experienceSlide === idx ? 'is-active' : ''}`}
                            onClick={() => setExperienceSlide(idx)}
                            aria-label={`Go to slide ${idx + 1}`}
                          />
                        ))}
                      </div>

                      <span className="experience-slide-counter">
                        {experienceSlide + 1} / {EXPERIENCE_SLIDES.length}
                      </span>

                      <div className="experience-arrows">
                        <button
                          type="button"
                          className="experience-nav-btn is-prev"
                          onClick={() => setExperienceSlide((prev) => Math.max(0, prev - 1))}
                          disabled={experienceSlide === 0}
                          aria-label="Previous slide"
                        >
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="15 18 9 12 15 6" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          className="experience-nav-btn is-next"
                          onClick={() => setExperienceSlide((prev) => Math.min(EXPERIENCE_SLIDES.length - 1, prev + 1))}
                          disabled={experienceSlide === EXPERIENCE_SLIDES.length - 1}
                          aria-label="Next slide"
                        >
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="9 18 15 12 9 6" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Animated Slide Body */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={experienceSlide}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.26, ease: 'easeOut' }}
                      className="experience-slide-body"
                    >
                      <h3 className="experience-slide-title">
                        {EXPERIENCE_SLIDES[experienceSlide].title}
                      </h3>

                      <div className="experience-slide-paragraphs">
                        {EXPERIENCE_SLIDES[experienceSlide].paragraphs.map((para, pIdx) => (
                          <p key={pIdx} className="experience-slide-p">
                            {para}
                          </p>
                        ))}
                      </div>

                      <div className="experience-slide-actions">
                        {EXPERIENCE_SLIDES[experienceSlide].projectLink && (
                          <a
                            href={EXPERIENCE_SLIDES[experienceSlide].projectLink.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="experience-project-link-btn"
                          >
                            <span className="experience-project-link-icon">
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0 0-3.28 1.64 1.64 0 0 0 0 3.28m1.39 9.74v-8.37H5.07v8.37h2.78z" />
                              </svg>
                            </span>
                            <span>{EXPERIENCE_SLIDES[experienceSlide].projectLink.text}</span>
                            <span className="experience-project-link-arrow">↗</span>
                          </a>
                        )}

                        <div className="experience-slide-nav-ctas">
                          {EXPERIENCE_SLIDES[experienceSlide].prevCtaText && (
                            <button
                              type="button"
                              className="experience-slide-cta-btn is-prev-cta"
                              onClick={() => setExperienceSlide((prev) => Math.max(0, prev - 1))}
                            >
                              <span>{EXPERIENCE_SLIDES[experienceSlide].prevCtaText}</span>
                            </button>
                          )}

                          {EXPERIENCE_SLIDES[experienceSlide].nextCtaText && (
                            <button
                              type="button"
                              className="experience-slide-cta-btn is-next-cta"
                              onClick={() => setExperienceSlide((prev) => Math.min(EXPERIENCE_SLIDES.length - 1, prev + 1))}
                            >
                              <span>{EXPERIENCE_SLIDES[experienceSlide].nextCtaText}</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              ) : selectedSocialCard.id === 'github' || selectedSocialCard.isGitHub ? (
                <div className="github-modal-content">
                  <div className="github-modal-header">
                    <h3 className="github-modal-heading">See my GitHub,</h3>
                    <p className="github-modal-subheading">Explore my open-source projects, code repositories, and contributions</p>
                  </div>
                  <div className="github-modal-action-w">
                    <a
                      href="https://github.com/Nisarg1223"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="github-modal-btn"
                    >
                      <span className="github-modal-btn-icon">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                        </svg>
                      </span>
                      <span className="github-modal-btn-text">Follow me on GitHub</span>
                      <span className="github-modal-btn-arrow">↗</span>
                    </a>
                  </div>
                </div>
              ) : selectedSocialCard.id === 'linkedin' || selectedSocialCard.isLinkedIn ? (
                <div className="linkedin-modal-content">
                  <div className="linkedin-modal-header">
                    <h3 className="linkedin-modal-heading">See my LinkedIn,</h3>
                    <p className="linkedin-modal-subheading">Connect, network, and explore my professional journey</p>
                  </div>
                  <div className="linkedin-modal-action-w">
                    <a
                      href="https://www.linkedin.com/in/nisarg-darji-008106343?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="linkedin-modal-btn"
                    >
                      <span className="linkedin-modal-btn-icon">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0 0-3.28 1.64 1.64 0 0 0 0 3.28m1.39 9.74v-8.37H5.07v8.37h2.78z" />
                        </svg>
                      </span>
                      <span className="linkedin-modal-btn-text">Follow me on LinkedIn</span>
                      <span className="linkedin-modal-btn-arrow">↗</span>
                    </a>
                  </div>
                </div>
              ) : selectedSocialCard.id === 'certificates' || selectedSocialCard.isCertificates ? (
                /* 
                   ==================================================================
                   ORIGINAL CERTIFICATES MODAL (WHITE CARD) - COMMENTED OUT AS REQUESTED
                   Replaced by black background VIP Ticket Admit Pass matching Image 2
                   ==================================================================
                */
                false ? (
                  <div className="certificates-modal-content">
                    {/* Top Bar with Tag and Arrow Navigation Controls */}
                    <div className="certificates-modal-topbar">
                      <div className="certificates-modal-tag-badge">
                        <span className="certificates-modal-tag-dot"></span>
                        <span className="certificates-modal-tag-text">
                          {CERTIFICATES_DATA[certificateSlide].tag}
                        </span>
                      </div>

                      <div className="certificates-modal-controls">
                        <div className="certificates-dots">
                          {CERTIFICATES_DATA.map((_, idx) => (
                            <button
                              key={idx}
                              type="button"
                              className={`certificates-dot ${certificateSlide === idx ? 'is-active' : ''}`}
                              onClick={() => setCertificateSlide(idx)}
                              aria-label={`Go to certificate ${idx + 1}`}
                            />
                          ))}
                        </div>

                        <span className="certificates-slide-counter">
                          {certificateSlide + 1} / {CERTIFICATES_DATA.length}
                        </span>

                        <div className="certificates-arrows">
                          <button
                            type="button"
                            className="certificates-nav-btn is-prev"
                            onClick={() => setCertificateSlide((prev) => Math.max(0, prev - 1))}
                            disabled={certificateSlide === 0}
                            aria-label="Previous certificate"
                          >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="15 18 9 12 15 6" />
                            </svg>
                          </button>
                          <button
                            type="button"
                            className="certificates-nav-btn is-next"
                            onClick={() => setCertificateSlide((prev) => Math.min(CERTIFICATES_DATA.length - 1, prev + 1))}
                            disabled={certificateSlide === CERTIFICATES_DATA.length - 1}
                            aria-label="Next certificate"
                          >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="9 18 15 12 9 6" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Animated Certificate Slide Body */}
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={certificateSlide}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.26, ease: 'easeOut' }}
                        className="certificate-slide-body"
                      >
                        <h3 className="certificate-slide-title">
                          {CERTIFICATES_DATA[certificateSlide].name}
                        </h3>

                        <div className="certificate-presentation-card">
                          <div className="certificate-preview-w">
                            <a
                              href={CERTIFICATES_DATA[certificateSlide].fullCertificateUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="certificate-preview-link"
                              title="Click to view full certificate in new tab"
                            >
                              <img
                                src={CERTIFICATES_DATA[certificateSlide].previewImage}
                                alt={CERTIFICATES_DATA[certificateSlide].name}
                                className="certificate-preview-img"
                              />
                              <div className="certificate-preview-overlay">
                                <span className="certificate-preview-overlay-btn">
                                  <span>View Full</span>
                                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="7" y1="17" x2="17" y2="7"></line>
                                    <polyline points="7 7 17 7 17 17"></polyline>
                                  </svg>
                                </span>
                              </div>
                            </a>
                          </div>

                          <div className="certificate-details-col">
                            <div className="certificate-meta-row">
                              <span className="certificate-meta-icon">
                                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                  <circle cx="12" cy="8" r="7" />
                                  <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                                </svg>
                              </span>
                              <span className="certificate-org-text">
                                {CERTIFICATES_DATA[certificateSlide].organization}
                              </span>
                              <span className="certificate-meta-dot">·</span>
                              <span className="certificate-year-badge">
                                {CERTIFICATES_DATA[certificateSlide].year}
                              </span>
                            </div>

                            <p className="certificate-description-p">
                              {CERTIFICATES_DATA[certificateSlide].description}
                            </p>

                            <div className="certificate-actions-row">
                              <a
                                href={CERTIFICATES_DATA[certificateSlide].fullCertificateUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="certificate-view-full-btn"
                              >
                                <span>View Full Certificate</span>
                                <span className="certificate-view-full-arrow">↗</span>
                              </a>
                            </div>
                          </div>
                        </div>

                        <div className="certificate-bottom-nav">
                          <div className="certificate-nav-ctas">
                            {certificateSlide > 0 ? (
                              <button
                                type="button"
                                className="certificate-slide-cta-btn is-prev-cta"
                                onClick={() => setCertificateSlide((prev) => Math.max(0, prev - 1))}
                              >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                  <polyline points="15 18 9 12 15 6" />
                                </svg>
                                <span>{CERTIFICATES_DATA[certificateSlide].prevCtaText}</span>
                              </button>
                            ) : <div />}

                            {certificateSlide < CERTIFICATES_DATA.length - 1 && (
                              <button
                                type="button"
                                className="certificate-slide-cta-btn is-next-cta"
                                onClick={() => setCertificateSlide((prev) => Math.min(CERTIFICATES_DATA.length - 1, prev + 1))}
                              >
                                <span>{CERTIFICATES_DATA[certificateSlide].nextCtaText}</span>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                  <polyline points="9 18 15 12 9 6" />
                                </svg>
                              </button>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                ) : null
              ) : selectedSocialCard.id === 'tools' || selectedSocialCard.isTools ? (
                <div className="tools-modal-content">
                  <div className="tools-modal-header">
                    <h3 className="tools-modal-heading">TOOLS I USE</h3>
                    <span className="tools-modal-subheading">Tech Stack &amp; Daily Workflow</span>
                  </div>
                  <div className="tools-modal-grid">
                    {TOOLS_DATA.map((tool, idx) => (
                      <div key={idx} className="tools-modal-card-item">
                        <div className="tools-modal-card-icon-w">
                          <img src={tool.logo} alt={tool.name} className="tools-modal-logo-img" />
                        </div>
                        <div className="tools-modal-card-info">
                          <span className="tools-modal-card-name">{tool.name}</span>
                          <span className="tools-modal-card-cat">{tool.category}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : selectedSocialCard.isContact ? (
                /* 
                   ==================================================================
                   ORIGINAL CONTACT MODAL CODE (COMMENTED OUT AS REQUESTED FOR EXPERIMENT)
                   ==================================================================
                */
                false ? (
                  <div className="contact-modal-content">
                    <h3 className="contact-modal-heading">Connect with me.</h3>
                    <div className="contact-modal-info-list">
                      <div className="contact-modal-info-row">
                        <span className="contact-modal-info-label">Phone no:</span>
                        <a href="tel:8320377379" className="contact-modal-info-link">
                          <span className="contact-modal-icon">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                            </svg>
                          </span>
                          <span>8320377379</span>
                          <span className="contact-modal-arrow">↗</span>
                        </a>
                      </div>

                      <div className="contact-modal-info-row">
                        <span className="contact-modal-info-label">Email:</span>
                        <a href="mailto:darjinisarg49@gmail.com" className="contact-modal-info-link">
                          <span className="contact-modal-icon">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                              <rect x="2" y="4" width="20" height="16" rx="2" />
                              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                            </svg>
                          </span>
                          <span>darjinisarg49@gmail.com</span>
                          <span className="contact-modal-arrow">↗</span>
                        </a>
                      </div>
                    </div>
                  </div>
                ) : null
              ) : selectedSocialCard.id === 'achievements' || selectedSocialCard.isAchievements ? (
                <div className="achievements-modal-content">
                  {/* Top Bar with Tag and Arrow Navigation Controls */}
                  <div className="achievements-modal-topbar">
                    <div className="achievements-modal-tag-badge">
                      <span className="achievements-modal-tag-dot"></span>
                      <span className="achievements-modal-tag-text">
                        {ACHIEVEMENTS_DATA[achievementSlide].tag}
                      </span>
                    </div>

                    <div className="achievements-modal-controls">
                      <div className="achievements-dots">
                        {ACHIEVEMENTS_DATA.map((_, idx) => (
                          <button
                            key={idx}
                            type="button"
                            className={`achievements-dot ${achievementSlide === idx ? 'is-active' : ''}`}
                            onClick={() => setAchievementSlide(idx)}
                            aria-label={`Go to achievement ${idx + 1}`}
                          />
                        ))}
                      </div>

                      <span className="achievements-slide-counter">
                        {achievementSlide + 1} / {ACHIEVEMENTS_DATA.length}
                      </span>

                      <div className="achievements-arrows">
                        <button
                          type="button"
                          className="achievements-nav-btn is-prev"
                          onClick={() => setAchievementSlide((prev) => Math.max(0, prev - 1))}
                          disabled={achievementSlide === 0}
                          aria-label="Previous achievement"
                        >
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="15 18 9 12 15 6" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          className="achievements-nav-btn is-next"
                          onClick={() => setAchievementSlide((prev) => Math.min(ACHIEVEMENTS_DATA.length - 1, prev + 1))}
                          disabled={achievementSlide === ACHIEVEMENTS_DATA.length - 1}
                          aria-label="Next achievement"
                        >
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="9 18 15 12 9 6" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Animated Achievement Slide Body */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={achievementSlide}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.26, ease: 'easeOut' }}
                      className="achievement-slide-body"
                    >
                      {/* Title */}
                      <h3 className="achievement-slide-title">
                        {ACHIEVEMENTS_DATA[achievementSlide].title}
                      </h3>

                      {/* Presentation Card */}
                      <div className="achievement-presentation-card">
                        {/* Preview Image if available */}
                        {ACHIEVEMENTS_DATA[achievementSlide].image && (
                          <div className="achievement-preview-w">
                            <a
                              href={ACHIEVEMENTS_DATA[achievementSlide].link?.url || ACHIEVEMENTS_DATA[achievementSlide].image}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="achievement-preview-link"
                              title="Click to view details"
                            >
                              <img
                                src={ACHIEVEMENTS_DATA[achievementSlide].image}
                                alt={ACHIEVEMENTS_DATA[achievementSlide].title}
                                className="achievement-preview-img"
                              />
                              <div className="achievement-preview-overlay">
                                <span className="achievement-preview-overlay-btn">
                                  <span>View Post</span>
                                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="7" y1="17" x2="17" y2="7"></line>
                                    <polyline points="7 7 17 7 17 17"></polyline>
                                  </svg>
                                </span>
                              </div>
                            </a>
                          </div>
                        )}

                        {/* Details Column */}
                        <div className="achievement-details-col">
                          {ACHIEVEMENTS_DATA[achievementSlide].subtitle && (
                            <div className="achievement-meta-row">
                              <span className="achievement-meta-icon">
                                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                  <circle cx="12" cy="8" r="7" />
                                  <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                                </svg>
                              </span>
                              <span className="achievement-subtitle-text">
                                {ACHIEVEMENTS_DATA[achievementSlide].subtitle}
                              </span>
                            </div>
                          )}

                          <p className="achievement-description-p">
                            {ACHIEVEMENTS_DATA[achievementSlide].description}
                          </p>

                          {ACHIEVEMENTS_DATA[achievementSlide].link && (
                            <div className="achievement-actions-row">
                              <a
                                href={ACHIEVEMENTS_DATA[achievementSlide].link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="achievement-view-link-btn"
                              >
                                <span className="achievement-link-icon">
                                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0 0-3.28 1.64 1.64 0 0 0 0 3.28m1.39 9.74v-8.37H5.07v8.37h2.78z" />
                                  </svg>
                                </span>
                                <span>{ACHIEVEMENTS_DATA[achievementSlide].link.text}</span>
                                <span className="achievement-view-arrow">↗</span>
                              </a>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Bottom Navigation CTAs */}
                      <div className="achievement-bottom-nav">
                        <div className="achievement-nav-ctas">
                          {achievementSlide > 0 ? (
                            <button
                              type="button"
                              className="achievement-slide-cta-btn is-prev-cta"
                              onClick={() => setAchievementSlide((prev) => Math.max(0, prev - 1))}
                            >
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="15 18 9 12 15 6" />
                              </svg>
                              <span>{ACHIEVEMENTS_DATA[achievementSlide].prevCtaText}</span>
                            </button>
                          ) : <div />}

                          {achievementSlide < ACHIEVEMENTS_DATA.length - 1 && (
                            <button
                              type="button"
                              className="achievement-slide-cta-btn is-next-cta"
                              onClick={() => setAchievementSlide((prev) => Math.min(ACHIEVEMENTS_DATA.length - 1, prev + 1))}
                            >
                              <span>{ACHIEVEMENTS_DATA[achievementSlide].nextCtaText}</span>
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="9 18 15 12 9 6" />
                              </svg>
                            </button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              ) : (
                <div className="testimonial-card-text">
                  {selectedSocialCard.quote}
                </div>
              )}

              {/* Horizontal Divider Line */}
              <div className="testimonial-card-divider"></div>

              {/* Footer Author & Country Flag Row */}
              <div className="testimonial-card-footer">
                <div className="testimonial-card-author-w">
                  <div className="testimonial-card-avatar-w">
                    <img
                      src={myPhoto}
                      alt={selectedSocialCard.name}
                      className="testimonial-card-avatar"
                    />
                  </div>
                  <div className="testimonial-card-info">
                    <div className="testimonial-card-name">{selectedSocialCard.name}</div>
                    <div className="testimonial-card-role">{selectedSocialCard.role}</div>
                    <div className="testimonial-card-location">{selectedSocialCard.location}</div>
                  </div>
                </div>

                {/* Country Flag Badge (Image 2 style) */}
                <div className="testimonial-card-flag-w">
                  <svg viewBox="0 0 72 48" className="flag-svg" width="60" height="40">
                    {/* Indian Flag SVG */}
                    <rect width="72" height="16" fill="#FF9933" />
                    <rect y="16" width="72" height="16" fill="#FFFFFF" />
                    <rect y="32" width="72" height="16" fill="#128807" />
                    <circle cx="36" cy="24" r="5.8" fill="none" stroke="#000080" strokeWidth="0.9" />
                    <circle cx="36" cy="24" r="1.2" fill="#000080" />
                    {Array.from({ length: 24 }).map((_, i) => (
                      <line
                        key={i}
                        x1="36"
                        y1="24"
                        x2={36 + 5.8 * Math.cos((i * 15 * Math.PI) / 180)}
                        y2={24 + 5.8 * Math.sin((i * 15 * Math.PI) / 180)}
                        stroke="#000080"
                        strokeWidth="0.5"
                      />
                    ))}
                  </svg>
                </div>
              </div>
            </motion.div>
          </motion.div>
          )
        )}
      </AnimatePresence>
      {/* Centered Folder Modal Lightbox (Image 2 Replica with #18181A & Purple/Green UI) */}
      <AnimatePresence>
        {selectedFolderIndex !== null && HELMETS_DATA[selectedFolderIndex] && (
          <motion.div
            className="folder-modal-backdrop"
            data-lenis-prevent="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            onClick={handleCloseFolderModal}
          >
            {/* Folder-Shaped Centered Popup Box */}
            <motion.div
              key={selectedFolderIndex}
              className={`folder-modal-card is-theme-${HELMETS_DATA[selectedFolderIndex].theme}`}
              data-lenis-prevent="true"
              initial={{ scale: 0.88, opacity: 0, y: 24 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.88, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 26, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
              onWheel={(e) => e.stopPropagation()}
            >
              {/* Background SVG defining the exact Folder Tab Silhouette (Image 2) */}
              <div className="folder-modal-svg-bg">
                <svg viewBox="0 0 940 600" fill="none" preserveAspectRatio="none" className="folder-modal-svg">
                  <path
                    d="M 28,0 L 330,0 C 365,0 385,14 405,36 C 425,58 445,68 480,68 L 912,68 C 927,68 940,81 940,96 L 940,572 C 940,587 927,600 912,600 L 28,600 C 13,600 0,587 0,572 L 0,28 C 0,13 13,0 28,0 Z"
                    fill="#18181A"
                    className="folder-modal-svg-path"
                  />
                </svg>
              </div>

              {/* Top Folder Tab Header Controls */}
              <div className="folder-modal-top-tab-bar">
                <div className="folder-modal-tab-left"></div>
                <div className="folder-modal-tab-right">
                  {/* Close (X) button */}
                  <button
                    type="button"
                    className="folder-modal-close-btn"
                    onClick={handleCloseFolderModal}
                    aria-label="Close modal"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Main Content Grid: Image 2 Layout */}
              <div className="folder-modal-content-grid">
                {/* Left Side: Clean Preview Image Frame */}
                <div className="folder-modal-preview-col">
                  <div className="folder-modal-preview-card">
                    <img
                      src={animeHeadphonesImage}
                      alt={HELMETS_DATA[selectedFolderIndex].title}
                      className="folder-modal-preview-img"
                    />
                  </div>
                </div>

                {/* Right Side: Title, Description, Tech Stack, GitHub & See Live */}
                <div className="folder-modal-details-col">
                  {/* Meta Tags Row */}
                  <div className="folder-modal-meta-row">
                    <span className="folder-modal-theme-badge">
                      <span className="folder-badge-dot"></span>
                      {HELMETS_DATA[selectedFolderIndex].subtitle}
                    </span>
                  </div>

                  {/* Project Title */}
                  <h2 className="folder-modal-title">
                    {HELMETS_DATA[selectedFolderIndex].title}
                  </h2>

                  {/* Project Description Section (Image 2 style) */}
                  <div className="folder-modal-desc-section">
                    <h4 className="folder-modal-section-heading">Project description</h4>
                    <p className="folder-modal-desc-text">
                      {HELMETS_DATA[selectedFolderIndex].description}
                    </p>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="folder-modal-tech-stack">
                    {HELMETS_DATA[selectedFolderIndex].techStack.map((tech, tIdx) => (
                      <span key={tIdx} className="folder-modal-tech-pill">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions Row: GitHub Link & See Live (Image 2 style) */}
                  <div className="folder-modal-actions-row">
                    {/* github link */}
                    <a
                      href={HELMETS_DATA[selectedFolderIndex].githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="folder-modal-github-btn"
                    >
                      <span className="folder-modal-btn-icon">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                        </svg>
                      </span>
                      <span className="folder-modal-btn-label">github link</span>
                      <span className="folder-modal-btn-arrow">↗</span>
                    </a>

                    {/* see live */}
                    <a
                      href={HELMETS_DATA[selectedFolderIndex].liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="folder-modal-live-btn"
                    >
                      <span className="folder-modal-live-dot"></span>
                      <span>see live</span>
                      <span className="folder-modal-btn-arrow">↗</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App