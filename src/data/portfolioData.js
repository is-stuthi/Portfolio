// src/data/portfolioData.js
// Single source of truth for all portfolio content.
// Edit this file whenever you add a project, change your bio, or update links —
// no component code needs to change.

export const portfolioData = {
  personal: {
    name: "Mullunja Stuthi",
    initials: "MS",
    role: "Computer Science Undergraduate | Systems & Algorithms | Machine Learning",
    bio:
  "Most of my projects begin with curiosity rather than an application. I'm a " +
  "Computer Science undergraduate at PES University (CGPA 9.29/10) who enjoys " +
  "taking concepts that interest me—whether in cryptography, distributed systems, " +
  "networking, or machine learning—and implementing them from scratch to understand " +
  "how they work in practice.",
    location: "Bengaluru, India",
    resumeUrl: "/resume.pdf",
    availableForWork: true,
  },

  socials: {
    github: "https://github.com/is-stuthi",
    linkedin: "https://linkedin.com/in/stuthi-mullunja-108a4a339",
    email: "stuthi.mullunja@gmail.com",
    leetcode: "https://leetcode.com/u/Is_Stuthi",
    // No X/Twitter provided yet — leave blank to auto-hide the icon, or add a URL here.
    x: "",
  },

  skills: [
    {
      category: "Languages",
      items: ["Python", "C", "HTML/CSS", "JavaScript"],
    },
    {
      category: "CS Fundamentals",
      items: [
        "Data Structures & Algorithms",
        "Operating Systems",
        "Computer Networks",
        "Cryptography",
        "Probability",
        "Systems Programming",
      ],
    },
    {
      category: "Tools & Infrastructure",
      items: [
        "Git",
        "GitHub",
        "Docker",
        "Linux",
        "Mininet",
        "Ryu (SDN)",
        "Wireshark",
      ],
    },
    {
      category: "Data & ML",
      items: [ "NumPy", "Pandas", "Rasterio",  "WebODM", "NodeODM",],
    },
  ],

  projects: [
    {
      title: "Crypto Nite",
      description:
        "Classical cryptographic algorithms implemented from scratch in Python to study " +
        "encryption, decryption, and cryptanalysis — including frequency analysis for " +
        "breaking substitution ciphers, documented with structured technical notes.",
      tech: ["Python", "Cryptanalysis", "Cryptography"],
      github: "https://github.com/is-stuthi/Crypto-Nite",
      demo: "",
      featured: true,
    },
    {
      title: "Distributed Rate Limiter",
      description:
    "Built a distributed token bucket rate limiter using FastAPI and Redis to enforce " +
    "consistent request limits across multiple API instances. Validated correctness " +
    "through concurrent load testing, identified a race condition under high contention, " +
    "and resolved it using an atomic Redis Lua script.",
      tech: ["Python", "FastAPI", "Redis", "Docker"],
      github: "https://github.com/is-stuthi/distributed-rate-limiter",
      demo: "",
      featured: true,
},
    {
      title: "Probabilistic Personality Classification Engine",
      description:
        "Built a Naive Bayes personality classifier using the IPIP Five-Factor dataset"+
        "with adaptive question selection based on information gain and support"+
        "for incremental profile refinement.",
      tech: ["Python", "Naive Bayes", "Data Pipelines", "Statistics"],
      github: "https://github.com/is-stuthi/Bayes-Five",
      demo: "",
      featured: true,
    },
    {
      title: "SDN Link Failure Detection & Performance Analysis",
      description:
        "An OpenFlow v1.3 learning-switch controller built with the Ryu framework, evaluated " +
        "under simulated link failures in a Mininet topology — comparing connectivity, " +
        "throughput, and packet loss before, during, and after restoration.",
      tech: ["Ryu", "OpenFlow", "Mininet", "Networking"],
      github: "https://github.com/is-stuthi/SDN-Link-Failure-Detection",
      demo: "",
      featured: true,
    },
    {
      title: "Precision Agriculture Image Processing Platform",
      description:
        "An automated pipeline for RGB and multispectral drone imagery, computing " +
        "vegetation indices and generating aligned, georeferenced raster outputs " +
        "via WebODM task automation.",
      tech: ["Python", "WebODM", "Rasterio", "Remote Sensing"],
      github: "",
      demo: "",
      featured: false,
    },
    {
      title: "Secure Traffic Signal Monitoring System",
      description:
        "A distributed traffic monitoring system using ESP32 nodes and a Python server, with " +
        "TLS-secured client-server communication and JSON-based telemetry exchange, validated " +
        "through a real-time monitoring interface.",
      tech: ["ESP32", "TLS", "Python", "Sockets"],
      github: "",
      demo: "",
      featured: false,
    },
  ],

  experience: [
    {
      role: "Student Research Intern",
      org: "PES University IoT Lab",
      date: "Jun 2026 – Present",
      points: [
        "Co-authoring a systematic review on lightweight cybersecurity mechanisms for connected automotive systems, drawing on a literature survey spanning 150+ papers.",
        "Developed a lifecycle-oriented taxonomy spanning Trust Establishment, Boot Integrity, Secure Communication, Runtime Protection, and Recovery & Secure Update.",
        "Contributed to the Resource-Aware Security Evaluation Criteria (RASEC) framework for comparing automotive cybersecurity mechanisms across capability, overhead, and deployment complexity.",
      ],
    },
    {
      role: "B.Tech, Computer Science and Engineering",
      org: "PES University",
      date: "2024 – 2028",
      points: [
        "CGPA 9.29 / 10.0 — ranked in the Top 5% of the CSE department.",
        "Awarded the MRD Scholarship (50% tuition waiver) and the CNR Scholarship (40% tuition) for academic performance.",
        "Core coursework: Data Structures & Algorithms, Computer Networks, Systems Programming, Database Systems.",
      ],
    },
    {
      role: "2nd PU (Class 12)",
      org: "Gopalan PU College",
      date: "2024",
      points: ["Karnataka State Board Exam — 95.5%."],
    },
  ],

  awards: [
    "MRD Scholarship — 50% tuition waiver, Top 5% of CSE department",
    "CNR Scholarship — 40% tuition, third-semester academic performance",
    "Cisco Networking Academy — Introduction to Cybersecurity",
    "CodeChef & HackerRank — C Programming and Python (Basic) certifications",
    "14+ years of Bharatanatyam classical dance training, Junior & Senior Karnataka Board certified",
  ],
};
