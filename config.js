/**
 * ==========================================================================
 *  PORTFOLIO CONFIGURATION — DIVYA DHARSHINI A
 * ==========================================================================
 *  Central configuration for contact links, resume file path, education,
 *  skills, spoken languages, projects, and verified achievements.
 */

window.PORTFOLIO_CONFIG = {
  // Personal Information
  personal: {
    name: "Divya Dharshini A",
    title: "Cyber Security Student | Aspiring Cybersecurity Professional",
    location: "Dindigul, Tamil Nadu, India",
    institution: "NPR College of Engineering and Technology",
  },

  // Contact & Social Links
  contact: {
    email: "divyadasskohi@gmail.com",
    linkedinUrl:
      "https://www.linkedin.com/in/divya-dharshini-b59188383?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    linkedinLabel: "linkedin.com/in/divya-dharshini-b59188383",
    githubUrl: "https://github.com/divyadasskohi-stack",
    githubLabel: "github.com/divyadasskohi-stack",
  },

  // Resume File Path (relative to index.html)
  // Place the uploaded resume file at: ./assets/Divya_Dharshini_A_Resume.jpg
  resumeUrl: "assets/Divya_Dharshini_A_Resume.jpg",
  resumeFilename: "Divya_Dharshini_A_Resume.jpg",

  // Optional Contact Form Endpoint (e.g. Formspree: "https://formspree.io/f/xxxxxxx")
  // Leave as "" to keep the form in Preview Mode with a mailto fallback.
  formEndpoint: "",

  // Education Details (authoritative from prompt + resume)
  education: {
    degree: "Bachelor of Engineering (B.E.)",
    department: "Computer Science and Engineering (Cyber Security)",
    institution: "NPR College of Engineering and Technology",
    period: "2025–2029",
    status: "Semester IV",
    location: "Dindigul, Tamil Nadu, India",
  },

  // Skills & Spoken Languages (no invented items)
  toolkit: {
    programming: ["C", "C++", "Python", "Java", "HTML"],
    computer: ["Text Processor", "Spreadsheet", "Slide Presentation"],
    languages: ["Tamil – Native", "English – Advanced"],
  },

  // Featured Academic Projects (updated accurately — no invented claims or fake repo URLs)
  projects: {
    "saas-alert": {
      code: "PRJ // 01",
      category: "IoT | Smart Safety System",
      title: "Smart Accident Alert & Emergency Response System (SAAS)",
      status: "Academic project concept / Development in progress",
      shortDescription:
        "A smart accident detection and emergency response concept designed to identify possible accidents using sensor information and support emergency alerts.",
      fullDescription:
        "A smart accident detection and emergency response concept designed to identify possible accidents using sensor information and support emergency alerts.",
      objective:
        "To identify possible accident situations and support timely emergency assistance through sensor-based monitoring and location information.",
      objectives: [
        "Movement monitoring",
        "Unusual tilt detection",
        "GPS-based location identification",
        "Accident detection concept",
        "Emergency alert support",
      ],
      technologies: [
        "Accelerometer",
        "Gyroscope",
        "GPS Module",
        "Microcontroller",
        "Sensor-based monitoring",
      ],
      workflow:
        "Planned concept: sensor-based monitoring tracks movement and unusual tilt; when a possible accident situation is identified, GPS location information is intended to support emergency alert assistance.",
      notes:
        "Accuracy note: This is a student academic project concept currently in development. Planned hardware components, monitoring features, and alert workflows are not yet fully implemented.",
      githubUrl: "",
    },

    "ai-threat-intel": {
      code: "PRJ // 02",
      category: "Artificial Intelligence | Cybersecurity",
      title: "AI-Based Threat Intelligence Platform",
      status: "Academic project / Development in progress",
      shortDescription:
        "A cybersecurity project concept that analyses URLs, IP addresses, domains and file hashes to identify potential threats and display threat intelligence results through an interactive dashboard.",
      fullDescription:
        "A cybersecurity project concept that analyses URLs, IP addresses, domains and file hashes to identify potential threats and display threat intelligence results through an interactive dashboard.",
      objective:
        "To support cybersecurity threat identification and make security analysis easier through an organised, user-friendly platform.",
      objectives: [
        "URL analysis",
        "IP address analysis",
        "Domain analysis",
        "File hash analysis",
        "Threat score presentation",
        "Interactive security dashboard",
      ],
      technologies: [
        "Python",
        "Flask",
        "Artificial Intelligence",
        "HTML",
        "CSS",
        "Web Dashboard",
      ],
      workflow:
        "The user submits a URL, IP address, domain or file hash; the platform processes the indicator; the analysis component evaluates available threat information; results appear on the dashboard with a threat assessment score.",
      notes:
        "Accuracy note: This is an academic student project currently in development. Planned AI analysis components, backend processing, and dashboard views are under active learning and are not claimed as fully implemented.",
      githubUrl: "",
    },

    "cyber-analytics": {
      code: "PRJ // 03",
      category: "Cybersecurity | Data Analytics",
      title: "Cyber Threat Analytics System",
      status: "Academic project / Development in progress",
      shortDescription:
        "A data analytics-based cybersecurity project designed to analyse security logs and network activity and present potential cyber threats through an interactive dashboard.",
      fullDescription:
        "A data analytics-based cybersecurity project designed to analyse security logs and network activity and present potential cyber threats through an interactive dashboard.",
      objective:
        "To make cybersecurity monitoring and threat analysis easier through data visualisation and organised security information.",
      objectives: [
        "Security log analysis",
        "Network activity monitoring",
        "Potential threat identification",
        "Data visualisation",
        "Interactive dashboard",
        "Security insights and reports",
      ],
      technologies: [
        "Python",
        "Data Analytics",
        "Data Visualisation",
        "Security Log Analysis",
        "Interactive Dashboard",
      ],
      workflow:
        "Collect or import security log data; process and organise it; analyse suspicious patterns and unusual activity; identify potential threats; display results on an interactive dashboard.",
      notes:
        "Accuracy note: This is an academic student project currently in development. Planned log processing pipelines, analytics modules, and dashboard features are not claimed as fully implemented.",
      githubUrl: "",
    },
  },

  // Certifications (honest — no fabricated credentials)
  certifications: [],

  // Achievements & Volunteer Experience (verified resume entry included)
  achievements: {
    volunteer: [
      {
        title: "Community Collection Drive Volunteer",
        meta: "Participation in collections to distribute in low-income schools.",
        verified: true,
      },
    ],
    hackathons: [
      {
        title: "Hackathon participation records will be added here.",
        meta: "No entries added yet — update config.js after verified participation.",
        verified: false,
      },
    ],
    academic: [
      {
        title: "B.E. CSE (Cyber Security) — Currently in Semester IV",
        meta: "NPR College of Engineering and Technology • 2025–2029",
        verified: true,
      },
    ],
  },
};
