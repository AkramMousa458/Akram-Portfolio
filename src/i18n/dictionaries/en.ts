const en = {
  meta: {
    title: "Akram Mousa | Flutter Developer",
    description:
      "Flutter Developer based in Cairo, Egypt. Building scalable cross-platform mobile apps with clean architecture — Home Healers, Moqata3a, and more.",
  },
  nav: {
    about: "About",
    techStack: "Tech Stack",
    projects: "Projects",
    experience: "Experience",
    contact: "Contact",
    resume: "Resume",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  hero: {
    title: "Flutter Developer",
    openToWork: "Open to opportunities",
    hello: "Hello! I'm",
    subtitle: "Flutter Developer building products that make a difference.",
    description:
      "Flutter developer with 2+ years of experience building scalable cross-platform apps — clean architecture, smooth UX, and products that ship.",
    location: "Cairo, Egypt",
    experience: "2+ years experience",
    downloadCv: "Download CV",
    viewProjects: "View Projects",
  },
  highlights: {
    eyebrow: "Journey",
    title: "Highlights that tell the story",
    description: "A few numbers from real products shipped — not vanity metrics.",
    standout: "Standout Achievement",
    items: [
      { id: "years", value: 2, suffix: "+", label: "Years of Flutter Development" },
      { id: "apps", value: 5, suffix: "+", label: "Flutter Applications Delivered" },
      {
        id: "downloads",
        value: 50,
        suffix: "K+",
        label: "Downloads for Moqata3a in Under 3 Months",
        featured: true,
      },
      {
        id: "screens",
        value: 20,
        suffix: "+",
        label: "Screens per Average Freelance Application",
      },
      {
        id: "apis",
        value: 30,
        suffix: "+",
        label: "REST APIs per Average Freelance Application",
      },
    ],
  },
  techStack: {
    eyebrow: "Tech Stack",
    title: "Tools I use to ship mobile products",
    description:
      "Organized by how I actually work — from Flutter foundations to architecture, integrations, and tooling.",
    categories: [
      {
        id: "mobile",
        title: "Mobile Development",
        skills: ["Flutter", "Dart", "Bloc", "Cubit", "GetX"],
      },
      {
        id: "architecture",
        title: "Architecture",
        skills: ["Clean Architecture", "MVVM", "MVC", "OOP", "Design Patterns"],
      },
      {
        id: "backend",
        title: "Backend & Integration",
        skills: ["REST APIs", "Firebase", "Node.js", "Socket", "Agora SDK"],
      },
      {
        id: "tools",
        title: "Tools",
        skills: ["Git", "Docker", "Postman", "Figma", "SQLite"],
      },
      {
        id: "languages",
        title: "Other Languages",
        skills: ["Java", "JavaScript", "Python", "C++", "SQL", "HTML", "CSS"],
      },
    ],
  },
  projects: {
    eyebrow: "Projects",
    title: "Products I've helped bring to life",
    description:
      "Each project is presented as a product case study — role, features, stack, and the impact behind the screens.",
    caseStudy: "Case study",
    myRole: "My role",
    keyFeatures: "Key features",
    mockupNote: "Temporary designed mockups — replace files in",
    backToProjects: "Back to projects",
    productOverview: "Product overview",
    challengesSolutions: "Challenges & solutions",
    challenges: "Challenges",
    solutions: "Solutions",
    technologyStack: "Technology stack",
    screenshots: "Screenshots",
    screenshotsNote:
      "Placeholder mockups for now. Replace images in the project folder or update paths in the project data.",
    previous: "Previous",
    next: "Next",
    items: {
      "home-healers": {
        name: "Home Healers",
        category: "Healthcare",
        description:
          "A healthcare application for booking in-home physiotherapy sessions — connecting patients with licensed specialists across Saudi Arabia.",
        role: "Flutter Developer — owned booking, reports, payments, and production integrations.",
        contributions: [
          "Developed booking and appointment flows from category selection through confirmation.",
          "Implemented doctor browsing and appointment confirmation experiences.",
          "Integrated payment flows via secure webview.",
          "Built medical reports upload, history viewing, and download.",
          "Optimized performance and reduced unnecessary API requests.",
          "Integrated FCM, Firebase Crashlytics, AppsFlyer, and Shorebird.",
        ],
        features: [
          "End-to-end session booking",
          "Specialist browsing & profiles",
          "Secure payment integration",
          "Medical reports management",
          "Push notifications & crash reporting",
          "OTA updates via Shorebird",
        ],
        challenges: ["TODO: Add specific technical challenges faced on Home Healers."],
        solutions: ["TODO: Add implementation details and solutions for Home Healers."],
      },
      moqata3a: {
        name: "Moqata3a",
        category: "Social Impact",
        description:
          "A product boycott awareness application that helps users scan products, identify status, and discover alternatives — built to support informed consumer choices.",
        role: "Flutter Developer — built and published the application.",
        achievement: "50K+ DOWNLOADS IN UNDER 3 MONTHS",
        contributions: [
          "Designed and shipped barcode scanning flows for product identification.",
          "Implemented product status checks and alternative discovery.",
          "Added user reviews and donation link support.",
          "Published and iterated based on rapid user growth.",
        ],
        features: [
          "Barcode scanning",
          "Product identification",
          "Alternative product discovery",
          "User reviews",
          "Donation links",
        ],
        challenges: ["TODO: Add specific technical challenges faced on Moqata3a."],
        solutions: ["TODO: Add implementation details and solutions for Moqata3a."],
      },
      contech: {
        name: "Contech",
        category: "IoT / Smart Home",
        description:
          "A smart home application for remotely monitoring and controlling electrical appliances in real time.",
        role: "Flutter Developer — built the mobile client and real-time control experience.",
        contributions: [
          "Implemented real-time appliance control over socket communication.",
          "Built device management flows and responsive control UI.",
          "Delivered a polished IoT monitoring experience for end users.",
        ],
        features: [
          "Real-time appliance control",
          "Socket communication",
          "Device management",
          "Responsive UI",
        ],
        challenges: ["TODO: Add specific technical challenges faced on Contech."],
        solutions: ["TODO: Add implementation details and solutions for Contech."],
      },
      shafie: {
        name: "Shafie",
        category: "Education",
        description:
          "A Quran memorization and revision platform with continuous audio playback, live voice sessions, and instructor-led progress tracking.",
        role: "Flutter Developer — built core learning flows and live session integration.",
        contributions: [
          "Implemented continuous Quran audio playback for memorization workflows.",
          "Integrated Agora SDK for live voice sessions between students and instructors.",
          "Built daily revision tracking and instructor evaluation flows.",
          "Structured the codebase with Clean Architecture for maintainability.",
        ],
        features: [
          "Continuous Quran audio playback",
          "Live voice sessions with Agora",
          "Daily revision tracking",
          "Instructor evaluations",
          "Student progress",
        ],
        challenges: [
          "Integrating Agora for in-app live voice sessions for the first time.",
          "Building a seamless continuous audio experience for Quran playback without interruption.",
        ],
        solutions: [
          "Integrated Agora SDK to power student–instructor live voice sessions inside the app.",
          "Designed a continuous audio pipeline so verses play back-to-back without cutting.",
          "Applied Clean Architecture to keep audio, sessions, and progress modules separated.",
        ],
      },
      pharmygo: {
        name: "PharmyGo",
        category: "Healthcare",
        description:
          "A medicine discovery, purchasing, and donation platform that connects users with nearby pharmacies.",
        role: "Flutter Developer — built mobile experience with maps, chat, and commerce flows.",
        achievement: "A+ Graduation Project",
        contributions: [
          "Implemented pharmacy discovery using Google Maps.",
          "Built real-time chat between users and pharmacies.",
          "Delivered medicine purchasing and donation flows.",
          "Applied MVVM architecture across the mobile client.",
        ],
        features: [
          "Pharmacy discovery with Google Maps",
          "Real-time chat",
          "Medicine purchasing",
          "Medicine donation",
        ],
        challenges: ["TODO: Add specific technical challenges faced on PharmyGo."],
        solutions: ["TODO: Add implementation details and solutions for PharmyGo."],
      },
      "seizure-prediction": {
        name: "Seizure Epilepsy Prediction",
        category: "Healthcare / AI",
        description:
          "An application for seizure prediction using EEG signals and AI models — serving patients, doctors, and family members with tailored interfaces.",
        role: "Flutter Developer — built multi-role interfaces, charts, and real-time alerts.",
        contributions: [
          "Built interactive EEG visualizations with fl_chart.",
          "Implemented medical profiles and prediction history.",
          "Delivered real-time alerts using OneSignal.",
          "Created dedicated interfaces for patient, doctor, and family roles.",
        ],
        features: [
          "Interactive EEG visualizations",
          "Medical profiles",
          "Real-time alerts",
          "Patient, doctor, and family interfaces",
          "Prediction history with accuracy display",
        ],
        challenges: [
          "TODO: Add specific technical challenges faced on Seizure Epilepsy Prediction.",
        ],
        solutions: [
          "TODO: Add implementation details and solutions for Seizure Epilepsy Prediction.",
        ],
      },
    },
  },
  experience: {
    eyebrow: "Experience",
    title: "Where I've been building",
    description: "A focused timeline of professional work shipping Flutter products.",
    present: "Present",
    items: [
      {
        id: "home-healers",
        company: "Home Healers",
        role: "Flutter Developer",
        location: "Saudi Arabia (Remote)",
        startDate: "August 2025",
        endDate: "Present",
        responsibilities: [
          "Developed end-to-end booking flow including category selection, doctor browsing, appointment confirmation, and payment integration via webview.",
          "Built a medical reports feature enabling users to upload reports during booking, view full report history, and download any report to their device.",
          "Improved performance of slow-loading screens by optimizing widget rebuilds and reducing unnecessary API calls.",
          "Integrated FCM, Firebase Crashlytics, AppsFlyer, and Shorebird for push notifications, crash reporting, attribution, and OTA updates.",
          "Collaborated in a 3-member team following a code review and refactoring workflow to maintain clean, scalable code using Clean Architecture and BLoC.",
        ],
      },
      {
        id: "freelance",
        company: "Freelance",
        role: "Flutter Developer",
        location: "Remote",
        startDate: "February 2024",
        endDate: "2025",
        responsibilities: [
          "Delivered 5+ Flutter applications across Healthcare, IoT, and EdTech domains for clients and product teams.",
          "Published Moqata3a — a boycott awareness app that reached 50K+ downloads in under 3 months.",
          "Integrated Agora SDK, socket communication, barcode scanning, and Firebase across multiple client projects.",
          "Applied Clean Architecture with BLoC/Cubit to keep codebases scalable and maintainable.",
          "Built feature-rich apps averaging 20+ screens and 30+ REST API integrations per freelance engagement.",
        ],
      },
    ],
  },
  education: {
    eyebrow: "Education",
    title: "Learning foundation",
    description:
      "Formal education and focused Flutter coursework that shaped how I build.",
    degree: "Bachelor of Computer Science",
    institution: "Faculty of Computer and Information — Menofia University",
    period: "2020–2024",
    highlight: "Graduation Project: A+",
    coursesTitle: "Courses",
    courses: [
      "Complete Flutter & Dart Development",
      "Flutter Advanced: Bloc & MVVM",
      "Responsive & Adaptive UI Design",
      "Deep Dive into Clean Architecture",
      "Flutter Animations from Zero to Hero",
    ],
  },
  contact: {
    eyebrow: "Contact",
    headline: "Let's build something meaningful together.",
    supporting:
      "Have an idea, an exciting project, or an opportunity? I'd love to hear from you.",
    emailMe: "Email Me",
    copyEmail: "Copy Email",
    copied: "Copied",
    email: "Email",
    location: "Location",
    locationValue: "Cairo, Egypt",
  },
  footer: {
    crafted: "Crafted with care.",
    projects: "Projects",
  },
  notFound: {
    title: "Page not found",
    description: "The page you're looking for doesn't exist or has been moved.",
    backHome: "Back home",
    browseProjects: "Browse projects",
  },
} as const;

export default en;
