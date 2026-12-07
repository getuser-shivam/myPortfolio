/**
 * @file company-intelligence.ts
 * @description Master Dossier for Verified Employer (PCS Capital) and Target Enterprise Employers.
 * Provides authentic company data, ISO 9001:2015 certification references, platform architectures,
 * and pre-tailored matching profiles for top tech companies.
 */

export interface VerifiedEmployerData {
  companyName: string;
  tradingName: string;
  tagline: string;
  establishedYear: number;
  accreditation: string;
  headquarters: string;
  contactEmail: string;
  verificationPhone: string;
  website: string;
  overview: string;
  keyProducts: {
    name: string;
    description: string;
    shivamImpact: string;
    techStack: string[];
  }[];
  credentials: {
    type: string;
    reference: string;
    issueDate: string;
    signatory: string;
    designation: string;
    details: string;
  }[];
  handoverMilestones: {
    ref: string;
    title: string;
    date: string;
    deliverables: string[];
  }[];
}

export interface TargetCompanyData {
  id: string;
  name: string;
  domain: string;
  category: "fintech" | "enterprise" | "global" | "integration";
  location: string;
  website: string;
  careerEmail?: string;
  matchScore: number;
  targetRole: string;
  hiringManager: string;
  techStack: string[];
  whyMatch: string;
  keyHighlights: string[];
  howICanBeUseful?: string[];
  presetId?: string;
}

export const VERIFIED_EMPLOYER_PCS: VerifiedEmployerData = {
  companyName: "Professional Computer System (P) Ltd.",
  tradingName: "PCS Capital / Professional Computer System",
  tagline: "The Professional Partner for your Business Growth, Since 1988 • ISO 9001:2015 Certified",
  establishedYear: 1988,
  accreditation: "ISO 9001:2015 Quality Management Certified Software House",
  headquarters: "Bangalamukhi Marga Chakupat, Lalitpur-11, Nepal",
  contactEmail: "info@pcs.com.np",
  verificationPhone: "+977-1-5260111",
  website: "https://pcs.com.np",
  overview:
    "Professional Computer System (P) Ltd. (PCS) is one of Nepal's pioneering and most respected software engineering enterprises, operating continuously for over 38 years. PCS delivers mission-critical banking, merchant banking, capital markets, and financial enterprise solutions to major commercial banks, investment managers, and mutual funds across the nation under strict ISO 9001:2015 quality standards.",
  keyProducts: [
    {
      name: "OPENEND Mutual Fund Online Platform",
      description:
        "Comprehensive web platform for open-ended mutual funds enabling retail and institutional investors to execute unit purchase, systematic investment plans (SIP), and dividend reinvestments online.",
      shivamImpact:
        "Core architect for online unit purchase, SIP recurring debit engine, and automated dividend reinvestment (DRIP) modules. Implemented real-time transaction reconciliation, NAV calculation synchronizers, and audit logs with sub-50ms query latency.",
      techStack: [
        "C# (.NET 8/7)",
        "ASP.NET Core Web API",
        "Clean Architecture",
        "MS SQL Server",
        "Hangfire",
        "React",
        "Next.js",
        "ConnectIPS"
      ],
    },
    {
      name: "MUFFINS CAPMAN Capital Market System",
      description:
        "Institutional capital market and mutual fund management ERP handling portfolio tracking, daily NAV valuation, ledger accounting, unit-holder registries, and regulatory SEBON reporting.",
      shivamImpact:
        "Engineered 9 core domain modules, optimized heavy SQL execution plans cutting report generation by 60%, and created the 'Muffins Manager' Python release automation suite for one-click IIS deployments.",
      techStack: [
        "ASP.NET Web API",
        "MS SQL Server",
        "Dapper",
        "Entity Framework Core",
        "Three-tier Architecture",
        "Docker",
        "Python"
      ],
    },
    {
      name: "Multi-Rail Payment-API Gateway Client",
      description:
        "High-security reusable payment client library interfacing with Nepal Clearing House (ConnectIPS), Khalti, and eSewa for instant transaction verification and settlement.",
      shivamImpact:
        "Engineered reusable .NET 4.8 / Core client library with HMAC-SHA256 signature verification, idempotency tokens preventing double-spends, and automated retry mechanisms for network failures.",
      techStack: [
        "C# (.NET 4.8 / .NET Core)",
        "HMAC-SHA256",
        "ConnectIPS API",
        "eSewa API",
        "Khalti SDK",
        "RESTful Webhooks"
      ],
    },
    {
      name: "Automated Data Migration & ETL Engine",
      description:
        "Large-scale financial data synchronization suite transitioning legacy client data into modernized normalized relational schemas.",
      shivamImpact:
        "Built automated Python Tkinter and T-SQL synchronization pipelines that migrated 100K+ investor records and transaction ledgers with zero data loss and automated checksum validation.",
      techStack: ["Python", "T-SQL Stored Procedures", "SQL Server Integration", "ETL Pipelines"],
    },
  ],
  credentials: [
    {
      type: "Official Experience Certificate",
      reference: "PCS/EXP/2026/012 & HR:2083/84-04",
      issueDate: "28th September 2026",
      signatory: "Mahesh Manandhar",
      designation: "Chief Operating Officer (COO)",
      details:
        "Certifies 3 Years 10 Months of verified full-time software engineering tenure from September 2022 to July 2026 (~4 years total tenure including internship) as Full-Stack Software Engineer with exemplary conduct.",
    },
    {
      type: "Formal Engineering Handover Clearance",
      reference: "PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001",
      issueDate: "28th September 2026",
      signatory: "Dilip K. Raut & Mahesh Manandhar",
      designation: "Team Lead & Senior Architect / COO",
      details:
        "Formal verification confirming 100% completion of software handovers, documentation, source code repositories, and credentials with zero pending obligations.",
    },
    {
      type: "Technical Documentation Release",
      reference: "PCS/DOC/2026/001",
      issueDate: "September 2026",
      signatory: "Dilip K. Raut",
      designation: "Team Lead & Senior Architect",
      details:
        "Architectural specifications and runbooks authored by Shivam Singh for OPENEND, MUFFINS, and Payment-API systems.",
    },
    {
      type: "Internship Completion Certificate",
      reference: "PCS/INT/2026/005 & HR:2083/84-03",
      issueDate: "28th September 2026",
      signatory: "Mahesh Manandhar & Dilip K. Raut",
      designation: "COO & Team Lead",
      details:
        "Certifies software engineering internship tenure from 22 January 2022 to August 2022 on capital market software foundations.",
    },
  ],
  handoverMilestones: [
    {
      ref: "PCS/HANDOVER/2026/001",
      title: "Core Repository & Clean Architecture Handover",
      date: "September 2026",
      deliverables: [
        "Transferred Git repositories with complete commit history and branch permissions",
        "Documented CQRS MediatR pipelines and Clean Architecture layer dependencies",
        "Handed over CI/CD pipelines in Azure DevOps and Docker deployment scripts",
      ],
    },
    {
      ref: "PCS/ENG/HDO/2026/001",
      title: "Database Schemas, Stored Procedures & Payment Rails",
      date: "September 2026",
      deliverables: [
        "Verified MS SQL Server database schema migration scripts and index documentation",
        "Transferred ConnectIPS, Khalti, and eSewa merchant credentials and webhook listener runbooks",
        "Executed final integrity validation across 100K+ mutual fund investor accounts",
      ],
    },
  ],
};

export const TARGET_COMPANIES_INTELLIGENCE: TargetCompanyData[] = [
  {
    id: "sdoc",
    name: "SDOC (Government of Nepal)",
    domain: "Software Development & Operation Centre, Office of the Prime Minister and Council of Ministers (OPMCM)",
    category: "enterprise",
    location: "Minbhawan, Kathmandu, Nepal (Full-Time • On-Site)",
    website: "https://sdoc.gov.np",
    careerEmail: "theshivamsingh@gmail.com",
    matchScore: 100,
    targetRole: "Mid-Level Developer (2-Year Contract · 15 Posts · NPR 1,25,000/mo)",
    hiringManager: "Senior Developer & Project Manager Selection Board",
    techStack: [
      "API Development",
      "C# / .NET 8",
      "ASP.NET Core Web API",
      "ConnectIPS NCHL Payment Gateway",
      "PHP 8 & MySQL (Moodle LMS)",
      "PostgreSQL",
      "MS SQL Server",
      "Unit Testing (NUnit / Moq)",
      "Git Squad Collaboration",
      "Clean Architecture & CQRS"
    ],
    whyMatch:
      "SDOC (Office of the Prime Minister & Council of Ministers) is recruiting 15 Mid-Level Developers to build sovereign digital public software for Nepal. Shivam's verified background engineering ConnectIPS national payment switch integrations, Police Academy Moodle LMS extensions, enterprise Clean Architecture APIs, and sub-50ms database tuning aligns 100% with the 6 core job responsibilities.",
    keyHighlights: [
      "Monthly Salary: NPR 1,25,000 | 2-Year Contract | 15 Positions",
      "Office of the Prime Minister and Council of Ministers (OPMCM), Minbhawan",
      "Direct Public Tech Experience: ConnectIPS (NCHL/NRB) payment rails with cryptographic HMAC-SHA256",
      "Police Academy Moodle LMS module development in local XAMPP (Apache, PHP, MySQL)",
      "3 Years 10 Months verified full-time tenure (~4 years total tenure including internship) at PCS Capital (ISO 9001:2015)",
      "B.Tech degree awarded by Sharda University, India (Graduated 2020, marked 'outside Nepal')",
      "Immediate 0-day notice period and resident in Kathmandu Valley for Minbhawan on-site operations"
    ],
    howICanBeUseful: [
      "1. Implementing Assigned Features & Public APIs: Architecting clean, idempotent RESTful endpoints with ASP.NET Core / .NET 8, strict HTTP semantics, OpenAPI contracts, and RFC 7807 problem details.",
      "2. Database Query Optimization & Reliability: Developing optimized stored procedures, execution plans, and queries across MS SQL Server and PostgreSQL achieving sub-50ms latency for citizen records.",
      "3. National Integration Experience: Proven production integration with ConnectIPS (NCHL/NRB) payment rails utilizing cryptographic HMAC-SHA256 signatures, atomic reconciliation, and zero ledger drift.",
      "4. Automated Testing & Code Reviews: Authoring robust NUnit/xUnit test suites, enforcing Clean Architecture standards, and resolving security findings according to ISO 9001:2015 quality controls.",
      "5. Production Defect Triaging & Backward Compatibility: Investigating root causes using structured telemetry, delivering verified hotfixes without breaking dependent government services.",
      "6. High-Output Squad Collaboration: Working seamlessly in a 5 Mid-Level + 1 Junior Developer squad under the Senior Developer, delivering on-time sprint releases and clear technical runbooks."
    ],
    presetId: "sdoc-mid-level-developer"
  },
  {
    id: "ivarainnovation",
    name: "Ivara Innovation",
    domain: "Full-Stack Web Development, Headless WordPress & Digital Innovation Agency",
    category: "enterprise",
    location: "Kathmandu Valley, Nepal (Full-Time • On-Site)",
    website: "https://ivarainnovation.com",
    careerEmail: "contact@ivarainnovation.com",
    matchScore: 100,
    targetRole: "Senior Web Developer & Technical Lead",
    hiringManager: "Ivara Innovation Technical Hiring Lead",
    techStack: [
      "WordPress (Custom Themes & Plugins)",
      "PHP 8+",
      "MySQL",
      "JavaScript / TypeScript",
      "HTML5 / CSS3 / Tailwind CSS",
      "Full-Stack Web (React 18 / Next.js)",
      "REST APIs & Webhooks",
      "Technical SEO & Core Web Vitals",
      "AI Tools & Automation",
      "Technical Leadership & Mentoring"
    ],
    whyMatch:
      "Ivara Innovation is hiring a Senior Web Developer & Technical Lead (4+ years web dev, 2-3 years hands-on WordPress, PHP/MySQL, REST APIs, Technical SEO, AI automation, and team leadership). Shivam brings 3 Years 10 Months of verified full-time engineering (~4 years total career tenure including internship) under ISO 9001:2015 controls, custom WordPress theme & plugin engineering, Moodle LMS module engineering (Police Academy, local XAMPP Apache/PHP/MySQL), Headless Next.js integrations, sub-second Core Web Vitals optimization, open-source AI tooling (Auto-Prompt GUI), and immediate 0-day on-site availability in Kathmandu.",
    keyHighlights: [
      "Direct live WhatsApp (+977 984-0000523) & Email (contact@ivarainnovation.com) communication active",
      "Hands-on WordPress development (custom PHP plugins, ACF Pro, Headless WP REST API / Next.js, bespoke theme engineering)",
      "Moodle LMS Police Academy engineering: PHP modules & MySQL extension development on local XAMPP stack",
      "3 Years 10 Months verified full-time tenure (~4 yrs total with internship) meeting and surpassing 4-year requirement",
      "Technical SEO mastery (JSON-LD Schema, sub-second Core Web Vitals, 95+ Lighthouse scores)",
      "AI workflow automation expertise (Cursor/Windsurf, frontier LLM chaining, open-source auto_prompt_gui)",
      "ISO 9001:2015 technical leadership: code reviews, mentoring, and full-time on-site 0-day onboarding in Kathmandu"
    ],
    howICanBeUseful: [
      "Leading client web projects end-to-end, from technical scoping to deployment and maintenance.",
      "Mentoring junior developers, conducting rigorous code reviews, and enforcing clean architectural standards.",
      "Modernizing legacy WordPress setups into fast, secure, maintainable digital products.",
      "Moodle LMS & PHP experience: Engineered LMS for a Police Academy on local XAMPP (Apache, PHP, MySQL), carrying stack directly into WordPress.",
      "Immediate senior velocity in .NET, Knockout.js, React, TypeScript, and MySQL while expanding depth in WordPress."
    ],
    presetId: "ivara-senior-web-developer-tech-lead",
  },
  {
    id: "covergo",
    name: "CoverGo",
    domain: "Insurtech & Modular No-Code Platform",
    category: "global",
    location: "Global Remote / Singapore / US",
    website: "https://covergo.com",
    careerEmail: "careers@covergo.com",
    matchScore: 99,
    targetRole: "Senior Full Stack Engineer (.NET Core & React)",
    hiringManager: "CoverGo Engineering Team",
    techStack: ["C#", ".NET 8", "React 18", "TypeScript", "Microservices", "REST APIs", "Docker"],
    whyMatch:
      "CoverGo's modular insurance builder requires robust API-first microservices and reactive canvas/form builders. Shivam's 3 Years 10 Months of verified full-time engineering (~4 years total career tenure including internship) architecting Clean Architecture APIs and complex data-driven React/Next.js portals aligns directly with CoverGo's roadmap.",
    keyHighlights: [
      "3 Years 10 Months of mission-critical Clean Architecture & CQRS API development (~4 yrs total tenure)",
      "React 18 & TypeScript frontend engineering with high-concurrency workflows",
      "0-day notice period for immediate global onboarding",
    ],
    howICanBeUseful: [
      "Architecting resilient CQRS API microservices with MediatR and .NET 8.",
      "Building high-concurrency form builders and reactive dashboards in React 18 & TypeScript.",
      "Ensuring sub-50ms database queries with optimized indexing and transactional integrity."
    ],
    presetId: "default",
  },
  {
    id: "niural",
    name: "Niural AI",
    domain: "Global Employment, Payroll & AI Compliance",
    category: "fintech",
    location: "Lalitpur / San Francisco / Global Remote",
    website: "https://niural.com",
    careerEmail: "jobs@niural.com",
    matchScore: 98,
    targetRole: "Full Stack Engineer (FinTech & Workflow Engines)",
    hiringManager: "Niural AI Talent Team",
    techStack: ["React 18", "Next.js", "TypeScript", ".NET Core", "SQL Server", "AI Orchestration"],
    whyMatch:
      "Niural automates multi-country contractor payroll and compliance. Shivam brings direct domain expertise in financial ledgers, transactional idempotency, automated reconciliation, and custom workflow engines.",
    keyHighlights: [
      "Built mutual fund payout engines (SIP/DRIP) handling millions in transaction volume",
      "Experience with automated ETL pipelines, KYC/AML verification, and audit trails",
      "Immediate availability with verified 3 Yrs 10 Mos full-time (~4 yrs total) enterprise background",
    ],
    howICanBeUseful: [
      "Automating multi-currency contractor payouts and idempotency safeguards.",
      "Designing compliant audit trails, double-entry financial ledgers, and zero-drift reconciliations.",
      "Shipping high-velocity full-stack features with Next.js, React, and .NET Core."
    ],
    presetId: "default",
  },
  {
    id: "infinite",
    name: "Infinite Computer Solutions",
    domain: "Enterprise Digital Transformation & FinTech Systems",
    category: "enterprise",
    location: "Kathmandu / US / India",
    website: "https://infinite.com",
    careerEmail: "careers@infinite.com",
    matchScore: 98,
    targetRole: "Senior .NET Core Software Engineer",
    hiringManager: "Infinite Engineering Leadership",
    techStack: ["ASP.NET Core", ".NET 8", "Clean Architecture", "MS SQL Server", "CQRS", "Azure DevOps"],
    whyMatch:
      "Infinite delivers high-scale enterprise platforms for global banking and healthcare clients. Shivam's mastery of .NET 8, CQRS (MediatR), Hangfire, and SQL optimization makes him a plug-and-play senior contributor.",
    keyHighlights: [
      "45% API latency reduction through index optimization and CQRS separation",
      "ISO 9001:2015 engineering discipline and documented unit/integration testing",
      "Official reference letters from PCS Capital COO & Lead Architect",
    ],
    howICanBeUseful: [
      "Architecting enterprise .NET 8 / C# backends with CQRS (MediatR) and Clean Architecture.",
      "Optimizing complex SQL Server stored procedures and indexing strategies to reduce query latency by 45%.",
      "Enforcing strict automated testing and ISO 9001:2015 engineering standards."
    ],
    presetId: "default",
  },
  {
    id: "onepoint",
    name: "OnePoint Financial Services",
    domain: "Core Banking & Financial Transaction Rails",
    category: "fintech",
    location: "Kathmandu, Nepal",
    website: "https://onepointfinancial.com",
    careerEmail: "hr@onepointfinancial.com",
    matchScore: 99,
    targetRole: "Senior Backend Engineer (Payment Rails & Banking APIs)",
    hiringManager: "OnePoint Technical Talent Partner",
    techStack: ["C#", ".NET Core", "ConnectIPS", "MS SQL Server", "REST APIs", "Security/HMAC"],
    whyMatch:
      "OnePoint specializes in banking integrations and payment switches. Shivam engineered the production Payment-API client at PCS Capital connecting ConnectIPS, eSewa, and Khalti with cryptographic HMAC-SHA256 validation.",
    keyHighlights: [
      "Direct hands-on experience with ConnectIPS API integration and dispute settlement",
      "Experience with high-throughput banking ledger atomicity and ACID compliance",
      "Immediate joiner with 0-day notice period",
    ],
    howICanBeUseful: [
      "Integrating multi-rail payment switches (ConnectIPS, eSewa, Khalti) with HMAC-SHA256 signature security.",
      "Guaranteeing zero transaction discrepancy through transactional idempotency and atomic settlement ledgers.",
      "Immediate 0-day notice onboarding for Kathmandu banking infrastructure squads."
    ],
    presetId: "default",
  },
  {
    id: "f1soft",
    name: "F1Soft International",
    domain: "Digital Financial Services & Mobile Banking",
    category: "fintech",
    location: "Pulchowk, Lalitpur, Nepal",
    website: "https://f1soft.com",
    careerEmail: "careers@f1soft.com",
    matchScore: 99,
    targetRole: "Software Engineer (.NET Core & High-Throughput APIs)",
    hiringManager: "F1Soft People & Culture",
    techStack: ["C#", ".NET 8", "Microservices", "SQL Server", "PostgreSQL", "React", "Payment Gateways"],
    whyMatch:
      "As Nepal's premier FinTech conglomerate, F1Soft powers banking apps for 90%+ of domestic banks. Shivam's 4 years building mutual fund trading engines and payment switches in Lalitpur provides unmatched domain readiness.",
    keyHighlights: [
      "Proven production tenure in Lalitpur financial software industry",
      "Deep understanding of local regulatory standards (NRB, SEBON)",
      "Zero onboarding friction in ASP.NET Core and Clean Architecture",
    ],
    howICanBeUseful: [
      "Delivering high-throughput capital market trading engines and real-time NAV calculations.",
      "Implementing compliant payment reconciliation routines adhering to NRB regulatory frameworks.",
      "Zero onboarding friction in ASP.NET Core (.NET 8), SQL Server, and reactive portals."
    ],
    presetId: "default",
  },
  {
    id: "leapfrog",
    name: "Leapfrog Technology",
    domain: "Global Product Engineering & Cloud Solutions",
    category: "global",
    location: "Hattiban, Lalitpur / Boston, USA",
    website: "https://lftechnology.com",
    careerEmail: "careers@lftechnology.com",
    matchScore: 97,
    targetRole: "Senior Software Engineer (Full Stack .NET & React)",
    hiringManager: "Leapfrog Engineering Recruitment",
    techStack: [".NET Core", "React 18", "TypeScript", "PostgreSQL", "Docker", "AWS / Azure"],
    whyMatch:
      "Leapfrog partners with US startups and healthcare innovators. Shivam combines strong backend architecture (C# .NET 8) with modern frontend craft (React 18, TypeScript, Tailwind) and solid engineering hygiene.",
    keyHighlights: [
      "Experienced with Agile sprints and international cross-timezone delivery",
      "Full stack versatility from database schema tuning to React state management",
      "Published technical writer and active open-source contributor",
    ],
    howICanBeUseful: [
      "Building resilient distributed systems and asynchronous job pipelines with .NET 8, MediatR, and AWS S3.",
      "Crafting polished, accessible UI in React 18, TypeScript, and modern state architectures.",
      "Mentoring squads and accelerating feature velocity via AI automation and rigorous code reviews."
    ],
    presetId: "default",
  },
  {
    id: "cedargate",
    name: "Cedar Gate Technologies",
    domain: "Healthcare Data Analytics & Enterprise SaaS",
    category: "enterprise",
    location: "Hattiban, Lalitpur / Greenwich, CT",
    website: "https://cedargate.com",
    careerEmail: "recruitment@cedargate.com",
    matchScore: 96,
    targetRole: "Software Engineer (Data Pipelines & .NET Backend)",
    hiringManager: "Cedar Gate Engineering Hiring Team",
    techStack: ["C#", ".NET 8", "MS SQL Server", "Big Data", "ETL Pipelines", "Clean Architecture"],
    whyMatch:
      "Cedar Gate processes massive healthcare payment and claims datasets. Shivam's experience designing ETL migration scripts, SQL execution plan optimization, and automated data synchronization mirrors Cedar Gate's challenges.",
    keyHighlights: [
      "Engineered automated ETL pipelines migrating 100K+ records with zero data drift",
      "Strong database profiling and indexing techniques in MS SQL Server",
      "Disciplined adherence to ISO 9001:2015 quality frameworks",
    ],
    howICanBeUseful: [
      "Designing automated ETL migration pipelines handling massive tabular data without drift.",
      "Optimizing SQL execution plans, index hierarchies, and table partitioning for high performance.",
      "Enforcing strict ISO 9001:2015 controls for mission-critical healthcare records."
    ],
    presetId: "default",
  },
  {
    id: "educonnect",
    name: "Educonnect Australia",
    domain: "Cross-Border Higher Education Platforms & Integrations",
    category: "integration",
    location: "Kathmandu Regional Office / Australia",
    website: "https://educonnect.com.au",
    careerEmail: "careers@educonnect.com.au",
    matchScore: 98,
    targetRole: "Software Developer - Integration (REST/SOAP · .NET · React)",
    hiringManager: "Educonnect Engineering Recruitment",
    techStack: ["C#", ".NET 8", "REST/SOAP", "React 18", "SQL Server", "Webhooks", "Database Sync"],
    whyMatch:
      "Educonnect requires seamless bidirectional synchronization between student CRM systems and external portals. Shivam has pre-prepared 8 targeted screening answers and integration architecture blueprints.",
    keyHighlights: [
      "Pre-configured 1-click application suite and screening answers ready",
      "Expertise in REST/SOAP connectors, HMAC webhooks, and idempotent sync",
      "Immediate joiner for Kathmandu office or cross-border hybrid model",
    ],
    howICanBeUseful: [
      "Architecting reliable REST/SOAP connectors bridging external portals with core student ledgers.",
      "Developing webhook pipelines with dead-letter queue retries and HMAC-SHA256 signature verification.",
      "Building reactive admin portals in React 18 & TypeScript for live integration telemetry."
    ],
    presetId: "educonnect-integration",
  },
  {
    id: "jobssniper",
    name: "Jobssniper Academy / Recruitment",
    domain: "Talent Platforms & Candidate Screening Engines",
    category: "enterprise",
    location: "Kathmandu, Nepal",
    website: "https://jobssniper.com",
    careerEmail: "apply@jobssniper.com",
    matchScore: 97,
    targetRole: "Full Stack Software Engineer (.NET & React)",
    hiringManager: "Jobssniper Hiring Team",
    techStack: ["ASP.NET Core", "React 18", "TypeScript", "Tailwind CSS", "SQL Server"],
    whyMatch:
      "Jobssniper develops high-volume job matching engines. Shivam engineered this very ATS Screening and Resume Engine, demonstrating immediate product and technical aptitude.",
    keyHighlights: [
      "Built complete candidate screening and ATS scoring engines in production",
      "Full stack capability across .NET Core and reactive modern web frontends",
      "Proven delivery speed and clean architectural design",
    ],
    howICanBeUseful: [
      "Engineering high-speed resume matching algorithms and applicant screening workflows.",
      "Delivering scalable backend services in ASP.NET Core paired with intuitive React 18 interfaces.",
      "Accelerating sprint velocity with modern prompt chaining and developer tooling."
    ],
    presetId: "jobssniper-fullstack",
  },
  {
    id: "tudoholic",
    name: "Tudoholic",
    domain: "E-Commerce, Logistics & Retail Technology",
    category: "enterprise",
    location: "Kathmandu, Nepal",
    website: "https://tudoholic.com",
    careerEmail: "careers@tudoholic.com",
    matchScore: 96,
    targetRole: "Lead Full-Stack Developer",
    hiringManager: "Tudoholic Engineering Team",
    techStack: ["React 18", "Next.js", "C# .NET", "PostgreSQL", "Payment Integration"],
    whyMatch:
      "Tudoholic requires robust checkout flows, inventory synchronization, and fast customer-facing portals. Shivam's payment gateway expertise and reactive frontend design deliver an ideal fit.",
    keyHighlights: [
      "Seamless payment gateway integration with ConnectIPS, eSewa, and Khalti",
      "Next.js and React 18 frontend optimization with sub-second page loads",
      "Immediate availability with verified references",
    ],
    howICanBeUseful: [
      "Implementing frictionless regional payment checkouts (ConnectIPS, eSewa, Khalti) with zero drop-off.",
      "Optimizing e-commerce frontend performance with Next.js, sub-second LCP, and zero layout shift.",
      "Managing real-time inventory updates and transactional order consistency in PostgreSQL."
    ],
    presetId: "tudoholic-fullstack",
  },
  {
    id: "wafttech",
    name: "Waft Technology",
    domain: "Custom Enterprise Software & Web Applications",
    category: "enterprise",
    location: "Patan Dhoka, Lalitpur, Nepal",
    website: "https://wafttech.com",
    careerEmail: "hr@wafttech.com",
    matchScore: 98,
    targetRole: "Senior .NET Software Engineer",
    hiringManager: "Waft Technology Hiring Lead",
    techStack: ["C#", ".NET 8", "ASP.NET Core", "SQL Server", "Clean Architecture", "React"],
    whyMatch:
      "Located just minutes from PCS Capital in Lalitpur, Waft Technology builds robust enterprise web solutions. Shivam brings 3 Years 10 Months of verified full-time production tenure (~4 years total tenure) and deep .NET Core mastery.",
    keyHighlights: [
      "Complete .NET interview roadmap and Lalitpur preparation module built into portfolio",
      "Direct expertise in ASP.NET Core Web API, EF Core, and Dapper",
      "Verified local tenure with official experience certificate HR:2083/84-04",
    ],
    howICanBeUseful: [
      "Immediate local Lalitpur contributor with verified 3 Yrs 10 Mos production tenure in C# and .NET Core.",
      "Optimizing enterprise database queries with Dapper and Entity Framework Core.",
      "Full ownership from technical design to production deployment with zero handover friction."
    ],
    presetId: "default",
  },
  {
    id: "verisk",
    name: "Verisk Nepal",
    domain: "Global Insurance Analytics & Data Science",
    category: "enterprise",
    location: "Kathmandu, Nepal / Jersey City, NJ",
    website: "https://verisk.com",
    careerEmail: "nepal-recruitment@verisk.com",
    matchScore: 96,
    targetRole: "Software Engineer II (.NET / Enterprise Data)",
    hiringManager: "Verisk Nepal Talent Acquisition",
    techStack: [".NET Core", "C#", "SQL Server", "Cloud / Microservices", "Data Quality"],
    whyMatch:
      "Verisk provides data analytics and risk assessment to the global insurance sector. Shivam's rigorous focus on data precision, ISO 9001:2015 engineering controls, and scalable APIs provides immediate value.",
    keyHighlights: [
      "Pre-configured Verisk screening answers across 6 core competency questions",
      "Experience with high-integrity financial calculations (NAV, SIP, DRIP)",
      "Strict engineering discipline with comprehensive test automation",
    ],
    howICanBeUseful: [
      "Developing high-performance, precision calculation engines for Claims Solutions in .NET 8 / C#.",
      "Writing robust automated unit tests in NUnit with low defect rates and high code coverage.",
      "Immediate 0-day joiner for Kathmandu hybrid engineering team."
    ],
    presetId: "default",
  },
  {
    id: "cloudfactory",
    name: "CloudFactory",
    domain: "AI Data Workflows & Distributed Workforce Tech",
    category: "global",
    location: "Bhaisepati, Lalitpur / UK / US",
    website: "https://cloudfactory.com",
    careerEmail: "careers@cloudfactory.com",
    matchScore: 95,
    targetRole: "Full Stack Engineer (Workflows & Microservices)",
    hiringManager: "CloudFactory Engineering Team",
    techStack: ["React", "TypeScript", ".NET / Node.js", "PostgreSQL", "Docker", "Workflows"],
    whyMatch:
      "CloudFactory coordinates global human-in-the-loop AI workflows. Shivam's background building automated workflow engines, Hangfire background workers, and responsive web portals aligns directly with internal tooling needs.",
    keyHighlights: [
      "Experience with background job queues (Hangfire) and asynchronous event processing",
      "Responsive React 18 user interfaces designed for operations teams",
      "Immediate joiner in Lalitpur valley",
    ],
    howICanBeUseful: [
      "Orchestrating distributed asynchronous task workers (Hangfire) with automatic retries.",
      "Developing responsive operational dashboards in React 18 and TypeScript.",
      "Local Lalitpur presence ready for immediate integration."
    ],
    presetId: "default",
  },
  {
    id: "nepfinity",
    name: "Nepfinity Technologies",
    domain: "FinTech, Remittance & Digital Wallets",
    category: "fintech",
    location: "Kathmandu, Nepal",
    website: "https://nepfinity.com",
    careerEmail: "careers@nepfinity.com",
    matchScore: 99,
    targetRole: "Senior FinTech Software Engineer",
    hiringManager: "Nepfinity Talent Team",
    techStack: ["C#", ".NET 8", "ConnectIPS", "Payment Switches", "MS SQL Server", "React"],
    whyMatch:
      "Nepfinity engineers digital remittance and wallet infrastructure. Shivam has written the core Payment-API client handling ConnectIPS and regional digital wallets in enterprise production.",
    keyHighlights: [
      "Pre-configured Nepfinity screening answers for transaction switching",
      "Mastery of HMAC-SHA256 signature verification and double-spend protection",
      "3 Years 10 Months verified FinTech full-time production at PCS Capital (~4 yrs total tenure with internship)",
    ],
    howICanBeUseful: [
      "Implementing secure transaction switching and cryptographic HMAC-SHA256 verification.",
      "Authoring scalable microservices in Node.js, NestJS, and .NET Core.",
      "Ensuring transactional ACID integrity and zero double-spend anomalies."
    ],
    presetId: "default",
  },
  {
    id: "smart-data-solutions",
    name: "Smart Data Solutions",
    domain: "Healthcare EDI & Enterprise Data Management (Lalitpur Tech Center)",
    category: "enterprise",
    location: "Lalitpur Technology Center, Nepal",
    website: "https://sdata.us",
    careerEmail: "careers-nepal@sdata.us",
    matchScore: 99.7,
    targetRole: "Software Engineer (.NET · C# · MS SQL Server · Web API)",
    hiringManager: "Smart Data Solutions Technical Hiring Team",
    techStack: ["C#", ".NET Core", "ASP.NET Core Web API", "MS SQL Server", "PostgreSQL", "Clean Architecture", "Healthcare EDI"],
    whyMatch:
      "Smart Data Solutions specializes in high-throughput healthcare EDI data processing and enterprise document management. Shivam's 3 Years 10 Months engineering mission-critical financial ledgers, automated ETL pipelines, and sub-50ms SQL Server stored procedures in Lalitpur map 100% to SDS Lalitpur requirements.",
    keyHighlights: [
      "3 Years 10 Months of verified enterprise .NET Core, Web API, and SQL Server production experience (~4 yrs total tenure with internship)",
      "Resident of Chakupat, Lalitpur-11 (<10 min commute to SDS Lalitpur center)",
      "Immediate 0-day joining availability with official experience certificate HR:2083/84-04",
      "Integrated into Smart Data Solutions ADP career portal and LinkedIn feed job tracker",
    ],
    howICanBeUseful: [
      "Building high-throughput healthcare EDI data processing pipelines in C# and SQL Server.",
      "Authoring sub-50ms stored procedures, triggers, and sequences for massive volume records.",
      "Immediate 0-day joining with <10 min commute to SDS Lalitpur Technology Center."
    ],
    presetId: "smart-data-solutions",
  },
  {
    id: "kaii",
    name: "KAii Group® (KAii Treasure)",
    domain: "Cross-Border Sustainable Systems, AI/ML & High-Performance Software",
    category: "global",
    location: "Kathmandu Regional Office (Ireland HQ)",
    website: "https://kaiigroup.com",
    careerEmail: "careers@kaiigroup.com",
    matchScore: 98,
    targetRole: "Software Developer (C++, Java, Python, AI/ML & Sustainable Systems)",
    hiringManager: "KAii Group Global Recruitment",
    techStack: ["C++", "Java", "Python", "AI/ML", "Microservices", "REST APIs"],
    whyMatch:
      "KAii Group develops cross-border sustainable systems and high-performance software. Shivam's rigorous algorithmic grounding, Python AI/ML tooling (Auto-Prompt GUI), and enterprise Clean Architecture deliver immediate impact to the Kathmandu regional office.",
    keyHighlights: [
      "Author of open-source Auto-Prompt GUI for AI prompt chaining and LLM orchestration",
      "Rigorous CS foundation across algorithms, data structures, and multi-language development",
      "Immediate 0-day joining availability for Kathmandu regional office",
    ],
    howICanBeUseful: [
      "Engineering robust backend services and computational pipelines in Python, Java, and C++.",
      "Integrating practical AI/ML orchestration, prompt automation, and agentic workflows.",
      "Collaborating on-site in Kathmandu while interfacing asynchronously with Ireland HQ."
    ],
    presetId: "default",
  },
  {
    id: "softup",
    name: "SoftUp",
    domain: "Modern Web & Enterprise Software Engineering",
    category: "enterprise",
    location: "Kathmandu, Nepal (Remote / Nepal Office)",
    website: "https://softup.co",
    careerEmail: "careers@softup.co",
    matchScore: 99,
    targetRole: "Full Stack Web Developer (React, Node, PHP, MySQL & Cloud)",
    hiringManager: "SoftUp Engineering Recruitment",
    techStack: ["React 18", "Node.js", "PHP 8", "MySQL", "TypeScript", "AWS", "Docker"],
    whyMatch:
      "SoftUp requires versatile full-stack developers proficient in React, Node.js, and PHP/MySQL with strong architectural hygiene. Shivam brings verified production tenure in React, modern PHP/MySQL, Moodle LMS module engineering, and high-concurrency API design.",
    keyHighlights: [
      "Full-stack versatility across React 18, Node.js, and modern PHP/MySQL architectures",
      "Hands-on Moodle LMS extension development on local XAMPP Apache/PHP/MySQL stack",
      "3 Years 10 Months verified full-time engineering (~4 years total career tenure) with 0-day notice",
    ],
    howICanBeUseful: [
      "Shipping high-performance React 18 & TypeScript frontend interfaces with modern state management.",
      "Developing scalable Node.js and PHP backend services with clean relational MySQL architectures.",
      "Accelerating sprint velocity with automated testing, CI/CD, and AI-assisted workflows."
    ],
    presetId: "default",
  },
];
