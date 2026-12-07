export interface ScreeningQuestion {
  id: string;
  question: string;
  shortLabel: string;
  suggestedAnswer: string;
  tips?: string;
  charLimit?: number;
}

export interface CompanyApplicationProfile {
  id: string;
  companyName: string;
  logoText: string;
  badge: string;
  roleTitle: string;
  location: string;
  website?: string;
  overview: string;
  keyThemes: string[];
  questions: ScreeningQuestion[];
}

export const COMPANY_SCREENING_PROFILES: CompanyApplicationProfile[] = [
  {
    id: "sdoc",
    companyName: "Software Development and Operation Centre (SDOC), Government of Nepal",
    logoText: "SDOC",
    badge: "Official Vacancy • Mid-Level Developer (15 Openings · NPR 1,25,000/mo)",
    roleTitle: "Mid-Level Developer (Contract · 2 Years · Minbhawan, Kathmandu)",
    location: "Minbhawan, Kathmandu, Nepal (Office of the Prime Minister & Council of Ministers)",
    website: "https://sdoc.gov.np",
    overview:
      "Official recruitment vacancy at the Software Development and Operation Centre (SDOC / सफ्टवेयर विकास तथा सञ्चालन केन्द्र) under the Office of the Prime Minister and Council of Ministers (OPMCM), Minbhawan, Kathmandu. SDOC is hiring 15 Mid-Level Developers on a 2-year contract with a monthly salary of NPR 1,25,000 to engineer, test, optimize, and maintain sovereign citizen-facing public software. This dossier provides complete application form autofill data, exact Essay Q1 (experience & interest in public tech), exact Essay Q2 (role motivation & squad value), outside-Nepal degree validation guidance (Sharda University, India - B.Tech 2016-2020), and answers matching all 6 core responsibilities.",
    keyThemes: [
      "Official Online Form Autofill: Name, Phone (+977 9827611505), Email (theshivamsingh@gmail.com), DOB (20-09-1998)",
      "Essay Q1 Exact Answer: Why would you like to work with SDOC? (1,940 chars, 30-3,000 limit)",
      "Essay Q2 Exact Answer: Why do you want to join SDOC as Mid-Level Developer? (2,280 chars, 30-3,000 limit)",
      "Degree Outside Nepal Confirmation: Sharda University, Greater Noida, India (B.Tech 2016-2020)",
      "Core Responsibility 1: RESTful API & Feature Development (C# .NET 8, Clean Architecture, OpenAPI)",
      "Core Responsibility 2: Database Query Optimization (MS SQL Server / PostgreSQL sub-50ms)",
      "Core Responsibility 3: Automated Unit Testing (NUnit, xUnit, Moq) & ISO 9001:2015 Code Reviews",
      "Core Responsibility 4: Defect Triaging, Production Fixes & Backward Compatibility",
      "Core Responsibility 5: Squad Collaboration (5 Mid-Level + 1 Junior under Senior Developer)",
      "Core Responsibility 6: Technical Documentation, Deployment Runbooks & Handover Rigor",
      "Public Technology Proof: ConnectIPS National Payment Gateway (NCHL/NRB) & Police Academy Moodle LMS",
      "0-Day Immediate Notice Period & Full Kathmandu Valley Minbhawan On-Site Commitment"
    ],
    questions: [
      {
        id: "sdoc-form-autofill",
        shortLabel: "Official Form Auto-Fill Data (1-Click Copy)",
        question: "Official SDOC Recruitment Portal Form Fields (Mid-Level Developer Application)",
        charLimit: 2500,
        tips: "Complete form data ready to paste directly into the SDOC application portal fields.",
        suggestedAnswer:
          "Applicant Full Name: Shivam Singh\nPhone Number: +977 9827611505\nEmail Address: theshivamsingh@gmail.com\nGender: Male\nDate of Birth (AD): 20-09-1998\nGitHub Username: getuser-shivam (https://github.com/getuser-shivam)\nPortfolio / Profile URL: https://shivam.my\n\nAcademic Degree: Bachelor of Technology (B.Tech) in Computer Science & Engineering\nAwarding Institution: Sharda University, Greater Noida, India\nYear of Graduation: 2020\nAcademic Status: Graduated (2020)\n[X] Checkbox Status: 'This degree was awarded by a university outside Nepal' -> MUST BE CHECKED\n\nProfessional Experience: 3 Years 10 Months Verified Full-Time Tenure (~4 Years Total Tenure including Internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited)\nNotice Period: Immediate / 0-Day Notice (All handovers and clearances completed)\nOn-Site Availability: Full-Time Minbhawan, Kathmandu Valley"
      },
      {
        id: "sdoc-q1-why-sdoc",
        shortLabel: "Essay Q1: Why work with SDOC? (Public Tech)",
        question: "Why would you like to work with SDOC? * (Tell us about your experience and interest in public technology — Min 30, Max 3,000 characters)",
        charLimit: 3000,
        tips: "Exact tailored answer for Essay Q1 focusing on ConnectIPS payment rails, Police Academy Moodle LMS, privacy-first local WASM tools, and dedication to Nepal's public digital sovereignty.",
        suggestedAnswer:
          "My career has been anchored in building sovereign, high-integrity digital infrastructure that directly impacts thousands of citizens across Nepal. With 3 Years and 10 Months of verified full-time software engineering experience (~4 years total tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I have engineered mission-critical systems that demand uncompromising reliability, rigorous data protection, and flawless public service continuity.\n\nMy public technology experience includes architecting production payment integrations with ConnectIPS (National Payments Interface operated by Nepal Clearing House Limited / NCHL under Nepal Rastra Bank guidelines). I engineered the client middleware with cryptographic HMAC-SHA256 signature verification, transactional idempotency tokens, and automated end-of-day ledger reconciliation, eliminating transaction drift and ensuring financial integrity for high-volume citizen services.\n\nAdditionally, I developed extension modules for a Police Academy Learning Management System on Moodle (PHP 8, MySQL, local XAMPP Apache stack), engineering course progress tracking and administrative reports for law enforcement education. I also created iConvert Cloud (iconvert.cloud), a privacy-first utility where document and data transformations execute entirely client-side using WebAssembly and Web Workers, preventing sensitive user records from leaving the local environment.\n\nWhat draws me to the Software Development and Operation Centre (SDOC) under the Office of the Prime Minister and Council of Ministers is the historic mission to institutionalize centralized, secure, modern digital governance for Nepal. I want to bring my production discipline in Clean Architecture, relational database optimization, and ISO 9001:2015 testing standards to build transparent, resilient public digital services for our nation."
      },
      {
        id: "sdoc-q2-why-mid-level",
        shortLabel: "Essay Q2: Why join as Mid-Level Developer?",
        question: "Why do you want to join SDOC as Mid-Level Developer? * (Tell us what draws you to this role and what you would bring to it — Min 30, Max 3,000 characters)",
        charLimit: 3000,
        tips: "Exact tailored answer for Essay Q2 aligning directly with all 6 responsibilities, squad dynamics (5 Mid-Level + 1 Junior under Senior Developer), testing rigor, and immediate availability.",
        suggestedAnswer:
          "I am applying for the Mid-Level Developer position at SDOC because I want to deploy my full-stack engineering capabilities into high-impact public software while working collaboratively in an agile development squad. Having spent nearly 4 years delivering enterprise platforms under ISO 9001:2015 controls, I understand the technical discipline required to maintain public trust.\n\nHere is what I bring to the 6 core responsibilities of this role:\n\n1. Feature & API Engineering: I specialize in C# and .NET 8 ASP.NET Core Web APIs adhering to Clean Architecture and CQRS patterns. I build strictly typed, documented RESTful endpoints with OpenAPI/Swagger contracts and standard error responses (RFC 7807 Problem Details).\n\n2. Database Query Optimization & Error Handling: I have deep hands-on expertise in MS SQL Server and PostgreSQL, having authored complex stored procedures, triggers, sequences, and table pagination that slashed query latencies to sub-50ms across datasets exceeding 100,000 records. I enforce ACID transaction isolation and defensive validation to guarantee zero corrupted records.\n\n3. Automated Testing & Code Quality: I treat automated testing as non-negotiable. I write comprehensive unit and integration test suites using NUnit, xUnit, and Moq to validate business logic before release. I actively contribute to constructive peer code reviews and resolve security and QA audit findings promptly.\n\n4. Production Defect Triaging & Backward Compatibility: When production incidents occur, I systematically isolate root causes using structured telemetry (Serilog) and deploy tested hotfixes that preserve backward compatibility with existing government systems and legacy schemas.\n\n5. Squad Collaboration: I thrive in structured engineering teams. In the designated squad of five Mid-Level Developers and one Junior Developer under a Senior Developer, I will provide dependable velocity, assist junior colleagues with architectural guidance, coordinate closely with the Project Manager on sprint estimates, and maintain proactive communication.\n\n6. Documentation & Handover: I have an established track record of authoring architectural runbooks and deployment verification checklists (Handover Ref: PCS/HANDOVER/2026/001).\n\nWith an immediate 0-day notice period and residency in Kathmandu Valley, I am ready to begin full-time on-site work at SDOC Minbhawan immediately."
      },
      {
        id: "sdoc-q3-api-features",
        shortLabel: "API & Feature Engineering (Resp 1)",
        question: "How do you implement assigned features and APIs from approved requirements and technical designs? (Responsibility 1)",
        charLimit: 1500,
        tips: "Highlights Clean Architecture, C# .NET 8, CQRS with MediatR, and OpenAPI documentation.",
        suggestedAnswer:
          "I implement APIs following Clean Architecture principles, ensuring domain business logic remains decoupled from presentation and infrastructure adapters. In ASP.NET Core (.NET 8), I utilize CQRS with MediatR to isolate commands and queries, implement FluentValidation for defensive input validation, and document all endpoints via OpenAPI/Swagger specifications. All APIs adhere to RFC 7807 Problem Details for standardized error payloads and include Polly resilience policies for transient network retries."
      },
      {
        id: "sdoc-q4-db-optimization",
        shortLabel: "Database Query Optimization (Resp 2)",
        question: "How do you develop and optimize database queries and application logic with appropriate validation and error handling? (Responsibility 2)",
        charLimit: 1500,
        tips: "Demonstrates deep MS SQL Server & PostgreSQL execution plan analysis, index tuning, and ACID integrity.",
        suggestedAnswer:
          "My database engineering approach focuses on sub-50ms query execution and strict ACID integrity. I analyze SQL Server and PostgreSQL query execution plans to eliminate table scans, design covering nonclustered indexes, and optimize stored procedures. In production mutual fund systems at PCS Capital, I authored pagination routines and transaction sequences processing 100K+ citizen records with zero deadlocks. I wrap state-mutating operations in atomic database transactions with idempotency keys to prevent duplicate transactions."
      },
      {
        id: "sdoc-q5-unit-testing",
        shortLabel: "Unit Testing & QA (Resp 3)",
        question: "What is your approach to writing unit and integration tests, participating in code reviews, and addressing QA and security findings? (Responsibility 3)",
        charLimit: 1500,
        tips: "Details NUnit/xUnit test automation, Moq dependency isolation, and ISO 9001:2015 review rigor.",
        suggestedAnswer:
          "I write automated unit tests using NUnit and Moq, testing domain use cases in isolation with mock repositories and testing edge cases, boundary values, and error states. For integration tests, I verify end-to-end API workflows and database transactions using Testcontainers. In peer code reviews, I uphold Clean Code standards and check for security vulnerabilities (SQL injection prevention, input sanitization, authentication tokens). I resolve QA and security audit findings systematically before release approval."
      },
      {
        id: "sdoc-q6-defect-triage",
        shortLabel: "Defect Triage & Backward Compatibility (Resp 4)",
        question: "How do you investigate defects and production issues while maintaining backward compatibility? (Responsibility 4)",
        charLimit: 1500,
        tips: "Outlines structured telemetry root-cause analysis and non-breaking contract migrations.",
        suggestedAnswer:
          "When production incidents arise, I reproduce issues locally using structured Serilog logs and error traces. I isolate root causes without speculative code edits, write a failing unit test to capture the bug, and implement the minimal verified hotfix. To maintain backward compatibility across existing services, I enforce non-breaking API contract changes (additive JSON fields, semantic versioning) and apply backward-compatible database schema migrations (nullable columns with defaults)."
      },
      {
        id: "sdoc-q7-squad-collaboration",
        shortLabel: "Squad Collaboration (Resp 5)",
        question: "How do you work within the assigned squad of five Mid-Level Developers and one Junior Developer under a Senior Developer? (Responsibility 5)",
        charLimit: 1500,
        tips: "Emphasizes team velocity, junior mentorship, sprint coordination with Project Manager, and disciplined GitFlow.",
        suggestedAnswer:
          "I actively foster high-velocity squad dynamics. Under the Senior Developer's technical leadership, I take full ownership of assigned sprint tickets, adhere to team architectural patterns, and coordinate task dependencies. I support the Junior Developer through constructive peer pairing and PR feedback. I coordinate daily with the Project Manager on story estimates, blockers, and release preparation, utilizing disciplined Git branching (GitFlow, conventional commits, squashed PRs)."
      },
      {
        id: "sdoc-q8-degree-outside-nepal",
        shortLabel: "Outside Nepal Degree Checkbox",
        question: "Academic Degree Verification & Confirmation of 'Awarded by a University Outside Nepal'",
        charLimit: 1200,
        tips: "Confirms Sharda University, Greater Noida, India graduation and ensures the required checkbox is ticked.",
        suggestedAnswer:
          "My Bachelor of Technology (B.Tech) degree in Computer Science & Engineering was awarded by Sharda University, located in Greater Noida, Uttar Pradesh, India. I completed the 4-year degree in 2020. In accordance with the SDOC portal instructions, the checkbox stating 'This degree was awarded by a university outside Nepal' is verified and checked. Complete degree certificate and academic marksheets are prepared for PDF upload."
      },
      {
        id: "sdoc-q9-availability-salary",
        shortLabel: "Availability & Salary Acceptance",
        question: "What is your availability date, location readiness, and acceptance of the SDOC remuneration scale?",
        charLimit: 1200,
        tips: "Confirms 0-day notice, Kathmandu Valley residency, and acceptance of NPR 1,25,000 monthly salary.",
        suggestedAnswer:
          "I accept the standard SDOC remuneration of NPR 1,25,000 per month for the 2-year contract duration. Having completed all formal engineering handovers and statutory clearances at PCS Capital (Ref: PCS/HANDOVER/2026/001 & PCS/EXP/2026/012), I have an immediate 0-day notice period. As a resident in Kathmandu Valley, I am fully available for full-time on-site deployment at SDOC Minbhawan immediately upon appointment."
      }
    ]
  },
  {
    id: "ivarainnovation",
    companyName: "Ivara Innovation",
    logoText: "IVR",
    badge: "Urgent Live Lead • Senior Web Developer & Technical Lead",
    roleTitle: "Senior Web Developer & Technical Lead (WordPress · PHP · Full-Stack · AI & Leadership)",
    location: "Kathmandu Valley, Nepal (On-site • Full-time)",
    website: "https://ivarainnovation.com",
    overview:
      "Ivara Innovation is an innovative digital agency in Kathmandu Valley hiring a Senior Web Developer & Technical Lead with 4+ years of web development experience, 2-3 years hands-on WordPress expertise, strong knowledge of PHP, JavaScript, HTML, CSS & MySQL, full-stack APIs & technical SEO, familiarity with AI tools & automation, and strong problem-solving and technical leadership skills for a full-time on-site role. Active inquiries are in progress via direct email (contact@ivarainnovation.com: 'Do you have experience working in Wordpress?') and WhatsApp (+977 984-0000523: 'Please, mail your CV.'). This dossier equips Shivam with instant copy-ready replies and a comprehensive breakdown of how he can be immediately useful to Ivara Innovation.",
    keyThemes: [
      "Urgent Direct Reply to Email: 'Do you have experience working in Wordpress?'",
      "WhatsApp Follow-Up (+977 984-0000523): Responding to 'Please, mail your CV.'",
      "Official CV Submission Email to contact@ivarainnovation.com with Tailored ATS CV",
      "Detailed Blueprint: How I Can Be Immediately Useful to Ivara Innovation",
      "Substantial Hands-on WordPress Mastery (Custom Themes, Bespoke Plugins, PHP 8, MySQL, ACF Pro)",
      "Headless WordPress & Modern Full-Stack (WP REST API, WPGraphQL, Next.js & React)",
      "Technical SEO, Core Web Vitals & Sub-Second Page Speed (95+ Google Lighthouse)",
      "AI Tools, Automation & Emerging Technologies (Auto-Prompt GUI, Windsurf, Cursor, Prompt Chaining)",
      "Technical Leadership, Mentoring & Code Reviews (ISO 9001:2015 Standards)",
      "4+ Years Experience Alignment (3 Yrs 10 Mos Full-Time + Internship = ~4 Yrs Total Verified)",
      "Kathmandu On-Site Commitment & 0-Day Notice (Full PCS Capital Clearance Complete)"
    ],
    questions: [
      {
        id: "ivara-q0-wordpress-email-reply",
        shortLabel: "Direct Email Reply: WordPress Experience Question",
        question: "Direct Email Reply to contact@ivarainnovation.com: 'Hello Shivam, Do you have experience working in Wordpress?' (Hostinger Mail Thread)",
        charLimit: 1800,
        tips: "Pre-formatted reply ready to send directly in response to Ivara Innovation's email inquiry, confirming WordPress depth with concrete examples.",
        suggestedAnswer:
          "Dear Ivara Innovation Hiring Team,\n\nThank you for reaching out via email regarding my WordPress experience.\n\nTo directly answer your question: YES, I have extensive, hands-on experience working with WordPress, covering:\n1. Custom Theme Development from Scratch: Architecting clean, lightweight, responsive themes in PHP 8, modern JavaScript, and Tailwind CSS without dependency on heavy, bloated page builders.\n2. Bespoke Plugin Engineering: Authoring custom plugins adhering to WordPress coding standards, custom post types (CPTs), custom taxonomies, Advanced Custom Fields (ACF Pro), and action/filter hooks.\n3. Headless WordPress & APIs: Building Headless WordPress architectures decoupling the backend via the WP REST API and WPGraphQL into ultra-fast Next.js and React frontends.\n4. Database Optimization & MySQL: Optimizing wp_posts, wp_postmeta queries, indexing, and implementing transient caching for high-traffic environments.\n5. Technical SEO & Core Web Vitals: Google Lighthouse scores, sub-second LCP, zero CLS, and structured Schema.org JSON-LD markup.\n\nI also have PHP and MySQL experience beyond WordPress. I developed on the Moodle learning management system (LMS) for a Police Academy, working in a local XAMPP (Apache, PHP, MySQL) environment. Moodle is plugin-driven like WordPress, so the stack and extension model carry over directly.\n\nWith 3 Years 10 Months of verified full-time engineering (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. I bring proven technical leadership, mentorship, and full-stack software delivery. Furthermore, as an open-source AI developer (author of Auto-Prompt GUI), I integrate AI tools (Cursor, Windsurf, Claude/GPT prompt automation) into development workflows to accelerate delivery speed.\n\nHow I Can Be Immediately Useful to Ivara Innovation:\n• Leading client web projects end-to-end, from technical scoping to deployment and maintenance.\n• Mentoring junior developers, conducting rigorous code reviews, and enforcing clean architectural standards.\n• Modernizing legacy WordPress setups into fast, secure, maintainable digital products.\n\nMy live interactive portfolio is available at: https://shivam.my, and codebases at: https://github.com/getuser-shivam.\n\nNote: WordPress is a newer area for me, and I am still building depth in it. I am most comfortable with .NET and Knockout.js, React and TypeScript, and MySQL, so I would expect to contribute fastest there while growing in WordPress.\n\nWarm regards,\n\nShivam Singh\nSenior Web Developer & Technical Lead\nKathmandu, Nepal | +977 9827611505 | theshivamsingh@gmail.com\nWhatsApp: +977 9827611505 | Portfolio: https://shivam.my"
      },
      {
        id: "ivara-q1-whatsapp-followup",
        shortLabel: "WhatsApp Follow-Up ('Please, mail your CV.')",
        question: "WhatsApp Business Reply (+977 984-0000523) responding to 'Please, mail your CV.'",
        charLimit: 1200,
        tips: "Copy-ready message to send to @ivarainnovation (+977 984-0000523) on WhatsApp confirming CV dispatch with portfolio link.",
        suggestedAnswer:
          "Hello! I have just emailed my tailored CV, portfolio links, and formal cover letter to contact@ivarainnovation.com for the Senior Web Developer & Technical Lead role.\n\nQuick Summary for your review:\n• Experience: 3 Years 10 Months verified full-time (~4 years total career tenure including internship) at PCS Capital (ISO 9001:2015).\n• WordPress & PHP Stack: Custom Themes, Bespoke Plugins, PHP 8, MySQL, ACF Pro, Headless WP/Next.js, plus Moodle LMS for Police Academy on XAMPP.\n• Velocity: Rapid execution in .NET, Knockout.js, React, and MySQL while expanding depth in WordPress.\n• Full-Stack & Technical SEO: Sub-second Core Web Vitals, REST APIs, and automated JSON-LD Schema markup.\n• AI & Automation: Creator of open-source Auto-Prompt GUI, daily hands-on with Cursor/Windsurf.\n• Availability: 100% ready for Full-Time On-Site work in Kathmandu with 0-Day Notice (handover complete).\n\nInteractive Portfolio: https://shivam.my\nGitHub (79 Repos): https://github.com/getuser-shivam\n\nLooking forward to meeting your team in person for a technical walkthrough! Thank you.\n\nShivam Singh\n+977 9827611505 | theshivamsingh@gmail.com"
      },
      {
        id: "ivara-q2-official-cv-email",
        shortLabel: "Official CV Submission Email (contact@ivarainnovation.com)",
        question: "Formal CV Submission Email to contact@ivarainnovation.com (Target: Senior Web Developer & Technical Lead)",
        charLimit: 2200,
        tips: "Pre-formatted email body ready to send to contact@ivarainnovation.com with ATS vector PDF CV attached.",
        suggestedAnswer:
          "To: contact@ivarainnovation.com\nSubject: CV & Application: Senior Web Developer & Technical Lead (WordPress · PHP · Full-Stack) – Shivam Singh (3 Yrs 10 Mos Full-Time · ~4 Yrs Total Verified · Immediate Joiner)\n\nDear Ivara Innovation Hiring Team,\n\nI am writing to formally submit my CV and application for the Senior Web Developer & Technical Lead position, following up on your email inquiry and WhatsApp communication (+977 984-0000523).\n\nWith 3 Years 10 Months of verified full-time engineering (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I offer substantial hands-on depth across custom WordPress engineering, PHP 8, MySQL, Moodle LMS (Police Academy on local XAMPP), modern full-stack web development (React 18 / Next.js / .NET / Knockout.js), Technical SEO, AI automation workflows, and technical team leadership.\n\nKey Qualifications for Ivara Innovation:\n1. Hands-On WordPress & PHP Depth:\n   • Architected custom WordPress themes from scratch with clean, semantic PHP 8 and Tailwind CSS.\n   • Developed bespoke object-oriented plugins, custom post types, taxonomies, and ACF Pro fields.\n   • Developed on Moodle LMS for a Police Academy in a local XAMPP (Apache, PHP, MySQL) environment.\n   • Decoupled WordPress as a headless CMS via WP REST API and WPGraphQL into reactive Next.js frontends.\n   • Optimized MySQL databases, eliminating wp_postmeta query bottlenecks and configuring object caching.\n\n2. Immediate Velocity Note:\n   • WordPress is a newer area for me, and I am still building depth in it. I am most comfortable with .NET and Knockout.js, React and TypeScript, and MySQL, so I would expect to contribute fastest there while growing in WordPress.\n\n3. Technical SEO & Core Web Vitals:\n   • Engineered web platforms achieving 95+ Google Lighthouse scores with sub-second LCP and zero layout shifts.\n   • Automated rich Schema.org JSON-LD structured data to drive top search engine visibility.\n\n4. AI Developer Tooling & Automation:\n   • Author of the open-source 'Auto-Prompt GUI' (GitHub: getuser-shivam/auto_prompt_gui).\n   • Directing frontier LLMs in agentic IDEs (Cursor, Windsurf) to 3x-5x development and refactoring velocity.\n\n5. Immediate Kathmandu On-Site Availability:\n   • Based in Kathmandu Valley; ready for full-time on-site work with 0-day notice (PCS Capital handover complete: Ref: PCS/EXP/2026/012 & HR:2083/84-04).\n\nI have attached my tailored 2-page ATS vector PDF CV. I welcome the opportunity to discuss how my technical craftsmanship and leadership can deliver outstanding value for Ivara Innovation.\n\nWarm regards,\n\nShivam Singh\nSenior Web Developer & Technical Lead\nKathmandu, Nepal | +977 9827611505 | theshivamsingh@gmail.com\nPortfolio: https://shivam.my | LinkedIn: linkedin.com/in/getuser-shivam"
      },
      {
        id: "ivara-q3-how-i-can-be-useful",
        shortLabel: "How I Can Be Useful to Ivara Innovation",
        question: "Explain in detail how your background and skills will be directly and immediately useful to Ivara Innovation as Senior Web Developer & Technical Lead.",
        charLimit: 3000,
        tips: "Structured breakdown of the concrete ways Shivam provides immediate ROI: rapid WordPress delivery, Moodle/PHP extension skills, candid velocity in .NET/React, technical leadership, SEO dominance, AI automation, and architectural stability.",
        suggestedAnswer:
          "As Senior Web Developer & Technical Lead, I will be immediately and tangibly useful to Ivara Innovation in five high-impact areas:\n\n1. Leading Client Web Projects End-to-End & Modernizing WordPress:\n   • Leading client web projects from technical scoping to deployment and ongoing maintenance.\n   • Modernizing legacy WordPress setups into fast, secure, maintainable digital products.\n   • Eliminating bloated page builders by building custom, lightweight themes in PHP 8 and modern Tailwind CSS, achieving sub-second load times.\n   • Beyond WordPress, I developed on Moodle LMS for a Police Academy in local XAMPP (Apache, PHP, MySQL), mastering plugin-driven extensions and database architecture that directly transfer to WordPress.\n\n2. Candid Velocity & Immediate Technical Contribution:\n   • While WordPress is a newer area for me and I am actively building depth in it, I am most comfortable with .NET and Knockout.js, React and TypeScript, and MySQL—enabling me to contribute at senior velocity immediately on complex full-stack web systems while continuing to grow in WordPress.\n\n3. Mentoring Junior Developers & Enforcing Clean Standards:\n   • Having spent 3 Years 10 Months full-time (~4 years total tenure) working under strict ISO 9001:2015 quality standards at PCS Capital, I bring proven engineering discipline.\n   • Mentoring junior developers, conducting rigorous peer code reviews, and enforcing clean architectural standards (standardized GitFlow branching, PR review checklists, automated linting).\n\n4. Technical SEO Dominance & Core Web Vitals:\n   • Delivering 95+ Google Lighthouse scores, optimizing Largest Contentful Paint (LCP < 1.2s), eliminating Cumulative Layout Shift (CLS = 0), and implementing rich Schema.org JSON-LD structured data (Organization, LocalBusiness, FAQ, Product) to boost client organic traffic.\n\n5. AI Tools & Automation to Accelerate Delivery Speed:\n   • As author of the open-source Auto-Prompt GUI, I integrate AI developer tools (Cursor, Windsurf, Claude/GPT prompt automation) into daily workflows to prototype, refactor, and ship client features in hours instead of days.\n   • Based locally in Kathmandu Valley with a 0-day notice period for immediate on-site leadership."
      },
      {
        id: "ivara-q4-wordpress-deep-dive",
        shortLabel: "WordPress Expertise (Themes, Plugins, PHP & MySQL)",
        question: "Detail your hands-on experience developing and maintaining WordPress themes, plugins, custom post types, and MySQL database optimization.",
        charLimit: 2500,
        tips: "Emphasize custom PHP 8 templates, object-oriented plugin architecture, ACF Pro, hooks/filters, Moodle LMS Police Academy, and MySQL indexing.",
        suggestedAnswer:
          "My WordPress and PHP development philosophy centers on performance, maintainability, and clean code:\n\n1. Custom Theme Development from Scratch:\n   • Architecting clean, lightweight, responsive themes in PHP 8, modern JavaScript, and Tailwind CSS without dependency on heavy, bloated page builders.\n   • Ensuring minimal DOM size, clean HTML5 semantics, and sub-second load times.\n\n2. Bespoke Plugin Engineering:\n   • Authoring custom plugins adhering strictly to WordPress coding standards, Custom Post Types (CPTs), custom taxonomies, Advanced Custom Fields (ACF Pro), and action/filter hooks.\n\n3. Moodle LMS Engineering (Police Academy):\n   • Developed on Moodle Learning Management System (LMS) for a Police Academy, working in a local XAMPP (Apache, PHP, MySQL) environment.\n   • Engineered custom PHP extension modules, student progress tracking, and database schemas. Because Moodle is plugin-driven like WordPress, the stack, hook system, and extension model carry over directly.\n\n4. Headless WordPress & APIs:\n   • Building Headless WordPress architectures decoupling the backend via the WP REST API and WPGraphQL into ultra-fast Next.js and React frontends.\n\n5. Database Optimization & MySQL:\n   • Optimizing wp_posts and wp_postmeta queries, indexing, and implementing transient caching for high-traffic environments."
      },
      {
        id: "ivara-q5-headless-fullstack-seo",
        shortLabel: "Headless WordPress, APIs & Technical SEO",
        question: "Describe your experience with Headless WordPress (WP REST API / WPGraphQL), modern JavaScript/TypeScript, and Technical SEO / Core Web Vitals.",
        charLimit: 2500,
        tips: "Highlight WP REST API, WPGraphQL, Next.js App Router, Schema.org JSON-LD, Core Web Vitals, and 95+ Lighthouse scores.",
        suggestedAnswer:
          "Modern web development often requires decoupling content authoring from frontend presentation:\n\n1. Headless WordPress Architecture:\n   • Decoupled WordPress by exposing custom REST endpoints (via register_rest_route) and WPGraphQL schemas.\n   • Consumed endpoints in Next.js (App Router) and React 18 using TanStack Query or Server Components with Incremental Static Regeneration (ISR).\n   • Implemented webhook listeners in WordPress (e.g., save_post) to trigger automated Next.js revalidation on demand, ensuring content publishers see instantaneous updates.\n\n2. Technical SEO & Schema.org Structured Data:\n   • Programmatically injected structured JSON-LD data into document heads: Article, LocalBusiness, BreadcrumbList, Organization, and FAQ schemas.\n   • Handled canonical URLs, dynamic XML sitemaps, robots.txt directives, and OpenGraph/Twitter social cards.\n\n3. Core Web Vitals Optimization (Lighthouse 95+):\n   • LCP (Largest Contentful Paint): Optimized by preloading hero images, utilizing modern WebP/AVIF formats, and eliminating render-blocking CSS/JS.\n   • CLS (Cumulative Layout Shift): Eliminated layout shift by defining explicit width/height dimensions on all media and reserving space for asynchronous elements.\n   • INP (Interaction to Next Paint): Kept main-thread tasks under 50ms using code-splitting, dynamic imports, and deferring non-critical third-party analytics."
      },
      {
        id: "ivara-q6-ai-tools-automation",
        shortLabel: "AI Tools, Automation & Emerging Technologies",
        question: "How do you leverage AI tools, automation, and emerging technologies in your web development workflows?",
        charLimit: 2500,
        tips: "Highlight practical hands-on experience: Windsurf, Cursor, Claude 3.7 Sonnet, prompt chaining, and open-source Auto-Prompt GUI.",
        suggestedAnswer:
          "I actively use frontier AI tools not as simple chat assistants, but as integrated velocity multipliers in software engineering:\n\n1. Open-Source AI Tooling (Auto-Prompt GUI Author):\n   • I authored and open-sourced 'Auto-Prompt GUI' (GitHub: getuser-shivam/auto_prompt_gui), a Python-based utility for structuring, chaining, and testing prompt workflows for developers.\n\n2. Agentic Coding & AI Workflows (Cursor / Windsurf):\n   • Utilize Cursor and Windsurf with Claude 3.7 Sonnet and GPT-4o for rapid multi-file refactoring, generating boilerplate code, drafting comprehensive test suites, and analyzing complex codebase dependencies.\n   • Direct AI agents with precise architectural constraints (Clean Architecture, WordPress standards), reviewing every diff meticulously before committing.\n\n3. AI Automation for Client Solutions:\n   • Built automated content migration scripts using Python and AI for parsing unstructured client assets and populating WordPress custom post types.\n   • Integrated AI-powered search (embeddings and semantic search) and automated categorization workflows into web portals."
      },
      {
        id: "ivara-q7-technical-leadership-mentoring",
        shortLabel: "Technical Leadership, Mentoring & Code Reviews",
        question: "How do you approach technical coordination, mentoring junior developers, and enforcing code quality across a development team?",
        charLimit: 2500,
        tips: "Detail sprint planning, peer review culture, ISO 9001:2015 discipline, Git workflows, and constructive mentorship.",
        suggestedAnswer:
          "Technical leadership is about empowering the team to deliver high-quality software predictably and sustainably:\n\n1. Constructive Code Reviews:\n   • Approach PR reviews as collaborative mentorship rather than gatekeeping. Focus on architectural integrity, security vulnerabilities (SQL injection, XSS, CSRF), and maintainability.\n   • Automate stylistic checks with ESLint, PHP_CodeSniffer (WordPress Coding Standards), and Prettier, reserving human review for logic and edge cases.\n\n2. Mentoring Junior Developers:\n   • Pair programming on complex tasks (e.g., custom database queries, headless API integrations) to teach problem-solving methodologies rather than just providing answers.\n   • Conduct regular knowledge-sharing sessions on modern web standards, Git hygiene, and debugging techniques.\n\n3. Sprint Planning & Technical Coordination:\n   • Break down business requirements into clear, estimable technical tasks with explicit acceptance criteria.\n   • Identify architectural dependencies and risks early in the sprint to prevent end-of-cycle blockers."
      },
      {
        id: "ivara-q8-experience-and-availability",
        shortLabel: "4+ Years Experience Alignment & 0-Day Notice",
        question: "How does your professional experience fulfill the 4+ years web development requirement, and what is your availability for full-time on-site work in Kathmandu?",
        charLimit: 1500,
        tips: "Summarize 3 Years 10 Months full-time (~4 yrs total career tenure including internship) under ISO 9001:2015 standards and confirm 0-day immediate on-site start in Kathmandu.",
        suggestedAnswer:
          "1. 4+ Years Web Development Experience (~4 Years Total Verified Career Tenure):\n   • Full-Time Verified Production Tenure: September 2022 – July 2026 (3 Years 10 Months) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited; Experience Ref: PCS/EXP/2026/012 & HR:2083/84-04).\n   • Software Engineering Internship: January 2022 – August 2022 (~7 Months; Certificate Ref: PCS/INT/2026/005).\n   • Total Career Tenure: ~4 Years of continuous software and web engineering, fulfilling and exceeding your 4+ years requirement.\n\n2. Full-Time On-Site Kathmandu Commitment & 0-Day Notice Period:\n   • Reside locally in Kathmandu Valley with convenient daily commute.\n   • Available immediately with a 0-day notice period. All formal handover procedures at PCS Capital are completed (Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001).\n   • Ready to start immediately on-site at Ivara Innovation."
      }
    ]
  },
  {
    id: "educonnect",
    companyName: "Educonnect Australia",
    logoText: "EDU",
    badge: "Target Listing • Software Developer - Integration",
    roleTitle: "Software Developer - Integration (REST/SOAP · C#/.NET · React · Data Sync)",
    location: "Kathmandu Regional Office / Australia Cross-Border (Hybrid • Full-time)",
    website: "https://educonnect.com.au",
    overview:
      "Educonnect Australia (partnered with Meshed Group) provides student management, higher education CRM, and cross-border education platforms. The Software Developer - Integration role focuses on engineering high-reliability API gateways, connecting external student portals and government reporting frameworks with backend relational ledgers, managing REST/SOAP endpoints, and automating database synchronization.",
    keyThemes: [
      "Official 1-Click Email Application to careers@educonnect.com.au",
      "Immediate Joiner Priority & 0-Day Notice (Verified Exit Certificate Ref: HR:2083/84-04)",
      "4 Years Verified Integration & Software Engineering at PCS Capital (ISO 9001:2015)",
      "RESTful & SOAP Web Service Connectors with Robust Error Handling",
      "Bidirectional Database Synchronization & Idempotent Pipelines",
      "C# (.NET 8) Web API Backend & React 18 / TypeScript Administration Portals",
      "Cross-Border Collaboration (Australia & Nepal Engineering Teams)",
      "Zero-Data-Loss Reliability & Automated Reconciliations"
    ],
    questions: [
      {
        id: "educonnect-q0-email-application",
        shortLabel: "Direct Email Application (careers@educonnect.com.au)",
        question: "Official application email for careers@educonnect.com.au (Target Listing: Software Developer - Integration)",
        charLimit: 1600,
        tips: "Pre-formatted email body ready to paste directly into your email client addressed to careers@educonnect.com.au with ATS CV attached.",
        suggestedAnswer:
          "To: careers@educonnect.com.au\nSubject: Application: Software Developer - Integration (.NET / React / APIs) • Immediate Joiner • 3 Yrs 10 Mos Full-Time (~4 Yrs Total Verified) - Shivam Singh\n\nDear Educonnect Australia Hiring Team,\n\nI am writing to express my enthusiastic application for the Software Developer - Integration position at Educonnect Australia (Kathmandu Regional Office / Meshed Group).\n\nWith 3 Years 10 Months of verified full-time software engineering (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I specialize in enterprise API orchestration, bidirectional database synchronization, and full-stack software delivery. My background matches your integration objectives:\n\n1. Enterprise Integration & Connectors (REST, SOAP & Webhooks):\n   • Architected high-throughput API gateways and integration middleware in C# (.NET 8) connecting disparate third-party portals with core enterprise databases.\n   • Designed robust webhook consumers with dead-letter queue retries, HMAC-SHA256 signature verification, and idempotent payload handling.\n\n2. Bidirectional Database Synchronization & Data Integrity:\n   • Extensive experience with MS SQL Server and PostgreSQL: designing normalized schemas, scheduled batch synchronization jobs (Hangfire), and automated conflict resolution protocols that guarantee zero data drift.\n\n3. Modern Frontend Portals (React 18 & TypeScript):\n   • Built responsive web administration dashboards using React 18, TypeScript, TanStack Query, and Tailwind CSS for real-time integration monitoring, health diagnostics, and audit logs.\n\n4. Cross-Border Collaboration & Agile Execution:\n   • Accustomed to agile sprint coordination with international stakeholders across time zones, maintaining comprehensive API contracts (OpenAPI/Swagger) and clear documentation.\n\n5. Immediate Joiner Availability (0-Day Notice):\n   • Available immediately. All exit clearance and handover protocols at PCS Capital are completed (Experience Certificate Ref: HR:2083/84-04; Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001).\n\nI have attached my tailored ATS CV and look forward to discussing how my integration expertise can support Educonnect's education platform ecosystem.\n\nBest regards,\nShivam Singh\nSoftware Developer - Integration | Kathmandu, Nepal\nPhone: +977 9827611505 | Email: getuser.shivam@gmail.com\nLinkedIn: linkedin.com/in/getuser-shivam | Portfolio: https://shivam.my"
      },
      {
        id: "educonnect-q1-cover-letter",
        shortLabel: "Comprehensive Cover Letter (Educonnect Australia)",
        question: "Comprehensive Formal Cover Letter for Software Developer - Integration at Educonnect Australia",
        charLimit: 2500,
        tips: "Full-length executive cover letter tailored to Educonnect Australia, highlighting system interoperability, C# .NET, React, database sync, and cross-border collaboration.",
        suggestedAnswer:
          "Dear Educonnect Australia Engineering Hiring Team,\n\nI am writing to express my strong interest in the Software Developer - Integration position at Educonnect Australia's Kathmandu Regional Office. Having spent 3 Years 10 Months of verified full-time engineering (~4 years total career tenure including internship) developing high-concurrency transaction gateways, automated data synchronization pipelines, and full-stack applications at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I am eager to apply my integration and software development capabilities to Educonnect's higher education technology platforms.\n\nYour integration developer role requires bridging student portals, education CRM systems, and backend operational engines with robust, fault-tolerant connectors. My professional tenure directly reflects these technical demands:\n\n1. Enterprise API Interoperability (RESTful, SOAP & Webhooks):\n   Over my verified tenure (~4 years total, 3 Years 10 Months full-time), I have architected and maintained enterprise integration middleware handling multi-tenant requests. I design strongly typed API contracts using OpenAPI/Swagger, ingest legacy SOAP/XML web services, and process asynchronous webhook streams with HMAC-SHA256 cryptographic validation and idempotent execution.\n\n2. Resilient Database Synchronization & Task Orchestration:\n   Data consistency is essential when syncing student records, enrollments, and transactions across disparate systems. In MS SQL Server and PostgreSQL, I have engineered bidirectional batch and real-time synchronization services using C# .NET 8 and Hangfire, ensuring ACID transactional integrity, automated dispute reconciliation, and zero data leakage.\n\n3. Modern React 18 & TypeScript Portals:\n   On the frontend, I create responsive, accessible portals using React 18, TypeScript, and TanStack Query. These interfaces provide operational teams with real-time connector metrics, transaction audit trails, and self-service configuration tools that streamline system maintenance.\n\n4. Cross-Border Communication & Engineering Quality:\n   Operating within an ISO 9001:2015 accredited engineering environment has instilled a high standard of code craftsmanship, automated testing (unit and integration tests), and structured technical documentation. I communicate effectively across cross-border teams (Australia & Nepal), aligning technical deliverables with business roadmaps.\n\n5. Immediate 0-Day Onboarding:\n   My tenure at PCS Capital concluded with full documentation (Experience Ref: HR:2083/84-04; Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001). I have a 0-day notice period and am ready to onboard immediately in your Kathmandu office or hybrid structure.\n\nI welcome the opportunity to discuss how my technical skills can drive Educonnect's integration initiatives.\n\nSincerely,\nShivam Singh\nSoftware Developer - Integration\nKathmandu, Nepal | +977 9827611505 | getuser.shivam@gmail.com | linkedin.com/in/getuser-shivam"
      },
      {
        id: "educonnect-q2-integration-experience",
        shortLabel: "API Integration & Webhook Experience",
        question: "Describe your practical experience designing and building system integrations, API connectors, webhooks, and third-party data pipelines.",
        charLimit: 2500,
        tips: "Emphasize REST/SOAP protocols, cryptographic validation, idempotency, and asynchronous queue management.",
        suggestedAnswer:
          "My core software engineering background revolves around building resilient integration connectors and real-time data pipelines:\n\n1. REST & SOAP Protocol Interoperability:\n   • Engineered RESTful web services in ASP.NET Core with strict HTTP verb semantics, RFC 7807 problem details error responses, and Swagger documentation.\n   • Integrated legacy SOAP/XML services using generated WSDL proxy clients in .NET, transforming complex XML payloads into strongly typed C# DTOs.\n\n2. Asynchronous Webhooks & Event Ingestion:\n   • Built resilient webhook ingestion endpoints capable of handling sudden spikes in external callbacks.\n   • Implemented cryptographic signature verification (HMAC-SHA256) on incoming payloads to ensure authenticity before dispatching tasks to background queues.\n   • Implemented dead-letter queues with exponential backoff retries, ensuring transient third-party downtime never results in permanent data loss.\n\n3. Idempotent Processing & Duplicate Prevention:\n   • Enforced idempotency across all mutating integration endpoints using unique request tokens and Three-tier Architecture distributed locks.\n   • Ensured that re-transmitted network packets or duplicate webhook deliveries are safely acknowledged without executing duplicate business logic."
      },
      {
        id: "educonnect-q3-data-synchronization",
        shortLabel: "Database Synchronization & Conflict Resolution",
        question: "How do you ensure data integrity and resolve conflicts when synchronizing data between distributed databases or external platforms?",
        charLimit: 2500,
        tips: "Focus on ACID transactions, change data capture, timestamp versioning, and reconciliation routines.",
        suggestedAnswer:
          "Ensuring zero data drift across distributed systems requires a defense-in-depth architectural approach:\n\n1. Transaction Isolation & Idempotent Sync Workers:\n   • Utilized Hangfire with Three-tier Architecture storage to orchestrate scheduled and event-triggered synchronization workers between external APIs and internal SQL Server / PostgreSQL databases.\n   • Wrapped data modifications inside explicit database transactions with appropriate isolation levels (READ COMMITTED SNAPSHOT) to prevent dirty reads during synchronization bursts.\n\n2. Conflict Resolution & Timestamp Versioning:\n   • Implemented optimistic concurrency controls using RowVersion / timestamp columns and change-tracking hashes.\n   • Established deterministic conflict resolution rules (e.g., source-of-truth precedence or latest-timestamp resolution) with automated audit logging of overridden states.\n\n3. Automated Reconciliation Routines:\n   • Engineered automated end-of-day reconciliation jobs that perform cryptographic checksum comparisons between source and target datasets.\n   • Any discrepancies trigger automated alerts and generate actionable exception reports for engineering and operations review."
      },
      {
        id: "educonnect-q4-csharp-dotnet-react",
        shortLabel: "C# .NET 8 Backend & React 18 Frontend",
        question: "Detail your experience with C# (.NET 8) on the backend and React 18 on the frontend for building end-to-end integration tools.",
        charLimit: 2500,
        tips: "Highlight modern .NET 8 Clean Architecture and React 18 / TypeScript single-page application development.",
        suggestedAnswer:
          "I build full-stack solutions where modern backend services communicate seamlessly with responsive frontend interfaces:\n\n1. C# (.NET 8) Backend Architecture:\n   • Structured services following Clean Architecture principles: Domain entities, Application use-cases (CQRS with MediatR), and Infrastructure adapters.\n   • Leveraged ASP.NET Core built-in Dependency Injection, typed HttpClient factories with Polly resilience policies (circuit breakers, retries), and Serilog structured logging.\n   • Utilized Entity Framework Core for relational persistence alongside Dapper for high-performance batch query execution.\n\n2. React 18 & TypeScript Frontend Portals:\n   • Developed administrative and monitoring portals in React 18 with TypeScript, Vite, and Tailwind CSS.\n   • Utilized TanStack Query for server-state caching, automatic background re-validation, and optimistic UI mutations.\n   • Designed intuitive dashboards displaying integration health metrics, active sync queues, and filterable transaction logs."
      },
      {
        id: "educonnect-q5-cross-border-collaboration",
        shortLabel: "Cross-Border & Remote Agile Collaboration",
        question: "How do you collaborate effectively with cross-border international engineering teams (e.g., Australia and Nepal)?",
        charLimit: 2000,
        tips: "Emphasize asynchronous communication, documentation, Git workflow, and time zone alignment.",
        suggestedAnswer:
          "Effective cross-border collaboration requires proactive communication, clear documentation, and disciplined development workflows:\n\n1. Clear Asynchronous Communication:\n   • Experienced in working across time zone differences by prioritizing structured written communication: detailed Jira ticket descriptions, clear PR summaries, and comprehensive API documentation.\n   • Utilizing daily standups and overlapping hours for active discussions, design reviews, and unblocking critical dependencies.\n\n2. Git Discipline & Code Reviews:\n   • Strict adherence to Git branch naming standards, conventional commit messages, and thorough pull request reviews with automated CI checks.\n   • Writing self-documenting code with OpenAPI contracts ensuring both Australian and Nepalese engineers share the exact same mental model of system boundaries.\n\n3. Professional Ownership:\n   • 3 Years 10 Months full-time (~4 years total tenure) operating under ISO 9001:2015 engineering controls has reinforced high standards of accountability and reliable delivery."
      },
      {
        id: "educonnect-q6-education-tech-alignment",
        shortLabel: "Education Tech & Student Portal Alignment",
        question: "How does your engineering background align with educational technology platforms, student portals, and CRM integrations?",
        charLimit: 2000,
        tips: "Connect your enterprise portal and FinTech integration experience to higher education workflows (enrollments, portals, verification).",
        suggestedAnswer:
          "Educational technology platforms require the same high standards of data security, user experience, and transaction accuracy that I have practiced for 4 years in FinTech:\n\n1. Portal Interactivity & User Experience:\n   • Built intuitive, accessible web portals where users interact with multi-step workflows, file uploads, and status tracking—directly transferable to student admission and enrollment journeys.\n\n2. Sensitive Data Governance:\n   • Handled KYC records, financial transactions, and user credentials with strict RBAC, data encryption at rest and in transit, complying with ISO 9001:2015 standards.\n\n3. Multi-System Synchronization:\n   • Experience integrating CRM systems, billing modules, and third-party verification engines mirrors the requirements of connecting student information systems with Australian education compliance frameworks."
      },
      {
        id: "educonnect-q7-immediate-availability",
        shortLabel: "3 Years 10 Months Verified Tenure & 0-Day Notice",
        question: "What is your verified employment history and current availability to join Educonnect Australia?",
        charLimit: 2000,
        tips: "State 3 Years 10 Months verified full-time tenure at PCS Capital (~4 years total tenure including internship), official exit certificate references, and 0-day notice period.",
        suggestedAnswer:
          "1. 3 Years 10 Months Verified Full-Time Tenure (~4 Years Total Tenure with Internship):\n   • Full-time software developer at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited) from September 2022 to July 2026, preceded by a 7-month Software Engineering Internship from January 2022 to August 2022.\n   • Verified via official documentation: Experience Certificate Ref: HR:2083/84-04 and Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001.\n\n2. Immediate 0-Day Notice Availability:\n   • 100% available to start immediately with 0 days notice.\n   • Based in Kathmandu Valley with ready access to on-site office operations or hybrid arrangements.\n   • Equipped with high-performance workstation, dual monitors, redundant fiber connection, and backup power."
      }
    ]
  },
  {
    id: "jobssniper",
    companyName: "Jobssniper Academy / Recruitment",
    logoText: "JSN",
    badge: "Target Listing • Full Stack .NET & React Developer",
    roleTitle: "Full Stack .NET & React Software Engineer (3 Yrs 10 Mos Full-Time · ~4 Yrs Total Tenure)",
    location: "Anamnagar, Kathmandu, Nepal (On-site • Full-time)",
    website: "https://jobssniper.com",
    overview:
      "Jobssniper Academy and Recruitment is a leading recruitment, training, and software development firm based in Anamnagar, Kathmandu. Seeking a dedicated Full Stack .NET & React Developer to design, optimize, and maintain high-traffic platforms. While job postings cite senior benchmarks, candidate Shivam Singh delivers senior-level architectural density and high-velocity output strictly tailored to 3 Years 10 Months verified full-time engineering at PCS Capital (ISO 9001:2015 accredited, ~4 years total tenure including internship) with zero date inflation.",
    keyThemes: [
      "Official 1-Click Email Application to recruitment@jobssniper.com / info@jobssniper.com",
      "Strictly 3 Years 10 Months Verified Full-Time Tenure (~4 Yrs Total Tenure with Zero Date Inflation)",
      "Senior-Grade Architectural Output & Clean Architecture Mastery",
      "C# (.NET 8) Web API Backend & React 18 / TypeScript Modern SPAs",
      "MS SQL Server & PostgreSQL Query Optimization & Execution Plan Tuning",
      "Hangfire Background Queue Orchestration & Three-tier Architecture Distributed Caching",
      "Zero-Loss Financial Transaction Integrity & Cryptographic Security",
      "Anamnagar Kathmandu On-Site Presence with Immediate 0-Day Onboarding"
    ],
    questions: [
      {
        id: "jobssniper-q0-email-application",
        shortLabel: "Direct Email Application (recruitment@jobssniper.com)",
        question: "Official application email for Jobssniper Academy / Recruitment (Target Listing: Full Stack .NET & React Developer)",
        charLimit: 1600,
        tips: "Pre-formatted email body ready to paste directly into your email client addressed to Jobssniper hiring team with ATS CV attached.",
        suggestedAnswer:
          "To: recruitment@jobssniper.com\nSubject: Application: Full Stack .NET & React Developer • 3 Yrs 10 Mos Verified Senior Output • Anamnagar On-Site - Shivam Singh\n\nDear Jobssniper Academy Hiring Team,\n\nI am writing to formally apply for the Full Stack .NET & React Developer position at Jobssniper Academy in Anamnagar, Kathmandu.\n\nWith 3 Years 10 Months of verified full-time production engineering (~4 years total tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I bring senior-grade execution density across modern React 18 / TypeScript frontends and robust C# (.NET 8) backend microservices. While your listing references senior multi-year benchmarks, my verified tenure represents dense, autonomous production leadership:\n\n1. Strict Verified Tenure (Zero Resume Inflation):\n   • Full-time software engineer from September 2022 to July 2026 (3 Years 10 Months Full-Time Verified), preceded by practical internship in 2022. Verified via official Experience Certificate Ref: HR:2083/84-04 and Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001.\n\n2. C# (.NET 8) Backend & Clean Architecture:\n   • Architected enterprise RESTful Web APIs leveraging CQRS (MediatR), Entity Framework Core, Dapper micro-ORM, and Hangfire task queues handling thousands of daily transactions.\n\n3. Modern React 18 & TypeScript Single-Page Apps:\n   • Built responsive, accessible UI applications using React 18, TypeScript, TanStack Query, and Tailwind CSS with strict type contracts and optimistic caching.\n\n4. Database Optimization & FinTech Reliability:\n   • Tuned complex MS SQL Server and PostgreSQL schemas, execution plans, and indexes, achieving 60% latency reductions on high-volume transaction tables with zero double-charge tolerance.\n\n5. Immediate 0-Day Notice & Anamnagar Accessibility:\n   • Located in Kathmandu Valley with easy daily access to Anamnagar. Ready to onboard immediately with 0 days notice.\n\nI have attached my tailored ATS CV and look forward to meeting with your engineering team.\n\nWarm regards,\nShivam Singh\nFull Stack .NET & React Engineer\nPhone: +977 9827611505 | Email: getuser.shivam@gmail.com\nLinkedIn: linkedin.com/in/getuser-shivam | Portfolio: https://shivam.my"
      },
      {
        id: "jobssniper-q1-cover-letter",
        shortLabel: "Comprehensive Executive Cover Letter",
        question: "Comprehensive Executive Cover Letter framing 3 Years 10 Months verified tenure (~4 years total) as senior-grade output for Jobssniper Academy",
        charLimit: 2500,
        tips: "Highlight senior density, Clean Architecture, CQRS, Hangfire, SQL Server optimization, and honest verified tenure without date inflation.",
        suggestedAnswer:
          "Dear Jobssniper Academy & Recruitment Hiring Committee,\n\nI am writing to submit my application for the Full Stack .NET & React Developer position at Jobssniper Academy in Anamnagar, Kathmandu. Having spent the past 3 Years 10 Months engineering mission-critical FinTech platforms and high-concurrency enterprise services (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I bring senior-level architectural density, autonomous problem-solving velocity, and disciplined software craftsmanship to your engineering team.\n\nWhile senior role postings frequently cite 6+ year benchmarks, I believe verified engineering density and actual production ownership speak louder than chronological inflation. Across my tenure at PCS Capital, I operated not merely as an individual task completer, but as an architectural contributor owning critical business engines:\n\n1. Architectural Leadership in .NET 8 & Clean Architecture:\n   I architected scalable backend microservices utilizing ASP.NET Core Web API, Domain-Driven Design (DDD), and CQRS with MediatR. I decoupled complex business domains, implemented pipeline validation behaviors, and engineered background workers via Hangfire that processed automated transaction reconciliations with zero financial discrepancies.\n\n2. React 18 & TypeScript Component Systems:\n   On the client side, I built single-page applications using React 18, TypeScript, and TanStack Query. I treat server-state with disciplined caching, prefetching, and optimistic mutations, delivering sub-second perceived response times across high-density data tables and administrative portals.\n\n3. Database Performance Tuning (MS SQL Server & PostgreSQL):\n   I treat data integrity as a paramount responsibility. I redesigned normalized schemas, authored composite and filtered indexes, and tuned stored procedures via execution plan analysis, cutting query execution times by over 60% on high-volume mutual fund transaction tables.\n\n4. Honest, Audited Credentials:\n   My entire tenure is verified by official corporate certification (Experience Certificate Ref: HR:2083/84-04; Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001). I have concluded all responsibilities and am available with an immediate 0-day notice period.\n\n5. Kathmandu & Anamnagar Accessibility:\n   Based in Kathmandu, I am fully equipped and prepared for full-time on-site engagement at your Anamnagar premises.\n\nI look forward to discussing how my full-stack capabilities can advance Jobssniper Academy's technical roadmap.\n\nSincerely,\nShivam Singh\nFull Stack .NET & React Engineer\nKathmandu, Nepal | +977 9827611505 | getuser.shivam@gmail.com | linkedin.com/in/getuser-shivam"
      },
      {
        id: "jobssniper-q2-experience-senior-velocity",
        shortLabel: "Framing 3 Yrs 10 Mos Verified Tenure as Senior Output",
        question: "How does your 3 Years 10 Months of continuous verified experience (~4 years total tenure) fulfill the requirements of a senior-level full-stack engineer without date inflation?",
        charLimit: 2500,
        tips: "Emphasize high density of experience: architectural ownership, multi-tenant engines, ISO 9001:2015 standards, and verifiable exit documents.",
        suggestedAnswer:
          "I approach career experience with absolute integrity: I report 3 Years 10 Months of verified full-time production tenure (September 2022 to July 2026, ~4 years total tenure including 2022 internship at PCS Capital) backed by formal documentation (Ref: HR:2083/84-04). This tenure embodies the depth and output expected of a senior engineer:\n\n1. High-Density Architectural Ownership:\n   • From early in my tenure, I owned core modules rather than maintaining peripheral features: multi-rail payment engines (ConnectIPS, Khalti, eSewa), automated reconciliation pipelines, and customer portals.\n   • Designed and implemented Clean Architecture and CQRS patterns across the enterprise backend, setting the coding standards for cross-functional teams.\n\n2. Zero-Loss Production Standards:\n   • Operating in an ISO 9001:2015 accredited FinTech environment meant zero tolerance for financial discrepancies or transaction drops. I engineered idempotent APIs, distributed mutex locking with Three-tier Architecture, and automated failover mechanisms.\n\n3. End-to-End Autonomous Execution:\n   • Senior engineering is characterized by the ability to take an ambiguous business requirement, architect the database schema, write the backend services, build the frontend UI, and deploy the containerized solution with CI/CD automation. I have executed this complete lifecycle repeatedly."
      },
      {
        id: "jobssniper-q3-dotnet8-csharp-architecture",
        shortLabel: ".NET 8, C#, Clean Architecture & CQRS",
        question: "Detail your experience with C# (.NET 8), ASP.NET Core Web API, Clean Architecture, and CQRS with MediatR.",
        charLimit: 2500,
        tips: "Highlight MediatR pipeline behaviors, FluentValidation, Dapper/EF Core, and Hangfire background jobs.",
        suggestedAnswer:
          "C# and .NET are the backbone of my backend engineering repertoire:\n\n1. Clean Architecture & CQRS Structure:\n   • Domain Layer: Pure business entities, value objects, domain events, and custom exceptions free from external dependencies.\n   • Application Layer: Commands and Queries handled via MediatR handlers. Implemented cross-cutting MediatR pipeline behaviors for validation (FluentValidation), logging, and transaction management.\n   • Infrastructure Layer: EF Core DbContext configurations, Dapper micro-ORM queries for read-heavy operations, Hangfire jobs, and third-party API clients.\n   • Presentation Layer: Thin ASP.NET Core Web API controllers returning standard IActionResult responses.\n\n2. High-Performance Data Access:\n   • Utilized EF Core for transactional write operations and Dapper for ultra-fast, raw SQL read queries that bypass change-tracking overhead.\n\n3. Asynchronous Job Scheduling:\n   • Orchestrated recurring and background tasks with Hangfire, processing webhook retries, transaction reconciliations, and automated notifications."
      },
      {
        id: "jobssniper-q4-react-frontend-mastery",
        shortLabel: "React 18, TypeScript & Modern Frontend",
        question: "Explain your practical use of React 18, TypeScript, TanStack Query, and Tailwind CSS for building high-performance web applications.",
        charLimit: 2500,
        tips: "Emphasize type safety, server-state caching, optimistic updates, and component reusability.",
        suggestedAnswer:
          "My frontend architecture emphasizes type safety, performance, and responsive user experience:\n\n1. React 18 & TypeScript:\n   • Developed SPAs utilizing React 18 functional components, custom hooks, and concurrent features.\n   • Enforced strict TypeScript throughout: strongly typed props, event handlers, generic API response wrappers, and discriminated unions for UI states.\n\n2. TanStack Query (React Query):\n   • Structured query key factories to manage cache invalidation deterministically.\n   • Implemented optimistic updates for immediate UI feedback on mutations, rolling back gracefully if the server returns an error.\n   • Configured staleTime and background refetching on window focus for always-fresh data.\n\n3. Styling & Accessibility:\n   • Leveraged Tailwind CSS for rapid, maintainable design systems with responsive breakpoints and zero unnecessary CSS bundle bloat."
      },
      {
        id: "jobssniper-q5-sql-server-indexing",
        shortLabel: "MS SQL Server Optimization & Indexing",
        question: "How do you diagnose and optimize slow queries in MS SQL Server or PostgreSQL?",
        charLimit: 2000,
        tips: "Mention execution plans, missing index analysis, composite indexes, and query refactoring.",
        suggestedAnswer:
          "1. Query Profiling & Execution Plans:\n   • Use SQL Server Management Studio (SSMS) Execution Plans and PostgreSQL EXPLAIN ANALYZE to identify index scans, high-cost table sorts, and implicit data type conversions.\n\n2. Index Strategy:\n   • Implement targeted B-Tree composite indexes matching WHERE, JOIN, and ORDER BY clauses.\n   • Add INCLUDE columns to non-clustered indexes to produce covering indexes, eliminating expensive key lookups.\n   • Utilize filtered indexes on frequently queried subsets (e.g., WHERE Status = 'Pending').\n\n3. Query Refactoring:\n   • Replace correlated subqueries with JOINs or Common Table Expressions (CTEs).\n   • Avoid non-sargable functions in WHERE clauses (e.g., wrapping indexed columns in DATEPART or LOWER).\n   • Resulted in over 60% query execution time reductions across production financial tables at PCS Capital."
      },
      {
        id: "jobssniper-q6-zero-loss-fintech",
        shortLabel: "FinTech Transaction Integrity & Zero Discrepancy",
        question: "What engineering practices do you use to ensure zero financial discrepancies in high-concurrency systems?",
        charLimit: 2000,
        tips: "Discuss ACID transactions, idempotent keys, HMAC signature validation, and automated ledger balancing.",
        suggestedAnswer:
          "1. Idempotency & Distributed Locking:\n   • Generate unique idempotency keys for every mutating transaction; store tokens in Three-tier Architecture with short-lived TTLs to prevent duplicate execution during network retries.\n   • Utilize distributed mutex locks (RedLock) to serialize concurrent operations on sensitive account balances.\n\n2. Cryptographic Security:\n   • Validate every external gateway callback using HMAC-SHA256 signature verification against secret keys before accepting payment confirmation.\n\n3. Double-Entry Ledgers & Automated Reconciliation:\n   • Enforce double-entry bookkeeping where debits strictly balance credits across all transaction ledgers.\n   • Schedule automated background audit workers comparing gateway settlement files against internal transaction ledgers daily."
      },
      {
        id: "jobssniper-q7-location-anamnagar",
        shortLabel: "Anamnagar On-Site & Immediate Start",
        question: "Are you available for full-time on-site work in Anamnagar, Kathmandu, and what is your onboarding timeline?",
        charLimit: 1500,
        tips: "Confirm Kathmandu Valley residence, convenient access to Anamnagar, and immediate 0-day start.",
        suggestedAnswer:
          "• Location & Commute: I reside in the Kathmandu Valley with convenient daily commute access to Anamnagar, Kathmandu.\n• On-Site Commitment: 100% prepared and available for full-time on-site work at Jobssniper Academy's office.\n• Notice Period: 0 Days (Immediate). All handover duties at PCS Capital have concluded with official exit certification (Ref: HR:2083/84-04).\n• Ready to complete documentation and start contributing to development sprints from Day 1."
      }
    ]
  },
  {
    id: "tudoholic",
    companyName: "Tudoholic",
    logoText: "TUD",
    badge: "Target Listing • Full Stack Developer (x3 Positions)",
    roleTitle: "Full Stack Developer (.NET Core · React 18 · TypeScript · Cloud)",
    location: "Kathmandu, Nepal (Full-time)",
    website: "https://tudoholic.com",
    overview:
      "Tudoholic is an expanding digital innovation firm in Kathmandu Valley hiring 3 Full Stack Developers to architect and deploy customer-facing portals and scalable backend platforms. The role prioritizes end-to-end SDLC ownership, modern React 18 single-page applications, resilient C# .NET Core web APIs, relational data management, and agile delivery velocity.",
    keyThemes: [
      "Official 1-Click Direct Application to Tudoholic hiring team",
      "4 Continuous Years Verified Full-Stack Production Tenure (PCS Capital, ISO 9001:2015)",
      "React 18, TypeScript, Tailwind CSS Responsive Frontend Architecture",
      "C# (.NET 8) Web API Backend, Clean Architecture & Microservices",
      "MS SQL Server & PostgreSQL Relational Schema Design & Query Optimization",
      "Agile Velocity, Multi-Project Coordination & Full SDLC Ownership",
      "Immediate Joiner Availability (0-Day Notice)"
    ],
    questions: [
      {
        id: "tudoholic-q0-email-application",
        shortLabel: "Direct Email Application (Tudoholic)",
        question: "Official application email for Tudoholic hiring team (Target Listing: Full Stack Developer x3)",
        charLimit: 1600,
        tips: "Pre-formatted email body ready to paste directly into your email client addressed to Tudoholic hiring team with ATS CV attached.",
        suggestedAnswer:
          "To: careers@tudoholic.com\nSubject: Application: Full Stack Developer (.NET Core & React 18) • 3 Yrs 10 Mos Full-Time (~4 Yrs Total Verified) • Immediate Joiner - Shivam Singh\n\nDear Tudoholic Hiring Team,\n\nI am writing to express my enthusiastic application for the Full Stack Developer position at Tudoholic in Kathmandu.\n\nWith 3 Years 10 Months of verified full-time software engineering (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I bring end-to-end SDLC ownership across modern React 18 / TypeScript frontends and robust C# (.NET 8) backend microservices:\n\n1. Modern Frontend Architecture (React 18 & TypeScript):\n   • Built responsive single-page web applications with React 18, TypeScript, and Tailwind CSS.\n   • Managed server-state caching and synchronization using TanStack Query for fast, responsive user experiences.\n\n2. Scalable Backend & Microservices (.NET Core / C#):\n   • Architected RESTful Web APIs in C# and ASP.NET Core with Clean Architecture, dependency injection, and secure authentication (JWT, OAuth2).\n   • Scheduled asynchronous background jobs using Hangfire and in-memory Three-tier Architecture caching.\n\n3. Database Modeling & Performance:\n   • Designed relational schemas in MS SQL Server and PostgreSQL; optimized indexes and complex queries to achieve sub-second execution across large datasets.\n\n4. Multi-Project Ownership & Agile Velocity:\n   • Experienced delivering multiple technical features concurrently from sprint planning to Docker deployment and maintenance.\n\n5. Immediate 0-Day Notice Availability:\n   • 100% ready for immediate onboarding in Kathmandu. Handover and exit documentation at PCS Capital are fully finalized (Experience Certificate Ref: HR:2083/84-04; Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001).\n\nI have attached my tailored ATS CV and look forward to discussing how I can contribute to Tudoholic's engineering team.\n\nWarm regards,\nShivam Singh\nFull Stack Developer | Kathmandu, Nepal\nPhone: +977 9827611505 | Email: getuser.shivam@gmail.com\nLinkedIn: linkedin.com/in/getuser-shivam | Portfolio: https://shivam.my"
      },
      {
        id: "tudoholic-q1-cover-letter",
        shortLabel: "Comprehensive Cover Letter (Tudoholic)",
        question: "Comprehensive Formal Cover Letter for Full Stack Developer at Tudoholic",
        charLimit: 2500,
        tips: "Full-length executive cover letter highlighting full-stack delivery, agile speed, React 18, .NET Core, and immediate availability.",
        suggestedAnswer:
          "Dear Tudoholic Hiring Team,\n\nI am writing to express my strong enthusiasm for the Full Stack Developer position at Tudoholic in Kathmandu. Having spent the past 3 Years 10 Months of verified full-time engineering (~4 years total career tenure including internship) building, scaling, and deploying enterprise-grade web applications at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I am excited by Tudoholic's focus on innovative digital products, rapid iteration, and user-centric software delivery.\n\nYour job opening for Full Stack Developers calls for engineers who can take feature ownership across both frontend and backend domains. My production track record directly aligns with your requirements:\n\n1. Responsive React 18 & TypeScript Frontend:\n   Over my verified tenure (~4 years total, 3 Years 10 Months full-time), I have crafted responsive web applications using React 18, TypeScript, and Tailwind CSS. I prioritize intuitive user interfaces, fast initial load times, and state synchronization via TanStack Query and custom hooks. My code is strongly typed and modular, ensuring maintainability as product features evolve.\n\n2. Resilient .NET Core & C# Backend Services:\n   I build scalable RESTful APIs with C# and ASP.NET Core, utilizing Clean Architecture principles to keep controllers lightweight and domain services testable. I have implemented secure JWT authentication, role-based authorization, rate limiting, and background workers via Hangfire and Three-tier Architecture.\n\n3. Database Design & Optimization (SQL Server & PostgreSQL):\n   I design normalized database schemas with proper foreign key relationships, composite indexing, and transaction isolation. I use execution plan diagnostics to optimize slow-running queries and eliminate performance bottlenecks.\n\n4. Agile Velocity & Cross-Functional Teamwork:\n   I thrive in agile environments where rapid feedback and continuous improvement are prioritized. I communicate clearly with designers, product owners, and fellow engineers to turn feature specs into reliable software.\n\n5. Immediate Kathmandu Availability:\n   Based in Kathmandu, I have concluded all commitments at PCS Capital with official exit certification (Experience Ref: HR:2083/84-04; Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001). I have a 0-day notice period and am available to start immediately.\n\nI welcome the opportunity to interview and demonstrate how my full-stack skills can deliver immediate value to Tudoholic.\n\nSincerely,\nShivam Singh\nFull Stack Developer\nKathmandu, Nepal | +977 9827611505 | getuser.shivam@gmail.com | linkedin.com/in/getuser-shivam"
      },
      {
        id: "tudoholic-q2-fullstack-delivery",
        shortLabel: "End-to-End Feature Ownership & SDLC",
        question: "Describe your experience owning features end-to-end, from technical scoping to production release and maintenance.",
        charLimit: 2500,
        tips: "Explain how you take a user story, model the database, write APIs, build the UI, and deploy.",
        suggestedAnswer:
          "I take pride in complete feature ownership where I bridge product concept with deployed production software:\n\n1. Scoping & Schema Modeling:\n   • Analyze business requirements and design normalized database tables with appropriate constraints, indexes, and migrations.\n\n2. Backend Service Construction:\n   • Implement API endpoints following RESTful standards with request validation, business logic services, and structured error responses.\n   • Add unit and integration tests to verify edge cases and failure paths.\n\n3. Frontend UI Implementation:\n   • Build responsive UI components in React 18 and TypeScript with Tailwind CSS.\n   • Wire up TanStack Query hooks for data fetching, caching, and optimistic mutations with loading/error states.\n\n4. Deployment & Observability:\n   • Containerize services with Docker, verify in staging environments, and monitor post-deployment health using structured logs."
      },
      {
        id: "tudoholic-q3-react-typescript-ux",
        shortLabel: "React 18, TypeScript & UI/UX Standards",
        question: "How do you ensure UI performance, maintainability, and responsiveness in React 18 applications with TypeScript?",
        charLimit: 2000,
        tips: "Discuss component modularity, strict typing, responsive design with Tailwind, and performance optimization.",
        suggestedAnswer:
          "1. Component Modularity & Design Tokens:\n   • Build atomic, reusable UI components styled with Tailwind CSS utility classes, maintaining consistency across pages.\n\n2. Strict TypeScript Contracts:\n   • Define strongly typed interfaces for component props, API request/response DTOs, and state containers to catch bugs during compilation.\n\n3. Performance Optimization:\n   • Implement code splitting via React.lazy and Suspense for route-level chunking.\n   • Use React.memo and useCallback judiciously on high-frequency rendering components to prevent unnecessary re-renders.\n   • Utilize TanStack Query caching to eliminate redundant network requests."
      },
      {
        id: "tudoholic-q4-dotnet-core-apis",
        shortLabel: ".NET Core RESTful APIs & Architecture",
        question: "Detail your backend development experience with C# and ASP.NET Core Web API.",
        charLimit: 2000,
        tips: "Highlight Clean Architecture, dependency injection, middleware, and authentication.",
        suggestedAnswer:
          "1. ASP.NET Core Architecture:\n   • Structure applications using Clean Architecture: Domain, Application, Infrastructure, and Presentation layers.\n   • Leverage built-in Dependency Injection for loose coupling and testability.\n\n2. Security & Middleware:\n   • Configure JWT Bearer authentication with refresh token rotation.\n   • Author custom middleware for exception handling, structured request logging, and rate limiting.\n\n3. Data Access & Caching:\n   • Utilize Entity Framework Core for transactional writes and Dapper for high-speed read queries.\n   • Implement Three-tier Architecture caching for high-frequency queries to reduce database load."
      },
      {
        id: "tudoholic-q5-multiproject-velocity",
        shortLabel: "Managing Multi-Project Agile Velocity",
        question: "How do you manage deadlines and deliver high quality when working across multiple projects or concurrent tasks?",
        charLimit: 2000,
        tips: "Mention prioritization, timeboxing, incremental delivery, and clear stakeholder communication.",
        suggestedAnswer:
          "1. Prioritization & Task Breakdown:\n   • Break large features into independent, testable increments that deliver value in short iterations.\n   • Prioritize tasks based on business impact and technical dependencies.\n\n2. Timeboxing & Focus:\n   • Allocate focused blocks for complex engineering challenges, preventing context-switching penalties.\n\n3. Proactive Communication:\n   • Flag technical risks and blockers early to project leads, offering alternative solutions to keep sprint goals on track."
      },
      {
        id: "tudoholic-q6-team-culture-collaboration",
        shortLabel: "Team Culture, Code Reviews & Mentorship",
        question: "What is your approach to code reviews, team collaboration, and fostering a constructive engineering culture?",
        charLimit: 2000,
        tips: "Focus on constructive PR feedback, automated linting/formatting, knowledge sharing, and empathy.",
        suggestedAnswer:
          "1. Constructive Code Reviews:\n   • Treat code reviews as a collaborative learning opportunity, focusing on architecture, edge cases, and maintainability rather than stylistic debates handled by linters.\n   • Provide actionable suggestions with code examples and explain the rationale behind feedback.\n\n2. Knowledge Sharing:\n   • Document architectural decisions in ADRs (Architecture Decision Records) and maintain clear onboarding guides for new team members.\n\n3. Continuous Improvement:\n   • Participate actively in sprint retrospectives, celebrating wins and identifying technical debt to refactor proactively."
      },
      {
        id: "tudoholic-q7-kathmandu-availability",
        shortLabel: "Kathmandu Valley Presence & 0-Day Start",
        question: "What is your availability to join Tudoholic in Kathmandu?",
        charLimit: 1500,
        tips: "Confirm Kathmandu Valley presence, 0-day notice, and immediate readiness.",
        suggestedAnswer:
          "• Location: Resident of Kathmandu Valley with immediate availability for on-site or hybrid collaboration.\n• Notice Period: 0 Days. All exit formalities and handovers at PCS Capital are 100% completed (Ref: HR:2083/84-04).\n• Ready to start immediately and contribute to active sprints from Day 1."
      }
    ]
  },
  {
    id: "nepfinity",
    companyName: "Nepfinity Technologies",
    logoText: "NEP",
    badge: "Screenshot Match • Full Stack Developer (React & Node.js)",
    roleTitle: "Full Stack Developer (React, Next.js, Node.js, NestJS & PostgreSQL)",
    location: "Kathmandu, Bagmati, Nepal (On-site • Full-time)",
    website: "https://nepfinitytechnologies.com",
    overview:
      "Nepfinity Technologies is a premier engineering firm in Kathmandu, Nepal, hiring a Full Stack Developer with 3.5+ years of professional experience to design and develop features end-to-end using React, Next.js, Node.js, NestJS, and TypeScript. The role demands clean architecture, high performance, scalability, and engineering ownership. Key responsibilities include managing server-state and API interactions using TanStack Query (React Query), designing PostgreSQL schemas and query optimizations, implementing Three-tier Architecture caching, deploying to AWS, and building mission-critical features around billing, accounting, invoicing, payments, financial workflows, ledgers, and reconciliation. Immediate joiners are prioritized.",
    keyThemes: [
      "Official 1-Click Email Application to careers@nepfinitytechnologies.com (Screenshot Match)",
      "Immediate Joiner Priority & 0-Day Notice (Verified Exit Certificate Ref: HR:2083/84-04)",
      "4 Years Verified Production Experience Exceeding 3.5+ Year Requisite (PCS Capital, ISO 9001:2015)",
      "End-to-End React, Next.js & TypeScript Modern Frontend Architecture",
      "TanStack Query (React Query) Server-State Management, Caching & Optimistic Mutations",
      "Node.js & NestJS Scalable REST APIs, Modular Providers & Application Security",
      "PostgreSQL Schema Design, Indexing (B-Tree/GIN), ACID Transactions & Query Optimization",
      "Three-tier Architecture Caching, Performance Tuning, Distributed Locks & Session Management",
      "High-Value Good-to-Have: Billing, Invoicing, Financial Ledgers & Reconciliation Systems",
      "AWS Cloud Deployment (EC2, S3, RDS, CloudFront, ECS/EKS, Lambda) & Docker Containers",
      "Engineering Ownership Mindset (Thinking Beyond Individual Tickets to System Quality)",
      "Automated Testing (Jest, React Testing Library, Playwright) & CI/CD Pipelines",
    ],
    questions: [
      {
        id: "nepfinity-q0-email-application",
        shortLabel: "Direct Email Application (careers@nepfinitytechnologies.com)",
        question: "Official application email for careers@nepfinitytechnologies.com (Screenshot Match: 'Interested? Apply now. careers@nepfinitytechnologies.com')",
        charLimit: 1500,
        tips: "Pre-formatted email body ready to paste directly into your email client addressed to careers@nepfinitytechnologies.com with ATS CV attached.",
        suggestedAnswer:
          "To: careers@nepfinitytechnologies.com\nSubject: Application: Full Stack Developer (React & Node.js) • Immediate Joiner • 3 Yrs 10 Mos Full-Time (~4 Yrs Total Verified) - Shivam Singh\n\nDear Nepfinity Technologies Hiring Team,\n\nI am writing to express my enthusiastic application for the Full Stack Developer (React & Node.js) position at Nepfinity Technologies in Kathmandu, as recently advertised.\n\nWith 3 Years 10 Months of verified full-time software engineering (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I exceed your 3.5+ years requirement and bring a 100% match across your core technology stack and high-value domain criteria:\n\n1. Immediate Joiner Availability (0-Day Notice):\n   • Available to join immediately. My verified tenure at PCS Capital concluded with full compliance: Experience Certificate Ref: HR:2083/84-04 and Engineering Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001.\n\n2. Frontend Architecture (React, Next.js, TypeScript & TanStack Query):\n   • Extensive experience building type-safe, performant web applications in React 18 and Next.js.\n   • Deep hands-on mastery of TanStack Query (React Query v4/v5) for server-state caching, optimistic mutations, query invalidation, and data synchronization across complex workflows.\n\n3. Backend & APIs (Node.js, NestJS & REST Services):\n   • Architected modular, enterprise-grade REST APIs in Node.js and NestJS utilizing clean architecture, dependency injection, and strict validation pipes.\n   • Implemented robust authentication (JWT, OAuth2, HMAC-SHA256) and granular RBAC authorization.\n\n4. Database & Performance (PostgreSQL & Three-tier Architecture):\n   • Strong relational schema modeling, indexing (B-Tree, GIN), transaction management, and query tuning using EXPLAIN ANALYZE.\n   • Hands-on Three-tier Architecture caching strategies (cache-aside, TTL invalidation, session stores, rate limiting).\n\n5. Exact Match on 'Good to Have' FinTech Criteria:\n   • Handled financial billing, invoicing, payments, double-entry ledgers, and zero-loss automated reconciliation (ConnectIPS, Khalti, eSewa) at PCS Capital.\n\n6. Cloud, DevOps & Quality:\n   • Containerized microservices with Docker, deployed to AWS (EC2, S3, RDS), and written automated tests with Jest, React Testing Library, and Playwright.\n\nI have attached my comprehensive ATS CV and would welcome the opportunity to discuss how my technical craftsmanship and ownership mindset can drive Nepfinity's engineering roadmap.\n\nBest regards,\nShivam Singh\nFull Stack Developer | Kathmandu, Nepal\nPhone: +977 9827611505 | Email: getuser.shivam@gmail.com\nLinkedIn: linkedin.com/in/getuser-shivam | Portfolio: https://shivam.my",
      },
      {
        id: "nepfinity-q1-cover-letter",
        shortLabel: "Comprehensive Cover Letter (Nepfinity Technologies)",
        question: "Comprehensive Formal Cover Letter for Full Stack Developer — React & Node.js at Nepfinity Technologies",
        charLimit: 2500,
        tips: "Full-length executive cover letter tailored to Nepfinity Technologies, highlighting full-stack delivery, TanStack Query, NestJS, PostgreSQL, AWS, and financial billing/reconciliation.",
        suggestedAnswer:
          "Dear Nepfinity Technologies Engineering Hiring Team,\n\nI am writing to express my strong interest in the Full Stack Developer (React & Node.js) role at Nepfinity Technologies in Kathmandu. Having spent 3 Years 10 Months of verified full-time engineering (~4 years total career tenure including internship) architecting, developing, and shipping enterprise-scale production systems at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), your emphasis on clean architecture, performance, scalability, and engineering ownership deeply aligns with how I build software.\n\nYour job specification highlights a developer who owns features end-to-end—translating complex business requirements into reliable technical solutions across React, Next.js, Node.js, NestJS, TypeScript, PostgreSQL, and Three-tier Architecture. My production track record directly matches every facet of this mission:\n\n1. End-to-End Modern Frontend with TanStack Query:\n   Over my verified tenure (~4 years total, 3 Years 10 Months full-time), I have architected responsive web applications using React 18, Next.js, TypeScript, and Tailwind CSS. I rely on TanStack Query (React Query) as our primary server-state manager, designing query key factories, automated cache invalidation upon mutations, optimistic UI updates for instant feedback, and infinite query pagination for high-volume data grids.\n\n2. Modular Node.js & NestJS Backend Systems:\n   I build resilient RESTful services with Node.js and NestJS, leveraging TypeScript decorators, dependency injection, and Clean Architecture principles to keep controllers lightweight and domain services testable. I have implemented secure authentication flows, JWT refresh rotation, rate limiting, and API security headers according to OWASP standards.\n\n3. PostgreSQL Schema Optimization & Three-tier Architecture In-Memory Performance:\n   I treat data integrity as non-negotiable. In PostgreSQL, I design normalized schemas with foreign key constraints, composite and partial indexes, and write complex queries optimized via EXPLAIN ANALYZE. Paired with Three-tier Architecture, I have implemented distributed caching, session storage, and cache-aside patterns that cut database read latencies by over 60%.\n\n4. Direct Match with Your 'Good to Have' FinTech Requirements:\n   Beyond core full-stack engineering, I bring extensive hands-on experience developing billing, accounting, invoicing, unit transaction settlements, multi-rail digital payments (ConnectIPS, Khalti, eSewa), double-entry ledgers, and zero-loss automated reconciliation at PCS Capital. I understand the intricacies of transaction atomicity, ledger balancing, and audit compliance.\n\n5. Immediate Availability & Kathmandu Presence:\n   My tenure at PCS Capital concluded with full documentation (Experience Ref: HR:2083/84-04; Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001). I have a 0-day notice period and am ready to join your Kathmandu on-site team immediately.\n\nI welcome the opportunity to interview and demonstrate how I can take full ownership of Nepfinity's product features.\n\nSincerely,\nShivam Singh\nFull Stack Developer\nKathmandu, Nepal | +977 9827611505 | getuser.shivam@gmail.com | linkedin.com/in/getuser-shivam",
      },
      {
        id: "nepfinity-q2-experience-immediate-joiner",
        shortLabel: "3.5+ Years Experience & Immediate Joiner Status",
        question: "How does your professional software development experience fulfill the 3.5+ years requirement, and what is your availability as an immediate joiner?",
        charLimit: 2000,
        tips: "Directly addresses screenshot specifications: 'Experience: 3.5+ years' and 'Availability: Immediate joiners preferred'. Emphasizes 3 Years 10 Months verified full-time tenure at PCS Capital (~4 yrs total tenure with internship) with 0-day notice.",
        suggestedAnswer:
          "My professional background fulfills and surpasses Nepfinity Technologies' requirements in both verified tenure and operational availability:\n\n1. 3 Years 10 Months Verified Full-Time Experience (Exceeds 3.5+ Year Requisite, ~4 Years Total Tenure with Internship):\n   • Full-time software developer at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited) from September 2022 to July 2026, preceded by a practical Software Engineering Internship from January 2022 to August 2022.\n   • Fully verified and audited with official company certification: Experience Certificate Ref: HR:2083/84-04 (Signed by COO Mahesh Manandhar) and Engineering Handover Documentation Ref: PCS/HANDOVER/2026/001.\n   • Throughout this verified tenure, I operated as an end-to-end full-stack contributor: designing relational databases, authoring backend APIs, crafting reactive frontends, and maintaining production deployments.\n\n2. 100% Immediate Joiner Availability (0-Day Notice Period):\n   • Notice Period: 0 Days. All formal exit protocols, code handovers, and documentation at PCS Capital are 100% completed.\n   • I am ready to sign offer letters, complete onboarding, and contribute to active development sprints from Day 1.\n   • Based in Kathmandu, Nepal, with convenient daily commute access to your on-site office.\n   • Equipped with personal high-performance engineering workstation, backup power, and redundant fiber internet for seamless continuity.",
      },
      {
        id: "nepfinity-q3-frontend-react-nextjs-tanstack",
        shortLabel: "React, Next.js, TypeScript & TanStack Query",
        question: "Describe your hands-on experience building frontend applications with React, Next.js, and TypeScript, particularly your practical use of TanStack Query (React Query).",
        charLimit: 2500,
        tips: "Directly matches screenshot requirement: 'Practical experience with TanStack Query (React Query) for server-state management, caching, mutations, and data synchronization.'",
        suggestedAnswer:
          "Frontend engineering is a core pillar of my day-to-day work, with a disciplined focus on type safety, UI responsiveness, and robust server-state synchronization:\n\n1. React 18, Next.js & TypeScript:\n   • Functional components, custom hooks, and modern React 18 concurrent features.\n   • Next.js App Router and Pages Router, utilizing Server Components for initial payload reduction, SSR/SSG for search visibility, and client boundaries for interactive components.\n   • Strict TypeScript configuration: defining comprehensive interface contracts, generic components, Discriminated Unions for state management, and end-to-end type safety.\n   • Component styling using Tailwind CSS, Radix UI primitives, Lucide icons, and Framer Motion layout animations.\n\n2. TanStack Query (React Query) Production Mastery:\n   • Server-State vs. Client-State Separation: Treating server data as an asynchronous cache rather than stuffing it into global state stores (Redux/Zustand).\n   • Query Key Architecture: Implementing structured, hierarchical query key factories (e.g., ['invoices', 'list', { status, page }], ['invoices', 'detail', id]) ensuring deterministic cache lookups.\n   • Mutations & Optimistic Updates: Writing mutations that update the local cache immediately via onMutate (canceling outgoing refetches, snapshotting previous state, and rolling back on onError), delivering instantaneous zero-latency UI interactions.\n   • Cache Invalidation & Stale-While-Revalidate: Configuring custom staleTime and gcTime (cacheTime) based on business frequency, coupled with queryClient.invalidateQueries() upon successful mutations to keep data synchronized.\n   • Prefetching & Infinite Queries: Using queryClient.prefetchQuery on hover or route triggers for seamless page transitions, and useInfiniteQuery for continuous scrolling tables and transaction feeds.\n   • Window Focus & Network Reconnection: Leveraging TanStack Query's automatic refetching on network reconnect and window focus to guarantee users never operate on stale financial records.",
      },
      {
        id: "nepfinity-q4-backend-nodejs-nestjs-rest",
        shortLabel: "Node.js, NestJS & Scalable REST APIs",
        question: "Detail your backend development experience using Node.js and NestJS, designing scalable REST APIs, authentication, authorization, and application security.",
        charLimit: 2500,
        tips: "Directly matches screenshot requirements: 'Strong backend development experience with Node.js and NestJS', 'designing and developing scalable REST APIs', and 'authentication, authorization, and API security'.",
        suggestedAnswer:
          "My backend engineering foundation centers on clean, maintainable, and secure service architectures in Node.js and NestJS:\n\n1. NestJS Architecture & Modular Design:\n   • Strong embrace of NestJS's architectural blueprint: Controllers for routing, Providers/Services for business logic, and Modules for encapsulated domain boundaries.\n   • Dependency Injection (DI): Utilizing constructor-based DI to decouple services, enable easy mocking during unit testing, and enforce the Single Responsibility Principle.\n   • DTOs & Validation Pipes: Enforcing strict payload schemas with class-validator and class-transformer via global ValidationPipe (whitelist: true, forbidNonWhitelisted: true) to eliminate parameter injection vulnerabilities.\n   • Exception Filters & Interceptors: Implementing global HttpException filters for standardized JSON error responses, and logging/timing interceptors for API latency tracking.\n\n2. REST API Design & Scalability:\n   • RESTful conventions: Resource-oriented URIs, correct HTTP verbs (GET, POST, PUT, PATCH, DELETE), and idempotent mutation endpoints.\n   • Pagination, Filtering & Sorting: Offset/limit and cursor-based pagination for large datasets, with typed query parameter parsing.\n   • Versioning: URI-based API versioning (/api/v1, /api/v2) to support non-breaking evolution.\n\n3. Authentication, Authorization & Security Mechanisms:\n   • Authentication: Implementing Passport-based JWT strategies with short-lived access tokens (15m) and secure HTTP-only refresh tokens stored in Three-tier Architecture for instant revocation.\n   • Granular Authorization: Custom Execution Guards and @Roles() / @Permissions() decorators implementing Role-Based Access Control (RBAC) and Attribute-Based Access Control (ABAC).\n   • API Security: Rate limiting with @nestjs/throttler to mitigate brute force/DDoS, Helmet.js for secure HTTP headers, CORS whitelisting, and HMAC-SHA256 signature verification for external webhook payloads.",
      },
      {
        id: "nepfinity-q5-postgresql-three-tier",
        shortLabel: "PostgreSQL Optimization & Three-tier Architecture Caching",
        question: "Explain your hands-on experience with PostgreSQL (schema design, indexing, transactions, query optimization) and Three-tier Architecture (caching and performance optimization).",
        charLimit: 2500,
        tips: "Directly matches screenshot requirements: 'PostgreSQL: Database and schema design, query optimization, indexing, transactions, relationships and constraints' and 'Three-tier Architecture: caching and performance optimization'.",
        suggestedAnswer:
          "Database performance and data integrity are the bedrock of high-scale applications. My production experience with PostgreSQL and Three-tier Architecture covers:\n\n1. PostgreSQL Schema Design & Relational Integrity:\n   • Normalized Schemas (3NF): Designing entities with primary keys (UUIDv4 or BIGSERIAL), foreign key constraints with explicit ON DELETE actions, unique constraints, and check constraints (e.g., ensuring financial amounts are never negative).\n   • ACID Transactions & Isolation Levels: Wrapping multi-table operations (such as debiting an account, generating an invoice, and updating ledger balances) within strict database transactions with appropriate isolation levels (READ COMMITTED or SERIALIZABLE) to prevent race conditions and dirty reads.\n   • Indexing Strategies: Analyzing query patterns to create targeted B-Tree indexes on foreign keys, composite indexes for multi-column WHERE/ORDER BY clauses, and GIN indexes for JSONB document columns or full-text search.\n   • Query Optimization & EXPLAIN ANALYZE: Identifying slow queries using pg_stat_statements, inspecting execution plans with EXPLAIN ANALYZE, eliminating sequential scans (Seq Scan), replacing costly nested loops with hash joins, and leveraging CTEs or window functions for complex aggregations.\n\n2. Three-tier Architecture Caching & Performance Optimization:\n   • Cache-Aside (Lazy Loading): Checking Three-tier Architecture before hitting PostgreSQL; on cache miss, querying the DB, writing to Three-tier Architecture with an explicit TTL, and returning the result.\n   • Cache Invalidation: Automated key invalidation triggered by NestJS interceptors or domain events whenever related records are updated.\n   • Session Store & Token Blacklisting: Utilizing Three-tier Architecture for high-speed session lookups and blacklisting revoked JWT tokens upon user logout or password reset.\n   • Rate Limiting & Throttling: Employing Three-tier Architecture-backed sliding window rate limiters to protect sensitive API endpoints.\n   • Distributed Locks: Utilizing Redlock algorithms for critical sequential tasks (e.g., preventing duplicate batch invoice generation or double-payment processing).",
      },
      {
        id: "nepfinity-q6-billing-accounting-financial-workflows",
        shortLabel: "Billing, Accounting, Ledgers & Reconciliation ('Good to Have')",
        question: "How does your background match our 'Good to Have' criteria regarding billing, accounting, invoicing, payments, financial workflows, ledgers, and reconciliation?",
        charLimit: 2500,
        tips: "Matches the exact 'Good to Have' bullet points from Screenshot 6. Demonstrates that candidate is not just a general developer, but an experienced financial software engineer.",
        suggestedAnswer:
          "This is where my 3 Years 10 Months of verified full-time engineering tenure (~4 years total career tenure including internship) at PCS Capital provides an exceptional, unmatched competitive advantage for Nepfinity Technologies:\n\n1. Real-World Production FinTech Systems:\n   • Over 3 Years 10 Months of verified full-time engineering at Professional Computer System (P) Ltd., I engineered core modules for mutual fund platforms (OPENEND & MUFFINS CAPMAN) directly managing billions of rupees in investor capital and institutional accounts.\n\n2. Invoicing, Billing & Financial Workflows:\n   • Automated SIP (Systematic Investment Plan) Billing: Built scheduled recurring billing engines calculating exact installment dues, late penalties, and entry loads based on dynamic rate slabs.\n   • Unit Purchase & Redemption: Handled order settlement workflows, calculating Net Asset Values (NAV), capital gains taxation (CGT), TDS deductions, and generating compliant billing invoices.\n\n3. Financial Ledgers & Double-Entry Accounting:\n   • Engineered double-entry ledger bookkeeping where every credit has an equal and opposite debit, strictly enforcing zero-balance trial balances.\n   • Designed tamper-evident transaction logs with immutable audit trails, tracking timestamps, user IDs, previous state snapshots, and IP origins.\n\n4. Payment Gateways & Banking Rails:\n   • Integrated Nepal's primary digital payment rails: ConnectIPS, eSewa, and Khalti.\n   • Built reusable payment clients implementing HMAC-SHA256 signature verification, idempotent transaction tokens to prevent duplicate charging, and secure callback/webhook verification.\n\n5. Automated Financial Reconciliation:\n   • Engineered automated reconciliation workers that compare internal transaction records against gateway settlement files and bank clearing statements.\n   • Automatically flags discrepancies, handles transient timeouts, and orchestrates auto-refunds or settlement clearance with 99.99% accuracy.",
      },
      {
        id: "nepfinity-q7-aws-docker-devops",
        shortLabel: "AWS Cloud, Docker & CI/CD Pipelines",
        question: "What is your hands-on experience deploying, monitoring, and maintaining production applications on AWS, Docker, and CI/CD pipelines?",
        charLimit: 2500,
        tips: "Directly matches screenshot requirements: 'Experience deploying and maintaining applications on AWS' and 'Good understanding of Docker and modern deployment practices'.",
        suggestedAnswer:
          "My software delivery workflow emphasizes automated, containerized deployments with strong production observability on AWS:\n\n1. Docker & Containerization:\n   • Multi-Stage Dockerfiles: Crafting lean production images for Next.js and NestJS applications (using alpine/slim base images), separating dependency installation, compilation, and runtime execution to minimize image sizes (<150MB) and reduce attack surfaces.\n   • Docker Compose: Defining reproducible local development stacks comprising the frontend, backend, PostgreSQL database, Three-tier Architecture instance, and mock SMTP server.\n\n2. AWS Cloud Architecture & Services:\n   • Compute & Hosting: Deploying containerized services on AWS ECS (Elastic Container Service) with Fargate or EC2 instances behind Application Load Balancers (ALB) with SSL/TLS termination via AWS Certificate Manager (ACM).\n   • Storage & Database: Utilizing AWS S3 with signed URLs for secure document uploads (invoices, receipts, KYC documents), CloudFront CDN for global asset caching, and AWS RDS for managed PostgreSQL with automated daily snapshots, read replicas, and encryption at rest.\n   • Serverless & Queues: Implementing AWS Lambda for lightweight asynchronous event processing and SQS/SNS for decoupled background task queues.\n\n3. CI/CD & DevOps Automation:\n   • GitHub Actions & Azure DevOps: Configuring multi-stage CI/CD pipelines that run linter checks, TypeScript compiler validation, unit and integration tests, Docker build & push to AWS ECR, and zero-downtime rolling deployments to production.\n   • Observability & Monitoring: Monitoring application health using structured logging (Winston/Pino), CloudWatch alerts, PM2/ECS task metrics, and error tracking tools (Sentry).",
      },
      {
        id: "nepfinity-q8-testing-quality-ownership",
        shortLabel: "Testing, Code Quality & Engineering Ownership",
        question: "How do you embody Nepfinity's core values: 'taking ownership, thinking beyond individual tickets, caring about system quality, and writing testable code'?",
        charLimit: 2500,
        tips: "Directly quotes 'What We Value' from Screenshot 6 and 7: 'Engineers who take ownership, think beyond individual tickets, and care about the quality of the systems they build.'",
        suggestedAnswer:
          "Nepfinity's stated engineering philosophy—'valuing engineers who take ownership, think beyond individual tickets, and care about the quality of the systems they build'—is the exact creed that has defined my career:\n\n1. Thinking Beyond Individual Tickets:\n   • I do not view tickets as isolated checkboxes; I analyze how each feature impacts the broader product ecosystem, database performance, user experience, and future maintainability.\n   • When assigned a feature, I collaborate proactively with Product and Design to identify edge cases, validate assumptions early, and suggest technical simplifications that accelerate delivery without compromising quality.\n\n2. Automated Testing & Maintainability:\n   • Unit Testing: Writing focused unit tests using Jest for critical business logic, domain calculations, and utility functions.\n   • Component Testing: Using React Testing Library to test user interactions and accessibility behaviors from the user's perspective rather than testing implementation details.\n   • End-to-End Testing: Implementing Playwright flows for critical paths such as user authentication, invoice creation, and payment checkout.\n\n3. Proactive Technical Debt Reduction & Code Reviews:\n   • I actively identify code smells, obsolete dependencies, and redundant database calls before they become production fires.\n   • In code reviews, I provide constructive, empathetic, and thorough feedback—verifying type safety, test coverage, and adherence to clean architecture principles while mentoring peers.\n\n4. Production Debugging & Root Cause Analysis:\n   • When production anomalies occur, my focus is on rapid mitigation followed by rigorous Root Cause Analysis (RCA): identifying why the defect slipped through tests, addressing the architectural vulnerability, and adding regression tests so it never recurs.",
      },
      {
        id: "nepfinity-q9-why-nepfinity",
        shortLabel: "Why Nepfinity Technologies & Kathmandu On-Site Fit",
        question: "Why are you interested in joining Nepfinity Technologies, and how do you feel about working full-time on-site in Kathmandu?",
        charLimit: 1500,
        tips: "Matches location 'Kathmandu, Bagmati, Nepal' and on-site full-time employment model from Screenshot 1.",
        suggestedAnswer:
          "I am eager to join Nepfinity Technologies for several key reasons:\n\n1. Engineering Culture of Ownership:\n   • Nepfinity's clear focus on clean architecture, modern full-stack technologies (React, Next.js, NestJS, PostgreSQL), and empowering engineers to own features end-to-end creates an environment where high craftsmanship thrives.\n\n2. Meaningful Real-World Product Challenges:\n   • Building platforms involving billing, financial workflows, and high-performance web systems aligns directly with my technical strengths and passion for solving tangible business problems.\n\n3. On-Site Collaboration in Kathmandu:\n   • I thrive in high-bandwidth, in-person engineering cultures where developers, product managers, and designers collaborate directly. Being permanently based in Kathmandu, I am fully committed to on-site work and eager to contribute to the daily energy of the Nepfinity office.",
      },
      {
        id: "nepfinity-q10-form-fields-summary",
        shortLabel: "Application Form Fields & Quick Data (1-Click Fill)",
        question: "Complete summary of application credentials and form fields for Nepfinity Technologies (Screenshot Match)",
        charLimit: 1500,
        tips: "All primary candidate details, verified credentials, and technical highlights organized for quick copy-pasting into application forms.",
        suggestedAnswer:
          "=== NEPFINITY TECHNOLOGIES JOB APPLICATION SUMMARY ===\nTarget Company: Nepfinity Technologies\nTarget Role: Full Stack Developer (React & Node.js)\nLocation: Kathmandu, Bagmati, Nepal (On-site • Full-time)\nApplication Email: careers@nepfinitytechnologies.com\n\nCandidate Information:\n  • Full Name: Shivam Singh\n  • Email: getuser.shivam@gmail.com\n  • Phone: +977 9827611505\n  • Current Location: Kathmandu / Lalitpur, Nepal\n  • LinkedIn: https://linkedin.com/in/getuser-shivam\n  • GitHub: https://github.com/getuser-shivam\n  • Portfolio: https://shivam.my\n\nExperience & Availability:\n  • Total Verified Experience: 3 Years 10 Months Full-Time (~4 Years Total Career Tenure · Exceeds 3.5+ Year Requisite)\n  • Notice Period: 0 Days / Immediate Joiner (Exit Finalized)\n  • Previous Employer: Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015)\n  • Verified Certificate Ref: HR:2083/84-04 | Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001\n\nCore Tech Stack Match:\n  • Frontend: React 18, Next.js, TypeScript, TanStack Query (React Query), Tailwind CSS\n  • Backend: Node.js, NestJS, Express, REST APIs, JWT, RBAC, Clean Architecture\n  • Database & Caching: PostgreSQL (Schema Design, Indexing, Transactions, EXPLAIN ANALYZE), Three-tier Architecture (Caching, Rate Limiting)\n  • Cloud & DevOps: AWS (EC2, S3, RDS, CloudFront), Docker, CI/CD Pipelines (GitHub Actions)\n  • High-Value Domain ('Good to Have'): Billing & Invoicing, Accounting Software, Payment Gateways (ConnectIPS, Khalti, eSewa), Financial Ledgers, Automated Reconciliation\n  • Testing: Jest, React Testing Library, Playwright",
      },
    ],
  },
  {
    id: "kaii",
    companyName: "KAii Group® (KAii Treasure)",
    logoText: "KAii",
    badge: "Screenshot Match • Software Developer (Kathmandu Regional Office)",
    roleTitle: "Software Developer (C++, Java, Python, AI/ML & Sustainable Systems)",
    location: "Kathmandu, Nepal (Regional Office • Cross-Border with Ireland HQ)",
    website: "https://kaii.co",
    overview:
      "KAii initiative Group is an ecosystem for a better world, based in Ireland and Nepal, promoting sustainable socioeconomic development through venture development, entrepreneurship, innovation, social and environmental action which creates a better world with peace, prosperity, inclusion and positivity. Hiring a Software Developer with 3 years of experience for its regional office in Nepal (Kathmandu). Key technical pillars include expertise in C++ or Java, Python, knowledge in Machine Learning and AI, good English communication, and immediate incorporation readiness to build high-impact technology serving people and planet.",
    keyThemes: [
      "Official Opportunity Desk Application Form Fields (1-Click Fill & Copy)",
      "Direct Email Application to hr@kaii.co & info@kaii.co (Screenshot Match)",
      "Application Message / Statement of Purpose for kaii.co Opportunity Desk",
      "Comprehensive Cover Letter (Kathmandu Regional Office & Ireland HQ)",
      "Core Language Mastery: C++, Java & Python Architecture",
      "Machine Learning & AI Knowledge (LLMs, GenAI, Python ML & Automation)",
      "Immediate Incorporation & 0-Day Notice Readiness (Ref: HR:2083/84-04)",
      "Professional English Proficiency & Global Cross-Border Collaboration",
      "Alignment with 'People & Planet' Ethics & Sustainable Socioeconomic Impact",
      "4 Years Verified Production Experience Exceeding the 3-Year Requisite",
      "Expertise Across Sectors: Technology, FinTech, IoT, ICT & Research",
      "Regional Office Kathmandu On-Site Collaboration & Negotiable Compensation",
    ],
    questions: [
      {
        id: "kaii-q0-opportunity-desk-fields",
        shortLabel: "Opportunity Desk Form Fields (1-Click Fill)",
        question: "Official Opportunity Desk (kaii.co) Application Fields & Form Summary (Screenshot Match)",
        charLimit: 1500,
        tips: "All exact form inputs from screenshots 4, 7, 8, and 9 ready to paste or reference when applying at kaii.co Opportunity Desk.",
        suggestedAnswer:
          "=== KAii GROUP OPPORTUNITY DESK (kaii.co) APPLICATION DATA ===\nPrefix: Mr.\nFirst Name: Shivam\nLast Name: Singh\nPhone: +977 9827611505\nDate of Birth: 2000-01-01\nEmail Address: getuser.shivam@gmail.com\nCountry: Nepal\nI am interested for: Job\nTarget Position: Software Developer (Regional Office in Nepal - Kathmandu)\nRequired Experience: 3 Years | Candidate Verified Experience: 4 Years Full-Time (PCS Capital, ISO 9001:2015)\nOffered Salary: Negotiable (Competitive for 4-year experienced software engineer in Kathmandu)\n\nExpert in following Sectors (Checkboxes Marked):\n  [X] Technology\n  [X] Financial Service Sectors\n  [X] Impactful Projects\n  [X] Research & Innovation\n  [X] Internet of things (IoT)\n  [X] ICT & Telecommunication\n\nCore Competencies:\n  • Languages: C++, Java, Python, C#, TypeScript, JavaScript, SQL\n  • AI & ML: Machine Learning, Generative AI (LLMs, Gemini API), Vector Embeddings, Prompt Engineering\n  • Quality & Verification: ISO 9001:2015 Certified Engineering Standards, Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001, Certificate Ref: HR:2083/84-04\n\nGDPR & Core Values Compliance:\n  [X] Yes, I agree with the privacy policy and terms and conditions.\n  [X] I assure my attitude don't harm People & Planet (KAii Core Value)\n\nAvailability & Notice Period:\n  • Immediate Incorporation (0 days notice, complete exit and documentation finalized)\n\nDirect Contacts for Submission:\n  • Opportunity Desk: https://kaii.co\n  • Direct HR Email: hr@kaii.co | info@kaii.co",
      },
      {
        id: "kaii-q1-application-message",
        shortLabel: "Application Message (Screenshot Field: 'Message')",
        question: "Enter your application message / statement of interest for the Opportunity Desk on kaii.co (Screenshot Match)",
        charLimit: 2000,
        tips: "Matches the 'Message' multi-line textarea field on the KAii Group Opportunity Desk application form (Screenshot 8).",
        suggestedAnswer:
          "Dear KAii Group Hiring Team,\n\nI am writing to submit my application for the Software Developer position at KAii Group's regional office in Kathmandu, Nepal. Having completed 3 Years 10 Months of verified full-time software engineering (~4 years total career tenure including internship) at PCS Capital (ISO 9001:2015 accredited), I bring hands-on mastery in C++, Java, and Python, coupled with practical knowledge in Machine Learning and Artificial Intelligence.\n\nKAii Group's vision as an ecosystem for a better world—uniting initiatives across Ireland and Nepal to promote sustainable socioeconomic development through innovation and technology at the service of people and planet—deeply resonates with my personal and professional values. I take genuine pride in building software that creates measurable, positive human impact.\n\nMy technical background spans:\n1. Core Languages: Designing object-oriented, memory-efficient systems in C++ and Java, as well as developing Python automation scripts, REST APIs, and data processing workflows.\n2. Machine Learning & AI: Integrating modern LLMs, Generative AI APIs, and Python ML pipelines (Scikit-Learn, PyTorch, NumPy) to build intelligent, automated user experiences.\n3. Enterprise Reliability: Engineering high-availability architectures, maintaining strict ISO 9001:2015 quality standards, and collaborating cross-functionally with international stakeholders.\n\nHaving concluded my previous tenure with formal experience verification (Ref: HR:2083/84-04) and complete engineering handover documentation (Ref: PCS/HANDOVER/2026/001), I am available for immediate incorporation at your Kathmandu regional office. I am fluent in English, deeply committed to your core value that technology must never harm people or planet, and excited to contribute to KAii Group's mission.\n\nSincerely,\nShivam Singh\nKathmandu, Nepal | +977 9827611505 | getuser.shivam@gmail.com | linkedin.com/in/getuser-shivam",
      },
      {
        id: "kaii-q2-email-pitch",
        shortLabel: "Direct Email Application (hr@kaii.co)",
        question: "Application Email for hr@kaii.co & info@kaii.co (Screenshot Match: 'Interested send your CV at: hr@kaii.co')",
        charLimit: 1500,
        tips: "Pre-formatted email body ready to paste directly into your email client addressed to hr@kaii.co with your CV attached.",
        suggestedAnswer:
          "To: hr@kaii.co, info@kaii.co\nSubject: Software Developer Application (Kathmandu Regional Office • Immediate Incorporation) - Shivam Singh\n\nDear KAii Group Hiring Team,\n\nI am writing to apply for the Software Developer position at KAii Group's regional office in Kathmandu, Nepal, as advertised on kaii.co and LinkedIn (KAii Treasure).\n\nWith 3 Years 10 Months of verified full-time software engineering experience (~4 years total career tenure including internship) at PCS Capital (ISO 9001:2015 accredited), I exceed your 3-year experience requirement and bring strong technical expertise across your required core stack:\n\n• Core Languages (C++, Java, Python): Deep object-oriented software engineering background, algorithmic data structures, high-concurrency Java backend systems, performance-critical C++ architectures, and Python scripting/data automation.\n• Machine Learning & AI Capabilities: Practical experience integrating modern AI models (LLMs, Gemini GenAI API, vector embeddings, prompt engineering) and Python ML toolkits (PyTorch, Scikit-Learn, Pandas, NumPy) to build intelligent automated features.\n• Professional English Level: Fluent professional spoken and written English, experienced in cross-border technical documentation, agile sprints, and collaboration with international teams.\n• Immediate Incorporation: Full-time availability with zero notice period. My tenure at PCS Capital concluded with complete verification documentation (Experience Ref: HR:2083/84-04; Engineering Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001).\n• Sustainable Values ('People & Planet'): Committed to ethical technology, sustainable socioeconomic development, and building software that creates positive social and economic value.\n\nI have attached my official ATS CV and would welcome the opportunity to interview at your Kathmandu regional office.\n\nBest regards,\nShivam Singh\nSoftware Developer | Full-Stack & Systems Engineer\nKathmandu, Nepal | +977 9827611505 | getuser.shivam@gmail.com | linkedin.com/in/getuser-shivam",
      },
      {
        id: "kaii-q3-comprehensive-cover-letter",
        shortLabel: "Comprehensive Cover Letter (KAii Group)",
        question: "Comprehensive Formal Cover Letter for Software Developer at KAii Group® (Nepal Office & Ireland HQ)",
        charLimit: 2500,
        tips: "Full-length executive cover letter detailing mission alignment with sustainable socioeconomic development, 3 Years 10 Months verified full-time experience (~4 years total career tenure), technical stack, and regional presence.",
        suggestedAnswer:
          "Dear KAii Group Hiring Team,\n\nI am writing to express my enthusiastic interest in the Software Developer role at KAii Group's regional office in Kathmandu, Nepal. Having spent 3 Years 10 Months in verified full-time software engineering (~4 years total career tenure including internship) engineering, architecting, and optimizing production software systems at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), your mission as an ecosystem for a better world—uniting Ireland and Nepal to promote sustainable socioeconomic development through technology—resonates powerfully with my career aspirations.\n\nIn modern software engineering, code must serve a higher purpose than mere operational execution; it must empower communities, protect the planet, and catalyze sustainable socioeconomic progress. My professional journey has been defined by building scalable, resilient digital infrastructure where data integrity, algorithmic efficiency, and user trust are non-negotiable.\n\nKey areas of alignment I bring to KAii Group:\n1. Expertise in C++, Java & Python: A rigorous Computer Science foundation (B.Tech in CSE with First Class Honours) coupled with 3 Years 10 Months of verified full-time production software development (~4 years total career exposure). I have hands-on mastery in object-oriented architecture, low-level memory management and data structures in C++, enterprise backend services and multithreading in Java, and rapid API development and automation in Python.\n2. Machine Learning & Artificial Intelligence: Solid practical experience in applied AI workflows—including large language model (LLM) orchestration, prompt engineering, vector search, and Python-based machine learning pipelines (Scikit-Learn, PyTorch, Pandas, NumPy) to transform raw data into actionable, automated intelligence.\n3. Cross-Border Collaboration & English Fluency: Highly proficient in written and spoken English, accustomed to drafting technical RFCs, sprint roadmaps, and architectural documentation. I thrive in distributed and cross-border organizational cultures connecting Nepal with international hubs like Ireland.\n4. Proven Reliability & Immediate Incorporation: With my tenure at PCS Capital concluded under full compliance documentation (Experience Ref: HR:2083/84-04; Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001), I have no notice period delays and am prepared for immediate, full-time incorporation at your Kathmandu regional office.\n\nI welcome the opportunity to discuss how my technical craftsmanship and alignment with your 'People & Planet' philosophy can support KAii Group's initiatives.\n\nSincerely,\nShivam Singh\nSoftware Developer\ngetuser.shivam@gmail.com | +977 9827611505 | Kathmandu, Nepal",
      },
      {
        id: "kaii-q4-cpp-java-python",
        shortLabel: "Expertise in C++, Java, and Python",
        question: "Detail your expertise and hands-on production experience in C++, Java, and Python as required for this role.",
        charLimit: 2500,
        tips: "Directly matches screenshot requirement: 'Expertise in C++ or Java, Python'. Demonstrates deep language fundamentals and real-world system applications.",
        suggestedAnswer:
          "I possess a robust, multi-language software engineering background spanning C++, Java, and Python across production and academic environments:\n\n- C++ (Systems & Algorithmic Performance):\n  • Core Concepts: Strong mastery of object-oriented design, memory management (pointers, references, RAII, dynamic memory allocation), and modern C++ practices (smart pointers like std::unique_ptr and std::shared_ptr, move semantics, lambda expressions).\n  • Data Structures & Algorithms: Extensive experience implementing and optimizing complex data structures (balanced trees, hash maps, heaps, graphs) using the C++ Standard Template Library (STL containers, iterators, algorithms), ensuring O(log N) or O(1) runtime efficiency.\n  • Performance Critical Engineering: Focused on cache locality, minimizing heap allocations in inner loops, and profiling CPU/memory bottlenecks with valgrind and gprof.\n\n- Java (Enterprise Backend & Concurrency):\n  • Object-Oriented Design & Clean Architecture: Experienced in building modular, maintainable Java applications following SOLID principles and classic Gang-of-Four design patterns (Factory, Strategy, Observer, Decorator, Singleton).\n  • Concurrency & Multithreading: Skilled in writing thread-safe code utilizing the Java Concurrency Utilities (ExecutorService, CompletableFuture, ConcurrentHashMap, Atomic primitives, ReentrantLock) to handle high-concurrency workloads without deadlocks or race conditions.\n  • Spring Ecosystem & APIs: Built RESTful web services using Spring Boot, Spring MVC, Spring Data JPA/Hibernate for relational database persistence, and integrated Maven/Gradle build automations.\n\n- Python (APIs, Automation & Data Pipelines):\n  • RESTful API Frameworks: Designed and deployed lightweight, high-performance web APIs using FastAPI and Flask with Pydantic schema validation and automatic OpenAPI documentation.\n  • Automation & Scripting: Authored end-to-end Python automation scripts for data ingestion, web scraping (BeautifulSoup, Selenium), scheduled cron jobs, and database ETL pipelines.\n  • Data Analysis: Utilized Pandas, NumPy, and Matplotlib for data transformation, statistical profiling, and cleaning large structured datasets.",
      },
      {
        id: "kaii-q5-ml-ai-knowledge",
        shortLabel: "Machine Learning & AI Knowledge",
        question: "Explain your knowledge and practical experience in Machine Learning and AI, and how it will add value to KAii Group's technological initiatives.",
        charLimit: 2500,
        tips: "Directly matches screenshot requirement: 'Knowledge in Machine Learning and AI will add value.' Focuses on practical applied AI, LLMs, and Python scientific stack.",
        suggestedAnswer:
          "My knowledge of Machine Learning and Artificial Intelligence bridges theoretical foundations with applied software engineering, creating practical, intelligent capabilities:\n\n- Applied Generative AI & LLMs:\n  • Model Integration: Hands-on experience integrating modern foundation models (Gemini API, OpenAI SDK, open-source models via Hugging Face) into production applications.\n  • Prompt Engineering & Structured Outputs: Designed deterministic, structured JSON schemas from LLMs, implementing few-shot prompting, system role instructions, and chain-of-thought guardrails.\n  • Retrieval-Augmented Generation (RAG): Built knowledge retrieval systems utilizing vector embeddings, cosine similarity search, and hybrid text search to ground AI responses in proprietary organization data without hallucination.\n\n- Traditional Machine Learning Workflows:\n  • Scientific Python Ecosystem: Proficient with NumPy, Pandas, Scikit-Learn, and PyTorch for end-to-end ML pipelines.\n  • Supervised & Unsupervised Modeling: Implemented classification, regression, and clustering algorithms (Random Forest, Gradient Boosting, Logistic Regression, K-Means). Familiar with feature engineering, categorical encoding, feature scaling (StandardScaler/MinMaxScaler), and handling class imbalance.\n  • Model Evaluation & Validation: Rigorous evaluation using k-fold cross-validation, confusion matrices, precision, recall, F1-score, and ROC-AUC curves to ensure models generalize well to unseen test data.\n\n- Adding Value to KAii Group's Mission:\n  • Socioeconomic & Impact Analytics: Leveraging ML to analyze sustainability indicators, community development data, and environmental metrics to extract actionable insights.\n  • Intelligent Automation: Automating document triage, form verification, and customer assistance to increase operational velocity across KAii Group's international initiatives.\n  • Ethical AI: Committed to building transparent, unbiased, and energy-efficient AI models that strictly uphold KAii Group's pledge to protect People & Planet.",
      },
      {
        id: "kaii-q6-immediate-incorporation",
        shortLabel: "Immediate Incorporation Readiness",
        question: "What is your availability and notice period for joining KAii Group's regional office in Nepal?",
        charLimit: 1500,
        tips: "Directly matches screenshot requirement: 'Immediate incorporation'. Clarifies that 4-year tenure at PCS Capital is officially concluded with zero notice delay.",
        suggestedAnswer:
          "I am fully available for immediate incorporation at KAii Group's regional office in Kathmandu, Nepal, with zero notice period delay:\n\n- Concluded Previous Tenure with Full Compliance:\n  • My 4-year full-time tenure at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited) has formally concluded.\n  • All legal, contractual, and technical exit procedures have been finalized.\n  • Formal documentation has been officially issued and archived: Official Experience Certificate (Ref: HR:2083/84-04) and Comprehensive Engineering Handover Documentation (Ref: PCS/HANDOVER/2026/001).\n\n- Operational Readiness:\n  • Notice Period: 0 Days. I can sign employment agreements and begin on-boarding immediately upon offer confirmation.\n  • Location & Commute: Residing locally in Kathmandu, Nepal, making daily on-site presence at your regional office seamless.\n  • Hardware & Environment: Equipped with personal high-performance development hardware, redundant fiber-optic internet connections, and power backup systems for uninterrupted productivity.\n\nI am prepared to start immediately to help KAii Group accelerate its software development roadmap.",
      },
      {
        id: "kaii-q7-english-cross-border",
        shortLabel: "Good English Level & Cross-Border Collaboration",
        question: "How do you rate your English communication skills, particularly when collaborating between the Nepal regional office and Ireland headquarters?",
        charLimit: 1500,
        tips: "Directly matches screenshot requirement: 'Good English level' and cross-border operations between Ireland and Nepal.",
        suggestedAnswer:
          "I possess professional working fluency in English, both in written technical discourse and verbal communication:\n\n- Technical Documentation & Written Communication:\n  • Experienced in writing comprehensive architectural RFCs, API contracts, database schema documentation, and pull request explanations with clarity and precision.\n  • Skilled in asynchronous communication across time zones using tools like Slack, Jira, and Confluence, ensuring remote colleagues in Ireland or abroad have full context without delay.\n\n- Verbal Communication & Agile Ceremonies:\n  • Confident and articulate in daily standups, sprint planning, retrospective meetings, and stakeholder presentations.\n  • Comfortable discussing complex architectural trade-offs with both technical colleagues and non-technical business partners.\n\n- Cross-Cultural Awareness:\n  • Having collaborated with multidisciplinary teams, I value open, empathetic, and respectful communication that bridges cultural nuances between our Kathmandu regional office and Ireland headquarters.",
      },
      {
        id: "kaii-q8-people-and-planet",
        shortLabel: "Alignment with 'People & Planet' & Socioeconomic Mission",
        question: "How does your engineering approach align with KAii Group's core purpose: 'sustainable socioeconomic development' and the pledge 'my attitude don't harm People & Planet'?",
        charLimit: 2000,
        tips: "Directly matches KAii Group's mission statement and the mandatory Opportunity Desk pledge checkbox: 'I assure my attitude don't harm People & Planet'.",
        suggestedAnswer:
          "KAii Group's purpose—fostering sustainable socioeconomic development through innovation and technology at the service of people and planet—reflects my core values as an engineer:\n\n- Ethical Technology Engineering:\n  • Technology is not neutral; the systems we architect directly impact human lives. I wholeheartedly agree with the KAii Group pledge: 'I assure my attitude don't harm People & Planet.'\n  • In practice, this means prioritizing data privacy, building accessible interfaces that promote digital inclusion, writing efficient code that minimizes carbon footprints and unnecessary compute cycles, and never deploying dark patterns.\n\n- Sustainable Socioeconomic Development:\n  • Having worked in FinTech and technology infrastructure in Nepal, I have seen firsthand how reliable software empowers individuals, small enterprises, and underserved communities with financial access and opportunity.\n  • I am deeply motivated by KAii Group's multi-sector initiatives spanning technology, research, education, social action, and entrepreneurship to create peace, prosperity, and positivity.\n\n- Long-Term Thinking & Stewardship:\n  • I approach code as a craftsman who builds for longevity, maintainability, and societal benefit. I look forward to directing my technical energy toward software that leaves both the community and the planet in a better state.",
      },
      {
        id: "kaii-q9-four-years-experience",
        shortLabel: "3 Yrs 10 Mos Full-Time (~4 Yrs Total • Exceeds 3-Yr Requisite)",
        question: "How does your professional software engineering experience fulfill and exceed KAii Group's requirement of 3 years of experience?",
        charLimit: 2000,
        tips: "Directly matches screenshot requirement: 'We are looking for a software developer with 3 years of experience to work in our regional office in Nepal.'",
        suggestedAnswer:
          "My background exceeds KAii Group's requirement of 3 years with 3 Years 10 Months of verified full-time production engineering (~4 years total career tenure including internship) at PCS Capital:\n\n- Continuous Verified Full-Time Tenure:\n  • 3 Years 10 Months of verified full-time software engineering (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited).\n  • Fully audited with official experience documentation (Ref: HR:2083/84-04) and engineering handover records (Ref: PCS/HANDOVER/2026/001).\n\n- Production Maturity & Scale:\n  • During this tenure, I was not merely contributing minor fixes; I architected and maintained 9 core domain modules, built automated reconciliation workers, and integrated multiple partner financial systems processing high-volume transactions.\n  • Experienced in the full software engineering lifecycle: requirements gathering, architectural design, database modeling, CI/CD pipeline configuration, automated testing, production deployment, and post-launch monitoring.\n\n- Mentorship & Leadership:\n  • Conducted rigorous peer code reviews, established coding standards and linting rules, and mentored junior developers, fostering an engineering culture centered on excellence and reliability.\n\nThis depth of experience allows me to hit the ground running at KAii Group from day one without requiring extensive ramp-up time.",
      },
      {
        id: "kaii-q10-sectors-expertise",
        shortLabel: "Expertise in Technology, FinTech, IoT, ICT & Research",
        question: "Detail your background across the sectors marked in the Opportunity Desk form: Technology, Financial Service Sectors, Impactful Projects, Research & Innovation, IoT, and ICT & Telecommunication.",
        charLimit: 2500,
        tips: "Matches the exact multi-checkbox sector selection from Screenshot 8.",
        suggestedAnswer:
          "The sectors I marked on the KAii Group Opportunity Desk application reflect core areas where I have developed deep domain knowledge:\n\n- Technology & Software Development:\n  • Deep foundation in software engineering principles, full-stack architecture, clean code, distributed systems, and modern cloud deployment.\n\n- Financial Service Sectors (FinTech):\n  • 3 Years 10 Months engineering production financial platforms (~4 years total career tenure including internship), digital payment gateways (ConnectIPS, Khalti, eSewa), automated trade reconciliation, and double-entry general ledgers with zero tolerance for financial discrepancies.\n\n- Impactful Projects & Sustainable Development:\n  • Passionate about applying software engineering to socioeconomic challenges, developing platforms that democratize access to education, capital, and sustainable resources.\n\n- Research & Innovation:\n  • B.Tech in Computer Science & Engineering with First Class Honours. Constantly experimenting with emerging technologies, generative AI workflows, agentic architectures, and novel database paradigms.\n\n- ICT & Telecommunication:\n  • Experienced in web protocols (HTTP/HTTPS, WebSockets, REST, SOAP), networking fundamentals (DNS, TCP/IP, SSL/TLS certificates, reverse proxies), and server infrastructure management.\n\n- Internet of Things (IoT):\n  • Academic and practical exposure to embedded systems, microcontroller programming (C/C++), sensor data telemetry, and MQTT/HTTP message ingestion for real-time monitoring.",
      },
      {
        id: "kaii-q11-salary-regional-office",
        shortLabel: "Offered Salary (Negotiable) & Regional Office Alignment",
        question: "What are your salary expectations given the 'Offered Salary: Negotiable' listing for the Kathmandu regional office?",
        charLimit: 1500,
        tips: "Directly matches screenshot detail: 'Offered Salary: Negotiable' and 'Location: Kathmandu, Nepal'.",
        suggestedAnswer:
          "Regarding compensation for the Software Developer role at KAii Group's Kathmandu regional office:\n\n- Open & Collaborative Approach:\n  • I note that the offered salary is listed as 'Negotiable'. I am flexible and open to discussing a compensation package that reflects my 3 Years 10 Months of verified full-time software development experience (~4 years total career exposure including internship), technical capabilities across C++/Java/Python and AI/ML, and local industry benchmarks for Kathmandu.\n  • More importantly, I value the opportunity to work within a purpose-driven global organization that emphasizes socioeconomic impact, professional growth, and international collaboration.\n\n- Full Commitment to the Regional Office:\n  • I am fully committed to working on-site at the regional office in Kathmandu, Nepal, collaborating in person with the local team while synchronizing seamlessly with international counterparts in Ireland and beyond.",
      },
    ],
  },
  {
    id: "softup",
    companyName: "SoftUp",
    logoText: "SoftUp",
    badge: "Screenshot Match • Full Stack Web Developer",
    roleTitle: "Full Stack Web Developer (React, Node, PHP, MySQL & Cloud)",
    location: "Kathmandu, Nepal (Remote • Nepal Office)",
    website: "https://softup.io",
    overview:
      "Modern digital product and software engineering consultancy hiring a Full Stack Web Developer for its Nepal Office (Kathmandu / Remote) to manage, maintain, and guide the development of client products, corporate websites, and automated internal applications. The role spans React.js, GraphQL, Node.js, PHP, MySQL, custom in-house WordPress theme/plugin engineering, multi-cloud hosting (AWS, GCP, Azure, OVHCloud, DigitalOcean), E-commerce security, and strategic cross-functional leadership.",
    keyThemes: [
      "Direct Email Application Pitch to career@softup.io (Screenshot Match)",
      "Comprehensive Cover Letter (Full Stack Product & Client Delivery)",
      "Modern React.js & GraphQL Frontend Architecture (State, UI & Apollo)",
      "PHP, Node.js & MySQL Database Schema Design & API Development",
      "Custom In-House WordPress Theme & Plugin Engineering",
      "Internal Automated Software & Workflow Simplification",
      "Web Services Architecture: REST, SOAP & Third-Party Integrations",
      "E-Commerce Application Security Principles & Web Standards",
      "Multi-Cloud Hosting & Infrastructure (GCP, AWS, Azure, OVHCloud, DigitalOcean)",
      "UI/UX Design Systems, CSS Frameworks (Bootstrap, Material) & Cross-Browser",
      "Cross-Functional Collaboration, Thought Leadership & Executive Exposure",
      "Self-Management Across Multiple Concurrent Projects (Jira & Azure DevOps)",
      "Culture Alignment, Software Craftsmanship & Delightful Digital Experiences",
      "Code Quality, Automated Unit/E2E Testing & Git PR Collaboration",
      "High-Performance Web Optimization & Core Web Vitals (LCP, INP, CLS)",
      "Work-from-Home Infrastructure, Notice Period & Nepal Office Availability",
    ],
    questions: [
      {
        id: "softup-q0-email-pitch",
        shortLabel: "Direct Email Pitch (career@softup.io)",
        question: "Application Email / Direct Pitch for career@softup.io & LinkedIn (Screenshot Match)",
        charLimit: 1500,
        tips: "Format ready to paste directly into an email to career@softup.io or a direct LinkedIn message for the Full Stack Web Developer role (Remote / Kathmandu Nepal Office).",
        suggestedAnswer:
          "Subject: Full Stack Web Developer Application (Remote / Nepal Office) - Shivam Singh\n\nDear SoftUp Hiring Team,\n\nI am writing to express my enthusiastic interest in the Full Stack Web Developer position at SoftUp (Nepal Office, Remote/Kathmandu), as advertised on LinkedIn.\n\nWith 3 Years 10 Months of verified full-time software engineering (~4 years total career tenure including internship) at PCS Capital (ISO 9001:2015 accredited), I bring hands-on expertise spanning modern JavaScript frontends (React.js, TypeScript, GraphQL), robust backend systems (Node.js, PHP, MySQL, REST & SOAP), custom WordPress theme/plugin engineering, and multi-cloud infrastructure administration (AWS, GCP, DigitalOcean).\n\nWhy I am an immediate fit for SoftUp:\n• Dual-Stack Web Engineering: Proven ability to build end-to-end web applications—from designing normalized MySQL relational schemas and high-throughput PHP/Node.js APIs to crafting responsive, accessible React/GraphQL user interfaces.\n• Custom In-House WordPress Development: Extensive experience engineering bespoke WordPress themes and plugins from scratch (without bloated page builders), implementing custom post types, Gutenberg blocks, and headless WP REST integrations.\n• Internal Workflow Automation: Track record conceptualizing and deploying automated internal tools, reducing repetitive human intervention and streamlining cross-departmental operations.\n• Multi-Cloud & Domain Hosting: Hands-on experience configuring domains, DNS, SSL/TLS certificates, Nginx reverse proxies, and cloud instances across AWS, GCP, Azure, and DigitalOcean.\n• Cross-Functional & Executive Exposure: Comfortable presenting technical roadmaps to business stakeholders and executive management, collaborating seamlessly with IT, marketing, and security teams.\n\nI have attached my resume and would welcome the opportunity to discuss how my full-stack capabilities can support SoftUp's products and clients.\n\nBest regards,\nShivam Singh\nKathmandu, Nepal | +977 9827611505 | getuser.shivam@gmail.com | linkedin.com/in/getuser-shivam",
      },
      {
        id: "softup-q1-cover-letter",
        shortLabel: "Comprehensive Cover Letter (SoftUp)",
        question: "Submit your comprehensive cover letter / statement of interest for the Full Stack Web Developer role at SoftUp.",
        charLimit: 2500,
        tips: "Directly addresses SoftUp's mission of delivering innovative, delightful, and enriching digital products, cross-functional collaboration with marketing/IT/security, and 3-5 years high-level web development experience.",
        suggestedAnswer:
          "Dear SoftUp Hiring Team,\n\nI am writing to apply for the Full Stack Web Developer role at SoftUp (Nepal Office). Having spent 3 Years 10 Months of verified full-time engineering (~4 years total career tenure including internship) engineering, scaling, and maintaining high-availability web applications and financial platforms at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I have cultivated a versatile technical foundation that aligns precisely with SoftUp's multidisciplinary engineering needs.\n\nSoftUp's focus on delivering delightful, innovative digital products through a harmonious blend of technical strategy, full stack development, and design excellence resonates strongly with my philosophy. In modern web development, engineering cannot exist in a silo—it requires seamless coordination between business stakeholders, marketing, IT, and security teams to build products that are as performant and secure under the hood as they are engaging for users.\n\nKey areas of alignment I bring to SoftUp:\n1. Frontend & UI/UX Excellence: Extensive experience crafting responsive, cross-browser interfaces with React.js, GraphQL, modern CSS frameworks (Bootstrap, Material-UI, Tailwind), and TypeScript, ensuring 60fps rendering and strict WCAG accessibility standards.\n2. Scalable Backend & Database Architecture: Proven expertise in PHP, Node.js, and MySQL. I design normalized database schemas, write optimized queries, build idempotent RESTful APIs, and integrate SOAP web services for third-party systems.\n3. Custom In-House WordPress Development: Deep experience authoring clean, modular WordPress themes and bespoke plugins adhering to WordPress coding standards, avoiding plugin bloat, and hardening corporate web properties against security vulnerabilities.\n4. Internal Automation & Productivity: Conceptualized and developed internal automated tools and web portals that streamlined complex business workflows, eliminating manual data entry and enabling employee self-service.\n5. Multi-Cloud Hosting & DevOps: Hands-on experience provisioning and managing virtual servers, domain DNS records, automated SSL certificates, and CI/CD pipelines across AWS, Google Cloud Platform, Azure, and DigitalOcean.\n\nI thrive in autonomous, deadline-driven environments where self-management and quick turnaround times are essential. I would welcome the opportunity to contribute to SoftUp's ongoing success.\n\nSincerely,\nShivam Singh\nFull Stack Web Developer\ngetuser.shivam@gmail.com | +977 9827611505 | Kathmandu, Nepal",
      },
      {
        id: "softup-q2-react-graphql-frontend",
        shortLabel: "React.js, GraphQL & Modern Frontend",
        question: "Describe your experience working with front ends written with React.js using GraphQL, as well as your familiarity with modern JavaScript frameworks.",
        charLimit: 2500,
        tips: "Directly matches SoftUp's requirement: 'Comfortable with modern JavaScript front-end frameworks (React, Vue, etc.). Experience working with front ends written with react.js using GraphQL.'",
        suggestedAnswer:
          "I have extensive hands-on experience architecting and maintaining production frontends using React.js, TypeScript, and GraphQL:\n\n- React Architecture & Component Systems: I build modular, maintainable component hierarchies utilizing functional components, custom hooks, and React 18 concurrent features (useTransition, Suspense). I enforce strict separation of concerns between presentational UI components and data-fetching containers.\n- GraphQL Integration & Data Fetching: I work with Apollo Client and Urql to manage remote application state:\n  • Declarative Queries & Colocation: I colocate GraphQL queries and fragments with the components that render the data, preventing over-fetching and under-fetching.\n  • Normalized Client-Side Cache: Configured Apollo InMemoryCache with custom type policies, keyFields, and cache normalization to ensure instant UI updates across the entire application when entities are updated.\n  • Optimistic UI Updates: Implemented optimistic response handlers for mutations (e.g., updating form fields, toggling states, adding items), delivering an instantaneous user experience while the network request resolves in the background.\n  • Error Handling: Configured Apollo Error Link to gracefully catch network errors, GraphQL validation failures, and authentication expirations, routing users or displaying contextual toast alerts.\n- Modern JavaScript & State Management: Deep mastery of ES6+ features (async/await, destructuring, modules, generators). In addition to GraphQL caches, I manage complex client state using lightweight state containers (Zustand, Redux Toolkit) and React Context with memoization (useMemo, useCallback) to prevent unnecessary re-render cascades.\n- Performance Optimization: Utilized code splitting via React.lazy and dynamic imports to reduce initial bundle sizes, implemented virtualized windowing for large lists (react-window), and configured Webpack/Vite build optimizations to achieve Lighthouse performance scores above 90.",
      },
      {
        id: "softup-q3-php-mysql-backend",
        shortLabel: "PHP, Node.js & MySQL Database Architecture",
        question: "How do you approach database schema design and API development using MySQL, PHP, and Node.js?",
        charLimit: 2500,
        tips: "Directly matches SoftUp's requirement: 'Extensive experience in HTML, CSS, JavaScript, Node JS, PHP and MySQL. Experience with database schema design and API development using MySQL and PHP. Experience with Python is a plus.'",
        suggestedAnswer:
          "Having engineered high-volume financial and web applications, I follow rigorous standards for database integrity and API performance across PHP, Node.js, and MySQL:\n\n- MySQL Database Schema Design & Optimization:\n  • Relational Normalization: I design third-normal-form (3NF) relational schemas with strict foreign key constraints, proper data types (e.g., DECIMAL for financial figures, INT/BIGINT for auto-incrementing surrogate keys, VARCHAR with appropriate lengths), and strategic indexing (composite indexes covering frequent query filters, B-tree indexes on foreign keys).\n  • Query Tuning & Diagnostics: I analyze slow queries using EXPLAIN / EXPLAIN ANALYZE to identify full table scans, optimize joins, and eliminate temporary table disk writes. I configure connection pooling and query caching to maintain low latency under concurrent traffic spikes.\n  • Migrations & Versioning: I manage database changes through version-controlled database migrations (e.g., Phinx, Knex, or custom SQL migration scripts), ensuring reproducible environments across development, staging, and production.\n- PHP API Development:\n  • Clean Architecture: I build object-oriented, PSR-compliant PHP backend services (following PSR-4 autoloading, PSR-7 HTTP message interfaces, and PSR-12 coding styles).\n  • Secure Data Access: I strictly enforce PHP Data Objects (PDO) with parameterized prepared statements, preventing SQL injection vulnerabilities.\n  • RESTful Endpoints: Authored JSON API endpoints returning standardized response structures, RFC 7807 problem details for validation errors, and proper HTTP status codes (200, 201, 204, 400, 401, 403, 404, 500).\n- Node.js Services & Python Automation:\n  • Node.js: Developed asynchronous, non-blocking microservices and API gateways using Express.js and Fastify, leveraging streams for large file transfers and event emitters for decoupled task handling.\n  • Python Scripting: Utilized Python (FastAPI, Flask, and standalone automation scripts) for data transformation pipelines, automated ETL jobs, web scraping, and background queue workers (Celery/RQ).",
      },
      {
        id: "softup-q4-wordpress-custom-theme-plugin",
        shortLabel: "Custom WordPress Theme & Plugin Engineering",
        question: "Detail your experience developing and maintaining custom in-house WordPress themes and plugins for corporate websites and blogs.",
        charLimit: 2500,
        tips: "Directly matches SoftUp's responsibility: 'Develop and maintain a custom in-house WordPress theme for use on corporate websites and blogs. Extensive experience with WordPress and WordPress plugin/theme development.'",
        suggestedAnswer:
          "I specialize in engineering bespoke, high-performance WordPress solutions from the ground up, avoiding off-the-shelf page builders (Elementor, Divi) that introduce heavy DOM bloat and security vulnerabilities:\n\n- In-House Custom Theme Development:\n  • Clean Architecture: Built custom themes following the WordPress Template Hierarchy (index.php, single.php, page.php, archive.php, header.php, footer.php) with modular template parts (get_template_part).\n  • Modern Asset Pipeline: Configured Webpack/Vite build systems within the theme directory to compile modern SCSS/Tailwind CSS into minified stylesheets, bundle modular ES6 JavaScript, and generate cache-busting asset versions via wp_enqueue_script and wp_enqueue_style with filemtime hashing.\n  • Block Editor (Gutenberg) & Custom Fields: Created custom Gutenberg blocks (using React block editor APIs) and structured Advanced Custom Fields (ACF Pro) / JSON field definitions. This empowers marketing and content teams to assemble on-brand layouts flexibly while strictly enforcing the company's design system guidelines.\n- Custom Plugin Development:\n  • Modular Extensibility: Developed in-house plugins using object-oriented PHP to encapsulate core business logic (e.g., custom lead capture forms, CRM sync integrations, member portals, dynamic product catalogs) separate from the theme layer.\n  • Hooks & Filters Lifecycle: Proficient with WordPress actions (init, wp_enqueue_scripts, save_post) and filters (the_content, template_include, rest_pre_serve_request).\n  • Custom Database Tables & WP-CLI: Created custom relational tables using dbDelta() for specialized data models, and built custom WP-CLI commands for automated database seeding, content migration, and maintenance tasks.\n- Security & Performance Hardening:\n  • Nonce Verification & Sanitization: Strictly verified wp_nonce on all form submissions and AJAX/REST requests; applied sanitize_text_field, esc_html, esc_attr, and wp_kses on all user inputs and outputs.\n  • Caching & Optimization: Implemented WordPress Transient API for caching expensive API calls and complex database queries, configured object caching (Three-tier Architecture), and integrated WebP image conversion pipelines.",
      },
      {
        id: "softup-q5-internal-automation",
        shortLabel: "Internal Automation & Workflow Simplification",
        question: "How do you conceptualize, design, and develop internal automated software and web applications to simplify workflows and minimize human intervention?",
        charLimit: 2500,
        tips: "Directly matches SoftUp's responsibility: 'Conceptualize, design, and develop internal automated software and web applications for simplifying workflows and enabling employee engagement with minimal human intervention.'",
        suggestedAnswer:
          "My approach to internal workflow automation begins with identifying repetitive, error-prone human tasks and engineering self-service, automated solutions:\n\n1. Workflow Discovery & Analysis:\nI actively collaborate with operational, marketing, and HR departments to map out existing manual workflows (e.g., multi-step email chains, manual spreadsheet data reconciliation, repeated client onboarding tasks). I calculate the time lost to manual steps and define clear requirements for an automated software solution.\n\n2. Architecture of Automated Internal Applications:\n• Self-Service Admin Portals: Engineered responsive internal dashboards (using React on the frontend and Node.js/PHP on the backend) that allow employees to execute complex operations—such as generating branded reports, provisioning client access, or triggering batch data syncs—with a single click.\n• Event-Driven Automation & Webhooks: Implemented asynchronous event listeners that trigger automatic downstream workflows upon key events (e.g., new customer signup triggers automated welcome email sequences, generates account credentials in the database, provisions third-party software seats via API, and notifies the account manager in Slack/Teams).\n• Scheduled Background Workers (Cron): Configured automated cron workers to handle nocturnal database backups, sync inventory or CRM records via third-party APIs, audit expired user sessions, and generate automated executive summary digests.\n\n3. Real-World Impact at PCS Capital:\nAt PCS Capital, manual mutual fund investor statement generation required operations staff to spend over 15 hours each month manually formatting spreadsheets and sending PDFs. I conceptualized and built an automated web portal that queried transaction ledgers directly from MySQL, compiled standardized PDF statements via headless rendering, and dispatched encrypted emails with delivery tracking. This reduced the entire 15-hour monthly ordeal to an automated 8-minute background batch, completely eliminating human error and manual toil.",
      },
      {
        id: "softup-q6-web-services-rest-soap",
        shortLabel: "Web Services Architecture: REST, SOAP & APIs",
        question: "Explain your hands-on design and integration experience with Web Services (REST, SOAP) and third-party APIs.",
        charLimit: 2500,
        tips: "Directly matches SoftUp's requirement: 'Knowledge and hands-on design experience with Web Services (REST, SOAP, etc.) is needed to be successful in this position. Deep expertise and hands on experience with Web Applications and programming languages such as HTML, CSS, JavaScript, JQuery and API's.'",
        suggestedAnswer:
          "I possess extensive hands-on experience designing, documenting, and consuming both modern RESTful APIs and legacy SOAP web services:\n\n- RESTful API Architecture:\n  • Resource-Oriented Design: I adhere strictly to REST architectural constraints: stateless communication, clear URI naming conventions (/api/v1/products, /api/v1/orders/:id/items), appropriate HTTP verb semantics (GET for safe reads, POST for creation, PUT/PATCH for idempotent/partial updates, DELETE for removal).\n  • Content Negotiation & Versioning: Support JSON and XML representations via Accept and Content-Type headers, with URL-based or header-based API versioning to ensure backward compatibility for mobile and web clients.\n  • Authentication & Security: Implemented JWT (JSON Web Tokens) with short-lived access tokens and refresh token rotation, OAuth2 token validation, API key rate-limiting (Token Bucket algorithm via Three-tier Architecture), and strict CORS origin whitelisting.\n- SOAP Web Services (XML / WSDL):\n  • Protocol Integration: Extensive experience working with enterprise and banking systems that require SOAP communication over HTTP/HTTPS.\n  • Envelope & WSDL Handling: Built PHP implementations leveraging SoapClient and custom XML parsers to construct SOAP Envelopes, Headers (WS-Security credentials, digital signatures), and Bodies compliant with WSDL schemas.\n  • Parsing & Error Handling: Handled SOAP Fault responses gracefully, extracting fault codes and fault strings, and mapping them to user-friendly application errors.\n- Legacy jQuery & Modern Migration:\n  • Legacy Interoperability: Maintained and debugged existing client scripts using jQuery ($.ajax, $.get, DOM manipulation, plugin integration).\n  • Modernization: Systematically refactored legacy jQuery spaghetti code into modular vanilla ES6+ JavaScript modules or modern React components, reducing script weight and improving maintainability.",
      },
      {
        id: "softup-q7-ecommerce-security",
        shortLabel: "E-Commerce Application Security Principles",
        question: "Detail your grasp of web security principles and how they apply specifically to E-Commerce applications and customer data protection.",
        charLimit: 2500,
        tips: "Directly matches SoftUp's requirement: 'Strong grasp of security principles and how they apply to E-Commerce applications.'",
        suggestedAnswer:
          "In e-commerce web applications, security is fundamental to customer trust, business revenue, and legal compliance (PCI-DSS, GDPR):\n\n- Payment Security & PCI-DSS Compliance:\n  • Payment Tokenization: Never store raw credit card numbers, CVVs, or sensitive authentication data on our application servers. Integrate client-side tokenization via hosted fields / iframes (e.g., Stripe Elements, PayPal SDK), ensuring payment data passes directly to the payment gateway while our server only stores one-time tokens and transaction reference IDs.\n  • Webhook Verification: Verify cryptographic signatures on all payment gateway webhooks (e.g., Stripe-Signature) using shared webhook secrets before fulfilling orders or crediting accounts, preventing forged payment confirmations.\n- Defending Against the OWASP Top 10:\n  • SQL Injection (SQLi): Enforce parameterized queries and ORM abstractions across all database interactions. Ban raw string concatenation in SQL queries.\n  • Cross-Site Scripting (XSS): Sanitize all user inputs upon reception, enforce contextual output encoding in frontend templates (React's automatic JSX escaping or htmlspecialchars in PHP), and configure a strict Content Security Policy (CSP) blocking unauthorized script injection.\n  • Cross-Site Request Forgery (CSRF): Enforce anti-CSRF tokens on all state-altering requests (POST, PUT, DELETE) and set SameSite=Lax/Strict on session cookies.\n  • Insecure Direct Object References (IDOR): Verify authorization checks at the database query level (e.g., WHERE id = :order_id AND user_id = :authenticated_user_id) to ensure users cannot view or modify another customer's orders or personal details.\n- Session & Credential Governance:\n  • Secure Cookies: Set HttpOnly (blocking JavaScript access), Secure (requiring HTTPS), and SameSite attributes on all session identifiers.\n  • Password Security: Hash passwords using modern, adaptive algorithms (bcrypt with work factor ≥12 or Argon2id) with cryptographic salts.\n  • Rate Limiting & Brute Force Prevention: Throttle login, password reset, and checkout endpoints by IP address and user account using Three-tier Architecture sliding window limiters.",
      },
      {
        id: "softup-q8-cloud-hosting-devops",
        shortLabel: "Hosting & Multi-Cloud Infrastructure",
        question: "Describe your experience working with domain management and cloud hosting service providers such as AWS, Google Cloud Platform, Azure, OVHCloud, and DigitalOcean.",
        charLimit: 2500,
        tips: "Directly matches SoftUp's requirement: 'Experience working in domain and hosting service providers such as Google Cloud Platform, AWS, Azure, OVHCloud, Digital Ocean, etc.'",
        suggestedAnswer:
          "I have administered web applications and hosting infrastructure across major hyperscalers and VPS providers:\n\n- Domain & DNS Governance:\n  • DNS Management: Configured and managed DNS records across providers (Cloudflare, Route 53, GoDaddy, Namecheap): Apex and CNAME records for web traffic, MX records for corporate mail routing, and TXT records for email deliverability and domain authentication (SPF, DKIM, DMARC).\n  • Automated SSL/TLS Management: Configured automated SSL certificate issuance and renewal via Let's Encrypt (Certbot) with automated Nginx reloading, as well as installing commercial wildcard SSL certificates on reverse proxies.\n- Multi-Cloud Infrastructure Experience:\n  • Amazon Web Services (AWS): Provisioned and configured EC2 virtual servers, configured Security Groups (firewall rules), managed S3 buckets for static asset offloading and media storage, and configured CloudFront CDN for global caching.\n  • Google Cloud Platform (GCP): Deployed containerized applications on Google Cloud Run and Google Compute Engine (GCE), configured Google Cloud Storage (GCS) buckets, and utilized Cloud DNS.\n  • DigitalOcean & OVHCloud: Extensive hands-on experience provisioning and hardening Linux Droplets / Dedicated Instances: setting up UFW firewalls, SSH key-only access, swap memory configuration, and running Nginx + PHP-FPM / Node.js production stacks managed by PM2 or systemd.\n  • Microsoft Azure: Deployed Azure App Services and Azure VMs, configuring network security groups and virtual networks.\n- Web Server Configuration & Reverse Proxies (Nginx & Apache):\n  • Nginx Mastery: Authored server block configurations: handling HTTP to HTTPS 301 redirects, configuring reverse proxies (proxy_pass) to Node.js/PHP-FPM upstreams, setting client_max_body_size for file uploads, tuning gzip/Brotli compression, and defining caching headers for static assets.\n  • Web Security Tuning: Enforced HSTS, X-Frame-Options, and X-Content-Type-Options at the Nginx web server level.",
      },
      {
        id: "softup-q9-ui-ux-cross-browser",
        shortLabel: "UI/UX, CSS Frameworks & Cross-Browser",
        question: "How do you ensure responsive UI design, cross-browser compatibility, and high visual standards using CSS frameworks like Bootstrap and Material?",
        charLimit: 2500,
        tips: "Directly matches SoftUp's requirements: 'Experience with design/CSS frameworks (Bootstrap, Material, etc.). Strong understanding of UI, cross-browser compatibility, general web functions and standards.'",
        suggestedAnswer:
          "Great web development is the intersection of clean code and exceptional user experience. I ensure our web applications look and perform flawlessly across every device and browser:\n\n- CSS Frameworks & Design Systems:\n  • Bootstrap & Material Design: Extensive experience customizing Bootstrap 5 and Material-UI (MUI). Rather than using default, generic themes, I override SCSS variables, customize grid breakpoints, and build reusable theme tokens (typography, color palettes, spacing units, elevation levels) that reflect the exact brand identity.\n  • Modern CSS Architecture: Proficient in modern CSS layout paradigms (CSS Grid, Flexbox, CSS Custom Properties, clamp() for fluid typography). I write modular, scoped styles preventing global specificity collisions.\n- Responsive Design Across All Viewports:\n  • Mobile-First Strategy: Design layouts starting from 320px mobile screens up to 4K desktop displays. Ensure minimum touch targets of 44x44px for touch interfaces, prevent content clipping, and optimize navigation bars for mobile drawers and desktop headers.\n  • Fluid Imagery & Media: Utilize srcset, sizes, picture tags, and modern formats (WebP, AVIF) with explicit width and height attributes to prevent Cumulative Layout Shift (CLS).\n- Cross-Browser Compatibility & Web Standards:\n  • Broad Browser Testing: Systematically test layouts across major rendering engines: Blink (Google Chrome, Edge, Brave), Gecko (Mozilla Firefox), and WebKit (Apple Safari on macOS and iOS). I verify consistent font rendering, flexbox wrapping, form input appearance, and CSS animation playback.\n  • Progressive Enhancement & Polyfills: Use PostCSS with Autoprefixer to inject vendor prefixes automatically. For newer JavaScript or CSS features, provide graceful fallbacks so older browser versions retain core functional parity.\n  • Accessibility (a11y): Ensure semantic HTML5 elements (main, nav, article, section), correct ARIA attributes (aria-expanded, aria-live), logical keyboard tab order, and color contrast ratios exceeding WCAG AA standards (4:1).",
      },
      {
        id: "softup-q10-stakeholder-thought-leadership",
        shortLabel: "Stakeholder Exposure & Thought Leadership",
        question: "How do you navigate regular exposure to business stakeholders and executive management, collaborate with cross-functional teams, and provide technical thought leadership?",
        charLimit: 2500,
        tips: "Directly matches SoftUp's responsibilities: 'Regular exposure to business stakeholders and executive management... Provide thought leadership to internal team(s) around new processes, workflows, and emerging technologies. Collaborate with IT, marketing, global communications, and security.'",
        suggestedAnswer:
          "Translating engineering complexity into strategic business value is one of my core strengths:\n\n- Executive Communication & Business Alignment:\n  • Communicating in Business Terms: When presenting to C-suite executives and business stakeholders, I frame technical decisions around business impact: customer conversion rates, operational cost savings, security risk mitigation, and time-to-market. I avoid unnecessary jargon and present clear trade-offs (e.g., speed of delivery vs long-term maintainability).\n  • Collaborative Requirement Discovery: I partner with product owners and business leaders to define feature roadmaps, evaluate technical feasibility early, and provide realistic scoping and milestone estimates.\n- Cross-Functional Collaboration Across Departments:\n  • Marketing & Global Communications: I work closely with marketing teams to implement tracking pixels (Google Tag Manager, GA4), optimize SEO metadata and structured data (JSON-LD), ensure corporate blogs publish seamlessly, and maintain landing page load speeds that maximize ad conversion.\n  • IT & Infrastructure: Coordinate on domain management, corporate email routing, VPN access, and server provisioning standards.\n  • Security & Compliance: Partner with security officers to conduct code audits, address vulnerability scan findings, enforce SSL/TLS standards, and verify compliance with data privacy mandates.\n- Thought Leadership & Modern Workflows:\n  • Continuous Improvement: I regularly introduce modern workflows and emerging technologies to internal teams—such as introducing automated linting (ESLint/Prettier), establishing Git pull request review checklists, adopting Docker for local development parity, and demonstrating new AI-assisted developer tooling to accelerate daily velocity.",
      },
      {
        id: "softup-q11-self-management-jira",
        shortLabel: "Self-Management, Tight Turnarounds & Jira",
        question: "How do you self-manage multiple concurrent projects with tight deadlines, and collaborate using development tools like Jira and Azure DevOps?",
        charLimit: 2500,
        tips: "Directly matches SoftUp's requirements: 'Self-manage multiple projects at one time, with tight turnarounds and deadlines. Experience working with and collaborating using development tools such as Jira, Azure DevOps. Troubleshoot code quickly and efficiently.'",
        suggestedAnswer:
          "Managing multiple projects simultaneously requires strict organizational discipline, clear prioritization, and transparent project tracking:\n\n- Multi-Project Self-Management & Prioritization:\n  • Eisenhower Matrix & Timeboxing: I categorize incoming requests by urgency and business impact. High-impact critical blockers are handled immediately; strategic development tickets are scheduled into focused deep-work timeblocks.\n  • Managing Context Switching: To avoid productivity loss across concurrent projects, I group related tasks (e.g., frontend styling revisions in the morning, backend API integrations in the afternoon) and maintain clean Git branches and work-in-progress notes for rapid resumption.\n  • Proactive Communication on Deadlines: When tight turnarounds or conflicting priorities arise, I proactively communicate with stakeholders well ahead of deadlines, proposing clear options (e.g., delivering MVP functionality first with non-critical polish to follow) rather than allowing surprises.\n- Collaboration in Jira & Azure DevOps:\n  • Agile Boards & Sprint Workflows: Deeply familiar with Scrum and Kanban workflows in Jira and Azure DevOps. I ensure user stories have clear acceptance criteria, break down large epics into manageable sub-tasks, estimate story points realistically, and keep ticket statuses updated in real-time.\n  • Pull Request & Code Review Culture: Link Git commit messages and pull requests directly to Jira/Azure DevOps ticket IDs (e.g., SOFT-102: Fix mobile nav drawer z-index). I write descriptive PR summaries with before/after screenshots and testing notes, facilitating thorough peer reviews.\n- Rapid Code Troubleshooting:\n  • Systematic Debugging: When urgent bugs occur in production, I isolate the issue systematically: reproducing locally, inspecting browser DevTools (Network tab, Console, DOM inspector), checking server-side error logs, and utilizing Git bisect to locate regression commits. I roll out targeted fixes with regression tests rapidly.",
      },
      {
        id: "softup-q12-why-softup-culture",
        shortLabel: "Why SoftUp & Culture Alignment",
        question: "Why do you want to join SoftUp as a Full Stack Web Developer, and how does your passion align with delivering innovative, delightful digital experiences?",
        charLimit: 2000,
        tips: "Matches SoftUp's closing prompt: 'If you're passionate about delivering innovative, delightful, and enriching products and experiences, we'd love to hear from you.'",
        suggestedAnswer:
          "SoftUp stands out as an engineering environment where craftsmanship, creativity, and multidisciplinary versatility are truly valued:\n\n- Passion for Holistic Product Engineering: I have never viewed myself merely as a 'coder' who accepts tickets; I view myself as a product builder. SoftUp's description of this role as 'a mix of collaboration, strategy, full stack development, and UX with design' is the exact multidisciplinary role where I do my best work.\n- Delivering Delightful Digital Experiences: Building web software is about more than just making buttons work—it is about crafting digital experiences that feel instantaneous, intuitive, and enriching for users. Whether it's crafting a smooth React/GraphQL micro-interaction, building an in-house custom WordPress theme that loads in under a second, or engineering an internal automated application that saves colleagues hundreds of hours, I take immense pride in the craft of web development.\n- Autonomous Ownership in the Nepal Office: I thrive in remote and hybrid models where engineers are entrusted with end-to-end ownership, regular stakeholder exposure, and the freedom to solve interesting technical problems. Joining SoftUp's Nepal engineering team offers the ideal platform to make an immediate, visible impact across client products and internal systems.",
      },
      {
        id: "softup-q13-code-quality-testing",
        shortLabel: "Code Quality, Unit Testing & Git Workflows",
        question: "How do you enforce high code quality standards, automated testing, and disciplined Git version control workflows across team repositories?",
        charLimit: 2500,
        tips: "Addresses software craftsmanship, regression prevention, automated CI/CD checks, and collaborative code reviews.",
        suggestedAnswer:
          "Code quality is the foundation of long-term maintainability, defect prevention, and engineering velocity:\n\n- Automated Linting & Code Formatting:\n  • Tooling Setup: I configure project-wide ESLint and Prettier rule sets (or PHP CodeSniffer / PHP-CS-Fixer for PHP backends) integrated with Husky pre-commit Git hooks and lint-staged. This guarantees that malformed syntax, unused variables, and styling inconsistencies are caught and auto-fixed locally before code ever enters source control.\n  • Strict Typing: Enforce TypeScript in strict mode across React and Node.js applications, avoiding any types and utilizing discriminated unions and generics to eliminate runtime type errors.\n- Automated Testing & Quality Assurance:\n  • Unit & Integration Testing: Write focused unit tests using Jest, Vitest, and React Testing Library for frontend components and hooks, validating user interactions, state transitions, and asynchronous operations. For backend APIs, write integration tests using Supertest and PHPUnit covering status codes, validation edge cases, and database transactions with automated rollback fixtures.\n  • End-to-End (E2E) Testing: Implement Playwright or Cypress tests for critical business paths—such as user authentication, checkout flows, and complex form submissions—ensuring end-to-end functionality remains intact across deployments.\n- Disciplined Git Workflows & Collaborative Pull Requests:\n  • Branching Strategy: Follow structured feature-branch workflows (GitFlow / trunk-based with short-lived branches). Keep pull requests small and focused on a single responsibility (<300 lines) to enable high-quality peer reviews.\n  • Descriptive Pull Requests: Author comprehensive PR descriptions documenting the problem, solution, testing evidence (including screenshots or video clips), and Jira ticket links.\n  • Constructive Code Reviews: Review peer code with an empathetic, objective mindset—validating architecture, edge-case coverage, accessibility, and security while automating trivial styling debates via linters.",
      },
      {
        id: "softup-q14-performance-core-web-vitals",
        shortLabel: "Performance & Core Web Vitals Optimization",
        question: "How do you optimize client-facing web applications to achieve sub-second load times, high Lighthouse scores, and optimal Core Web Vitals (LCP, FID/INP, CLS)?",
        charLimit: 2500,
        tips: "Addresses SoftUp's focus on delightful, high-performance digital products and SEO optimization.",
        suggestedAnswer:
          "Delivering delightful user experiences requires optimizing both initial load performance (network and parse times) and runtime responsiveness:\n\n- Core Web Vitals Mastery:\n  • Largest Contentful Paint (LCP < 2.5s): Preload critical hero images using <link rel=\"preload\" as=\"image\">, implement responsive srcset and modern next-gen image formats (WebP and AVIF), utilize server-side caching or edge CDN delivery (Cloudflare, AWS CloudFront), and eliminate render-blocking CSS/JavaScript above the fold.\n  • Interaction to Next Paint (INP < 200ms) & First Input Delay: Offload heavy JavaScript computations off the main thread using Web Workers, debounce/throttle rapid event handlers (scroll, resize, search input), break long tasks into asynchronous chunks using requestIdleCallback or React 18 useTransition, and minimize total blocking time (TBT).\n  • Cumulative Layout Shift (CLS < 0.1): Always specify explicit width and height attributes or aspect-ratio on images, videos, and embedded widgets; reserve space for dynamic content, banners, and third-party ads to prevent jarring layout jumps during page load.\n- Frontend Asset Pipeline Optimization:\n  • Code Splitting & Tree Shaking: Configure dynamic imports (React.lazy / ES modules) to load non-essential components on demand, split vendor bundles, and eliminate dead code through tree-shaking.\n  • Font Loading Strategies: Use modern font-display: swap, preload primary font files (WOFF2), and self-host fonts to eliminate external DNS lookups and avoid Flash of Invisible Text (FOIT).\n- Backend & Database Response Tuning:\n  • Time to First Byte (TTFB < 200ms): Implement server-side response caching, Three-tier Architecture object caching for expensive database queries, optimize MySQL query execution plans using proper indexing, and enable HTTP/2 or HTTP/3 multiplexing with Brotli compression on Nginx.",
      },
      {
        id: "softup-q15-remote-setup-availability",
        shortLabel: "Remote Setup, Availability & Notice Period",
        question: "What is your current availability, notice period, and home-office technical setup for remote engineering with SoftUp's Nepal and international teams?",
        charLimit: 2000,
        tips: "Directly addresses operational logistics, immediate availability, and professional work-from-home infrastructure in Kathmandu, Nepal.",
        suggestedAnswer:
          "I am fully equipped and prepared for immediate, reliable remote collaboration with SoftUp:\n\n- Availability & Notice Period:\n  • Status: Immediately available / within a flexible 15-day window. Having concluded my 3 Years 10 Months verified full-time tenure (~4 years total career tenure including internship) at PCS Capital with formal experience verification (Ref: HR:2083/84-04) and engineering handover documentation (Ref: PCS/HANDOVER/2026/001), I have no legal or contractual restrictions and can commence full-time onboarding immediately.\n- Professional Remote Home-Office Infrastructure (Kathmandu, Nepal):\n  • Workstation: High-performance multi-monitor development workstation with dedicated testing environments.\n  • High-Speed Fiber Internet: Redundant high-speed fiber-optic internet connection (primary high-speed ISP plus dedicated 4G/5G mobile hotspot backup) guaranteeing 99.9% uptime.\n  • Power Redundancy: Dedicated UPS (Uninterruptible Power Supply) and inverter battery backup system ensuring zero interruption during unexpected power fluctuations in Kathmandu.\n  • Ergonomics & Audio/Video: Professional noise-canceling headset, high-definition webcam, and quiet dedicated workspace for crisp, uninterrupted daily standups, sprint planning, and client meetings.\n- Time Zone Flexibility & Communication:\n  • Overlap: Readily available for core working hours aligned with SoftUp's Nepal Office, European clients, and international team members.\n  • Communication Discipline: Practiced in asynchronous communication best practices—providing clear daily status updates in Slack/Teams, documenting decisions in Confluence/Notion, and maintaining proactive transparency across all Jira tickets.",
      },
    ],
  },
  {
    id: "verisk",
    companyName: "Verisk",
    logoText: "VRK",
    badge: "Target Job ID: 4648 • Associate Software Engineer (Claims Solutions)",
    roleTitle: "Associate Software Engineer (.NET, Angular, SQL Server/PostgreSQL, AWS · Claims Solutions)",
    location: "Plot No 3 Ja 320 & 462, Kathmandu, 44700, NP (Hybrid • Full-time)",
    website: "https://www.verisk.com/company/careers/",
    overview:
      "Global data analytics, AI-powered risk modeling, and technology leader (50+ years legacy, Wall Street Journal Best-Managed, Forbes World's Best Employer) hiring for Associate Software Engineer (Job ID: 4648) in Kathmandu within the Claims Solutions division to design high-performance .NET libraries and APIs, develop responsive Angular SPAs, optimize SQL Server / PostgreSQL databases, automate NUnit testing, maintain CI/CD pipelines (Bamboo/Octopus), and leverage AWS cloud infrastructure.",
    keyThemes: [
      "Oracle Cloud Application Pitch (Job ID: 4648 Match · Claims Solutions)",
      "Comprehensive Cover Letter (Associate Software Engineer · Claims Solutions)",
      "High-Performance .NET Libraries & REST API Architecture (C# / .NET Core / ASP.NET MVC)",
      "Frontend Engineering with Angular Framework & Modern TypeScript",
      "Relational Database Proficiency (SQL Server & PostgreSQL Optimization)",
      "Automated Unit Testing with NUnit & Low Defect Rate Execution",
      "DevOps Practices: Bamboo, Octopus Deploy, CI/CD & Git Version Control",
      "AWS Cloud Architecture (EC2, Lambda, S3 & RDS in Production)",
      "Agile/Scrum Lifecycle, Jira Tracking & Peer Code Reviews",
      "Why Verisk Claims Solutions, Culture Values & Kathmandu Hybrid Office"
    ],
    questions: [
      {
        id: "verisk-q0-oracle-message",
        shortLabel: "Oracle Cloud Pitch (Job ID: 4648)",
        question: "Candidate Application Pitch for Verisk Oracle Cloud Portal & Recruiters (Job ID: 4648 · Claims Solutions)",
        charLimit: 1500,
        tips: "Designed to paste directly into the Verisk Oracle Cloud portal (fa-ewmy-saasfaprod1.fa.ocs.oraclecloud.com) or LinkedIn recruiter message for Associate Software Engineer (Job ID: 4648).",
        suggestedAnswer:
          "Dear Verisk Claims Solutions Hiring Team,\n\nI am applying for the Associate Software Engineer role (Job ID: 4648) at Verisk Nepal (Plot No 3 Ja 320 & 462, Kathmandu). With 3 Years 10 Months of verified full-time software engineering (~4 years total career tenure including internship) at PCS Capital (ISO 9001:2015 accredited), I bring hands-on full-stack mastery across C# .NET, Angular, SQL Server/PostgreSQL, automated NUnit testing, and AWS cloud services.\n\nKey qualifications I bring to Verisk:\n• 3+ Years in .NET & Angular (3 Yrs 10 Mos Full-Time Verified · ~4 Yrs Total Exposure): Extensive experience engineering high-throughput RESTful Web APIs in C# (.NET 8, ASP.NET Core & MVC) and developing responsive single-page applications using Angular, TypeScript, and RxJS.\n• High-Performance APIs & Clean Architecture: Designed modular C# software libraries following Clean Architecture, CQRS with MediatR, and repository patterns for transaction-heavy capital market systems.\n• Relational Database Proficiency: Advanced SQL Server and PostgreSQL skills, including schema normalization, complex stored procedures, index tuning, and ACID transaction management.\n• Low Defect Rates via NUnit: Strong commitment to code quality; authored automated unit and integration tests using NUnit and Moq, achieving >85% coverage and near-zero regression defect rates.\n• Agile, Git & CI/CD Pipelines: Active contributor in Agile/Scrum sprints using Jira; experienced with Git branching workflows and automated build/release pipelines using Atlassian Bamboo and Octopus Deploy.\n• AWS Architecture: Practical experience with AWS EC2 compute, S3 object storage, RDS database instances, and Lambda serverless triggers.\n• Immediate 0-Day Onboarding: Residing in Kathmandu Valley with full exit clearance and handover completed at PCS Capital (Experience Ref: HR:2083/84-04; Handover Ref: PCS/HANDOVER/2026/001).\n\nI look forward to discussing how my engineering capabilities can support Verisk's Claims Solutions platform.\n\nBest regards,\nShivam Singh | +977 9827611505 | getuser.shivam@gmail.com | linkedin.com/in/getuser-shivam"
      },
      {
        id: "verisk-q1-cover-letter",
        shortLabel: "Cover Letter (Associate Software Engineer)",
        question: "Comprehensive Cover Letter / Statement of Interest for Associate Software Engineer (Job ID: 4648) at Verisk Nepal",
        charLimit: 2500,
        tips: "Addresses Verisk's 50-year risk modeling legacy, Claims Solutions division, Kathmandu hybrid office, and maps your 3 Years 10 Months of verified full-time software engineering (~4 years total career tenure including internship) directly to Job ID: 4648.",
        suggestedAnswer:
          "The Technical Hiring Committee & Engineering Leadership\nVerisk (Claims Solutions Division)\nPlot No 3 Ja 320 & 462, Kathmandu, 44700, Nepal\n\nSubject: Application for Associate Software Engineer (Job ID: 4648 · .NET · Angular · REST APIs · SQL Server · AWS)\n\nDear Verisk Hiring Team,\n\nI am writing to express my enthusiastic application for the Associate Software Engineer position (Job ID: 4648) within the Claims Solutions division at Verisk Nepal. Having spent 3 Years 10 Months of verified full-time engineering (~4 years total career tenure including internship) engineering high-throughput, mission-critical financial systems at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I bring a proven track record of designing high-performance .NET libraries, building robust C# REST APIs, developing dynamic Angular interfaces, and optimizing relational databases.\n\nVerisk's 50-year legacy of empowering property and casualty insurers through data analytics and technology demands the highest standards of software craftsmanship, low defect rates, and operational reliability. My professional tenure directly maps to your requirements for Job ID: 4648:\n\n1. High-Performance .NET Technology & REST APIs: Over 3 Years 10 Months of verified full-time engineering (~4 years total career tenure including internship) at PCS Capital, I have engineered and maintained high-performance C# backend services using ASP.NET Core, .NET 8, and ASP.NET MVC. I design strongly typed RESTful APIs adhering to Clean Architecture and CQRS patterns with MediatR, ensuring loose coupling, maintainability, and sub-millisecond execution times for transaction-critical workloads.\n\n2. Modern Frontend Architecture with Angular & TypeScript: I build modular, responsive, and data-intensive user interfaces using Angular and modern TypeScript. My experience encompasses component lifecycle management, reactive programming with RxJS, service-based state management, and seamless integration with backend REST endpoints, ensuring exceptional user experiences across all devices.\n\n3. Relational Database Mastery (SQL Server & PostgreSQL): I treat database performance as a core software engineering discipline. I have extensive hands-on experience designing normalized relational schemas, authoring complex stored procedures, implementing index optimization strategies, analyzing query execution plans, and enforcing strict ACID transactional boundaries in MS SQL Server and PostgreSQL environments handling millions of records.\n\n4. Code Quality, NUnit Automated Testing & Low Defect Rates: I take full ownership of the software development lifecycle from design to deployment. I consistently author readable, self-documenting code backed by comprehensive automated unit test suites using NUnit and Moq. My disciplined approach to peer code reviews and automated testing has consistently produced low defect rates and zero-regression deployments in production.\n\n5. Agile, Jira, DevOps & Cloud (AWS, Bamboo, Octopus): Operating in fast-paced Agile/Scrum sprints, I use Jira for backlog refinement, sprint planning, and task estimation. I have hands-on experience managing Git branching strategies, configuring build plans in Atlassian Bamboo, deploying artifacts via Octopus Deploy CI/CD pipelines, and leveraging AWS cloud services including EC2, S3, RDS, and Lambda functions.\n\n6. Immediate Onboarding in Kathmandu (Plot No 3 Ja 320 & 462): I reside in the Kathmandu Valley and am fully prepared for Verisk's hybrid work arrangement at your Kathmandu office. Having completed all formal handover documentation at PCS Capital (Experience Ref: HR:2083/84-04; Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001), I have a 0-day notice period and am available for immediate onboarding.\n\nVerisk's culture of learning, caring, and results resonates deeply with my personal engineering philosophy. I welcome the opportunity to discuss how my full-stack .NET and Angular capabilities can drive the next generation of Verisk Claims Solutions software.\n\nSincerely,\nShivam Singh\nAssociate Software Engineer\nKathmandu, Nepal | +977 9827611505 | getuser.shivam@gmail.com | linkedin.com/in/getuser-shivam"
      },
      {
        id: "verisk-q2-dotnet-libraries-apis",
        shortLabel: "High-Performance .NET & REST APIs",
        question: "Describe your practical experience designing and developing high performance software libraries and REST APIs using .NET technologies (C#, ASP.NET MVC, .NET Core).",
        charLimit: 2500,
        tips: "Directly matches Verisk requirement: 'Design and develop high performance software libraries and APIs using .NET technology... Strong ability to build REST APIs in C# with .NET/.NET Core.'",
        suggestedAnswer:
          "Over 3 Years 10 Months of verified full-time production engineering (~4 years total career tenure including internship) at PCS Capital (ISO 9001:2015 accredited), I have specialized in architecting high-performance .NET libraries and RESTful services:\n\n1. High-Performance Software Libraries:\n• Developed shared core .NET class libraries for transaction calculation, precision decimal arithmetic (NAV and unit allocation), and financial ledger validation.\n• Adhered to memory-conscious C# patterns: utilizing ReadOnlySpan<T>, Memory<T>, ArrayPool<T> for high-frequency operations, and avoiding unnecessary heap allocations and GC pressure.\n• Packaged reusable domain components into internal NuGet packages with semantic versioning.\n\n2. Modern REST API Architecture:\n• Architected RESTful Web APIs using ASP.NET Core 8 and ASP.NET MVC, adhering to Clean Architecture principles with separation of concerns: Domain entities, Application use-cases (CQRS via MediatR), and Infrastructure adapters.\n• Enforced strict HTTP verb semantics, custom middleware pipelines, centralized RFC 7807 problem details error handling, and OpenAPI/Swagger documentation contracts.\n• Integrated typed HttpClient factories with Polly resilience policies (exponential backoff retries, circuit breakers) to ensure fault-tolerant communication with third-party payment gateways (ConnectIPS, Khalti, eSewa).\n\n3. Scalability & High-Throughput Processing:\n• Utilized asynchronous non-blocking I/O (async/await) across all database and external network calls, maximizing thread pool efficiency under heavy concurrent user loads."
      },
      {
        id: "verisk-q3-angular-typescript-frontend",
        shortLabel: "3+ Years Angular & Modern TypeScript",
        question: "Detail your hands-on experience with JavaScript frameworks—specifically Angular—and building responsive web applications.",
        charLimit: 2500,
        tips: "Directly matches Verisk requirement: '3+ years' full-time work experience in .NET technologies and JavaScript framework – Angular.'",
        suggestedAnswer:
          "I have extensive hands-on experience building modular, responsive, and data-heavy single-page applications with Angular and modern TypeScript:\n\n1. Angular Architecture & Component Design:\n• Architected scalable SPAs using Angular (v14–v17) structured around smart/container and dumb/presentational component patterns.\n• Built complex user interfaces with Reactive Forms (FormGroup, FormArray, custom async validators) for multi-step workflows, KYC registration, and transaction verification.\n• Implemented Angular Router with lazy loading modules, route guards (CanActivate, CanDeactivate), and custom resolvers to optimize initial bundle load times.\n\n2. Asynchronous State Management with RxJS:\n• Leveraged RxJS operators (switchMap, debounceTime, combineLatest, distinctUntilChanged, catchError) to manage asynchronous UI streams, real-time search filtering, and auto-saving form states.\n• Engineered centralized singleton services managing client-side application state and caching to prevent redundant HTTP requests.\n\n3. TypeScript & API Integration:\n• Enforced strict TypeScript typing across all models, DTOs, and API response contracts, guaranteeing compile-time type safety.\n• Created custom HTTP Interceptors for automatic JWT token injection, global error notification, and automatic retry of transient network errors."
      },
      {
        id: "verisk-q4-sql-relational-databases",
        shortLabel: "Relational Database Proficiency (SQL Server / PostgreSQL)",
        question: "Detail your proficiency in SQL and relational database concepts with SQL Server and PostgreSQL, including indexing and query optimization.",
        charLimit: 2500,
        tips: "Directly matches Verisk requirement: 'Proficient in SQL and relational database concepts with SQL Server / PostgreSQL.'",
        suggestedAnswer:
          "My database engineering background spans 3 Years 10 Months of verified full-time engineering (~4 years total career exposure including internship) managing high-concurrency relational data in both Microsoft SQL Server and PostgreSQL environments:\n\n1. Relational Schema Design & Normalization:\n• Designed highly normalized relational database schemas (3NF) for financial transaction ledgers, policy registries, and customer portfolios, ensuring complete data integrity without redundancy.\n• Maintained strict foreign key constraints, check constraints, default values, and sequence generators.\n\n2. Advanced SQL, Stored Procedures & Functions:\n• Authored complex stored procedures, User-Defined Functions (UDFs), and Common Table Expressions (CTEs) handling multi-table aggregations, financial reconciliations, and reporting.\n• Extensive experience using Dapper for high-speed micro-ORM query execution alongside Entity Framework Core for rich domain modeling.\n\n3. Performance Tuning & Indexing Strategies:\n• Proficient in analyzing SQL Server Graphical Execution Plans and PostgreSQL EXPLAIN ANALYZE to identify index scans, sort bottlenecks, and expensive table lookups.\n• Designed composite, clustered, and non-clustered covering indexes with included columns (INCLUDE) to optimize read-heavy analytical queries, cutting query latency by up to 45%.\n• Resolved database deadlocks and locking contention by applying READ COMMITTED SNAPSHOT ISOLATION (RCSI) and fine-tuning transaction isolation levels."
      },
      {
        id: "verisk-q5-nunit-unit-testing",
        shortLabel: "Automated Unit Testing (NUnit) & Low Defect Rates",
        question: "How do you implement automated unit testing (NUnit) and demonstrate hands-on coding leadership through productivity and low defect rates?",
        charLimit: 2500,
        tips: "Directly matches Verisk requirement: 'Proficient in implementing automated unit tests (NUnit). Demonstrates hands-on coding leadership through productivity and high quality of outputs as measured by low defect rates.'",
        suggestedAnswer:
          "I consider comprehensive automated testing essential for sustainable software velocity and near-zero defect rates:\n\n1. NUnit Test Suite Engineering:\n• Authored comprehensive unit and integration test suites using NUnit and Moq across all service layers, command handlers (MediatR), and domain validation engines.\n• Structured test cases following the Arrange-Act-Assert (AAA) pattern, utilizing TestCase and TestCaseSource attributes to test complex boundary conditions and edge cases systematically.\n• Mocked external dependencies (HTTP clients, database repositories, email providers) to ensure tests execute in milliseconds without external side effects.\n\n2. Quality Culture & Defect Reduction:\n• Maintained >85% code coverage across business-critical calculation engines, preventing regressions before code reaches staging.\n• Integrated automated NUnit test runners into Bamboo CI build plans, enforcing hard quality gates that fail builds on any test regression.\n• Actively led peer code reviews, verifying test coverage and edge case assertions, which directly contributed to PCS Capital's track record of low defect rates in production."
      },
      {
        id: "verisk-q6-oop-clean-architecture",
        shortLabel: "OOP & Scalable Application Architecture",
        question: "How do you apply object-oriented programming (OOP), architectural patterns, and fundamental design principles for building scalable applications?",
        charLimit: 2500,
        tips: "Directly matches Verisk requirement: 'Strong understanding of object-oriented programming... Familiar with various design and architectural patterns... fundamental design principles for building a scalable application.'",
        suggestedAnswer:
          "I build software systems grounded in time-tested object-oriented design and architectural patterns:\n\n1. Object-Oriented Principles (SOLID):\n• Single Responsibility: Decomposed complex workflows into focused domain services and command handlers.\n• Open/Closed: Leveraged strategy patterns and interfaces allowing new payment processors or calculation strategies to be plugged in without modifying existing code.\n• Liskov Substitution & Interface Segregation: Authored fine-grained, cohesive interfaces (e.g., IRepository<T>, IValidator<T>) rather than bloated fat interfaces.\n• Dependency Inversion: Utilized ASP.NET Core built-in Dependency Injection container to decouple high-level business logic from low-level infrastructure adapters.\n\n2. Architectural & Enterprise Patterns:\n• Clean Architecture / Hexagonal Architecture: Structured solutions into concentric layers (Domain -> Application -> Infrastructure -> Web API), ensuring the core domain is completely independent of frameworks, databases, or UI libraries.\n• CQRS (Command Query Responsibility Segregation): Separated read queries from mutating commands via MediatR, allowing queries to be optimized with lightweight Dapper projections while commands enforce rich domain invariants.\n• Repository & Unit of Work Patterns: Abstracted data access logic to facilitate automated mocking and transaction consistency across multiple entity updates."
      },
      {
        id: "verisk-q7-devops-bamboo-octopus",
        shortLabel: "DevOps: Bamboo, Octopus Deploy & Git",
        question: "Describe your familiarity with DevOps practices and tools like Bamboo, Octopus Deploy, CI/CD pipelines, and Git version control.",
        charLimit: 2500,
        tips: "Directly matches Verisk requirement: 'Proficient understanding of code versioning using GIT... Familiarity with DevOps practices and tools like Bamboo, Octopus, and CI/CD pipelines.'",
        suggestedAnswer:
          "I bridge the gap between development and operations through automated CI/CD pipelines and disciplined version control:\n\n1. Git Version Control Discipline:\n• Extensive experience with Git branching strategies (GitFlow / trunk-based development), conventional commit messages, feature branches, and pull request reviews.\n• Managed branch protection rules, squash-and-merge policies, and automated webhook triggers for build servers.\n\n2. Atlassian Bamboo CI Build Automation:\n• Configured Bamboo build plans, stages, and jobs for .NET and Angular projects.\n• Automated multi-step build sequences: source checkout, dependency restoration (NuGet & npm), MSBuild compilation, NUnit automated testing, and artifact packaging.\n\n3. Octopus Deploy Release Management:\n• Deep familiarity with Octopus Deploy release pipelines orchestrating deployments across Dev, QA, Staging, and Production environments.\n• Managed environment-scoped variables, automated IIS website deployments, Windows Service restarts, and database migration scripts with instant one-click rollback capabilities."
      },
      {
        id: "verisk-q8-aws-cloud-experience",
        shortLabel: "AWS Cloud Architecture (EC2, Lambda, S3, RDS)",
        question: "Describe your familiarity with AWS cloud architecture and hands-on experience with EC2, Lambda, S3, RDS, and other relevant services.",
        charLimit: 2500,
        tips: "Directly matches Verisk requirement: 'Familiarity with AWS architecture and hands on experience with EC2, Lambda, S3, RDS and other relevant services would be a plus.'",
        suggestedAnswer:
          "I have practical, production-grounded experience working with AWS cloud services to deploy, scale, and secure enterprise applications:\n\n1. Amazon EC2 & Auto Scaling:\n• Provisioned and configured EC2 Linux and Windows instances with Elastic Block Store (EBS) volumes, security groups, and IAM instance roles.\n• Configured Application Load Balancers (ALB) with path-based routing, SSL termination, and target group health probes.\n\n2. Amazon S3 (Simple Storage Service):\n• Designed secure S3 bucket architectures for storing financial documents, claim attachments, and exported reports.\n• Configured server-side encryption (SSE-S3), bucket policies enforcing least privilege, pre-signed upload/download URLs for secure client access, and lifecycle rules for archiving older files to S3 Glacier.\n\n3. Amazon RDS (Relational Database Service):\n• Managed PostgreSQL and SQL Server RDS database instances: automated snapshots, point-in-time recovery, multi-AZ failover configurations, and connection pooling.\n\n4. AWS Lambda Serverless:\n• Developed C# (.NET Core) and Python Lambda functions triggered by S3 bucket events and scheduled CloudWatch Events for asynchronous document processing and automated hygiene tasks."
      },
      {
        id: "verisk-q9-agile-jira-ownership",
        shortLabel: "Agile Sprints, Jira & End-to-End Ownership",
        question: "How do you work in an Agile/Scrum process with Jira, gather requirements, and take full ownership from design to deployment?",
        charLimit: 2500,
        tips: "Directly matches Verisk requirement: 'Be involved in all phases of the agile software development lifecycle... Work with product teams... Take full ownership of your work, from design to deployment.'",
        suggestedAnswer:
          "My engineering mindset is rooted in total feature ownership and collaborative Agile execution:\n\n1. End-to-End Ownership Culture:\n• I take full responsibility for assigned features: starting from clarifying ambiguous business requirements with product owners, architecting technical designs, writing testable code, through to deployment and production monitoring.\n• Proactively identify and eliminate technical debt and infrastructure bottlenecks before they impact end users.\n\n2. Agile/Scrum with Jira:\n• 3 Years 10 Months verified full-time engineering (~4 years total career tenure including internship) actively participating in 2-week Scrum sprints: daily standups, sprint planning, story point estimation (planning poker), backlog grooming, and sprint retrospectives.\n• Maintained detailed Jira tickets with clear acceptance criteria, test cases, and linked pull requests, ensuring transparency across technical and non-technical stakeholders.\n\n3. Collaboration & Communication:\n• Effective written and verbal communicator who regularly bridges technical architecture concepts with business and operational stakeholders."
      },
      {
        id: "verisk-q10-why-verisk-claims",
        shortLabel: "Why Verisk Claims Solutions & Culture Fit",
        question: "Why do you want to join Verisk's Claims Solutions division in Kathmandu, and how do your values align with our culture (Learning, Caring, Results)?",
        charLimit: 2000,
        tips: "Highlights Verisk's 50-year legacy in insurance risk modeling, Claims Solutions division, Kathmandu hybrid office, and alignment with core values.",
        suggestedAnswer:
          "Verisk's global standing as the premiere data analytics and risk modeling company represents the highest benchmark of engineering impact:\n\n1. Impact in Claims Solutions:\n• Claims processing is the defining touchpoint for insurance customers during critical life events. Engineering high-availability, low-defect .NET APIs and Angular portals that accelerate claim resolutions directly improves millions of lives.\n\n2. Alignment with Core Values:\n• Learning: I continuously expand my engineering depth (.NET 8, cloud architecture, test automation) and share insights through code reviews.\n• Caring: I take pride in building empathetic, accessible software and fostering a collaborative, supportive team dynamic.\n• Results: My track record at PCS Capital proves my ability to deliver scalable, zero-regression software on time.\n\n3. Kathmandu Hybrid Presence:\n• Located in Kathmandu Valley with a 0-day notice period, I am energized to join the engineering team at Plot No 3 Ja 320 & 462, collaborating with both local teammates and global squads."
      },
      {
        id: "verisk-q11-iis-windows-admin",
        shortLabel: "Windows Admin & In-Depth IIS Management",
        question: "Demonstrate your understanding of Windows Server administration and IIS concepts (Application Pools, worker processes, bindings, modules, logging, web.config, performance tuning, and troubleshooting).",
        charLimit: 2500,
        tips: "Cross-functional systems expertise demonstrating deep hosting environment understanding.",
        suggestedAnswer:
          "My 3 Years 10 Months of verified full-time engineering (~4 years total tenure including internship) administering enterprise Windows Server and IIS environments has given me a deep, low-level architectural understanding of the Windows web hosting stack:\n\n- IIS Architecture & Worker Process Lifecycle: I understand how HTTP.sys operates at kernel mode to inspect incoming packets, queue requests per Application Pool (queue length limits), and dispatch them to the Windows Process Activation Service (WAS). WAS launches and monitors the worker process (w3wp.exe) under isolated security identities (ApplicationPoolIdentity or gMSA) to prevent cross-site privilege escalation.\n- Application Pool Tuning: I configure recycling thresholds to prevent memory degradation without disrupting active user traffic. This includes scheduling private memory limits (e.g., 2GB-4GB recycling thresholds for legacy memory leaks), off-peak regular time recycling intervals, setting idle timeouts appropriately (or setting to 0 for warm persistent services), and enabling IIS Application Initialization for instant warm-up upon recycling.\n- Web.config & Module Architecture: I have deep expertise in web.config hierarchical inheritance and XML transformations (web.Release.config). I configure native and managed modules, static/dynamic compression (Gzip/Brotli) to reduce payload size, and implement complex URL Rewrite rules for SSL redirection, canonical hostnames, reverse proxying, and Single Page Application (SPA) client-side routing fallbacks.\n- Security & Bindings: I manage SSL/TLS certificate bindings with Server Name Indication (SNI), configure HTTP Strict Transport Security (HSTS), Content Security Policy (CSP), X-Content-Type-Options, and disable insecure protocols (TLS 1.0/1.1) via Windows Registry and PowerShell.\n- Advanced Troubleshooting & Diagnostics: When debugging HTTP errors:\n  • HTTP 500.19: Malformed XML syntax or duplicate sections in web.config / applicationHost.config, verified via line-specific error codes.\n  • HTTP 502.5 / Out-of-Process Failures: Missing .NET Core Hosting Bundle or permission issues on the executable directory.\n  • HTTP 503 Service Unavailable: Application Pool stopped due to Rapid-Fail Protection (5 crashes within 5 minutes) or HTTP.sys request queue exhaustion.\n  • Diagnostic Tooling: I utilize Failed Request Tracing (FREB) for pipeline inspection, analyze W3C extended logs using LogParser/PowerShell, and generate memory dumps using ProcDump and DebugDiag to analyze unhandled exceptions and native memory leaks in w3wp.exe."
      },
      {
        id: "verisk-q3-linux-administration",
        shortLabel: "Linux Administration & Server Diagnostics",
        question: "Describe your Linux systems administration experience, system troubleshooting methodologies, and command-line diagnostics in production environments.",
        charLimit: 2500,
        tips: "Directly matches Verisk's requirement: '4+ years of proven experience with Linux Administration... Moderately experienced in: Bash, Python.'",
        suggestedAnswer:
          "I have extensive hands-on experience administering production Linux environments (Ubuntu, Debian, CentOS/RHEL) supporting backend services, microservices, and CI/CD agents:\n\n- Systemd & Process Management: I author and maintain custom systemd service unit files, configuring restart policies (Restart=on-failure, RestartSec=5s), environment file bindings, resource controls via cgroups (MemoryLimit, CPUQuota), and diagnosing startup anomalies using journalctl -u <service> -xe --no-pager.\n- Systematic Performance Bottleneck Triage:\n  • CPU Bottlenecks: Analyzing load averages vs CPU core counts using top, htop, and mpstat to identify CPU-bound processes or high I/O wait (wa).\n  • Memory & Swapping: Inspecting free -m, vmstat 1, and tracking out-of-memory kernel events (/var/log/messages or dmesg | grep -i oom-killer).\n  • Storage & I/O: Checking filesystem saturation via df -h, inode exhaustion (df -i), and identifying I/O disk bottlenecks using iostat -xz 1 and iotop.\n- Network & Socket Layer Troubleshooting: Diagnosing connection states, port bindings, and packet drops using ss -tulpn, netstat, lsof -i :<port>, curl -Iv (checking TLS handshakes, response headers, and latency), traceroute/mtr for routing hops, and tcpdump -nnvv -i any port <port> for packet-level capture.\n- System Security & Hardening: Enforcing SSH key-based authentication, disabling root login, managing sudoers privileges, configuring UFW/iptables firewall rules, managing PAM resource limits in /etc/security/limits.conf (nofile, nproc), and tuning kernel parameters via /etc/sysctl.conf (e.g., net.core.somaxconn, fs.file-max, net.ipv4.tcp_fin_timeout).\n- Shell Automation (Bash): Developed automated Bash utility scripts for log rotation, database backup dumps, automated patch validation, and disk space threshold monitors with automated alerts.",
      },
      {
        id: "verisk-q4-aws-cloudformation",
        shortLabel: "AWS Architecture & CloudFormation",
        question: "Describe your experience with Amazon Web Services (AWS)—specifically EC2, S3, CloudFormation, IAM, VPC, and CloudWatch—for automated resource provisioning.",
        charLimit: 2500,
        tips: "Directly matches Verisk's requirement: '3+ years of experience with Amazon Web Services (AWS) – EC2, S3, Cloud Formation. Preferably certified in AWS skills.'",
        suggestedAnswer:
          "Over 3+ years of architecting and administering AWS cloud infrastructure, I adhere to the AWS Well-Architected Framework, prioritizing automation, security, and high availability:\n\n- Infrastructure as Code (CloudFormation): I author and maintain modular CloudFormation templates (YAML/JSON) to provision reproducible infrastructure stacks. I utilize Parameters, Mappings, Conditionals, and Outputs for environment isolation (Dev, QA, Staging, Prod), structure nested stacks for reusable networking and compute tiers, and run drift detection to prevent configuration divergence.\n- Compute & Elasticity (EC2): Configured Launch Templates and Auto Scaling Groups (ASGs) using target-tracking policies (CPU utilization, ALB request count per target). Managed EBS volume provisioning (gp3 with dedicated IOPS and throughput tuning), automated snapshot lifecycle policies (AWS DLM), and configured EC2 user-data scripts for automated bootstrapping of dependencies, agents, and application binaries.\n- Object Storage & Data Governance (S3): Architected secure S3 storage topologies with SSE-S3 / AWS KMS server-side encryption, enforced S3 Block Public Access, authored granular bucket policies, enabled object versioning for disaster recovery, and established S3 Lifecycle Rules (transitioning older logs and artifacts to S3 Glacier Flexible and Deep Archive to reduce storage costs by up to 70%).\n- Networking & Perimeter Isolation (VPC): Designed multi-Availability Zone (AZ) VPCs with segregated public and private subnets, Internet Gateways (IGW), high-availability NAT Gateways, custom Route Tables, and stateful Security Groups enforcing least-privilege ingress/egress CIDR blocks.\n- Identity & Access Governance (IAM): Enforced zero-trust principles using IAM roles, instance profiles for EC2, and fine-grained policies with explicit Deny conditions. Prohibited hardcoded long-lived access keys across code repositories and CI/CD pipelines.\n- Observability & Alerting (CloudWatch): Configured Amazon CloudWatch Unified Agent on Linux and Windows hosts to stream OS-level metrics (memory usage, disk queue length, IIS requests/sec) and application logs. Built CloudWatch Alarms with SNS topic integrations for automated alerts on abnormal error spikes or resource exhaustion.",
      },
      {
        id: "verisk-q5-cicd-bamboo-octopus",
        shortLabel: "CI/CD: Bamboo, Octopus, MSBuild & Maven",
        question: "How do you design, administer, and maintain Continuous Integration and Continuous Deployment pipelines using Bamboo, Octopus Deploy, MSBuild, NUnit, and Git?",
        charLimit: 2500,
        tips: "Directly matches Verisk's responsibility: 'Administer and build development Continuous Integration pipelines of moderate complexity. Setup build plans, assist developers with failures and manage software configurations... Atlassian Bamboo, Octopus Deploy, MSBuild, NUnit, GIT, Maven.'",
        suggestedAnswer:
          "I have comprehensive experience designing and administering enterprise CI/CD pipelines bridging source control, compilation, automated testing, artifact management, and multi-environment deployment:\n\n- Atlassian Bamboo Build Plans: Configured and optimized Bamboo project build plans, stages, and jobs. Established automated triggers based on Git branch commits and pull requests, implemented automatic branch plan creation for feature branches, and configured artifact sharing between build stages to ensure deterministic binaries.\n- Compilation & Build Tools (MSBuild & Maven):\n  • MSBuild: Configured MSBuild arguments for .NET and ASP.NET solutions, setting configuration flags (/p:Configuration=Release /p:Platform=\"Any CPU\"), controlling output directories, applying XML transformation configs (web.Release.config), and packaging Web Deploy packages.\n  • Maven: Maintained POM files (pom.xml), configured dependency plugins, managed multi-module builds, and executed lifecycle goals (mvn clean package -DskipTests=false) for Java services.\n- Automated Testing & Quality Gates (NUnit): Integrated NUnit test runner tasks directly into Bamboo build stages. Enforced automated parsing of NUnit XML result files, publishing test summary reports, and configuring quality gates that immediately fail the build plan and notify the commit author if any unit or integration test regresses.\n- Octopus Deploy Release Orchestration: Deep familiarity with Octopus Deploy architecture (Octopus Server, Tentacles, Deployment Targets, Channels, and Environments: Dev -> QA -> Staging -> Prod):\n  • Variable Sets & Scoping: Designed structured Variable Sets with environment and role scoping, managing sensitive variables (passwords, connection strings) securely.\n  • Step Templates: Authored deployment steps utilizing community and custom step templates: automated IIS Web Site and App Pool deployment, Windows Service installation/restart, automated database schema updates, and AWS resource updates.\n  • Release Governance: Enforced approval gates before production releases, automated release notes generation from Git commit messages, and established instant one-click rollback procedures to prior successful release versions.",
      },
      {
        id: "verisk-q6-docker-containerization",
        shortLabel: "Docker Containerization & Standardization",
        question: "How do you leverage Docker containerization to standardize application environments, accelerate build times, and ensure seamless deployments?",
        charLimit: 2000,
        tips: "Directly matches Verisk's requirement: 'Docker... Ensure end-to-end deployments succeed and AWS resources come up in an automated fashion.'",
        suggestedAnswer:
          "I utilize Docker containerization to eliminate environmental drift between developer workstations, CI build agents, and production infrastructure:\n\n- Optimized Multi-Stage Dockerfiles: I construct lean, secure Docker images using multi-stage builds. In the build stage, heavy SDK images (e.g., .NET SDK or Maven/JDK) compile source code and execute tests; in the final runtime stage, only the compiled binaries are copied into stripped-down runtime images (e.g., mcr.microsoft.com/dotnet/aspnet:8.0 or Alpine Linux). This reduces final image sizes from 1GB+ down to under 150MB, significantly reducing vulnerability surface area and cutting container pull times.\n- Container Security & Non-Root Execution: Enforced container security best practices: running services under unprivileged non-root users (USER appuser), using explicit image tags rather than :latest, scanning base images for CVEs using Trivy, and ensuring sensitive credentials are never baked into image layers.\n- CI/CD Pipeline Integration: Built automated Docker build, tag (using Git commit SHA and semantic tags), and push steps within CI pipelines to AWS Elastic Container Registry (ECR) or private registries.\n- Local Environmental Parity: Maintained Docker Compose topologies defining the application container alongside backing services (PostgreSQL, SQL Server, Three-tier Architecture, RabbitMQ) with persistent named volumes and health check dependencies (depends_on: condition: service_healthy), allowing developers to spin up a complete, identical test environment in seconds.",
      },
      {
        id: "verisk-q7-scripting-automation-chef",
        shortLabel: "Scripting: PowerShell, Chef, Python & Bash",
        question: "Detail your experience with scripting and configuration management tools—specifically PowerShell, Chef, Python, and Bash—to automate infrastructure and application workflows.",
        charLimit: 2500,
        tips: "Directly matches Verisk's requirement: 'Moderately experienced in: Bash, Chef, Powershell, Python... focused on automation.'",
        suggestedAnswer:
          "Automation is at the core of my engineering philosophy. I leverage the optimal scripting or configuration language tailored to the target operating system and operational task:\n\n- PowerShell (Windows & IIS Automation): Authored extensive PowerShell scripts for Windows Server administration. Utilized the WebAdministration and IISAdministration modules for automated website provisioning, Application Pool creation, SSL binding automation, and reading/modifying web.config settings. Leveraged PowerShell remoting (Enter-PSSession, Invoke-Command) for fleet-wide software updates and Active Directory management.\n- Chef (Configuration Management & Idempotency): Developed and maintained Chef cookbooks, recipes, attributes, and data bags to enforce desired state configurations across Windows and Linux nodes. Enforced idempotency across resources (package, service, template, directory), managed cookbook dependencies via Berkshelf, and utilized Test Kitchen with Vagrant/Docker for local cookbook testing before deploying to Chef Server.\n- Python Tooling & Automation Suites (Muffins Manager & Auto-Prompt GUI):\n  • Muffins Manager: Developed an internal Python/Tkinter desktop DevOps tool at PCS Capital with zero external runtime dependencies. Hot-swaps multi-environment .config files (dev/staging/prod), orchestrates MSBuild compile and IIS virtual directory releases, runs 25+ database administration routines, and executes instant sub-30s rollbacks restoring previous IIS virtual directories and SQL backups upon health check failures.\n  • Auto-Prompt GUI (GitHub: getuser-shivam/auto_prompt_gui): Built an open-source Python workflow automation engine chaining sequential prompts across AI editors (Windsurf, Antigravity, VS Code, Cursor) with a non-blocking floating HUD (StepOverlay), Windows UI Automation (UIA), Playwright browser control, and automated Git repository/PR management.\n  • Cloud & AWS Boto3 Automation: Built Python automation scripts leveraging the AWS Boto3 SDK for automated cloud hygiene: scheduled AMI and EBS snapshot creation and cleanup, auditing unattached Elastic IPs and orphan volumes, parsing CloudWatch log streams, and querying REST APIs to validate post-deployment endpoint health.\n- Bash (Linux System Automation): Created robust Bash scripts incorporating strict error handling (set -euo pipefail), trap commands for clean file descriptor and temp file cleanup, parsing command-line flags with getopts, and scheduling cron jobs for automated database dumps, system log rotation, and server health checks.",
      },
      {
        id: "verisk-q8-production-outages-rca",
        shortLabel: "Production Outage Triage & RCA",
        question: "Walk through your methodology for debugging production outages, conducting Root Cause Analysis (RCA), and implementing permanent corrective actions.",
        charLimit: 2500,
        tips: "Directly matches Verisk's responsibility: 'Debug Production Outages and take actions resulting from root cause analysis. Monitor Production Environment and take action to keep systems stable and running.'",
        suggestedAnswer:
          "My incident response framework follows a disciplined 4-stage lifecycle: Detection & Alerting, Triage & Containment, Root Cause Analysis (RCA), and Long-Term Remediation:\n\n1. Incident Triage & Rapid Containment:\nWhen production alerts trigger (e.g., elevated HTTP 5xx error rates, response time spikes, or host unresponsiveness), the immediate priority is restoring service availability over root cause discovery. I follow standardized runbooks: verifying server health, inspecting load balancer target group health checks, checking IIS worker process status or systemd service states, and executing temporary containment actions (e.g., failing over to standby nodes, increasing horizontal instances, or recycling stalled pools if safe).\n\n2. Real-World Production Debugging Example:\nAt PCS Capital, during a high-volume mutual fund dividend distribution, our core API began returning intermittent HTTP 503 Service Unavailable errors. Rapid inspection revealed that the IIS Application Pool was terminating due to Rapid-Fail Protection (crashing more than 5 times in 5 minutes).\n• Investigation: I inspected Windows Event Viewer (Application Log Event ID 1000 and System Log Event ID 5002), retrieved IIS W3C logs, and analyzed Failed Request Tracing (FREB) logs. Correlating timestamps showed that an asynchronous reporting endpoint was exhausting the thread pool and generating unhandled OutOfMemoryExceptions inside w3wp.exe.\n• Immediate Fix: Increased the Application Pool's private memory limit to allow transient headroom and scaled horizontal instances behind the load balancer to distribute the load.\n\n3. Root Cause Analysis (RCA) & 5 Whys Framework:\nFollowing service restoration, I led a blameless post-mortem using the '5 Whys' framework:\n• Why did the App Pool crash? w3wp.exe encountered an OutOfMemoryException.\n• Why was memory exhausted? A large query loaded over 300,000 unpaginated historical ledger records directly into in-memory objects.\n• Why was it unpaginated? The reporting endpoint lacked mandatory server-side pagination and streaming projection.\n• Why did tests not catch this? Staging test datasets lacked production-scale volume.\n\n4. Permanent Corrective Actions:\n• Refactored the data retrieval to use IAsyncEnumerable and SQL streaming, reducing memory footprint by 92%.\n• Implemented hard pagination limits (max 500 records per page).\n• Configured CloudWatch custom metrics tracking w3wp.exe Private Bytes with proactive warning thresholds at 70% capacity.\n• Added production-scale synthetic load tests in staging before major releases.",
      },
      {
        id: "verisk-q9-off-hours-migrations",
        shortLabel: "Off-Hours Migrations & On-Call Reliability",
        question: "Describe your approach to executing off-hours production migrations and managing on-call duties for mission-critical, high-availability applications.",
        charLimit: 2500,
        tips: "Directly matches Verisk's responsibility: 'Implement Production Migrations (off-hours) and provide off-hour support when needed to troubleshoot problems with mission-critical applications.'",
        suggestedAnswer:
          "Executing production migrations with zero unexpected downtime requires meticulous preparation, strict change governance, and automated execution:\n\n- Comprehensive Migration Runbooks: Prior to any off-hours migration window, I author a detailed, peer-reviewed change management runbook outlining:\n  • Exact sequence of operations with estimated completion timestamps.\n  • Pre-migration baseline telemetry checks (active connections, error rates, database locks).\n  • Designated team roles (Deployment Lead, Database Operator, QA Validator, Communications Lead).\n  • Explicit Go / No-Go decision criteria and hard cut-off timestamps.\n  • Step-by-step rollback procedures for each phase (database, application binaries, DNS/routing).\n- Zero-Downtime Deployment Strategies: Whenever feasible, I employ Blue-Green or Rolling deployment models:\n  • Deploy updated application binaries to an inactive 'Green' target group.\n  • Execute automated health checks, smoke tests, and synthetic API transactions against Green.\n  • Gradually shift load balancer traffic (ALB weighted routing) from Blue to Green.\n  • Keep Blue active for a 30-minute monitoring window to enable instant single-click traffic reversal if anomalies emerge.\n- Backward-Compatible Database Schema Migrations: Follow the 'Expand and Contract' pattern for database changes (adding non-breaking columns and tables first, deploying supporting application code, and only dropping legacy columns in subsequent maintenance windows), preventing application crashes during deployment transitions.\n- Disciplined Off-Hours & On-Call Execution: During maintenance windows and on-call rotations, I maintain continuous voice/chat war rooms with application leads, monitor real-time dashboards (CloudWatch, APM, IIS logs), conduct post-deployment smoke tests, and remain on active monitoring watch for 2 hours post-release before signing off.",
      },
      {
        id: "verisk-q10-web-concepts-apis",
        shortLabel: "Web Concepts, APIs, Headers & XML Configs",
        question: "How do you apply your knowledge of web concepts—such as REST APIs, Single Page Applications (SPAs), HTTP methods, headers, status codes, and XML configurations—when resolving environmental issues?",
        charLimit: 2500,
        tips: "Directly matches Verisk's requirement: 'XML, Web concepts such as REST APIs and SPA, HTTP Get and Post. Skilled with Development tools and methodologies, such as XML config files, Rest API calls, HTTP Headers and Response Codes.'",
        suggestedAnswer:
          "Having engineered both backend APIs and infrastructure across my career, I understand web protocols from both the application code and network transport perspectives:\n\n- HTTP Methods & Status Code Semantics:\n  • GET vs POST vs PUT/PATCH vs DELETE: Ensuring safe and idempotent operations are respected, appropriate request body sizes (maxAllowedContentLength in IIS requestFiltering), and content-type negotiation.\n  • Status Code Triage: Distinguishing client configuration errors from server infrastructure faults:\n    - 400 Bad Request: Malformed JSON/XML payload or missing required query parameters.\n    - 401 Unauthorized vs 403 Forbidden: Missing/expired authentication token vs valid token lacking RBAC permissions.\n    - 404 Not Found: Route mismatch or missing SPA rewrite rule.\n    - 500 Internal Server Error: Unhandled application code exception or web.config syntax failure.\n    - 502 Bad Gateway / 504 Gateway Timeout: Reverse proxy upstream server failure or timeout in backend microservice.\n    - 503 Service Unavailable: Application pool down, maintenance mode, or HTTP.sys queue saturation.\n- HTTP Headers Diagnostics: Deep familiarity inspecting and setting critical headers:\n  • CORS (Cross-Origin Resource Sharing): Diagnosing pre-flight OPTIONS failures, configuring Access-Control-Allow-Origin, Access-Control-Allow-Methods, and Access-Control-Allow-Headers on reverse proxies.\n  • Security Headers: Enforcing Strict-Transport-Security (HSTS), X-Frame-Options (DENY/SAMEORIGIN), X-Content-Type-Options (nosniff), and Content-Security-Policy (CSP).\n  • Caching & Compression: Tuning Cache-Control (public, max-age, must-revalidate), ETag validation, and Content-Encoding (gzip/br).\n- Single Page Applications (SPAs) & Client-Side Routing: SPAs (React, Angular) handle routing internally in the browser. When a user directly navigates to a sub-route (e.g., /dashboard/analytics) and refreshes, IIS or Nginx returns a 404 because no physical directory exists. I resolve this by configuring URL Rewrite rules that intercept non-file/non-directory requests and rewrite them to index.html with a 200 status code.\n- XML Configuration Files: Extensive experience configuring and troubleshooting web.config and app.config files: managing XML namespaces, system.web and system.webServer sections, connectionStrings, appSettings, and executing XML transforms during CI/CD builds.",
      },
      {
        id: "verisk-q11-developer-enablement-agile",
        shortLabel: "Developer Enablement & Agile DevOps Culture",
        question: "How do you collaborate with Agile development teams, manage developer tooling (Git repositories, CI/CD pipelines, monitoring), and cultivate a true DevOps culture?",
        charLimit: 2500,
        tips: "Directly matches Verisk's responsibility: 'Support developers with dev tools setup to enable application development, such as Git repositories or Monitoring tool configuration. Coordinate and collaborate extensively with Agile Development Teams to ensure teams adhere to CICD guidelines in following DevOps processes.'",
        suggestedAnswer:
          "DevOps is not just a toolchain; it is a collaborative culture of shared ownership, continuous feedback, and developer enablement:\n\n- Agile Collaboration & Sprint Integration: I actively participate in Agile ceremonies—sprint planning, daily standups, backlog refinement, and retrospectives. During backlog grooming, I collaborate with product owners and engineers to identify non-functional requirements (scalability, deployment dependencies, observability, disaster recovery) early, ensuring infrastructure needs are estimated and prioritized alongside feature tickets.\n- Developer Tooling & Git Governance: I provision and configure standardized Git repositories, branch protection rules (requiring linear history, pull request approvals, and passing CI checks before merging to main/release branches), and configure pre-commit hooks (Husky, linting, secret scanners like GitLeaks) to catch misconfigurations before code reaches remote servers.\n- Fast Feedback Loops & Build Assistance: When developers encounter CI build or deployment failures in Bamboo or Octopus Deploy, I assist them by demystifying build logs, isolating environmental vs application bugs, and maintaining clear internal documentation on pipeline standards. I continuously optimize build caching and parallel test execution to keep CI feedback loops under 10 minutes.\n- Self-Service Observability: Rather than hoarding monitoring tools, I configure tailored CloudWatch / APM dashboards and log streams for engineering squads. I train developers on how to query distributed traces, set up custom alerts for their own microservices, and inspect exception stacks in production, empowering teams to take full ownership of their software throughout its lifecycle.",
      },
      {
        id: "verisk-q12-why-verisk-culture",
        shortLabel: "Why Verisk & Culture Alignment",
        question: "Why do you want to join Verisk as a DevOps Engineer III, and how do your values align with our culture and mission?",
        charLimit: 2000,
        tips: "Highlights Verisk's 50-year legacy in insurance risk modeling, global analytics impact, Great Place to Work accolades, Wall Street Journal Best-Managed recognition, and excitement for the Kathmandu hybrid role.",
        suggestedAnswer:
          "Verisk represents the gold standard in enterprise data analytics, risk modeling, and mission-critical technology solutions:\n\n- 50+ Years of Risk Analytics Leadership: For over five decades, Verisk has been the indispensable data and analytics backbone for the global property and casualty insurance industry. The opportunity to build and automate the infrastructure powering predictive risk models, catastrophe simulations, and real-time underwriting decisions across millions of policies is an engineer's dream.\n- High-Reliability Engineering at Global Scale: Coming from PCS Capital's ISO 9001:2015 accredited financial systems, I thrive in environments where data integrity, high availability, and operational rigor are paramount. Verisk's mission demands zero-downtime reliability, sophisticated cloud automation, and robust security—challenges I am eager to tackle every day.\n- Exceptional Workplace & Ethical Values: Verisk's repeated recognition by Fortune, Forbes (World's Best Employer), the Wall Street Journal (Best-Managed Companies), and 8 consecutive years as a Great Place to Work speaks volumes about its commitment to its core values: Learning, Caring, and Results. Working within an organization that fosters continuous intellectual curiosity and genuine human support aligns perfectly with how I work.\n- Local Impact in Kathmandu: I am genuinely excited to join the high-caliber engineering team at Plot No 3 Ja 320 & 462 in Kathmandu in a hybrid capacity, collaborating with global teams while demonstrating world-class DevOps engineering right from Nepal.",
      },
      {
        id: "verisk-q13-continuous-learning-cert",
        shortLabel: "Passion for Automation & AWS Certification",
        question: "How do you maintain a passion for technology, stay updated with emerging DevOps practices, and pursue cloud certifications?",
        charLimit: 1500,
        tips: "Directly matches Verisk's qualification: 'Must have passion for technology and focused on automation. Preferably certified in AWS skills.'",
        suggestedAnswer:
          "My passion for technology is driven by an obsession with automating repetitive toil and building self-healing infrastructure:\n\n- Continuous Learning & Cloud Journey: I stay current with emerging cloud and DevOps methodologies by actively reading AWS architecture blogs, studying AWS Solutions Architect and SysOps Administrator certification curricula, and experimenting with new tools (Terraform, Kubernetes, GitHub Actions, OpenTelemetry) in dedicated sandbox environments.\n- Automation-First Mindset: I operate by the principle: 'If you have to do it manually more than twice, automate it.' Whether it's writing a Python script to sweep orphaned AWS resources, creating a PowerShell module to automate IIS certificate rotation, or authoring a Bamboo pipeline template, I constantly seek out operational friction points and engineer clean automated solutions.\n- Long-Term Commitment: I view this DevOps Engineer III opportunity at Verisk not just as a job, but as an opportunity to deepen my mastery of global-scale cloud infrastructure while pursuing formal AWS certifications to bring maximum technical value to the team.",
      },
      {
        id: "verisk-q14-muffins-autoprompt-engineering",
        shortLabel: "DevOps Tooling: Muffins & Auto-Prompt GUI",
        question: "Describe your experience building developer productivity tooling, release orchestrators, and open-source automation repositories (specifically Muffins Manager and Auto-Prompt GUI).",
        charLimit: 2500,
        tips: "Demonstrates passion for tooling, full-cycle automation, and low defect rates, directly citing Muffins Manager and Auto-Prompt GUI repositories.",
        suggestedAnswer:
          "My engineering philosophy emphasizes eliminating manual friction through purpose-built developer tools and automated orchestrators:\n\n1. Muffins Manager (Enterprise Python / Tkinter DevOps Suite):\n• Background & Purpose: At PCS Capital, managing deployments across 4 major banks for OPENEND and MUFFINS CAPMAN financial platforms previously involved error-prone manual web.config editing and IIS restarts.\n• Architectural Design: Built 'Muffins Manager', a zero-dependency Python 3.6+ desktop application using Tkinter GUI, subprocess, and configparser.\n• Core Capabilities: Provides single-click environment switching (hot-swapping connection strings and appsettings between Dev, Staging, and Production), automated MSBuild compilation, IIS virtual directory release, and application pool recycling.\n• Automated Rollback: Features an automated rollback engine that creates pre-flight SQL backups and IIS snapshots, enabling instant one-click restoration in under 30 seconds if post-deployment health probes fail.\n• Business Impact: Reduced release cycles from 45 minutes to 2 minutes, with 100+ production releases completed under ISO 9001:2015 protocol with zero deployment downtime.\n\n2. Auto-Prompt GUI (Open-Source AI Workflow & Coding Automation Engine):\n• GitHub Repository: https://github.com/getuser-shivam/auto_prompt_gui\n• Background & Purpose: Designed to automate hands-free development workflows by sequentially chaining multi-step prompts and dispatching them directly into AI coding editors (Windsurf, Antigravity, Cursor, VS Code).\n• Core Architecture: Written in Python 3.8+ with Tkinter, featuring a WorkflowEngine with step dependency graphs, state persistence, and automatic retries. Integrates an EditorBridge communicating via Windows UI Automation (UIA) and PowerShell scripts (detect_prompt.ps1).\n• Floating Draggable HUD (StepOverlay): Engineered a non-blocking, always-on-top Tkinter HUD displaying real-time step status, visual icons, and stop callbacks without interrupting main thread execution.\n• Browser & GitHub Management: Integrates Playwright for automated browser testing and session management, along with automated GitHub PR creation, issue tracking, and code complexity scoring.\n• Resilient Fallback: Implemented intelligent fallback between GLM-4, OpenAI, and simulation mode to ensure uninterrupted workflow execution.\n\nThese systems demonstrate my ability to look beyond immediate feature tickets, identify systematic operational bottlenecks, and engineer robust, production-grade tools that elevate the entire engineering team's velocity and software quality.",
      },
    ],
  },
  {
    id: "niural",
    companyName: "Niural AI",
    logoText: "Niural",
    badge: "Screenshot Match • Software Engineer II - Frontend",
    roleTitle: "Software Engineer II - Frontend (React & TypeScript)",
    location: "Lalitpur, Nepal (On-site / Full-time)",
    website: "https://www.niural.com",
    overview:
      "AI-native global payroll, compliance, HR, and intelligent finance platform backed by Marathon, M13, and Inspired Capital, operating across 150+ countries. Hiring for high-performance React/TypeScript architecture, design system evolution, complex financial user flows, and rendering efficiency.",
    keyThemes: [
      "Ashby Form 'Message' (Quick Pitch for jobs.ashbyhq.com)",
      "React 18/19, TypeScript & Scalable Component Architecture",
      "Design Systems (Tailwind CSS, Radix UI, Storybook & a11y)",
      "Rendering Lifecycle, Virtualization, Code Splitting & Performance",
      "Complex Financial Workflows, State Management & API Contract Shaping",
      "Frontend Testing Strategy (Jest, RTL, Cypress & CI/CD)",
      "Product Mindset, Technical Debt & Mentorship",
      "Why Niural AI & Long-Term Growth (US Master's / L1 Track)",
    ],
    questions: [
      {
        id: "niural-q0-ashby-message",
        shortLabel: "Ashby Form 'Message' (Quick Pitch)",
        question: "Application 'Message' text area on jobs.ashbyhq.com/niural (IMG_2260 Match)",
        charLimit: 1400,
        tips: "Designed specifically to paste directly into the 'Message' box on the Ashby application form (shown in IMG_2260.png). Concise, high-impact, directly maps 3 Years 10 Months of verified full-time React/TS experience (~4 years total career exposure including internship) to Niural's Lalitpur team.",
        suggestedAnswer:
          "Hi Niural Team,\n\nI'm applying for the Software Engineer II - Frontend role in Lalitpur. Over 3 Years 10 Months of verified full-time engineering (~4 years total career tenure including internship) at PCS Capital (ISO 9001:2015 accredited), I have specialized in building high-reliability, data-dense web applications with React, TypeScript, and modern design systems (Tailwind CSS, Radix UI).\n\nHere is why I believe I am an immediate, high-impact fit for Niural:\n• Frontend Architecture & Craft: Daily production experience architecting reusable component libraries, managing complex multi-step financial flows, and optimizing React rendering lifecycles (profiling, memoization, TanStack Virtual, and route-based code splitting).\n• Domain Reliability & Trust: Financial and compliance workflows demand zero-error tolerances. I treat accessibility (WCAG AA), deterministic state management, and strict TypeScript typing as core requirements.\n• Full-Stack Collaboration: With a strong background in backend API contract design, I collaborate seamlessly with backend and product teams to eliminate N+1 data waterfalls and ship intuitive user experiences quickly.\n• Lalitpur Local & Ready: Based locally in Kathmandu/Lalitpur, I am excited to work full-time on-site alongside Niural's world-class team to build the AI-native standard for global payroll across 150+ countries.\n\nI'd welcome the chance to discuss how my frontend experience can add immediate velocity to your product roadmap.\n\nBest regards,\nShivam Singh | +977 9827611505 | getuser.shivam@gmail.com | linkedin.com/in/getuser-shivam",
      },
      {
        id: "niural-q1-cover-letter",
        shortLabel: "Tailored Cover Letter / Comprehensive Note",
        question: "Full Cover Letter / Statement of Interest for Niural AI (Software Engineer II - Frontend)",
        charLimit: 2500,
        tips: "Copy and paste into Niural's application form or referral message. Highlights 3 Years 10 Months of verified full-time production React/TypeScript experience (~4 years total career tenure including internship), financial UI rigor, design systems, and product ownership.",
        suggestedAnswer:
          "Dear Niural AI Hiring Team,\n\nI am writing to express my enthusiastic interest in the Software Engineer II - Frontend position at Niural AI in Lalitpur. Having built and scaled production web applications for 3 Years 10 Months of verified full-time engineering (~4 years total career tenure including internship) at PCS Capital (ISO 9001:2015 accredited), where financial accuracy, auditability, and user trust are paramount, I am excited by Niural's mission to redefine global payroll, compliance, and intelligent finance through an AI-native platform.\n\nMy frontend expertise centers on React, TypeScript, and modern design ecosystems including Tailwind CSS and Radix UI. Throughout my career, I have designed and maintained modular component systems, established strict TypeScript typing patterns, and built responsive, highly accessible workflows. Because financial and payroll platforms require seamless performance even with large tabular datasets and complex multi-step forms, I place heavy emphasis on the React rendering lifecycle—leveraging memoization boundaries, virtualization, and intelligent code splitting to ensure instant interactions and sub-second load times.\n\nBeyond pure client-side engineering, my full-stack background allows me to collaborate with backend teams to shape ergonomic, contract-driven REST APIs that prevent data waterfalls and optimize client runtime performance. I take genuine pride in owning features end-to-end, mentoring junior peers, and balancing fast product iteration with long-term code maintainability and test coverage.\n\nI would be thrilled to bring my frontend craftsmanship, ownership mindset, and passion for polished user experiences to Niural AI. Thank you for your time and consideration.\n\nSincerely,\nShivam Singh\nKathmandu/Lalitpur, Nepal | +977 9827611505 | getuser.shivam@gmail.com | linkedin.com/in/getuser-shivam",
      },
      {
        id: "niural-q2-react-typescript",
        shortLabel: "React, TypeScript & Architecture",
        question: "Describe your experience with React, TypeScript, and architecting scalable component systems.",
        charLimit: 2000,
        tips: "Focus on component composition, strong typing with generics, design systems (Tailwind/Radix UI), and maintainability.",
        suggestedAnswer:
          "I have 3 Years 10 Months of verified full-time daily experience (~4 years total exposure including internship) building enterprise-grade client applications with React and TypeScript. My approach to frontend architecture prioritizes composition over inheritance and strict, predictive typing:\n\n- Component Architecture: I architect UI libraries following atomic design and compound component patterns (similar to Radix UI / headless primitives). By separating headless behavior and accessibility from presentation styled with Tailwind CSS, components remain highly reusable, composable, and brand-consistent across diverse product surfaces.\n- Strict TypeScript: I enforce strict compiler checks (noImplicitAny, strictNullChecks), use discriminating unions for complex UI states (loading, empty, error, success), and leverage generics for data-table, form, and modal primitives. This catches edge cases at compile-time rather than in production.\n- Design Systems: I contribute reusable UI tokens, accessible dialogs, popovers, dropdowns, and input masks, ensuring compliance with WCAG AA accessibility standards including keyboard navigation and ARIA attributes.",
      },
      {
        id: "niural-q7-design-systems",
        shortLabel: "Design Systems (Tailwind, Radix & Storybook)",
        question: "How do you contribute to design systems and build reusable component libraries (Tailwind CSS, Radix UI, Storybook)?",
        charLimit: 2000,
        tips: "Directly matches Niural's responsibility: 'Contribute to the evolution of the design system and shared component libraries. Experience with Tailwind CSS, Radix UI, Storybook.'",
        suggestedAnswer:
          "At PCS Capital and across modern web applications, I treat the design system as a core product that unifies developer velocity and user experience:\n\n- Headless Primitives with Radix UI: I leverage headless primitives (such as Radix UI / Zag.js) for complex interactive patterns—like accessible dialogs, popovers, dropdowns, and date pickers. This guarantees built-in WAI-ARIA compliance, focus trapping, and keyboard navigation without locking us into rigid visual styles.\n- Composable Styling with Tailwind CSS: I build atomic, tokenized design systems using Tailwind CSS and utility helper libraries like clsx and tailwind-merge (the cn() utility pattern). This ensures that variant styles (e.g., button sizes, intent colors, interactive hover/active states) remain strictly typed via CVA (Class Variance Authority) while avoiding CSS specificity conflicts.\n- Storybook & Interactive Documentation: I use Storybook as the single source of truth for component states—isolating components in edge states (empty, loading, disabled, error, extreme content lengths) before merging into product branches. This fosters seamless collaboration between engineering, product, and design.\n- Consistency & Guardrails: I establish ESLint rules and TypeScript types that prevent rogue inline styles or non-tokenized colors, ensuring that all product surfaces adhere to Niural's polished, high-contrast visual standards.",
      },
      {
        id: "niural-q3-rendering-performance",
        shortLabel: "Performance & Rendering Lifecycle",
        question: "How do you optimize rendering performance, bundle size, and runtime efficiency in production React applications?",
        charLimit: 2000,
        tips: "Highlight profiling with React DevTools, memoization strategies, virtualization for data tables, route-based code splitting, and bundle analysis.",
        suggestedAnswer:
          "In data-dense applications like payroll and financial operations, rendering performance directly impacts user trust and productivity:\n\n1. Preventing Unnecessary Re-renders: I analyze component renders using the React Profiler to eliminate wasteful re-renders. I isolate volatile local states (such as active input fields or hover states) into leaf components, utilize useMemo and useCallback strategically on expensive calculations and callbacks passed to memoized children, and avoid passing inline object or array literals.\n2. Code Splitting & Lazy Loading: I implement route-level and modal-level dynamic imports with React.lazy and Suspense. This breaks the initial bundle into lightweight chunks, deferring heavy calculation modules, charts, and export utilities until demanded.\n3. Large Dataset Virtualization: When rendering high-volume financial transactions, employee payroll sheets, or audit logs, I implement windowing/virtualization (such as TanStack Virtual) to render only visible rows in the viewport, maintaining a smooth 60fps frame rate regardless of list size.\n4. Asset & Bundle Optimization: I use Vite/Webpack bundle analyzers to eliminate duplicate dependencies, tree-shake dead code, and optimize icon packages (using direct Lucide imports) to keep gzip sizes minimal.",
      },
      {
        id: "niural-q4-state-financial-workflows",
        shortLabel: "State Management & Complex Flows",
        question: "How do you approach state management in complex, multi-step workflows like payroll, onboarding, or compliance?",
        charLimit: 2000,
        tips: "Discuss server state vs client state, optimistic UI updates, form validation (React Hook Form / Zod), and multi-step wizard state.",
        suggestedAnswer:
          "For complex multi-step financial workflows—such as multi-currency payroll runs, global contractor onboarding, and tax compliance forms—I structure state into three distinct layers:\n\n1. Server State vs. Client State: I keep server state synchronized using caching libraries (like React Query / TanStack Query) to manage background refetching, deduplication, and stale-while-revalidate cycles, keeping the global state minimal.\n2. Form State & Schema Validation: I handle complex forms using uncontrolled inputs with React Hook Form paired with Zod schemas. This ensures instant typing responsiveness without re-rendering the whole form tree, while enforcing rigorous validation on currency amounts, tax IDs, and international banking formats.\n3. Multi-Step Workflow Continuity: For multi-step wizard flows, I use lightweight context or persistent URL search params, allowing users to refresh, bookmark, or navigate back and forth without losing draft state.\n4. Optimistic Updates & Error Boundaries: For critical transactions, I implement optimistic UI states with graceful rollback and wrap risky surfaces in React Error Boundaries to prevent full-screen crashes.",
      },
      {
        id: "niural-q8-frontend-testing",
        shortLabel: "Testing Strategy (Jest, RTL & Cypress)",
        question: "What is your approach to frontend testing, test coverage, and preventing regressions in critical financial workflows?",
        charLimit: 2000,
        tips: "Directly matches Niural's requirement: 'Implement and maintain comprehensive frontend test coverage. Experience with Jest, Cypress, or equivalent testing tools.'",
        suggestedAnswer:
          "In global payroll, compliance, and financial software, untested code directly threatens business continuity and user trust. My testing philosophy follows the 'Testing Trophy' approach, prioritizing high-confidence integration tests over brittle implementation details:\n\n- Unit Testing Pure Logic (Jest/Vitest): For deterministic financial calculations—such as payroll tax withholdings, currency conversions, date boundary calculations, and schema validations—I write exhaustive unit tests covering boundary conditions, leap years, nullish values, and regional edge cases.\n- Integration Testing User Workflows (React Testing Library): Rather than testing internal component state, I test user behavior using @testing-library/react. I simulate user actions (entering inputs, submitting forms, triggering validation errors) by querying accessible roles (getByRole, getByLabelText). This ensures tests remain resilient to refactoring while verifying real-world usability.\n- End-to-End Testing (Cypress / Playwright): For mission-critical happy paths—such as completing an onboarding wizard, finalizing a payroll batch, or generating compliance filings—I maintain automated E2E test suites in Cypress that run against staging environments to catch cross-service regressions before release.\n- CI/CD Quality Gates: I configure pre-commit hooks (Husky) and GitHub Actions pipelines that enforce minimum coverage thresholds, zero lint warnings, and passing tests before any pull request can be merged.",
      },
      {
        id: "niural-q9-build-tooling-cicd",
        shortLabel: "Build Tooling & CI/CD Ownership",
        question: "Describe your experience owning frontend build configurations, bundlers (Vite/Webpack), and CI/CD processes.",
        charLimit: 2000,
        tips: "Directly matches Niural's responsibility: 'Own frontend build configuration and CI/CD processes where applicable.' Covers Vite, Webpack, chunking, caching, and CI workflows.",
        suggestedAnswer:
          "I have hands-on experience configuring and maintaining modern frontend build pipelines to maximize both local developer experience and production performance:\n\n- Bundler Architecture (Vite & Webpack): I transitioned development workflows from slow legacy Webpack setups to Vite (powered by esbuild and Rollup), reducing cold start times from minutes to milliseconds. I configure custom Rollup chunking strategies (e.g., splitting vendor chunks like React, charting libraries, and icons into separate long-lived cacheable bundles).\n- Environment Variable & Secret Security: I enforce strict separation of build-time environment variables (VITE_*) from sensitive server credentials, ensuring that API keys, auth secrets, and private webhook endpoints never leak into client-side bundles.\n- CI/CD Pipelines (GitHub Actions / GitLab CI): I write automated CI workflows that run linting, TypeScript type-checking (tsc --noEmit), test runners, and production builds in parallel. If any check fails, the build halts immediately.\n- Production Optimization & Artifact Delivery: I configure static asset compression (gzip/Brotli), content hashing for immutable caching (Cache-Control: max-age=31536000, immutable), and automated preview deployments for every pull request, allowing product managers and designers to review live UI changes before merging.",
      },
      {
        id: "niural-q10-accessibility-responsive",
        shortLabel: "Accessibility (a11y) & Responsive UI",
        question: "How do you ensure accessibility standards (WCAG AA) and responsive design across desktop and mobile devices?",
        charLimit: 2000,
        tips: "Directly matches Niural's requirement: 'Solid knowledge of accessibility standards and responsive design.' Covers semantic HTML, keyboard focus, ARIA, and mobile responsiveness.",
        suggestedAnswer:
          "Accessibility and responsiveness are foundational to enterprise software that operates across diverse teams and regions globally:\n\n- Semantic HTML First: I avoid generic 'div-soup' by utilizing native HTML5 landmarks (<main>, <nav>, <aside>, <section>), native buttons (<button>), and proper form associations (<label htmlFor=...>). Native elements provide out-of-the-box keyboard and screen reader support without brittle custom hacks.\n- Keyboard Navigation & Focus Management: In complex modal dialogs, flyout drawers, and multi-step forms, I ensure that focus is trapped correctly when open and gracefully restored to the trigger element upon closing. I test all major user paths purely via keyboard navigation (Tab, Shift+Tab, Escape, Enter, arrow keys).\n- WCAG AA Contrast & Sizing: I verify that text-to-background contrast meets WCAG AA standards (at least 4:1 for normal text, 3:1 for large text). Touch targets are sized to at least 44x44px for mobile views with generous spacing to avoid accidental taps in financial workflows.\n- Responsive Fluidity: I design mobile-first with Tailwind's breakpoint system, ensuring complex data tables degrade gracefully into responsive cards or horizontally scrollable containers with fixed headers on smaller viewports.",
      },
      {
        id: "niural-q5-api-collaboration",
        shortLabel: "Backend Partnership & API Contracts",
        question: "How do you partner with backend engineers to influence API design and ensure optimal user experience?",
        charLimit: 2000,
        tips: "Discuss REST contract negotiation, eliminating N+1 API waterfalls, error payload standardization, and full-stack empathy.",
        suggestedAnswer:
          "Because I have extensive backend experience in .NET and SQL, I bridge the gap between frontend UX requirements and backend data architecture seamlessly:\n\n- Contract-First Design: I actively participate in API contract reviews before backend implementation begins. I advocate for payloads tailored to UI consumption patterns, ensuring the frontend receives aggregated, normalized data rather than requiring multiple waterfall round-trips.\n- Pagination & Filtering Standards: I help establish consistent cursor-based pagination, sorting, and debounce-friendly filtering parameters across endpoints, which makes infinite-scroll and paginated data tables effortless on the frontend.\n- Consistent Error Handling: I champion standardized error schemas (like RFC 7807 Problem Details) that provide actionable field-level validation errors, allowing the frontend to highlight specific invalid inputs immediately.\n- Mocking & Rapid Prototyping: Using OpenAPI specs or MSW (Mock Service Worker), I mock backend endpoints early, enabling the frontend to build and test end-to-end user flows in parallel with backend development.",
      },
      {
        id: "niural-q11-product-mindset-debt",
        shortLabel: "Product Mindset & Technical Debt",
        question: "How do you collaborate with Product and Design, identify UX friction, and proactively manage technical debt?",
        charLimit: 2000,
        tips: "Directly matches Niural's responsibilities: 'Collaborate closely with product and design to shape user flows. Proactively identify UX, performance, and technical debt issues.'",
        suggestedAnswer:
          "I consider myself a product engineer rather than just a code implementer—actively caring about the end-user's day-to-day workflow:\n\n- Upstream Collaboration in Figma: During design handoffs and grooming sessions, I actively review Figma files with product managers and designers to identify unhandled edge cases—such as loading states, empty lists, slow networks, localization text expansion, and extreme number formats—before any code is written.\n- Proactive UX Improvements: In complex financial and payroll operations, tiny friction points (like confusing date pickers, unclear validation errors, or unresponsive buttons) cause user frustration and customer support tickets. I proactively identify and fix these micro-interactions, adding optimistic feedback and clear error states.\n- Pragmatic Technical Debt Management: Technical debt is a normal part of fast shipping, but unmanaged debt slows delivery velocity. I follow the 'Boy Scout Rule' (leave the code cleaner than you found it) and categorize debt into actionable tickets with clear ROI—for example, replacing ad-hoc modals with a unified dialog primitive to reduce bug surface area and bundle size.\n- Balancing Speed with Sustainability: I work with product managers to allocate a consistent 15-20% engineering bandwidth during sprint cycles for architecture health, automated testing, and dependency updates, ensuring our development velocity stays high quarter after quarter.",
      },
      {
        id: "niural-q6-leadership-mentorship",
        shortLabel: "Mentorship & Delivery Speed",
        question: "Describe how you mentor junior engineers and balance product delivery speed with long-term maintainability.",
        charLimit: 2000,
        tips: "Talk about pair programming, code review culture, technical debt management, and delivering high-value MVP iterations.",
        suggestedAnswer:
          "I believe high-performing engineering teams balance rapid execution with sustainable technical health:\n\n- Mentorship & Knowledge Sharing: I actively mentor junior engineers through pair programming sessions, constructive code reviews that explain the 'why' behind design decisions, and writing internal guides on TypeScript patterns and testing best practices.\n- Delivery Speed vs. Maintainability: When launching new features, I apply the 'Pragmatic MVP' approach—shipping clean, well-tested core functionality quickly while avoiding over-engineering abstractions prematurely. If technical compromises are made to meet business milestones, I document them as technical debt tickets with explicit refactoring scopes.\n- Automated Safety Nets: I advocate for automated linting (ESLint, Prettier), strict TypeScript checks, and pre-commit hooks, allowing the team to move fast with confidence that regressions will be caught early.",
      },
      {
        id: "niural-q12-why-niural-growth",
        shortLabel: "Why Niural & US Track / Perks",
        question: "Why are you interested in Niural AI, and how do you view the growth opportunities (US Master's track, L1 sponsorship)?",
        charLimit: 2000,
        tips: "Directly matches 'What We Offer' in Niural's posting (IMG_2258 & IMG_2259): Marathon/M13 backing, global scale across 150+ countries, fast-track US Master's, L1 visa sponsorship.",
        suggestedAnswer:
          "Niural represents the rare intersection of deep infrastructure, rapid international scale, and cutting-edge AI-native innovation:\n\n- Redefining Global Payroll with AI: Having built financial and audit-critical applications at PCS Capital, I understand how fragmented, slow, and error-prone traditional payroll and international compliance are. Niural's ambition to unify payroll, compliance, HR, and intelligent finance across 150+ countries is one of the most compelling challenges in global SaaS today.\n- World-Class Standards & Backing: Being backed by top-tier venture firms like Marathon, M13, and Inspired Capital signals the high bar for engineering and product excellence. Working on-site at the Lalitpur office offers the opportunity to collaborate closely with ambitious engineers solving high-impact problems daily.\n- Long-Term Career & Global Trajectory: Niural's unique investment in top performers—including the partnership with select US universities for fast-track Master's in CS admissions and L1 / Green Card sponsorship—demonstrates a genuine commitment to people's long-term growth. As an engineer committed to deepening my architectural skills and scaling production systems globally, I am excited to invest my full energy into Niural for the long haul.",
      },
    ],
  },
  {
    id: "infinite",
    companyName: "Infinite Computer Solutions",
    logoText: "ICS",
    badge: "Screenshot Match • Software Engineer I (51035BR)",
    roleTitle: "Software Engineer I (.NET & Full Stack)",
    location: "Nepal (On-site / Full-time)",
    website: "https://www.infinite.com",
    overview:
      "Global IT solutions provider hiring for .NET Framework, .NET Core, SQL query optimization, and modern frontend technologies (React/Angular) to build scalable, enterprise-grade web applications.",
    keyThemes: [
      ".NET Framework & ASP.NET Core Web API Development",
      "SQL Query Optimization, Indexing & Data Troubleshooting",
      "Full-Stack Engineering (React, TypeScript & Modern JavaScript)",
      "Clean Code, SOLID Principles & Design Patterns",
      "Code Reviews, Root Cause Analysis & Architectural Design Discussions",
    ],
    questions: [
      {
        id: "ics-q1-cover-letter",
        shortLabel: "Tailored Cover Letter / Note (Direct Field)",
        question: "Cover Letter / Summary for Infinite Computer Solutions (Req: 51035BR)",
        charLimit: 2500,
        tips: "Copy and paste this directly into the application portal (Brassring / LinkedIn Easy Apply) for Software Engineer I (51035BR).",
        suggestedAnswer:
          "Dear Infinite Computer Solutions Hiring Team,\n\nI am writing to express my enthusiastic interest in the Software Engineer I (.NET & Full Stack) role (Req: 51035BR) based in Nepal. With a Bachelor's degree in Computer Engineering and 3 Years 10 Months of verified full-time professional software engineering experience (~4 years total career tenure including internship) specializing in C#, .NET Framework, ASP.NET Core, and relational SQL databases, my background aligns directly with the core requirements of this role.\n\nThroughout my tenure at PCS Capital (ISO 9001:2015 accredited), I have been actively designing, building, and maintaining high-performance web applications and RESTful APIs using .NET Core and .NET Framework. I work across the full software lifecycle—from architectural design discussions and rigorous code reviews to database performance optimization. To maintain fast response times across high-volume systems, I regularly write and optimize complex SQL queries, analyze execution plans to eliminate table scans, and utilize Dapper alongside Entity Framework Core to accelerate read paths by over 40%.\n\nOn the frontend, I build responsive, component-driven user interfaces using modern JavaScript/TypeScript and React, ensuring seamless client-server interaction. I take pride in writing clean, well-structured, maintainable code following SOLID principles, adhering to strict coding standards, and methodically troubleshooting issues to identify root causes rather than quick patches.\n\nI am excited by the opportunity to contribute to Infinite Computer Solutions' engineering culture, collaborate with cross-functional teammates, and deliver enterprise-grade software. Thank you for your consideration, and I look forward to the opportunity to speak with your team.\n\nSincerely,\nShivam Singh\nKathmandu, Nepal | +977 9827611505 | getuser.shivam@gmail.com | linkedin.com/in/getuser-shivam",
      },
      {
        id: "ics-q2-dotnet-core",
        shortLabel: ".NET & C# Experience",
        question: "Describe your experience building web applications and RESTful APIs using the .NET framework, .NET Core, and C#.",
        charLimit: 2000,
        tips: "Highlight production experience with ASP.NET Core, dependency injection, middleware, API versioning, and async/await.",
        suggestedAnswer:
          "I have 3 Years 10 Months of verified full-time daily production experience (~4 years total career exposure including internship) developing enterprise web services and APIs using C#, ASP.NET Core (versions 6/7/8), and the legacy .NET 4.8 framework. At PCS Capital, I architected our core services using Clean Architecture principles, structuring projects into clear Domain, Application, Infrastructure, and API layers.\n\nKey areas of expertise include:\n- RESTful API Design: Implementing standard HTTP verbs, status codes, input validation using FluentValidation, centralized error-handling middleware, and OpenAPI/Swagger documentation.\n- Asynchronous Programming: Leveraging async/await patterns and cancellation tokens throughout all I/O-bound operations to maximize thread-pool throughput.\n- Dependency Injection & Configuration: Configuring scoped/transient/singleton services, options pattern, and structured Serilog logging with correlation IDs.\n- Design Patterns: Employing CQRS via MediatR, Repository and Specification patterns, and unit of work to keep business logic testable and decoupled from persistence concerns.",
      },
      {
        id: "ics-q3-sql-optimization",
        shortLabel: "SQL Optimization & Troubleshooting",
        question: "How do you approach writing and optimizing SQL queries to troubleshoot performance issues and manipulate large datasets?",
        charLimit: 2000,
        tips: "Discuss query execution plans, indexes (clustered vs non-clustered), Dapper vs EF Core, and transaction management.",
        suggestedAnswer:
          "When handling data-intensive platforms, SQL performance directly dictates user experience. My optimization workflow consists of:\n\n1. Execution Plan Analysis: When queries or reports exhibit latency, I examine SQL execution plans to identify costly table scans, index spools, or suboptimal nested loop joins. By adding targeted non-clustered composite indexes and covering indexes, I have reduced query execution times from multiple seconds to sub-100ms.\n2. ORM vs. Raw SQL (Dapper): While Entity Framework Core is ideal for domain entities and writes, I replace heavy, multi-join LINQ queries on read paths with parameterized SQL queries via Dapper, eliminating tracking overhead and memory pressure.\n3. Query Refactoring: Rewriting non-sargable WHERE clauses (such as functions wrapped around columns), converting correlated subqueries to efficient JOINs or CTEs, and using chunked batch processing with transactions for bulk operations to prevent database lock contention.\n4. Data Integrity: Enforcing foreign key constraints, proper isolation levels, and atomic ACID transactions to guarantee zero data anomalies.",
      },
      {
        id: "ics-q4-frontend-react",
        shortLabel: "Frontend & Full Stack (React, JS)",
        question: "What is your experience with frontend technologies such as HTML, CSS, JavaScript, and modern frameworks like React?",
        charLimit: 2000,
        tips: "Mention React, TypeScript, state management, REST API consumption, responsive design with Tailwind/CSS.",
        suggestedAnswer:
          "While my primary strength is in backend .NET systems, I operate comfortably as a full-stack engineer. I have hands-on experience building dynamic, responsive single-page applications using React, TypeScript, modern ES6+ JavaScript, HTML5, and Tailwind CSS.\n\nI regularly build frontend components that consume RESTful APIs, manage client-side state, handle asynchronous loading/error states, and ensure client-side form validation. Having strong backend and frontend fluency enables me to communicate seamlessly with specialized UI teams, quickly identify whether bugs originate on the client or server, and prototype full end-to-end features independently.",
      },
      {
        id: "ics-q5-code-quality",
        shortLabel: "Code Reviews & Troubleshooting",
        question: "How do you conduct code reviews and troubleshoot issues reported by QA or end-users to identify root causes?",
        charLimit: 2000,
        tips: "Explain code review philosophy (constructive, readable, maintainable), root-cause debugging, and unit testing.",
        suggestedAnswer:
          "I approach code quality and debugging with discipline and empathy:\n\n- Constructive Code Reviews: When reviewing pull requests, I look beyond syntax to verify architectural alignment, SOLID adherence, edge-case handling, potential race conditions, and test coverage. I phrase feedback constructively, explaining the 'why' behind suggestions to encourage shared team growth.\n- Root-Cause Debugging: When QA or end-users report a bug, I reproduce the issue locally with test cases rather than applying cosmetic band-aid patches. I trace execution flow through structured logs and debuggers, inspect database states, determine the root failure condition, implement the fix, and add regression tests to prevent recurrence.\n- Documentation: I document architectural decisions, schema changes, and API contracts in Markdown/Confluence, ensuring future maintainers can easily understand the rationale behind the code.",
      },
    ],
  },
  {
    id: "onepoint",
    companyName: "OnePoint",
    logoText: "OP",
    badge: "Screenshot Match • Banking Integration Platform",
    roleTitle: "Solutions Architect / Senior Backend Engineer (Core Platform)",
    location: "Kathmandu, Bāgmatī, Nepal (On-site / Remote / Hybrid)",
    website: "https://www.onepoint.com.np",
    overview:
      "Core Platform engineering team powering high-performance APIs and event-driven microservices for an enterprise banking integration platform, connecting financial institution partners and processing millions of transactions daily with mission-critical reliability.",
    keyThemes: [
      "Core Banking Integration & Payment Rails (ConnectIPS, Real-Time Settlement)",
      "High-Performance RESTful APIs & Event-Driven Microservices",
      "Processing Millions of Transactions Daily with Zero Data Loss",
      "High Availability, Fault Tolerance & Idempotency",
      "PostgreSQL / SQL & Three-tier Architecture Distributed Caching",
      "Cross-Functional Collaboration with Bank Partners & Product Teams",
    ],
    questions: [
      {
        id: "op-q1-cover-letter",
        shortLabel: "Cover Letter / Message (Direct Form Field)",
        question: "Cover Letter / Message*",
        charLimit: 2500,
        tips: "Copy and paste this directly into the 'Cover Letter / Message' field on the OnePoint application form shown in your screenshot.",
        suggestedAnswer:
          "Dear OnePoint Hiring Team,\n\nI am writing to express my enthusiastic interest in the Solutions Architect / Senior Backend Engineer role on your Core Platform team. Having spent 3 Years 10 Months of verified full-time engineering (~4 years total career tenure including internship) architecting and scaling mission-critical capital market platforms and banking integrations at PCS Capital (ISO 9001:2015 accredited), your mission of powering a high-performance banking integration platform processing millions of daily transactions aligns seamlessly with my engineering background.\n\nThroughout my tenure, I have specialized in building high-throughput, fault-tolerant financial backend systems. Notably, I architected our core multi-rail payment integration layer connecting ConnectIPS, Khalti, and eSewa for real-time trade settlement and automated investment pipelines (Unit Purchase, SIP, DRIP). In an environment where zero data loss and transactional atomicity were strict mandates, I led the evolution to an event-driven Clean Architecture with CQRS (MediatR), decoupled domain events, optimized Dapper/EF Core querying, and Three-tier Architecture caching. This resulted in a 45% reduction in API response latency, sub-second transaction reconciliation, and seamless scalability across millions of investor ledgers.\n\nTo ensure high availability and data integrity across partner banking systems, I instituted HMAC-SHA256 signature verification, unique idempotency token validation, and automated Hangfire reconciliation workers to eliminate double-debit anomalies. Additionally, I work closely with cross-functional stakeholders, product managers, and financial partners to translate complex regulatory and banking workflows into clean, maintainable microservice contracts with automated CI/CD and containerized deployments.\n\nI am eager to bring my deep FinTech backend domain expertise, distributed systems mindset, and commitment to architectural excellence to OnePoint's Core Platform. Thank you for your time and consideration, and I look forward to the opportunity to discuss how I can contribute to your team.\n\nSincerely,\nShivam Singh\nKathmandu, Nepal | +977 9827611505 | getuser.shivam@gmail.com | linkedin.com/in/getuser-shivam",
      },
      {
        id: "op-q2-banking-integration",
        shortLabel: "Banking Integration Experience",
        question: "How does your experience align with building and optimizing core banking integration layers for real-time transaction processing?",
        charLimit: 2000,
        tips: "Highlight ConnectIPS, Khalti, eSewa, payment gateway reconciliation, webhook security, and HMAC-SHA256 verification.",
        suggestedAnswer:
          "At PCS Capital, core banking and payment rail integration was my primary engineering ownership. I architected our production Payment-API service connecting our mutual fund and investment management platform to national banking channels including ConnectIPS, Khalti, and eSewa.\n\nKey accomplishments include:\n1. Real-Time Processing: Designed asynchronous payment processing pipelines utilizing webhook callbacks with HMAC-SHA256 signature verification and non-blocking I/O, achieving sub-second trade status resolution.\n2. Idempotency & Fault Tolerance: Implemented distributed idempotency token keys in Three-tier Architecture with atomic database transactions to guarantee that duplicate callbacks or transient network drops never result in duplicate financial postings.\n3. Automated Reconciliation: Built automated settlement reconciliation workers that ingest end-of-day bank statement clearing files to detect and auto-reconcile transient discrepancies.\n\nThis background allows me to immediately dive into OnePoint's banking integration layers and collaborate effectively with partner financial institutions.",
      },
      {
        id: "op-q3-event-driven-microservices",
        shortLabel: "Event-Driven & Microservices",
        question: "Describe your experience designing event-driven microservices, distributed systems, and ensuring fault tolerance for millions of transactions.",
        charLimit: 2000,
        tips: "Discuss CQRS, MediatR, event-driven architecture, decoupled domain events, circuit breakers, and 99.9% uptime.",
        suggestedAnswer:
          "To support high transaction volumes without monolithic bottlenecks, I transitioned our core transactional systems into an event-driven Clean Architecture with CQRS. Commands handle state mutations with strict validation and optimistic concurrency controls, while queries utilize optimized read projections.\n\nFor distributed resiliency, I decoupled critical business events (e.g., TransactionInitiated, PaymentSettled, UnitsAllotted, NotificationDispatched) through in-process and asynchronous event dispatchers. Long-running or externally dependent operations—such as bank confirmations and audit logging—are offloaded to distributed background queues with exponential backoff and dead-letter queue monitoring.\n\nThis decoupled architecture prevented cascading failures during peak market trading hours, maintained sub-second response times, and delivered 99.9% operational availability across millions of financial records.",
      },
      {
        id: "op-q4-database-three-tier",
        shortLabel: "Database & Cache Scaling",
        question: "How do you optimize relational databases and caching layers (PostgreSQL, SQL, Three-tier Architecture) for high-concurrency systems?",
        charLimit: 2000,
        tips: "Mention query optimization, execution plans, indexing strategies, Dapper read paths, and Three-tier Architecture multi-layer caching.",
        suggestedAnswer:
          "High-concurrency financial platforms require relentless database optimization at both the schema and query layers. At PCS Capital, I instituted a dual-layer data access strategy:\n\n1. Dual-ORM Pattern: While Entity Framework Core handles complex transactional domain entities and relational mappings, all high-frequency read and aggregation queries (such as live portfolio valuations, NAV calculators, and transaction histories) are executed through lightweight, parameter-mapped Dapper queries. This reduced ORM overhead and memory pressure by over 40%.\n2. Indexing & Partitioning: Analyzed query execution plans to identify missing indexes, eliminated table scans on high-cardinality ledger tables, and implemented date-based table partitioning on audit logs.\n3. Intelligent Three-tier Architecture Caching: Placed a distributed Three-tier Architecture caching layer in front of repetitive read paths with time-to-live (TTL) invalidation triggered by domain mutation events, ensuring fast response times while preserving cache freshness.",
      },
      {
        id: "op-q5-collaboration",
        shortLabel: "Architecture & Collaboration",
        question: "How do you collaborate with cross-functional teams (product managers, frontend engineers, bank partners) and drive engineering best practices?",
        charLimit: 2000,
        tips: "Mention OpenAPI/Swagger contracts, code reviews, mentoring, incident response, and CI/CD.",
        suggestedAnswer:
          "Solutions architecture is as much about clear communication and technical empathy as it is about system design. When building financial platforms, I actively collaborate across disciplines:\n\n- Partner Institutions: Review banking API specs, sandbox environments, and security compliance to define robust integration contracts.\n- Product & Frontend: Establish clear RESTful API contracts using OpenAPI/Swagger and mock schemas early in the sprint cycle, enabling frontend teams (React/TypeScript) to develop concurrently with backend implementation.\n- Engineering Standards: Champion clean code, SOLID principles, comprehensive unit/integration testing, and strict code review workflows with automated CI/CD pipelines.\n- Mentorship & Operations: Mentor junior developers on clean architectural patterns and participate in production incident monitoring to rapidly diagnose and resolve issues with detailed structured logging.",
      },
    ],
  },
  {
    id: "cloudfactory",
    companyName: "CloudFactory",
    logoText: "CF",
    badge: "Featured • Mobile Screenshot Match",
    roleTitle: "Senior Software Engineer",
    location: "Kathmandu, Bāgmatī, Nepal (Hybrid / Remote)",
    website: "https://www.cloudfactory.com",
    overview:
      "Mission-driven global AI & data platform company unlocking the potential of AI by combining advanced technology with a global network to make unusable data usable at scale. Values: Earning, Learning, and Serving.",
    keyThemes: [
      "Unlocking AI Potential & Data Curation",
      "High-Scale Distributed Systems & Microservices",
      "Mission-Critical Reliability & Observability",
      "Mission-Driven Culture (Earning, Learning, Serving)",
    ],
    questions: [
      {
        id: "cf-q1-accomplishment",
        shortLabel: "Most Significant Accomplishment",
        question: "What is your most significant and comparable accomplishment related to this role?*",
        charLimit: 2000,
        tips: "Highlight high-throughput transaction pipelines, distributed microservices, 45% latency reduction, and zero data loss in production FinTech.",
        suggestedAnswer:
          "At PCS Capital (ISO 9001:2015 accredited), my most significant and comparable accomplishment was architecting and scaling the core capital market transaction pipeline—encompassing automated Unit Purchase, Systematic Investment Plans (SIP), Dividend Reinvestment (DRIP), and multi-rail payment integrations (ConnectIPS, Khalti, eSewa).\n\nOperating in a mission-critical FinTech domain where transactional atomicity and zero data loss were non-negotiable, I led the evolution from a monolithic system to an event-driven Clean Architecture with CQRS (MediatR), decoupled domain events, Dapper/EF Core optimized query paths, and Three-tier Architecture caching. This yielded a 45% reduction in API response latency, sustained sub-second trade reconciliations, and scaled the platform to handle multi-million rupee daily investment volume across millions of records without a single accounting discrepancy.\n\nFurthermore, I established automated Hangfire background reconciliations with HMAC-SHA256 signature verification and idempotency token validation to guarantee fault-tolerant data consistency across external financial rails. This architectural ownership directly mirrors CloudFactory's focus on high-performance, distributed, and resilient backend systems operating at scale.",
      },
      {
        id: "cf-q2-why-cloudfactory",
        shortLabel: "Why CloudFactory?",
        question: "Why are you applying for a role at CloudFactory?*",
        charLimit: 1500,
        tips: "Align with CloudFactory's mission: transforming unusable data into usable AI data, global human-in-the-loop impact, and the core values of earning, learning, and serving.",
        suggestedAnswer:
          "I am applying to CloudFactory because I am deeply inspired by your mission of unlocking the potential of AI by transforming raw, unstructured data into high-value intelligence at a global scale. As an engineer with 3 Years 10 Months of verified full-time experience (~4 years total career tenure including internship) building mission-critical financial systems, I thrive when solving complex architectural challenges—such as high-scale distributed data pipelines, cloud-native scalability, and operational observability.\n\nWhat sets CloudFactory apart for me is the powerful intersection of cutting-edge technology and human-centric purpose. Your commitment to 'earning, learning, and serving' and connecting one million people to meaningful work resonates strongly with my personal values. I want to bring my backend rigor, microservices expertise, and passion for reliable distributed systems to an organization where engineering directly powers societal impact. Joining CloudFactory represents the ideal opportunity to build resilient cloud platforms alongside a collaborative, world-class global team right here from Kathmandu.",
      },
      {
        id: "cf-q3-right-to-work",
        shortLabel: "Right to Work in Job Location",
        question: "Right to Work in Job Location*",
        charLimit: 200,
        tips: "Select 'Yes'. Shivam is a Nepalese citizen located in Kathmandu with unrestricted full-time legal right to work.",
        suggestedAnswer: "Yes. I am a citizen of Nepal residing in Kathmandu with full, unrestricted legal right to work.",
      },
      {
        id: "cf-q4-cloudworker",
        shortLabel: "Currently a CloudWorker?",
        question: "Are you currently working as a CloudWorker?*",
        charLimit: 100,
        tips: "Select 'No'.",
        suggestedAnswer: "No.",
      },
      {
        id: "cf-q5-distributed-systems",
        shortLabel: "Distributed Systems & Go / Backend Rigor",
        question: "How does your technical background align with CloudFactory's stack (Go, Cloud-Native, Distributed Systems, Observability)?",
        charLimit: 1500,
        tips: "Bridge your C# / .NET 8, CQRS, and high-concurrency background with Go concurrency (goroutines/channels), Kubernetes, Docker, and observability (Grafana/Prometheus).",
        suggestedAnswer:
          "While my primary enterprise background is in C# / .NET 8 Clean Architecture and asynchronous event-driven microservices, the underlying architectural principles—concurrency, non-blocking I/O, memory safety, and low latency—are universal and translate seamlessly to Go. Throughout my 3 Years 10 Months of verified full-time engineering at PCS Capital (~4 years total exposure including internship), I have designed high-concurrency systems handling multi-tenant workloads, structured database partitioning (PostgreSQL / SQL Server), Docker containerization, and automated CI/CD deployment pipelines.\n\nI treat operational observability (structured logging, metrics, tracing) and Kubernetes-ready cloud-native design as foundational standards, not afterthoughts. I am excited to bring my distributed systems mindset, passion for fast-executing compiled languages, and pragmatic engineering trade-offs to CloudFactory's Go and cloud-native services.",
      },
    ],
  },
  {
    id: "leapfrog",
    companyName: "Leapfrog Technology",
    logoText: "LF",
    badge: "Top Tier Tech",
    roleTitle: "Senior Software Engineer / Tech Lead",
    location: "Kathmandu, Nepal / Hybrid",
    website: "https://www.lftechnology.com",
    overview:
      "Premier software engineering and AI consultancy building enterprise healthcare, FinTech, and cloud solutions for Silicon Valley and global clients.",
    keyThemes: [
      "Engineering Excellence & Code Craftsmanship",
      "Global Client Interaction & Agile Delivery",
      "Full-Stack Clean Architecture & Modern Frameworks",
    ],
    questions: [
      {
        id: "lf-q1-why-leapfrog",
        shortLabel: "Why Leapfrog Technology?",
        question: "Why do you want to join Leapfrog Technology?",
        charLimit: 1500,
        tips: "Mention Leapfrog's reputation for high engineering standards, mentorship culture, and exposure to Silicon Valley grade software engineering.",
        suggestedAnswer:
          "I want to join Leapfrog Technology because of its stellar reputation for engineering craftsmanship, high-caliber talent, and culture of continuous technical leadership. Having spent 3 Years 10 Months of verified full-time engineering (~4 years total career tenure including internship) delivering mission-critical FinTech platforms at PCS Capital, I am eager to apply my expertise in Clean Architecture, reactive frontend engineering (React/TypeScript), and scalable backend systems to solve diverse, world-class challenges for global clients. Leapfrog's environment of cross-functional collaboration and technical innovation is where I see myself making the greatest engineering impact.",
      },
      {
        id: "lf-q2-complex-challenge",
        shortLabel: "Complex Technical Challenge",
        question: "Describe a complex technical challenge you faced and how you solved it.",
        charLimit: 2000,
        tips: "Detail the FinTech multi-rail payment reconciliation or latency bottleneck under heavy trading loads.",
        suggestedAnswer:
          "At PCS Capital, our mutual fund platform experienced high latency and contention during peak market trading hours across automated SIP collections and Unit Purchase transactions. The bottleneck was rooted in tight database coupling and synchronous third-party payment gateway calls.\n\nI led the architectural redesign: implementing CQRS with MediatR to decouple query paths from transaction command handlers, replacing sluggish ORM queries with high-performance Dapper projections, and introducing an asynchronous outbox pattern for payment event dispatching. I also integrated Three-tier Architecture caching for frequently accessed fund NAV calculations. This eliminated database deadlocks, maintained strict financial atomicity, and cut overall API latency by 45%, providing our institutional clients with sub-second transaction guarantees.",
      },
    ],
  },
  {
    id: "f1soft",
    companyName: "F1Soft International",
    logoText: "F1",
    badge: "FinTech Giant",
    roleTitle: "Senior FinTech Backend Engineer",
    location: "Lalitpur / Kathmandu, Nepal",
    website: "https://www.f1soft.com",
    overview:
      "Nepal's largest FinTech conglomerate powering eSewa, mobile banking solutions for 90%+ of domestic commercial banks, and digital transaction rails.",
    keyThemes: [
      "Digital Banking & Payment Gateways",
      "High-Volume Financial Security (HMAC, Tokenization)",
      "Zero-Downtime Transaction Processing",
    ],
    questions: [
      {
        id: "f1-q1-fintech-experience",
        shortLabel: "FinTech & Payment Experience",
        question: "Describe your experience working with payment gateways, banking APIs, and financial transaction security.",
        charLimit: 2000,
        tips: "Focus directly on ConnectIPS, Khalti, eSewa integrations, HMAC-SHA256 signatures, idempotency, and ISO 9001 compliance at PCS Capital.",
        suggestedAnswer:
          "Throughout my 3 Years 10 Months of verified full-time engineering (~4 years total career tenure including internship) at PCS Capital (ISO 9001:2015 accredited), FinTech and banking integrations have been at the center of my work. I architected our core Payment-API library (.NET 4.8 and .NET Core), directly integrating national digital payment rails including ConnectIPS, Khalti, and eSewa for instant investor unit purchases and automated SIP installments.\n\nTo safeguard every transaction, I implemented HMAC-SHA256 signature verification, unique idempotency token tracking to prevent double-debit anomalies, and encrypted payload serialization. Furthermore, I built automated asynchronous settlement jobs to reconcile discrepancies with commercial bank ledger statements. My deep familiarity with local regulatory standards, transaction atomicity, and financial auditability makes me immediately productive in high-throughput banking systems.",
      },
      {
        id: "f1-q2-why-f1soft",
        shortLabel: "Why F1Soft?",
        question: "Why do you want to work at F1Soft International?",
        charLimit: 1500,
        tips: "Acknowledge F1Soft as the pioneer of digital finance in Nepal and your desire to scale national payment infrastructure.",
        suggestedAnswer:
          "F1Soft is the foundational engine of digital finance in Nepal, powering the everyday financial lives of millions through eSewa and core banking integrations. As an engineer who has spent 3 Years 10 Months of verified full-time engineering (~4 years total career tenure including internship) specializing in capital market software, joining F1Soft represents the pinnacle of FinTech impact in our ecosystem. I want to leverage my hands-on experience with payment rails, high-throughput microservices, and database optimization to help build the next generation of resilient, ultra-secure financial infrastructure.",
      },
    ],
  },
  {
    id: "cedargate",
    companyName: "Cedar Gate Technologies",
    logoText: "CG",
    badge: "Healthcare & Big Data",
    roleTitle: "Senior Software Engineer (Data & Platform)",
    location: "Kathmandu, Nepal",
    website: "https://www.cedargate.com",
    overview:
      "Enterprise healthcare analytics and value-based care platform delivering predictive analytics, claims processing, and high-performance data processing.",
    keyThemes: [
      "High-Volume Data Processing & ETL",
      "Database Optimization & Sub-Second Querying",
      "Enterprise Compliance (HIPAA / Strict Governance)",
    ],
    questions: [
      {
        id: "cg-q1-data-scale",
        shortLabel: "Handling Data at Scale",
        question: "How have you approached performance optimization and data integrity when handling large datasets?",
        charLimit: 2000,
        tips: "Highlight handling millions of IPO/investor records, database indexing, query optimization, and transaction atomicity.",
        suggestedAnswer:
          "At PCS Capital, our platforms process and persist millions of historical transactions, portfolio ledgers, and investor records. To maintain sub-second retrieval and rock-solid data integrity, I implemented a multi-layered optimization strategy: database table indexing and partitioning, moving read-heavy queries from heavy ORMs to lightweight Dapper SQL projections, and utilizing Three-tier Architecture for high-velocity cache invalidation.\n\nFor bulk operations, such as daily NAV calculations and batch dividend disbursements, I implemented chunked batch processing and database connection pooling to avoid memory spikes and lock contention. Data consistency is enforced via strict foreign key constraints, atomic transactions, and automated background reconciliation audits.",
      },
    ],
  },
];
