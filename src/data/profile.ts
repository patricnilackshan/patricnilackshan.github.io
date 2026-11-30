export const person = {
  name: "Patric Nilackshan",
  role: "Customer Success Engineer at WSO2",
  summary:
    "I help enterprise teams run WSO2 API Manager, Identity Server and Micro Integrator in production. I studied Computer Science and Engineering in the cybersecurity stream at the University of Moratuwa.",
  offline: "Outside work I play a lot of games.",
  email: "nilackshanp@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/patricnilackshan" },
    { label: "LinkedIn", href: "https://linkedin.com/in/patricnilackshan" },
  ],
};

export type Stage = {
  id: string;
  stage: number;
  org: string;
  role: string;
  period: string;
  current?: boolean;
  points: string[];
};

export const stages: Stage[] = [
  {
    id: "uom",
    stage: 1,
    org: "University of Moratuwa",
    role: "B.Sc. Eng. (Hons) Computer Science and Engineering, cybersecurity stream",
    period: "From 2022",
    points: [
      "CGPA 3.63 and Dean's List in semester 6",
      "Co-authored research on demographic leakage in behavioral biometrics, which received a merit award at SLAAI 2026",
      "CSE student representative, CSE website team and tech coordinator for MoraExams 2023",
    ],
  },
  {
    id: "wso2-intern",
    stage: 2,
    org: "WSO2",
    role: "Software Engineering Intern, Digital Transformation",
    period: "Jan 2025 to Jun 2025",
    points: [
      "Built MeetApp, an internal Google Meet scheduler, with Ballerina, React and MUI",
      "Integrated the Google Calendar and Meet APIs with role-based access control",
      "Automated workflows with Google Apps Script and connected Salesforce APIs",
    ],
  },
  {
    id: "h2o",
    stage: 3,
    org: "H2O.ai",
    role: "Intern in Privacy, Automation and Security",
    period: "Nov 2025 to Jun 2026",
    points: [
      "Built a pipeline that reads emails reporting datasets, finds and verifies PII and writes reports",
      "Fixed security vulnerabilities on the Driverless AI CVE remediation team",
      "Supported automation and security workflows for compliance and data protection",
    ],
  },
  {
    id: "wso2",
    stage: 4,
    org: "WSO2",
    role: "Customer Success Engineer",
    period: "Now",
    current: true,
    points: [
      "Troubleshoot production issues for enterprise customers running WSO2 API Manager, Identity Server and Micro Integrator",
      "Root cause analysis, patches and version migrations",
    ],
  },
];

export type Achievement = {
  title: string;
  detail: string;
  when?: string;
  icon: "trophy" | "award" | "medal" | "paper" | "flag" | "cap" | "gamepad" | "timer" | "calc";
  href?: string;
};

export const achievements: Achievement[] = [
  {
    title: "Merit Award at the SLAAI Best AI Undergraduate Project Award",
    detail: "For our research on demographic leakage and suppression in behavioral biometric embeddings",
    when: "Nov 2026",
    icon: "award",
    href: "https://cse.mrt.ac.lk/achievements/university-of-moratuwa-undergraduate-research-team-wins-merit-award-at-slaai-bes",
  },
  {
    title: "Research paper on arXiv",
    detail: "Identity by Design, Demographics by Accident, co-authored with the Trustworthy AI Research Group",
    when: "Aug 2026",
    icon: "paper",
    href: "https://arxiv.org/abs/2608.28921",
  },
  {
    title: "Dean's List",
    detail: "Semester 6, University of Moratuwa",
    icon: "cap",
  },
  {
    title: "SLIIT Bashaway 2025",
    detail: "Second runner up",
    when: "2025",
    icon: "trophy",
  },
  {
    title: "CodeQuest Vault Edition",
    detail: "Finalist in the capture the flag hackathon",
    icon: "flag",
  },
  {
    title: "Cyber Zee 2025",
    detail: "Finalist",
    when: "2025",
    icon: "flag",
  },
  {
    title: "Most Valuable Player in Call of Duty 4",
    detail: "Amizh Karo Trophy, University of Moratuwa",
    icon: "gamepad",
  },
  {
    title: "All Island Mathematics Competition",
    detail: "Silver medal",
    when: "2019",
    icon: "medal",
  },
  {
    title: "All Island School Games",
    detail: "National level participant in the 110m hurdles",
    when: "2015",
    icon: "timer",
  },
];

export type Project = {
  slot: number;
  title: string;
  period?: string;
  stack: string[];
  summary: string;
  image: string;
  imageAlt: string;
  href: string;
  linkLabel: string;
};

export const projects: Project[] = [
  {
    slot: 1,
    title: "WSO2 People Ops Suite",
    period: "Jan 2025 to Jun 2025",
    stack: ["React", "TypeScript", "Ballerina"],
    summary:
      "Contributed to the Meet App in WSO2's open-source People Ops Suite, an internal tool for scheduling Google Meet sessions with customers. My work covered participant autocomplete from Salesforce, role-based access to meeting history and recordings, and backend refactoring.",
    image: "/images/projects/wso2-meet-app.jpg",
    imageAlt: "Create meeting form in the WSO2 Meet App",
    href: "https://github.com/wso2/people-ops-suite",
    linkLabel: "View repository",
  },
  {
    slot: 2,
    title: "UoM DMS Toolkit",
    period: "May 2024 to Jun 2024",
    stack: ["Python", "Jupyter", "GitHub Actions", "WebDAV"],
    summary:
      "Downloads files from YouTube, torrents, M3U8 streams and direct links and uploads them straight to the University of Moratuwa's Nextcloud storage, from Google Colab or GitHub Actions, without using your own bandwidth. Other students have forked it to use themselves.",
    image: "/images/projects/uom-dms-toolkit.svg",
    imageAlt: "Flow from download sources through Google Colab or GitHub Actions to UoM DMS storage",
    href: "https://github.com/patricnilackshan/UoM-DMS-Toolkit",
    linkLabel: "View repository",
  },
  {
    slot: 3,
    title: "Bank Database Management System",
    period: "Sep 2023 to Dec 2023",
    stack: ["MySQL", "React", "Node.js"],
    summary:
      "A banking system built in a team of four, with transactions, loans and employee modules. The database uses stored procedures, triggers, events and indexes, and the app has role-based access for customers, employees and managers.",
    image: "/images/projects/banking-management-system.svg",
    imageAlt: "Excerpt of the bank database schema with customer, account, transaction and loan tables",
    href: "https://github.com/patricnilackshan/Banking-Management-System",
    linkLabel: "View repository",
  },
  {
    slot: 4,
    title: "Handy",
    stack: ["React", "TypeScript", "MUI", "Tailwind CSS"],
    summary:
      "A household service booking platform where consumers post requests and providers send offers. In a team project, I built the web app, including routing, theming with dark mode, the welcome and service request pages, chat routing and runtime configuration.",
    image: "/images/projects/handy.png",
    imageAlt: "Handy welcome page with consumer and provider options",
    href: "https://github.com/Pranavan-S/Handy",
    linkLabel: "View repository",
  },
  {
    slot: 5,
    title: "Windows Password Pentest",
    stack: ["Windows", "Impacket", "Hashcat"],
    summary:
      "A guide to two common Windows password attacks, offline hash extraction from the SAM and SYSTEM hives and privilege escalation through the recovery environment, each paired with the defenses that stop it. Written for education and authorized testing.",
    image: "/images/projects/windows-password-pentest.svg",
    imageAlt: "Attack techniques next to their defensive measures",
    href: "https://github.com/patricnilackshan/Windows-Password-Pentest",
    linkLabel: "View repository",
  },
  {
    slot: 6,
    title: "Linux Dev Tweaks",
    period: "Dec 2024 to Jan 2025",
    stack: ["Shell", "Python", "Fedora", "Ubuntu"],
    summary:
      "Fixes and tools I collected while using Linux as my daily development machine. It includes a Python script that turns clipboard text into a QR code, a Bash script that adds missing places to GNOME Weather, and guides for signing NVIDIA drivers for Secure Boot on Fedora and running a full Ubuntu desktop in WSL2.",
    image: "/images/projects/linux-dev-tweaks.svg",
    imageAlt: "Folder tree of Linux Dev Tweaks with Fedora and Ubuntu tools",
    href: "https://github.com/patricnilackshan/Linux-Dev-Tweaks",
    linkLabel: "View repository",
  },
];

export const loadout: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "Java", "JavaScript", "TypeScript", "C++", "Ballerina", "Shell", "SQL"] },
  { group: "Frameworks", items: ["React", "Node.js", "Express", "Spring Boot", "GraphQL", "PyTorch", "Flutter"] },
  { group: "Data", items: ["MySQL", "PostgreSQL", "MongoDB", "Redis"] },
  { group: "Platform", items: ["Linux", "Docker", "Kubernetes", "Jenkins", "AWS", "GitHub Actions", "n8n"] },
  {
    group: "Security and identity",
    items: ["WSO2 API Manager", "WSO2 Identity Server", "OAuth 2.0 and OIDC", "Burp Suite", "Wireshark", "Metasploit"],
  },
];

export const certifications = [
  "Microsoft Student SOC Program Foundations",
  "Kaggle Python",
  "Kaggle Intro to Machine Learning",
  "Kaggle Intro to Programming",
];
