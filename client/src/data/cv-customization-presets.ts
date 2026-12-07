export interface CvSkillCategory {
  category: string;
  skills: string[];
}

export interface CvExperienceBullet {
  id: string;
  text: string;
  tags?: string[];
  isHighlighted?: boolean;
}

export interface CvExperienceEntry {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  isVerified: boolean;
  refCode?: string;
  bullets: CvExperienceBullet[];
}

export interface CvProjectEntry {
  id: string;
  title: string;
  subtitle: string;
  techStack: string[];
  description: string;
  bullets: string[];
}

export interface CvEducationEntry {
  degree: string;
  institution: string;
  year?: string;
  distinction: string;
  coursework: string[];
}

export interface CvCustomizationProfile {
  id: string;
  name: string;
  companyTarget: string;
  roleTitle: string;
  badge: string;
  matchScore?: number;
  summary: string;
  targetKeywords: string[];
  skillCategories: CvSkillCategory[];
  experience: CvExperienceEntry[];
  projects: CvProjectEntry[];
  education: CvEducationEntry;
  credentials: string[];
  candidate: {
    name: string;
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    github: string;
    portfolioUrl: string;
    noticePeriod: string;
    expectedSalary: string;
    workAuthorization: string;
  };
}

export const AUTHENTIC_EDUCATION: CvEducationEntry = {
  degree: "Bachelor of Technology (B.Tech) in Computer Science & Engineering",
  institution: "Sharda University, Greater Noida, India",
  year: "2016 – 2020",
  distinction: "Graduated (2020)",
  coursework: [
    "Full-Stack Web Development (.NET & React)",
    "Database Management Systems (SQL Server, MySQL)",
    "Data Structures & Algorithms",
    "Object-Oriented Programming (C#, C++, Java, Python)",
    "Software Quality Assurance & Testing",
    "Cloud Infrastructure & Networking"
  ]
};

export const AUTHENTIC_CREDENTIALS: string[] = [
  "Nepal Engineering Council (NEC) — Certified Engineer & Registered Member",
  "AMCAT & CoCubes Certified Software Engineer",
  "Global English Certification (Level 4 to 6 – All Three Levels Completed)",
  "Certification from JITTER for Publishing Research Journal",
  "Summer Technical Bootcamp Certifications (University & Udemy)",
  "Official Verified Production Experience (PCS Capital: 3 Yrs 10 Mos Full-Time · ~4 Yrs Total Tenure)",
  "ISO 9001:2015 Engineering Quality Standards Compliance",
  "0-Day Notice Period / Immediate Onboarding Availability"
];

export const AUTHENTIC_PROJECTS: CvProjectEntry[] = [
  {
    id: "proj-openend",
    title: "OPENEND Mutual Fund Online Platform (Unit Purchase, SIP, DRIP & Daily NAV)",
    subtitle: "High-Throughput Open-Ended Investment Platform (100K+ Active Investors)",
    techStack: ["C#", ".NET Core", "ASP.NET Core Web API", "React", "MS SQL Server", "ConnectIPS NCHL", "Hangfire"],
    description: "Architected and maintained the high-throughput OPENEND mutual fund platform handling automated unit purchase, SIP monthly debit scheduling, DRIP reinvestment payouts, and daily NAV recalculations for 100K+ unitholders with sub-50ms query response.",
    bullets: [
      "Engineered high-concurrency purchase and SIP debit pipelines with atomic transaction logging and idempotency.",
      "Integrated regional financial payment rails (ConnectIPS, Khalti, eSewa) and SMS notification gateways (Sparrow SMS, F1Soft)."
    ]
  },
  {
    id: "proj-muffins-capman",
    title: "MUFFINS CAPMAN — Core Capital Market Management System",
    subtitle: "9 Core Domain Modules, Investor Portfolios & High-Concurrency Ledgers",
    techStack: [".NET 8", "C#", "Clean Architecture", "CQRS", "MediatR", "Dapper", "MS SQL Server"],
    description: "Engineered core back-office capital market system spanning 9 domain modules (portfolio tracking, trade accounting, investor statements, corporate actions). Achieved 60% query latency reduction by refactoring stored procedures and index hierarchies.",
    bullets: [
      "Refactored complex relational stored procedures, index tuning, and query execution plans yielding 60% query latency reduction.",
      "Maintained zero-drift financial reconciliation routines and tamper-evident audit logs across multi-portfolio ledgers."
    ]
  },
  {
    id: "proj-ird-pan-search",
    title: "IRD PAN Search & Citizen KYC Verification Module (Government Integration)",
    subtitle: "Nepal Inland Revenue Department Real-Time PAN API & Tax Deductions",
    techStack: ["C#", "RESTful APIs", "Government Integration", "MS SQL Server", "HMAC-SHA256", "Serilog"],
    description: "Engineered real-time Inland Revenue Department (IRD) PAN search & verification API integration for citizen/investor KYC, automated TDS tax deductions, and bulk shareholder PAN status synchronization with zero data drift.",
    bullets: [
      "Developed high-reliability RESTful API integration against Inland Revenue Department citizen registration endpoints.",
      "Automated tax withholding computations and cryptographic digest verification adhering to government compliance."
    ]
  },
  {
    id: "proj-connectips-payment-api",
    title: "National Payment Gateway & Payment-API (ConnectIPS NCHL)",
    subtitle: "Cryptographic HMAC-SHA256 Payment Rails & Atomic Transaction Engine",
    techStack: ["C#", ".NET Core", "ConnectIPS API", "MS SQL Server", "HMAC-SHA256", "Idempotency"],
    description: "Architected production integration middleware connecting enterprise portals to ConnectIPS (national payment switch owned by Nepal Rastra Bank / NCHL) with cryptographic HMAC-SHA256 signature verification, transactional idempotency, and automated reconciliation.",
    bullets: [
      "Implemented HMAC-SHA256 signature verification ensuring 100% cryptographic authenticity for public transaction requests.",
      "Engineered atomic transaction logging and automated reconciliation handling high-volume daily payments with zero ledger drift."
    ]
  },
  {
    id: "proj-muffins-manager",
    title: "Muffins Manager — Desktop DevOps Deployment & IIS Suite",
    subtitle: "Python DevOps Tool for Automated IIS Deployment & Instant Rollback",
    techStack: ["Python", "Tkinter", "IIS Administration", "PowerShell", "Automation"],
    description: "Developed desktop automation utility enabling one-click IIS release deployments, automated environment variable configuration, and 30-second rollback mechanisms across production capital market server nodes.",
    bullets: [
      "Automated complex IIS site bindings, app pool recycles, and environment configurations down to a single click.",
      "Reduced server deployment downtime from 45 minutes to under 2 minutes with automated health verification."
    ]
  },
  {
    id: "proj-moodle-lms",
    title: "Police Academy Moodle LMS Portal — PHP & MySQL Extension Engineering",
    subtitle: "Public Sector Learning Management System Module Development",
    techStack: ["PHP 8", "MySQL", "Apache (XAMPP)", "Moodle LMS", "Plugin Architecture"],
    description: "Developed and customized learning management portal for a Police Academy on Moodle LMS running in a local XAMPP (Apache, PHP, MySQL) environment, engineering custom plugins, course tracking workflows, and database queries for law enforcement education.",
    bullets: [
      "Engineered bespoke PHP modules, student progress tracking, and custom reports on Moodle LMS for Police Academy trainees.",
      "Configured and maintained local XAMPP stack (Apache server, PHP 8, MySQL relational database) with optimized table schemas."
    ]
  },
  {
    id: "proj-iconvert-cloud",
    title: "iConvert Cloud (iconvert.cloud) — Privacy-First File Transformation",
    subtitle: "Local-First Browser-Based File Transformation Engine",
    techStack: ["Next.js", "React 18", "WebAssembly", "Web Workers", "AI OCR", "Tailwind CSS"],
    description: "Created iconvert.cloud, a secure privacy-first bulk converter and intelligent AI OCR suite that safely processes documents, images, audio, and video formats locally inside the client browser.",
    bullets: [
      "Built WebAssembly and Web Worker pipeline executing high-speed format transformations without uploading files to remote servers.",
      "Live production utility active at https://iconvert.cloud."
    ]
  },
  {
    id: "proj-nepse-ai",
    title: "NEPSE AI (nepse.online) — Stock Analysis & Trading Terminal",
    subtitle: "AI-Powered Technical & Sentiment Terminal for Nepal Stock Exchange",
    techStack: ["TypeScript", "Next.js", "React", "Financial Analytics", "Tailwind CSS"],
    description: "Architected and deployed nepse.online, a production trading terminal providing real-time stock technical analysis, automated chart indicators, and portfolio performance tracking for the Nepal Stock Exchange.",
    bullets: [
      "Engineered real-time stock analytics engine delivering interactive technical indicators and sub-100ms market data rendering.",
      "Live platform active at https://nepse.online and open-source repository at github.com/getuser-shivam/NepseAI."
    ]
  },
  {
    id: "proj-iconnect-vpn",
    title: "iConnect VPN (iconnect.website) — Secure VPN & Cryptographic DNS",
    subtitle: "High-Performance WireGuard Tunnel & Zero-Knowledge DNS",
    techStack: ["TypeScript", "React", "Expo / React Native", "Kotlin", "WireGuard", "GCP"],
    description: "Built iconnect.website and cross-platform clients providing high-speed WireGuard VPN tunneling, zero-knowledge DNS resolving, and cryptographic security with Android Kotlin app deployed on GCP servers.",
    bullets: [
      "Engineered high-throughput VPN tunnel protocol optimization with zero-knowledge tracking immunity.",
      "Live platform active at https://iconnect.website and repositories at github.com/getuser-shivam/iConnect_Web & FrostVPN."
    ]
  }
];

export const BASE_CANDIDATE_DATA = {
  name: "Shivam Singh",
  email: "theshivamsingh@gmail.com",
  phone: "+977 9827611505",
  location: "Kathmandu / Lalitpur, Nepal",
  linkedin: "https://linkedin.com/in/getuser-shivam",
  github: "https://github.com/getuser-shivam",
  portfolioUrl: "https://shivam.my",
  noticePeriod: "Immediate / 0 Days (Exited PCS Capital Sept 2026)",
  expectedSalary: "Negotiable / Market Competitive",
  workAuthorization: "Nepal Citizen • Open to Remote & Global Work Authorization",
};

export const AUTHENTIC_INTERNSHIP_EXPERIENCE: CvExperienceEntry = {
  id: "exp-pcs-internship",
  company: "Professional Computer System (P) Ltd. (PCS Capital)",
  role: "Software Engineering Intern",
  location: "Lalitpur / Kathmandu, Nepal",
  period: "22 January 2022 – August 2022 (~7 Mos Internship · Ref: PCS/INT/2026/005)",
  isVerified: true,
  refCode: "PCS/INT/2026/005 & HR:2083/84-03",
  bullets: [
    {
      id: "b-int-1",
      text: "Completed hands-on software engineering internship on OpenEnd capital market solutions; assisted development team in architecting modular API endpoints, stored procedures, and learning enterprise SDLC standards.",
      tags: ["Internship", "OpenEnd", "C#", "SQL Server"],
      isHighlighted: true,
    },
  ],
};

export const CV_TAILORING_PRESETS: CvCustomizationProfile[] = [
  {
    id: "sdoc-mid-level-developer",
    name: "SDOC Government of Nepal (Mid-Level Developer — Public Software · APIs · Testing · Minbhawan)",
    companyTarget: "Software Development and Operation Centre (SDOC), Government of Nepal",
    roleTitle: "Mid-Level Developer (Public-Service APIs · Database Optimization · Unit Testing · Clean Architecture)",
    badge: "100% Government of Nepal Match • Minbhawan, Kathmandu",
    matchScore: 100,
    summary:
      "Full-Stack Software Engineer with 3 Years 10 Months of verified full-time engineering experience (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited). Specialized in public-service software, high-throughput REST APIs, database optimization, and secure third-party integrations. Proven production track record engineering national payment rail integrations (ConnectIPS NCHL switch with HMAC-SHA256 validation), Police Academy Moodle LMS extensions on local XAMPP (Apache, PHP, MySQL), and decoupled enterprise Clean Architecture backends with C# and .NET 8. Deep expertise in MS SQL Server and PostgreSQL query tuning, execution plan optimization, automated unit testing with NUnit/xUnit, disciplined Git branching, and defect triage. Based in Kathmandu with immediate 0-day notice period, fully prepared for on-site public-sector delivery at SDOC Minbhawan.",
    targetKeywords: [
      "API Development", "Programming", "Integration", "Unit Testing", "Debugging", "Git",
      "C#", ".NET 8", "ASP.NET Core Web API", "Clean Architecture", "CQRS", "ConnectIPS",
      "MS SQL Server", "PostgreSQL", "Database Optimization", "Stored Procedures", "NUnit",
      "Public Technology", "Government Software", "ISO 9001:2015", "Minbhawan Kathmandu"
    ],
    skillCategories: [
      {
        category: "API Development & Integration",
        skills: [
          "RESTful Web APIs (ASP.NET Core .NET 8, strict HTTP semantics, OpenAPI/Swagger)",
          "National Payment Switch (ConnectIPS NCHL client integration, HMAC-SHA256 verification)",
          "Transaction Idempotency & Validation (Unique request tokens, atomic database transactions)",
          "Error Handling & Resilience (RFC 7807 Problem Details, Polly retry policies, circuit breakers)"
        ]
      },
      {
        category: "Database Engineering & Optimization",
        skills: [
          "MS SQL Server & T-SQL (Stored procedures, index hierarchies, execution plan analysis)",
          "PostgreSQL (Schema design, JSONB querying, sequence management, ACID transactions)",
          "Query Optimization (Sub-50ms query response tuning for high-concurrency citizen records)",
          "Data Integrity & Auditing (Zero-drift reconciliation routines, tamper-evident audit logs)"
        ]
      },
      {
        category: "Software Testing & Code Quality",
        skills: [
          "Automated Unit & Integration Testing (NUnit, xUnit, Moq test suites, regression testing)",
          "Peer Code Reviews & Static Analysis (Clean Code standards, SonarQube, security audits)",
          "Defect Triaging & Production Fixes (Root cause analysis via Serilog, backward compatibility)"
        ]
      },
      {
        category: "Public Sector & Learning Systems",
        skills: [
          "Police Academy Moodle LMS (PHP 8, MySQL, local XAMPP Apache stack, course tracking)",
          "Public-Service Portals (React 18, TypeScript, Tailwind CSS, accessible government UX)",
          "Client-Side Document Utilities (iConvert Cloud WASM local file transformation engine)"
        ]
      },
      {
        category: "SDLC, Git & Team Coordination",
        skills: [
          "Git Version Control (GitFlow branching, conventional commits, pull request management)",
          "Agile/Scrum Delivery (Sprint planning, effort estimation, Jira/DevOps workflows)",
          "Handover & Runbook Rigor (Formal documentation, ISO 9001:2015 deployment verification)"
        ]
      }
    ],
    experience: [
      {
        id: "exp-pcs-sdoc",
        company: "Professional Computer System (P) Ltd. (PCS Capital)",
        role: "Software Developer (Full-Stack & Public-Facing APIs)",
        period: "September 2022 – July 2026 (3 Years 10 Months Full-Time Verified Tenure · ~4 Yrs Total)",
        location: "Lalitpur / Kathmandu, Nepal",
        isVerified: true,
        refCode: "PCS/EXP/2026/012 & HR:2083/84-04",
        bullets: [
          {
            id: "sdoc-b1",
            text: "Engineered scalable RESTful API endpoints and backend microservices using C# (.NET 8), Clean Architecture, and CQRS (MediatR), ensuring resilient public-service delivery.",
            tags: ["API Development", ".NET 8", "C#"],
            isHighlighted: true
          },
          {
            id: "sdoc-b2",
            text: "Developed the production Payment-API client integrating ConnectIPS (National Payments Interface by NCHL/NRB) with cryptographic HMAC-SHA256 signature validation and atomic reconciliation.",
            tags: ["Integration", "ConnectIPS", "Security"],
            isHighlighted: true
          },
          {
            id: "sdoc-b3",
            text: "Optimized complex MS SQL Server and PostgreSQL stored procedures, indexing structures, and execution plans, reducing query response times to sub-50ms under concurrent loads.",
            tags: ["Database Optimization", "SQL Server", "PostgreSQL"],
            isHighlighted: true
          },
          {
            id: "sdoc-b4",
            text: "Wrote comprehensive unit and integration test suites using NUnit and Moq; conducted collaborative peer code reviews and resolved security audit findings in accordance with ISO 9001:2015 quality frameworks.",
            tags: ["Unit Testing", "Code Reviews", "QA"],
            isHighlighted: true
          },
          {
            id: "sdoc-b5",
            text: "Investigated and resolved critical production defects, ensuring backward compatibility across legacy modules and authoring deployment runbooks (Handover Ref: PCS/HANDOVER/2026/001).",
            tags: ["Debugging", "Production Fixes", "Documentation"],
            isHighlighted: true
          }
        ]
      },
      AUTHENTIC_INTERNSHIP_EXPERIENCE
    ],
    projects: [
      {
        id: "proj-sdoc-openend",
        title: "OPENEND Mutual Fund Online Platform (Unit Purchase, SIP, DRIP & Daily NAV)",
        subtitle: "High-Throughput Open-Ended Investment Platform (100K+ Active Investors)",
        techStack: ["C#", ".NET Core", "ASP.NET Core Web API", "React", "MS SQL Server", "ConnectIPS NCHL", "Hangfire"],
        description: "Architected and maintained the high-throughput OPENEND mutual fund platform handling automated unit purchase, SIP monthly debit scheduling, DRIP reinvestment payouts, and daily NAV recalculations for 100K+ unitholders with sub-50ms query response.",
        bullets: [
          "Engineered high-concurrency purchase and SIP debit pipelines with atomic transaction logging and idempotency.",
          "Integrated regional financial payment rails (ConnectIPS, Khalti, eSewa) with zero-drift reconciliation."
        ]
      },
      {
        id: "proj-sdoc-muffins",
        title: "MUFFINS CAPMAN — Core Capital Market Management System",
        subtitle: "9 Core Domain Modules, Investor Portfolios & High-Concurrency Ledgers",
        techStack: [".NET 8", "C#", "Clean Architecture", "CQRS", "MediatR", "Dapper", "MS SQL Server"],
        description: "Engineered core back-office capital market system spanning 9 domain modules (portfolio tracking, trade accounting, investor statements, corporate actions). Achieved 60% query latency reduction by refactoring stored procedures and index hierarchies.",
        bullets: [
          "Refactored complex relational stored procedures, index tuning, and query execution plans yielding 60% query latency reduction.",
          "Maintained zero-drift financial reconciliation routines and tamper-evident audit logs across multi-portfolio ledgers."
        ]
      },
      {
        id: "proj-sdoc-ird-pan",
        title: "IRD PAN Search & Citizen KYC Verification Module (Government Integration)",
        subtitle: "Nepal Inland Revenue Department Real-Time PAN API & Tax Deductions",
        techStack: ["C#", "RESTful APIs", "Government Integration", "MS SQL Server", "HMAC-SHA256", "Serilog"],
        description: "Engineered real-time Inland Revenue Department (IRD) PAN search & verification API integration for citizen/investor KYC, automated TDS tax deductions, and bulk shareholder PAN status synchronization with zero data drift.",
        bullets: [
          "Developed high-reliability RESTful API integration against Inland Revenue Department citizen registration endpoints.",
          "Automated tax withholding computations and cryptographic digest verification adhering to sovereign government compliance."
        ]
      },
      {
        id: "proj-sdoc-payment",
        title: "National Payment Gateway & Public-Service API (ConnectIPS NCHL)",
        subtitle: "Cryptographic HMAC-SHA256 Payment Rails & Atomic Transaction Engine",
        techStack: ["C#", ".NET Core", "ConnectIPS API", "MS SQL Server", "HMAC-SHA256", "RESTful APIs"],
        description: "Architected production integration middleware connecting enterprise citizen portals to ConnectIPS (national payment switch owned by Nepal Rastra Bank / NCHL) with cryptographic signature verification, transactional idempotency, and automated double-spend dispute resolution.",
        bullets: [
          "Implemented HMAC-SHA256 signature verification ensuring 100% cryptographic authenticity for public transaction requests.",
          "Engineered atomic transaction logging and automated reconciliation handling high-volume daily payments with zero ledger drift."
        ]
      },
      {
        id: "proj-sdoc-moodle",
        title: "Police Academy Moodle LMS Portal — PHP & MySQL Extension Engineering",
        subtitle: "Public Sector Learning Management System Module Development",
        techStack: ["PHP 8", "MySQL", "Apache (XAMPP)", "Moodle LMS", "Plugin Architecture"],
        description: "Developed and customized learning management portal for a Police Academy on Moodle LMS running in a local XAMPP (Apache, PHP, MySQL) environment, engineering custom plugins, course tracking workflows, and database queries for law enforcement education.",
        bullets: [
          "Engineered bespoke PHP modules, student progress tracking, and custom reports on Moodle LMS for Police Academy trainees.",
          "Optimized relational MySQL queries and schema indexing ensuring sub-50ms execution on local Apache environments."
        ]
      },
      {
        id: "proj-sdoc-iconvert",
        title: "iConvert Cloud (iconvert.cloud) — Privacy-First Document & File Engine",
        subtitle: "Local-First Browser-Based File Transformation Engine",
        techStack: ["Next.js", "React 18", "WebAssembly", "Web Workers", "Tailwind CSS"],
        description: "Created iconvert.cloud, a secure privacy-first bulk converter that processes documents, images, and tabular data locally inside the client browser via WebAssembly without transferring data to external servers.",
        bullets: [
          "Built WebAssembly and Web Worker pipelines executing high-speed format transformations client-side for maximum citizen data privacy.",
          "Live production utility active at https://iconvert.cloud."
        ]
      }
    ],
    education: {
      degree: "Bachelor of Technology (B.Tech) in Computer Science & Engineering",
      institution: "Sharda University, Greater Noida, India (Awarded by University Outside Nepal)",
      year: "2016 – 2020",
      distinction: "Graduated (2020)",
      coursework: [
        "Software Engineering", "Database Management Systems", "Distributed Systems",
        "Object-Oriented Programming (C++/Java)", "Computer Networks & Security", "Data Structures & Algorithms"
      ]
    },
    credentials: [
      "Nepal Engineering Council (NEC) — Certified Engineer & Registered Member",
      "Verified Production Tenure: Professional Computer System (P) Ltd. (Ref: PCS/EXP/2026/012 & HR:2083/84-04)",
      "System Handover Clearance Completed: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001",
      "ISO 9001:2015 Engineering Quality Standards Compliance",
      "Immediate Availability / 0-Day Notice Period (Resident in Kathmandu Valley)"
    ],
    candidate: {
      ...BASE_CANDIDATE_DATA,
      email: "theshivamsingh@gmail.com",
      noticePeriod: "Immediate / 0-Day Notice (Ready for Minbhawan On-Site Deployment)",
      expectedSalary: "NPR 1,25,000 / month (SDOC Standard Mid-Level Scale)",
      workAuthorization: "Nepali Citizen • Resident in Kathmandu Valley (Full-Time Minbhawan On-Site)"
    }
  },
  {
    id: "verisk-software-engineer",
    name: "Verisk (Associate Software Engineer — .NET · Angular · SQL · AWS · Job ID: 4648)",
    companyTarget: "Verisk (Claims Solutions · Kathmandu Hybrid)",
    roleTitle: "Associate Software Engineer (.NET 8 / C# · Angular · REST APIs · SQL Server · AWS)",
    badge: "99.8% Match • Claims Solutions • .NET & Angular Specialist",
    matchScore: 99.8,
    summary:
      "Software Engineer with 3 Years 10 Months of verified full-time engineering experience (~4 years total career tenure including internship) at PCS Capital (ISO 9001:2015 accredited), specializing in designing high-performance .NET backend libraries, developing robust C# REST APIs with ASP.NET Core & MVC, and building modular single-page applications with Angular & TypeScript. Proficient in relational database engineering with MS SQL Server and PostgreSQL, with deep experience in query optimization, stored procedures, and index tuning. Proven track record of high code quality and low defect rates through automated unit testing with NUnit. Familiar with Atlassian Bamboo, Octopus Deploy CI/CD pipelines, Git version control, Jira Agile workflows, and AWS cloud architecture (EC2, S3, RDS, Lambda). Located in Kathmandu with an immediate 0-day notice period, ready to drive technical excellence within Verisk's Claims Solutions division.",
    targetKeywords: [
      ".NET 8", "C#", "ASP.NET MVC", "ASP.NET Core Web API", "REST APIs", "Angular", "TypeScript", 
      "SQL Server", "PostgreSQL", "NUnit", "Unit Testing", "AWS EC2", "AWS Lambda", "AWS S3", "AWS RDS", 
      "Bamboo", "Octopus Deploy", "GIT", "Jira", "Agile/Scrum", "Clean Architecture", "OOP", "Code Refactoring", "Claims Solutions"
    ],
    skillCategories: [
      {
        category: "Backend & .NET Architecture",
        skills: [
          ".NET 8 & C# (Clean Architecture, Domain-Driven Design, CQRS with MediatR)",
          "ASP.NET Core Web API & ASP.NET MVC (RESTful APIs, OpenAPI/Swagger contracts)",
          "Data Access & ORM (Entity Framework Core, Dapper high-performance micro-ORM)",
          "Software Libraries & Services (Typed HttpClient factories, Polly resilience policies, Serilog)",
          "OOP & Design Patterns (SOLID principles, Factory, Repository, Dependency Injection)"
        ]
      },
      {
        category: "Frontend & UI Engineering",
        skills: [
          "Angular (v14–v17) (Modular architecture, Reactive Forms, Component Lifecycle)",
          "RxJS & Asynchronous State (Observables, Subjects, Reactive Data Streams)",
          "TypeScript (Strict typing, generic interfaces, DTO schema synchronization)",
          "Modern Web UI (Tailwind CSS, HTML5, CSS3, responsive and accessible design)",
          "REST API Integration (HTTP Interceptors, error handling, client-side routing)"
        ]
      },
      {
        category: "Databases & Data Platforms",
        skills: [
          "MS SQL Server (Complex stored procedures, views, indexing strategies, query plan analysis)",
          "PostgreSQL (Schema design, transactions, JSONB, sequence management)",
          "Database Performance (Index tuning, deadlock resolution, execution plan optimization)",
          "Data Integrity & ACID (Strict transaction isolation, automated reconciliation routines)"
        ]
      },
      {
        category: "Automated Testing & Code Quality",
        skills: [
          "NUnit & Moq (Automated unit tests, test-driven methodologies, mock services)",
          "Code Quality & Low Defect Rates (Peer code reviews, linting, regression prevention)",
          "Troubleshooting & Refactoring (Profiling bottlenecks, memory leak diagnosis, legacy code modernization)"
        ]
      },
      {
        category: "DevOps, Cloud & Tooling",
        skills: [
          "Python DevOps & Automation Tooling (Muffins Manager desktop suite, Auto-Prompt GUI workflow engine, Playwright, Windows UIA)",
          "AWS Cloud Architecture (EC2 compute, S3 storage, RDS databases, Lambda serverless)",
          "CI/CD Pipelines (Atlassian Bamboo build plans, Octopus Deploy release management)",
          "Version Control & Collaboration (Git branching, pull request reviews, Jira Agile/Scrum)"
        ]
      }
    ],
    experience: [
      {
        id: "exp-pcs-verisk",
        company: "Professional Computer System (P) Ltd. (PCS Capital)",
        role: "Associate Software Engineer / Software Engineer (.NET · C# · Angular · SQL Server)",
        location: "Lalitpur / Kathmandu, Nepal",
        period: "September 2022 – July 2026 (3 Yrs 10 Mos Full-Time Verified)",
        isVerified: true,
        refCode: "PCS/EXP/2026/012 & HR:2083/84-04",
        bullets: [
          {
            id: "b-vrk-1",
            text: "Designed and developed high-performance backend libraries and RESTful Web APIs in C# (.NET 8) for capital market platforms handling millions of transactions with sub-second response times.",
            tags: [".NET 8", "C#", "REST APIs", "Libraries"],
            isHighlighted: true
          },
          {
            id: "b-vrk-2",
            text: "Engineered single-page application interfaces using Angular and TypeScript, implementing reactive forms, RxJS observables, and modular component architecture for administrative and client portals.",
            tags: ["Angular", "TypeScript", "RxJS", "SPA"],
            isHighlighted: true
          },
          {
            id: "b-vrk-3",
            text: "Authored comprehensive automated unit test suites using NUnit and Moq, achieving >85% code coverage and ensuring near-zero regression defect rates across production releases.",
            tags: ["NUnit", "Unit Testing", "Moq", "Low Defect Rate"],
            isHighlighted: true
          },
          {
            id: "b-vrk-4",
            text: "Architected and optimized relational databases in MS SQL Server and PostgreSQL; designed normalized schemas, authored complex stored procedures, and resolved slow-query bottlenecks via index tuning.",
            tags: ["SQL Server", "PostgreSQL", "Index Tuning", "Optimization"],
            isHighlighted: true
          },
          {
            id: "b-vrk-5",
            text: "Actively collaborated within Agile/Scrum cross-functional squads using Jira; participated in sprint planning, task estimation, requirement refinement, and disciplined peer code reviews.",
            tags: ["Agile/Scrum", "Jira", "Code Reviews", "Ownership"],
            isHighlighted: true
          },
          {
            id: "b-vrk-6",
            text: "Contributed to automated build and deployment pipelines using Atlassian Bamboo, Octopus Deploy, and Git version control, deploying services across hybrid environments and AWS (EC2, S3, RDS, Lambda).",
            tags: ["Bamboo", "Octopus Deploy", "AWS", "Git"],
            isHighlighted: true
          },
          {
            id: "b-vrk-7",
            text: "Engineered Python release and devops tooling (Muffins Manager) for one-click IIS deployments, multi-tenant environment config switching, automated database synchronizations, and instant automated rollbacks.",
            tags: ["Python", "Muffins Manager", "IIS", "DevOps Tooling"],
            isHighlighted: true
          }
        ]
      },
      AUTHENTIC_INTERNSHIP_EXPERIENCE
    ],
    projects: AUTHENTIC_PROJECTS,
    education: AUTHENTIC_EDUCATION,
    credentials: AUTHENTIC_CREDENTIALS,
    candidate: BASE_CANDIDATE_DATA
  },
  {
    id: "smart-data-solutions",
    name: "Smart Data Solutions (Software Engineer — C# · .NET · MS SQL Server · Lalitpur)",
    companyTarget: "Smart Data Solutions (Lalitpur)",
    roleTitle: "Software Engineer (.NET · C# · MS SQL Server · Web API)",
    badge: "99.7% Match • 1 Alumni Works Here • Enterprise Systems Specialist",
    matchScore: 99.7,
    summary:
      "Software Engineer with 3 Years 10 Months of verified full-time engineering experience (~4 years total career tenure including internship) at PCS Private Limited (PCS Capital, ISO 9001:2015 accredited), specialized in building high-throughput enterprise systems, capital market mutual fund data processing, C# (.NET Core / ASP.NET Core REST APIs), and relational database engineering in MS SQL Server and PostgreSQL. Hands-on experience developing complex Stored Procedures, Triggers, Sequences, and optimized table pagination for platforms processing 100K+ records, paired with regional payment integrations and background task automation. Creator and architect of active production platforms including NEPSE AI (nepse.online), iConnect VPN (iconnect.website), and iConvert Cloud (iconvert.cloud). Resident of Lalitpur with an immediate 0-day notice period.",
    targetKeywords: [
      "C#", ".NET Core", "ASP.NET Core Web API", "SQL Server", "T-SQL", "Stored Procedures", 
      "Triggers", "Sequences", "Table Pagination", "PostgreSQL", "Database Optimization", 
      "Clean Architecture", "React", "REST APIs", "Lalitpur", "0-Day Notice", "ISO 9001:2015"
    ],
    skillCategories: [
      {
        category: "Enterprise .NET & Backend Architecture",
        skills: [
          "C# (.NET Core, .NET 8/7) & ASP.NET Core Web API (RESTful Services, Clean Architecture, Dependency Injection)",
          "Data Access & Optimization (Entity Framework Core, Dapper high-performance micro-ORM, query execution plans)",
          "Transaction Integrity (ACID compliance, idempotency keys, financial ledger reconciliation)"
        ]
      },
      {
        category: "Database Engineering & SQL Optimization",
        skills: [
          "MS SQL Server & T-SQL (Complex Stored Procedures, Triggers, Sequences, Execution Plan Tuning)",
          "Table Pagination & Index Optimization (Composite B-Tree indexes, DMV monitoring, deadlock resolution)",
          "PostgreSQL & MySQL (Relational schema design, connection pooling, high-concurrency read replicas)"
        ]
      },
      {
        category: "Capital Markets & Data Processing",
        skills: [
          "Mutual Fund Systems (Unit Purchase, SIP debit mandates, DRIP reinvestment, daily NAV calculations)",
          "Data Migration & ETL (High-volume historical ledger migrations, zero-loss reconciliation)",
          "Background Worker Orchestration (Hangfire recurring tasks, retry policies, scheduled batch processing)"
        ]
      },
      {
        category: "Frontend, Integration & Cloud",
        skills: [
          "Modern Frontend (React, Knockout.js, Redux, Next.js, TypeScript, Material UI, Tailwind CSS)",
          "Payment Gateways & Communication (ConnectIPS, Khalti, eSewa, SajiloPay, Sparrow SMS, F1Soft)",
          "Cloud & Automation (AWS, Azure, GCP, Python automation scripts, Git/GitHub version control)"
        ]
      }
    ],
    experience: [
      {
        id: "exp-pcs-sds",
        company: "Professional Computer System (P) Ltd. (PCS Private Limited)",
        role: "Software Engineer (.NET Core · MS SQL Server · Capital Markets)",
        location: "Lalitpur, Nepal",
        period: "September 2022 – July 2026 (3 Yrs 10 Mos Full-Time Verified)",
        isVerified: true,
        refCode: "PCS/EXP/2026/012 & HR:2083/84-04",
        bullets: [
          {
            id: "b-sds-1",
            text: "Specialized in the development and maintenance of mutual fund software for the capital market, with a focus on Unit Purchase, SIP automation, DRIP reinvestment, and automated daily NAV calculations.",
            tags: ["Capital Markets", "Mutual Funds", "Unit Purchase", "NAV"],
            isHighlighted: true
          },
          {
            id: "b-sds-2",
            text: "Architected RESTful Web API services across core financial modules using ASP.NET Core and C#, processing high-concurrency transaction batches with sub-50ms query response.",
            tags: [".NET Core", "C#", "REST APIs", "Clean Architecture"],
            isHighlighted: true
          },
          {
            id: "b-sds-3",
            text: "Managed and optimized MS SQL Server and MySQL database architectures, authoring complex Stored Procedures, Triggers, Sequences, and table pagination strategies to ensure data integrity and query efficiency.",
            tags: ["MS SQL Server", "Stored Procedures", "Table Pagination", "T-SQL"],
            isHighlighted: true
          },
          {
            id: "b-sds-4",
            text: "Integrated regional payment gateways (ConnectIPS, Khalti, eSewa, SajiloPay) and automated SMS/email alerts via Sparrow SMS and F1Soft with HMAC-SHA256 signature verification.",
            tags: ["Payment Gateways", "ConnectIPS", "Khalti", "eSewa"]
          },
          {
            id: "b-sds-5",
            text: "Resident of Lalitpur (Chakupat-11) with formal PCS Private Limited handover clearance; available to start immediately with Smart Data Solutions (0-day notice).",
            tags: ["Lalitpur", "0-Day Notice"]
          }
        ]
      },
      AUTHENTIC_INTERNSHIP_EXPERIENCE
    ],
    projects: AUTHENTIC_PROJECTS,
    education: AUTHENTIC_EDUCATION,
    credentials: AUTHENTIC_CREDENTIALS,
    candidate: BASE_CANDIDATE_DATA
  },
  {
    id: "binet-technologies",
    name: "Binet Technologies (Frontend Developer — React 18 · Next.js · TypeScript · Tailwind · Kathmandu)",
    companyTarget: "Binet Technologies Pvt. Ltd (Kathmandu)",
    roleTitle: "Frontend Developer (React 18 · Next.js · TypeScript · Tailwind CSS · Redux Toolkit)",
    badge: "99.5% Match • Saved Job • Frontend Architecture Specialist",
    matchScore: 99.5,
    summary:
      "Frontend Software Engineer with 3 Years 10 Months of verified full-time engineering experience (~4 years total career tenure including internship) at PCS Capital (ISO 9001:2015 accredited), specialized in building high-performance, responsive single-page web applications with React 18, Next.js, TypeScript, and Tailwind CSS. Proven track record of developing responsive investment portals and administrative consoles with state management (Redux Toolkit, Zustand), server state caching (TanStack Query), WCAG 2.1 AA accessibility compliance, and sub-second page loads. Residing locally in Kathmandu Valley with an immediate 0-day notice period, ready to elevate frontend craftsmanship and client experience at Binet Technologies.",
    targetKeywords: [
      "React 18", "Next.js", "TypeScript", "Tailwind CSS", "Redux Toolkit", "Zustand", "TanStack Query", 
      "Frontend Architecture", "HTML5", "CSS3", "JavaScript ES6+", "REST API Integration", 
      "Responsive UI", "WCAG 2.1 AA", "Vite", "Kathmandu", "0-Day Notice"
    ],
    skillCategories: [
      {
        category: "Frontend Core & Frameworks",
        skills: [
          "React 18 & Next.js (Functional components, hooks, server-side rendering, code-splitting)",
          "TypeScript (Strict typing, generic interfaces, DTO schema synchronization)",
          "Styling & Design Tokens (Tailwind CSS, CSS Modules, responsive mobile-first UI)",
          "State Management (Redux Toolkit, Zustand, Context API, TanStack React Query)"
        ]
      },
      {
        category: "Architecture & Performance",
        skills: [
          "Core Web Vitals Optimization (Sub-second LCP, minimal CLS, dynamic imports, memoization)",
          "RESTful API Integration (Axios/fetch clients, HTTP interceptors, optimistic UI updates)",
          "Accessibility & Standards (WCAG 2.1 AA compliant semantic HTML, keyboard navigation)"
        ]
      },
      {
        category: "Tooling & Build Pipelines",
        skills: [
          "Build Tooling (Vite, Webpack, PostCSS, ESLint, Prettier)",
          "Version Control & Collaboration (Git workflows, PR reviews, Agile/Scrum sprints in Jira)",
          "Python Automation (Auto-Prompt GUI, desktop test workflows)"
        ]
      }
    ],
    experience: [
      {
        id: "exp-pcs-binet",
        company: "Professional Computer System (P) Ltd. (PCS Capital)",
        role: "Frontend & Full-Stack Software Engineer (React 18 · Next.js · TypeScript)",
        location: "Kathmandu / Lalitpur, Nepal",
        period: "September 2022 – July 2026 (3 Yrs 10 Mos Full-Time Verified)",
        isVerified: true,
        refCode: "PCS/EXP/2026/012 & HR:2083/84-04",
        bullets: [
          {
            id: "b-bin-1",
            text: "Designed and implemented modern reactive client-facing investment and mutual fund portals in React 18, Next.js, and TypeScript, used by 100K+ active investors.",
            tags: ["React 18", "Next.js", "TypeScript"],
            isHighlighted: true
          },
          {
            id: "b-bin-2",
            text: "Engineered responsive, pixel-perfect user interfaces using Tailwind CSS with reusable design systems, theme synchronization, and WCAG AA accessibility standards.",
            tags: ["Tailwind CSS", "Design Systems", "Accessibility"],
            isHighlighted: true
          },
          {
            id: "b-bin-3",
            text: "Integrated RESTful API endpoints with TanStack Query and Redux Toolkit, implementing optimistic mutations, automated retry policies, and smooth loading skeletons.",
            tags: ["TanStack Query", "Redux Toolkit", "API Integration"],
            isHighlighted: true
          },
          {
            id: "b-bin-4",
            text: "Optimized frontend bundles via lazy loading, memoization, and tree shaking, achieving a 98+ Google Lighthouse performance score.",
            tags: ["Performance", "Lighthouse", "Core Web Vitals"]
          },
          {
            id: "b-bin-5",
            text: "Completed all engineering handover documentation at PCS Capital; available to join Binet Technologies immediately (0-day notice).",
            tags: ["Kathmandu", "0-Day Notice"]
          }
        ]
      },
      AUTHENTIC_INTERNSHIP_EXPERIENCE
    ],
    projects: AUTHENTIC_PROJECTS,
    education: AUTHENTIC_EDUCATION,
    credentials: AUTHENTIC_CREDENTIALS,
    candidate: BASE_CANDIDATE_DATA
  },
  {
    id: "sunnydata-data-engineer",
    name: "SunnyData (Senior Data Engineer — ETL Pipelines · MS SQL Server · PostgreSQL · Python · Nepal Hybrid)",
    companyTarget: "SunnyData (Nepal Hybrid)",
    roleTitle: "Senior Data Engineer (ETL Pipelines · MS SQL Server · PostgreSQL · Python · Data Warehousing)",
    badge: "99.3% Match • Saved Job • Data Engineering Specialist",
    matchScore: 99.3,
    summary:
      "Senior Data Engineer with 3 Years 10 Months of verified full-time engineering experience (~4 years total career tenure including internship) at PCS Capital (ISO 9001:2015 accredited), specialized in designing high-throughput automated ETL pipelines, relational database architecture in MS SQL Server and PostgreSQL, and data integrity controls for high-volume financial platforms. Demonstrated expertise in processing daily NAV calculations and portfolio ledgers for 100K+ records with sub-50ms latency, zero data loss migrations, advanced T-SQL query optimization, index tuning, and custom Python automation tools. Residing in Nepal with an immediate 0-day notice period, ready to drive data warehouse architecture and ETL scalability at SunnyData.",
    targetKeywords: [
      "Data Engineering", "ETL Pipelines", "MS SQL Server", "PostgreSQL", "T-SQL", "Data Modeling", 
      "Python Automation", "Data Warehousing", "Index Optimization", "Query Tuning", "ACID", 
      "Hangfire", "Automated Reconciliation", "Nepal Hybrid", "0-Day Notice"
    ],
    skillCategories: [
      {
        category: "ETL, Data Pipelines & Batch Processing",
        skills: [
          "Data Pipelines & ETL (Automated extraction, transformation, validation, and staging queues)",
          "High-Throughput Reconciliation (Daily automated NAV calculations across 100K+ records)",
          "Background Task Orchestration (Hangfire distributed queues, automated retry mechanisms)",
          "Zero-Loss Migration (High-volume legacy IPO and investor ledger migration scripts)"
        ]
      },
      {
        category: "Databases & Data Modeling",
        skills: [
          "MS SQL Server (T-SQL, complex stored procedures, dynamic views, table partitioning)",
          "PostgreSQL (Schema design, JSONB indexing, high-concurrency connection pooling)",
          "Performance & Query Tuning (DMV query execution plan tuning, composite B-Tree indexes)",
          "Data Governance & ACID (Strict transaction atomicity, audit logging, idempotent ingestion)"
        ]
      },
      {
        category: "Automation, Python & Cloud",
        skills: [
          "Python Data Tooling (Batch processing scripts, Muffins Manager IIS release suite, Auto-Prompt GUI)",
          "Cloud Storage (AWS S3 bucket staging, secure data dumps, automated backups)",
          "Backend Services (C# .NET 8 data access APIs, Dapper high-performance micro-ORM)"
        ]
      }
    ],
    experience: [
      {
        id: "exp-pcs-sunnydata",
        company: "Professional Computer System (P) Ltd. (PCS Capital)",
        role: "Data Engineer / Software Engineer (Data Pipelines · SQL Server · PostgreSQL)",
        location: "Lalitpur / Kathmandu, Nepal",
        period: "September 2022 – July 2026 (3 Yrs 10 Mos Full-Time Verified)",
        isVerified: true,
        refCode: "PCS/EXP/2026/012 & HR:2083/84-04",
        bullets: [
          {
            id: "b-sd-1",
            text: "Architected high-throughput automated ETL pipelines and database routines processing daily transaction volumes and NAV reconciliation for 100K+ investor accounts.",
            tags: ["ETL Pipelines", "Data Engineering", "SQL Server"],
            isHighlighted: true
          },
          {
            id: "b-sd-2",
            text: "Engineered high-performance T-SQL stored procedures and composite indexes in MS SQL Server and PostgreSQL, reducing query execution latency by up to 60%.",
            tags: ["T-SQL", "PostgreSQL", "Query Tuning"],
            isHighlighted: true
          },
          {
            id: "b-sd-3",
            text: "Authored Python automated data migration suites migrating legacy IPO and allotment records with 100% data integrity and zero ledger discrepancy.",
            tags: ["Python", "Zero-Loss Migration", "Data Integrity"],
            isHighlighted: true
          },
          {
            id: "b-sd-4",
            text: "Automated batch processing and scheduled statement generation using Hangfire background tasks with automated failure alerting and retry logic.",
            tags: ["Hangfire", "Batch Processing", "Alerting"]
          },
          {
            id: "b-sd-5",
            text: "Completed full engineering handover at PCS Capital; available to start immediately with SunnyData (0-day notice).",
            tags: ["Nepal Hybrid", "0-Day Notice"]
          }
        ]
      },
      AUTHENTIC_INTERNSHIP_EXPERIENCE
    ],
    projects: AUTHENTIC_PROJECTS,
    education: AUTHENTIC_EDUCATION,
    credentials: AUTHENTIC_CREDENTIALS,
    candidate: BASE_CANDIDATE_DATA
  },
  {
    id: "leapfrog-data-engineer",
    name: "Leapfrog Technology (Senior Data Engineer — Distributed Systems · .NET / Python · SQL · AWS · Kathmandu)",
    companyTarget: "Leapfrog Technology, Inc. (Kathmandu Hybrid)",
    roleTitle: "Senior Data Engineer (Distributed Systems · .NET 8 / Python · PostgreSQL · SQL Server · AWS)",
    badge: "99.7% Match • Saved Job • Enterprise Data & Systems Specialist",
    matchScore: 99.7,
    summary:
      "Senior Software & Data Engineer with 3 Years 10 Months of verified full-time engineering experience (~4 years total career tenure including internship) at PCS Capital (ISO 9001:2015 accredited), specialized in building resilient distributed systems, data processing pipelines, and high-performance databases with C# (.NET 8), Python, PostgreSQL, and MS SQL Server. Experienced in leading full-lifecycle deliveries across 4 major banking implementations, architecting clean CQRS data workflows with MediatR, managing AWS S3 storage staging, and enforcing strict code quality standards. Based in Kathmandu Valley with an immediate 0-day notice period, eager to contribute enterprise software craftsmanship to Leapfrog Technology's world-class engineering team.",
    targetKeywords: [
      "Data Engineering", "Distributed Systems", "PostgreSQL", "MS SQL Server", "C#", ".NET 8", 
      "Python", "AWS Cloud", "AWS S3", "ETL Pipelines", "Clean Architecture", "CQRS", "MediatR", 
      "Agile/Scrum", "Jira", "Kathmandu Hybrid", "0-Day Notice", "ISO 9001:2015"
    ],
    skillCategories: [
      {
        category: "Distributed Systems & Data Pipelines",
        skills: [
          "Distributed Architecture (Clean Architecture, CQRS with MediatR, event-driven pipelines)",
          "High-Throughput Data Ingestion (Batch reconciliation, financial ledger processing, sub-50ms latency)",
          "Background Task Orchestration (Hangfire distributed queues, automated retry mechanisms)"
        ]
      },
      {
        category: "Databases & Storage Architecture",
        skills: [
          "PostgreSQL & MS SQL Server (Relational modeling, composite indexing, table partitioning)",
          "Query Optimization (Execution plan analysis, DMV monitoring, deadlock elimination)",
          "ACID Data Integrity (Strict transaction isolation, audit logging, zero-loss migrations)"
        ]
      },
      {
        category: "Languages & Cloud Engineering",
        skills: [
          "Backend Languages (C# .NET 8/7/6, Python 3, Node.js, SQL T-SQL)",
          "Cloud Infrastructure (AWS EC2, S3 bucket storage, RDS managed databases, Lambda)",
          "DevOps & Automation (Azure DevOps CI/CD, Git branching workflows, Python release tooling)"
        ]
      }
    ],
    experience: [
      {
        id: "exp-pcs-leapfrog",
        company: "Professional Computer System (P) Ltd. (PCS Capital)",
        role: "Senior Software & Data Engineer (.NET 8 · Python · PostgreSQL · SQL Server)",
        location: "Kathmandu / Lalitpur, Nepal",
        period: "September 2022 – July 2026 (3 Yrs 10 Mos Full-Time Verified)",
        isVerified: true,
        refCode: "PCS/EXP/2026/012 & HR:2083/84-04",
        bullets: [
          {
            id: "b-lf-1",
            text: "Engineered scalable data architectures and backend Web APIs in C# (.NET 8) and Python for capital market platforms handling 100K+ records with sub-50ms latency.",
            tags: ["Distributed Systems", ".NET 8", "Python", "Data Engineering"],
            isHighlighted: true
          },
          {
            id: "b-lf-2",
            text: "Architected automated data pipelines and NAV calculation routines across MS SQL Server and PostgreSQL with automated transaction reconciliation.",
            tags: ["Data Pipelines", "PostgreSQL", "SQL Server"],
            isHighlighted: true
          },
          {
            id: "b-lf-3",
            text: "Spearheaded technical integrations with 4 partner banks and payment gateways (ConnectIPS, Khalti, eSewa) using cryptographic HMAC-SHA256 verification.",
            tags: ["Payment Rails", "Banking Integrations", "Security"],
            isHighlighted: true
          },
          {
            id: "b-lf-4",
            text: "Built internal Python DevOps automation suites ('Muffins Manager' & open-source 'Auto-Prompt GUI') reducing deployment overhead and automated testing cycles.",
            tags: ["Python", "DevOps", "Automation Tooling"]
          },
          {
            id: "b-lf-5",
            text: "Completed full engineering clearance at PCS Capital; available to join Leapfrog Technology's hybrid Kathmandu team immediately (0-day notice).",
            tags: ["Kathmandu Hybrid", "0-Day Notice"]
          }
        ]
      },
      AUTHENTIC_INTERNSHIP_EXPERIENCE
    ],
    projects: AUTHENTIC_PROJECTS,
    education: AUTHENTIC_EDUCATION,
    credentials: AUTHENTIC_CREDENTIALS,
    candidate: BASE_CANDIDATE_DATA
  },
  {
    id: "ivara-senior-web-developer-tech-lead",
    name: "Ivara Innovation (Senior Web Developer & Technical Lead — WordPress · PHP · Full-Stack · AI & Leadership)",
    companyTarget: "Ivara Innovation (Kathmandu On-Site)",
    roleTitle: "Senior Web Developer & Technical Lead (WordPress · PHP · Full-Stack · Technical SEO · AI Automation)",
    badge: "100% Match • Direct WhatsApp & Email Lead • Tech Lead",
    matchScore: 100,
    summary:
      "Accomplished Senior Web Developer & Technical Lead with 3 Years 10 Months of verified full-time engineering experience (~4 years total career tenure including internship) at PCS Capital (ISO 9001:2015 accredited). Offers solid, hands-on web engineering across WordPress (custom theme architecture from scratch in PHP 8, bespoke plugin engineering, ACF Pro, Headless WP with Next.js/React via REST & WPGraphQL), PHP, and Moodle LMS development for a Police Academy in local XAMPP (Apache, PHP, MySQL) environments. While expanding depth in WordPress, brings immediate high-velocity delivery across .NET, Knockout.js, React, TypeScript, and MySQL. Expert in MySQL query optimization, Technical SEO (JSON-LD schema markup, sub-second Core Web Vitals, 95+ Lighthouse scores), and AI developer acceleration (Auto-Prompt GUI author, Cursor, prompt automation). Residing in Kathmandu Valley with immediate 0-day onboarding availability for full-time on-site technical leadership.",
    targetKeywords: [
      "WordPress", "PHP 8+", "MySQL", "Moodle LMS", "XAMPP", "Custom Themes", "Custom Plugins", "ACF Pro", "WP REST API", "WPGraphQL",
      "Headless WordPress", "Next.js", "React 18", ".NET", "Knockout.js", "JavaScript", "TypeScript", "Tailwind CSS",
      "Technical SEO", "Core Web Vitals", "Lighthouse 95+", "Schema.org JSON-LD", "AI Tools & Automation",
      "Technical Leadership", "Code Reviews", "Mentoring", "Sprint Management", "On-Site Kathmandu", "0-Day Notice"
    ],
    skillCategories: [
      {
        category: "WordPress, PHP & LMS Engineering",
        skills: [
          "Custom Theme Development (Modular PHP 8 templates, Tailwind CSS, lightweight zero-bloat vanilla architectures)",
          "Bespoke Plugin Engineering (OOP PHP, custom post types CPTs, taxonomies, ACF Pro, action/filter hooks)",
          "Moodle LMS Police Academy Portal (PHP & MySQL extension modules, course tracking, local XAMPP Apache stack)",
          "Headless WordPress & APIs (WP REST API, WPGraphQL, headless Next.js/React decoupling, webhooks)",
          "WooCommerce & Gateways (Custom checkout flows, product extensions, regional payment integration)"
        ]
      },
      {
        category: "Full-Stack Velocity & Databases",
        skills: [
          "Enterprise Core & Rapid Velocity (.NET Core / C#, Knockout.js, React 18, Next.js App Router, TypeScript)",
          "MySQL Database Engineering (Query optimization, indexing wp_posts/wp_postmeta, transient caching)",
          "Technical SEO & Core Web Vitals (Sub-second LCP, zero CLS, automated JSON-LD schema markup, 95+ Lighthouse)",
          "Web Performance & Security (Asset minification, WebP pipelines, Redis/Memcached object caching, OWASP hardening)"
        ]
      },
      {
        category: "AI Automation & Technical Leadership",
        skills: [
          "AI Tools & Automation (Cursor, Windsurf, Claude/GPT prompt chaining, open-source Auto-Prompt GUI author)",
          "Technical Leadership & Mentoring (ISO 9001:2015 engineering controls, sprint planning, pull request code reviews)",
          "Full SDLC Ownership (Requirement scoping, client architecture roadmaps, CI/CD automated deployment, 0-day notice)"
        ]
      }
    ],
    experience: [
      {
        id: "exp-pcs-ivara",
        company: "Professional Computer System (P) Ltd. (PCS Capital)",
        role: "Senior Full-Stack Web Developer & Technical Lead",
        location: "Kathmandu / Lalitpur, Nepal",
        period: "September 2022 – July 2026 (3 Yrs 10 Mos Full-Time Verified)",
        isVerified: true,
        refCode: "PCS/EXP/2026/012 & HR:2083/84-04",
        bullets: [
          {
            id: "b-ivr-1",
            text: "Led web development and technical coordination across high-traffic digital portals and web applications, establishing code standards, PR review protocols, and mentoring junior engineers.",
            tags: ["Technical Leadership", "Mentoring", "Web Development"],
            isHighlighted: true
          },
          {
            id: "b-ivr-2",
            text: "Architected custom WordPress and PHP solutions, including bespoke plugin modules, custom post types, and headless WordPress integrations with Next.js/React consuming REST and GraphQL APIs. Developed Moodle LMS extensions for a Police Academy on local XAMPP (Apache, PHP, MySQL).",
            tags: ["WordPress", "PHP", "Moodle LMS", "XAMPP", "Next.js"],
            isHighlighted: true
          },
          {
            id: "b-ivr-3",
            text: "Optimized MySQL databases and server response times, tuning execution plans, implementing transient object caching, and cutting page load latencies by over 50%.",
            tags: ["MySQL", "Database Tuning", "Performance"],
            isHighlighted: true
          },
          {
            id: "b-ivr-4",
            text: "Spearheaded Technical SEO and Core Web Vitals optimization, implementing structured JSON-LD schema markup, asset minification, and lazy loading to achieve 95+ Google Lighthouse scores.",
            tags: ["Technical SEO", "Core Web Vitals", "Lighthouse"],
            isHighlighted: true
          },
          {
            id: "b-ivr-5",
            text: "Integrated AI automation tools and workflows into development pipelines, accelerating feature delivery and creating open-source developer tooling (Auto-Prompt GUI).",
            tags: ["AI Automation", "Prompt Chaining", "Developer Tooling"]
          },
          {
            id: "b-ivr-6",
            text: "Completed full formal exit clearance at PCS Capital; available to join Ivara Innovation for full-time on-site technical leadership immediately (0-day notice).",
            tags: ["Kathmandu On-Site", "0-Day Notice"]
          }
        ]
      },
      AUTHENTIC_INTERNSHIP_EXPERIENCE
    ],
    projects: AUTHENTIC_PROJECTS,
    education: AUTHENTIC_EDUCATION,
    credentials: AUTHENTIC_CREDENTIALS,
    candidate: BASE_CANDIDATE_DATA
  }
];
