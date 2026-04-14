export const personalInfo = {
  name: "Ismail Saleem",
  title: "Flutter Developer",
  location: "Pakistan",
  email: "ilm68265@gmail.com",
  phone: "+92 310 9463363",
  phoneRaw: "+923109463363",
  portfolio: "https://ismailportfolio-six.vercel.app",
  socialLinks: {
    github: "https://github.com/ismail-ilm66",
    linkedin: "https://www.linkedin.com/in/ismail-ilm",
  },
  bio: "Flutter developer who ships. 4+ years of experience building production cross-platform apps with Clean Architecture and BLoC — published on both the App Store and Google Play. I thrive on solving complex problems and turning them into clean, performant mobile experiences.",
  aboutBio1:
    "Hey, I'm Ismail. I build cross-platform mobile apps with Flutter — from architecting scalable codebases with Clean Architecture and MVVM to shipping polished products on both the App Store and Google Play. I've worked across the full mobile stack: state management with BLoC and Riverpod, real-time features with WebSockets, native integrations via FFI and Method Channels, and CI/CD pipelines with GitHub Actions and Fastlane.",
  aboutBio2:
    "When I'm not coding, you'll probably find me playing cricket, competing in table tennis, or watching esports. I enjoy competitive activities that push me to think fast and stay sharp — the same mindset I bring to building software.",
  education: {
    degree: "BS Computer Science",
    university: "University of Engineering and Technology Taxila",
    period: "2021 – 2025",
    gpa: "3.86 / 4.0",
  },
};

export const skills = [
  { id: 1, name: "Dart" },
  { id: 2, name: "Flutter" },
  { id: 3, name: "React Native" },
  { id: 4, name: "JavaScript" },
  { id: 5, name: "Firebase" },
  { id: 6, name: "Supabase" },
  { id: 7, name: "BLoC" },
  { id: 8, name: "GitHub Actions" },
  { id: 9, name: "Figma" },
  { id: 10, name: "Git" },
  { id: 11, name: "Node.js" },
  { id: 12, name: "Fastlane" },
  { id: 13, name: "GraphQL" },
  { id: 14, name: "Postman" },
  { id: 15, name: "Riverpod" },
  { id: 16, name: "REST APIs" },
];

export const experience = [
  {
    id: 1,
    role: "Associate Software Engineer – Flutter",
    company: "Devsinc",
    location: "Islamabad, Pakistan",
    period: "Jun 2025 – Present",
    bullets: [
      "Architecting scalable cross-platform apps using Clean Architecture and MVVM, reducing feature development time by 25% across multiple product teams.",
      "Implementing advanced state management using BLoC and Stacked to build reactive, testable codebases, achieving 90%+ test coverage on core modules.",
      "Maintaining CI/CD pipelines via GitHub Actions and Fastlane, automating iOS/Android build, test, and deployment workflows, cutting release cycle time by 40%.",
      "Integrating RESTful APIs and WebSockets for real-time data synchronization across iOS and Android, reducing API response handling time by 30%.",
      "Leveraging FFI and Method Channels to bridge native platform code with Flutter, unlocking device-level capabilities unavailable through standard plugins.",
      "Conducting thorough code reviews and enforcing SOLID principles, improving codebase maintainability and reducing post-release bug count by 20%.",
      "Collaborating in an Agile/Scrum environment using Jira, consistently delivering sprint goals on schedule across 3+ concurrent client projects.",
    ],
  },
  {
    id: 2,
    role: "Flutter Developer",
    company: "R Technologies",
    location: "Islamabad, Pakistan",
    period: "Jun 2024 – May 2025",
    bullets: [
      "Developed and maintained 3+ Flutter applications using GetX for state management, serving a growing user base across iOS and Android.",
      "Implemented live chat and push notifications via Socket.io and Firebase Cloud Messaging, reducing message delivery latency by 35%.",
      "Collaborated with designers via Figma to deliver pixel-perfect interfaces, cutting design-to-code turnaround by 20%.",
      "Integrated Google Maps, Stripe, and Agora SDKs enabling in-app payments and HD video calling; managed releases to Play Store and App Store.",
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "Checkin – Social Networking App",
    description:
      "A social networking app with real-time geolocation (Google Maps API), secure auth, WebSocket chat, and Stripe payment gateway. Built with BLoC-driven architecture ensuring clean separation of UI and business logic.",
    techStack: "Flutter, Node.js, Socket.io",
    image: null,
    appStoreLink: "https://apps.apple.com/au/app/checkin-meet-new-people/id6736611885",
    playStoreLink: "https://play.google.com/store/apps/details?id=com.checkin.org",
    websiteLink: null,
  },
  {
    id: 2,
    title: "RapidVit – Home Delivery & Service App",
    description:
      "A multi-country home delivery and service app for clothing care, custom tailoring, and fashion services. Features real-time order tracking, secure online payments, scheduled pickups, and a curated network of service providers. Connects local artisans and tailors with style-conscious customers.",
    techStack: "Flutter, Clean Architecture, BLoC",
    image: null,
    appStoreLink: "https://apps.apple.com/us/app/rapidvit-plus/id6755670835",
    playStoreLink: "https://play.google.com/store/apps/details?id=com.nexora.rapidvit&hl=en",
    websiteLink: null,
  },
  {
    id: 3,
    title: "Diffusion AGI – On-Device LLM",
    description:
      "A Flutter app that runs a multimodal LLM entirely on-device using llama.cpp. No cloud, no API keys — inference happens locally via Metal (iOS) or CPU (Android). Supports text chat, image understanding, PDF analysis, voice input, smart notifications, and retrieval-augmented generation (RAG) over conversation history.",
    techStack: "Flutter, llama.cpp, FFI, Metal, RAG",
    image: null,
    appStoreLink: null,
    playStoreLink: null,
    websiteLink: null,
    githubLink: "https://github.com/ismail-ilm66/diffusion_agi",
  },
  {
    id: 4,
    title: "Mindswipe – Wellness Matching",
    description:
      "A swipe-based therapist matching platform connecting clients with mental health professionals. Features smart matching based on therapy goals, real-time secure chat, detailed therapist profiles with license info, daily match limits for quality connections, and support for both in-person and virtual sessions.",
    techStack: "Flutter, Firebase, BLoC",
    image: null,
    appStoreLink: "https://apps.apple.com/us/app/mindswipe-wellness-matching/id6751424177",
    playStoreLink: "https://play.google.com/store/apps/details?id=com.nexora.mindswipe",
    websiteLink: null,
  },
  {
    id: 5,
    title: "Fixit – Service Marketplace",
    description:
      "A real-time service marketplace for hiring local professionals, built on Clean Architecture for long-term scalability. Integrated Stripe for secure payments and Firebase Cloud Messaging for real-time job alerts.",
    techStack: "Flutter, Node.js, Stripe",
    image: null,
    appStoreLink: null,
    playStoreLink: "https://play.google.com/store/apps/details?id=com.fixit.org&hl=en",
    websiteLink: null,
  },
  {
    id: 6,
    title: "HiTechie – Professional Networking",
    description:
      "A professional networking platform connecting job seekers with startups via AI matchmaking, push notifications, and location-based services. Designed an intuitive onboarding flow reducing user drop-off by 30%.",
    techStack: "Flutter, AI Integration",
    image: null,
    appStoreLink: null,
    playStoreLink: "https://play.google.com/store/apps/details?id=com.hitechie.org&hl=en",
    websiteLink: null,
  },
];
