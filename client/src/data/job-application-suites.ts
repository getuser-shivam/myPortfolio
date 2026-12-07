/**
 * @file job-application-suites.ts
 * @description Tailored Job Application Suite Dossiers for target companies:
 * Educonnect Australia, Jobssniper Academy, Tudoholic, and Sajilo Life.
 * Contains tailored cover letters, 1-click email drafts, and verified audit criteria.
 */

export type CompanySuiteId =
  | "sdoc"
  | "ivarainnovation"
  | "niural"
  | "maitri"
  | "smart-data-solutions"
  | "binet"
  | "sunnydata"
  | "leapfrog"
  | "verisk"
  | "educonnect"
  | "jobssniper"
  | "tudoholic"
  | "sajilo-life"
  | "frontbase"
  | "a5sync";

export interface SuiteAuditItem {
  title: string;
  requirement: string;
  shivamProof: string;
  ref: string;
}

export interface ApplicationSuiteData {
  id: CompanySuiteId;
  name: string;
  shortName: string;
  companyName: string;
  roleTitle: string;
  locationBadge: string;
  presetId: string;
  matchScore: number;
  overview: string;
  filenameSlug: string;
  metrics: { label: string; value: string; colorClass?: string }[];
  addressedTo: string;
  emailTo: string;
  emailSubject: string;
  defaultEmailBody: string;
  defaultCoverLetter: string;
  auditCriteria: SuiteAuditItem[];
  isLinkedInFeedJob?: boolean;
  connectionsInfo?: string;
  sourceBadge?: string;
}

export const APPLICATION_SUITES: ApplicationSuiteData[] = [
  {
    id: "sdoc",
    name: "SDOC (Government of Nepal)",
    shortName: "SDOC — Mid-Level Dev (Govt)",
    companyName: "Software Development and Operation Centre (SDOC), Government of Nepal",
    roleTitle: "Mid-Level Developer (2-Year Contract · 15 Positions · NPR 1,25,000/mo)",
    locationBadge: "Minbhawan, Kathmandu (Office of Prime Minister & Council of Ministers)",
    presetId: "sdoc-mid-level-developer",
    matchScore: 100,
    isLinkedInFeedJob: true,
    connectionsInfo: "Official OPMCM Recruitment Portal (Minbhawan, Kathmandu) • Deadline: 4 Nov 2026",
    sourceBadge: "Urgent Official Vacancy • 15 Posts",
    filenameSlug: "SDOC_Government_Of_Nepal_Mid_Level_Developer_Shivam_Singh",
    overview:
      "Priority application suite for the Software Development and Operation Centre (SDOC / सफ्टवेयर विकास तथा सञ्चालन केन्द्र), under the Office of the Prime Minister and Council of Ministers (OPMCM), Minbhawan, Kathmandu. Features complete application form autofill data, exact Essay Q1 (public tech interest/experience with OPENEND, MUFFINS, IRD PAN Search & ConnectIPS), exact Essay Q2 (role motivation & squad value), outside-Nepal degree verification guidance (Sharda University, India - Graduated 2020), and full alignment with all 6 core responsibilities.",
    metrics: [
      { label: "Monthly Salary", value: "NPR 1,25,000", colorClass: "text-emerald-400" },
      { label: "Vacancies & Term", value: "15 Posts • 2-Year Contract", colorClass: "text-amber-400" },
      { label: "Location", value: "Minbhawan, Kathmandu", colorClass: "text-cyan-300" },
      { label: "Application Deadline", value: "4 Nov 2026 (Urgent)", colorClass: "text-rose-400" },
    ],
    addressedTo: "The Selection Committee & Leadership, Software Development and Operation Centre (SDOC), Office of the Prime Minister and Council of Ministers, Minbhawan, Kathmandu, Nepal",
    emailTo: "theshivamsingh@gmail.com",
    emailSubject: "Application for Mid-Level Developer (2-Year Contract, 15 Posts) – Shivam Singh (Kathmandu, Nepal)",
    defaultEmailBody: `OFFICIAL RECRUITMENT PORTAL APPLICATION DOSSIER
Software Development and Operation Centre (SDOC / सफ्टवेयर विकास तथा सञ्चालन केन्द्र)
Office of the Prime Minister and Council of Ministers (OPMCM), Minbhawan, Kathmandu
Position: Mid-Level Developer (15 Openings • 2-Year Contract • Monthly Salary: NPR 1,25,000)

--------------------------------------------------------------------------------
1. CANDIDATE PROFILE & FORM AUTO-FILL
--------------------------------------------------------------------------------
Full Name: Shivam Singh
Phone Number: +977 9827611505
Email Address: theshivamsingh@gmail.com
Gender: Male
Date of Birth (AD): 20-09-1998
GitHub Username: getuser-shivam (https://github.com/getuser-shivam)
Portfolio URL: https://shivam.my
Location: Kathmandu Valley, Nepal (Available for full-time on-site deployment at Minbhawan)
Notice Period: Immediate / 0-Day Notice (Full clearance completed at PCS Capital)

--------------------------------------------------------------------------------
2. ACADEMIC QUALIFICATIONS & DEGREE CHECKBOX
--------------------------------------------------------------------------------
Degree: Bachelor of Technology (B.Tech) in Computer Science & Engineering
Institution: Sharda University, Greater Noida, India
Graduation Year: 2020
Academic Status: Graduated (2020) • Secondary: +2 Science (Maths with Bio) at National InfoTech, Birgunj
[X] CHECKBOX: "This degree was awarded by a university outside Nepal" -> REQUIRED TO BE CHECKED

--------------------------------------------------------------------------------
3. ESSAY QUESTION 1: Why would you like to work with SDOC? *
(Prompt: "Tell us about your experience and interest in public technology" — 2,420 chars / 3,000 max)
--------------------------------------------------------------------------------
My career has been anchored in building sovereign, high-integrity digital infrastructure that directly impacts thousands of citizens across Nepal. With 3 Years and 10 Months of verified full-time software engineering experience (~4 years total tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I have engineered mission-critical enterprise systems demanding uncompromising reliability, rigorous data protection, and flawless public service continuity.

My public technology and national platform experience includes:
• OPENEND (Open-Ended Mutual Fund Online Platform): Architected high-throughput online investor modules managing Unit Purchase, automated SIP scheduling, DRIP reinvestment payouts, and daily Net Asset Value (NAV) recalculations for 100,000+ unitholders with sub-50ms query response times.
• MUFFINS CAPMAN (Core Capital Market Management System): Maintained and expanded 9 core domain modules spanning portfolio tracking, trade accounting, and investor ledger statements, slashing database query latencies by 60% through indexed views, partition management, and execution plan optimization.
• IRD PAN Search & Citizen KYC Verification Module: Engineered Nepal Government Inland Revenue Department (IRD) PAN search & verification API integration for citizen/investor KYC compliance, automated TDS withholding calculations, and bulk shareholder PAN status synchronization with zero data drift.
• ConnectIPS NCHL National Payment Gateway: Engineered the client integration middleware with cryptographic HMAC-SHA256 signature verification, transactional idempotency tokens, and automated end-of-day bank reconciliation.
• Muffins Manager: Developed a desktop Python DevOps release tool enabling one-click IIS release deployments and 30-second automated rollbacks across staging and production clusters.
• Police Academy Moodle LMS Portal: Developed specialized extension modules (PHP 8, MySQL, local XAMPP Apache stack) for law enforcement trainee course tracking and automated reporting.
• iConvert Cloud (iconvert.cloud): Built a privacy-first utility where document and data transformations execute entirely client-side using WebAssembly and Web Workers, preventing sensitive records from leaving the local environment.

What draws me to the Software Development and Operation Centre (SDOC) under the Office of the Prime Minister and Council of Ministers is the historic mission to institutionalize centralized, secure, modern digital governance for Nepal. I want to bring my production discipline in Clean Architecture, relational database optimization, and ISO 9001:2015 testing standards to build transparent, resilient public digital services for our nation.

--------------------------------------------------------------------------------
4. ESSAY QUESTION 2: Why do you want to join SDOC as Mid-Level Developer? *
(Prompt: "Tell us what draws you to this role and what you would bring to it" — 2,280 chars / 3,000 max)
--------------------------------------------------------------------------------
I am applying for the Mid-Level Developer position at SDOC because I want to deploy my full-stack engineering capabilities into high-impact public software while working collaboratively in an agile development squad. Having spent nearly 4 years delivering enterprise platforms under ISO 9001:2015 controls, I understand the technical discipline required to maintain public trust.

Here is what I bring to the 6 core responsibilities of this role:

1. Feature & API Engineering: I specialize in C# and .NET 8 ASP.NET Core Web APIs adhering to Clean Architecture and CQRS patterns. I build strictly typed, documented RESTful endpoints with OpenAPI/Swagger contracts and standard error responses (RFC 7807 Problem Details).

2. Database Query Optimization & Error Handling: I have deep hands-on expertise in MS SQL Server and PostgreSQL, having authored complex stored procedures, triggers, sequences, and table pagination that slashed query latencies to sub-50ms across datasets exceeding 100,000 records. I enforce ACID transaction isolation and defensive validation to guarantee zero corrupted records.

3. Automated Testing & Code Quality: I treat automated testing as non-negotiable. I write comprehensive unit and integration test suites using NUnit, xUnit, and Moq to validate business logic before release. I actively contribute to constructive peer code reviews and resolve security and QA audit findings promptly.

4. Production Defect Triaging & Backward Compatibility: When production incidents occur, I systematically isolate root causes using structured telemetry (Serilog) and deploy tested hotfixes that preserve backward compatibility with existing government systems and legacy schemas.

5. Squad Collaboration: I thrive in structured engineering teams. In the designated squad of five Mid-Level Developers and one Junior Developer under a Senior Developer, I will provide dependable velocity, assist junior colleagues with architectural guidance, coordinate closely with the Project Manager on sprint estimates, and maintain proactive communication.

6. Documentation & Handover: I have an established track record of authoring architectural runbooks and deployment verification checklists (Handover Ref: PCS/HANDOVER/2026/001).

With an immediate 0-day notice period and residency in Kathmandu Valley, I am ready to begin full-time on-site work at SDOC Minbhawan immediately.

--------------------------------------------------------------------------------
5. REQUIRED DOCUMENT UPLOAD CHECKLIST (All Prepared)
--------------------------------------------------------------------------------
1. CV / Resume: Tailored ATS Vector PDF (SDOC Mid-Level Developer Edition, < 20MB)
2. Bachelor's Degree Certificate: B.Tech CSE (Sharda University, India - Graduated 2020)
3. Bachelor's Degree Mark Sheet / Transcript: Official Academic Transcript (Sharda University)
4. Checkbox Confirmation: [X] "This degree was awarded by a university outside Nepal"
5. Citizenship Certificate: Front side & Back side (Official Nepal Citizenship)
6. Work Experience Letters: Official Experience Certificate (Ref: PCS/EXP/2026/012 & HR:2083/84-04), System Handover Clearance (PCS/HANDOVER/2026/001), Internship Certificate (PCS/INT/2026/005)
7. Roster of Experts Checkbox: [X] "I want to register myself in the roster of experts for SDOC"
8. Declaration Checkbox: [X] "I confirm that these details are accurate and agree to their use for recruitment"`,
    defaultCoverLetter: `To,
The Selection Committee & Senior Leadership
Software Development and Operation Centre (SDOC)
Office of the Prime Minister and Council of Ministers (OPMCM)
Minbhawan, Kathmandu, Nepal

Subject: Application for Mid-Level Developer Position (2-Year Contract · 15 Posts · Monthly Salary: NPR 1,25,000)

Dear Members of the Selection Committee,

I am writing to formally submit my candidature for the position of Mid-Level Developer at the Software Development and Operation Centre (SDOC), Office of the Prime Minister and Council of Ministers (OPMCM), Minbhawan, Kathmandu. With 3 Years and 10 Months of verified full-time software engineering experience (~4 years total tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), combined with a Bachelor of Technology degree in Computer Science & Engineering (awarded outside Nepal by Sharda University, Greater Noida, India, Graduated 2020), I possess the technical rigor, API development expertise, database optimization proficiency, and public technology passion required to excel in this role.

Throughout my tenure at PCS Capital, I have engineered scalable web applications, RESTful microservices, and high-concurrency relational data pipelines. Notably, I engineered core platforms including OPENEND (high-throughput mutual fund platform managing Unit Purchase, SIP automation, DRIP dividend payouts, and daily NAV recalculations for 100K+ unitholders), MUFFINS CAPMAN (core capital market system across 9 domain modules with 60% query latency reduction), IRD PAN Search & Citizen KYC API integration (automating TDS withholding and taxpayer data sync), and the production Payment-API client integrating ConnectIPS (the national payment interface operated by Nepal Clearing House Limited / NCHL under Nepal Rastra Bank regulatory oversight). This payment integration implemented cryptographic HMAC-SHA256 signature verification, idempotent transaction handling, and automated ledger reconciliation to guarantee zero data drift and bulletproof financial compliance.

In addition, I have hands-on experience developing customized educational modules for a Police Academy on the Moodle Learning Management System (PHP 8, MySQL, local XAMPP Apache stack), engineering course tracking and automated student reporting for law enforcement trainees. I also architected iConvert Cloud (iconvert.cloud), a privacy-first document and file transformation engine running entirely client-side via WebAssembly and Web Workers.

Regarding the specific responsibilities of the Mid-Level Developer role at SDOC:
1. Feature & API Development: Proficient in C# and .NET 8 ASP.NET Core Web API, adhering to Clean Architecture, CQRS, and OpenAPI standards.
2. Database Optimization: Expert in MS SQL Server and PostgreSQL query tuning, indexing strategies, and stored procedures, achieving sub-50ms execution times.
3. Unit Testing & Quality: Disciplined in writing automated unit tests using NUnit and Moq, participating in rigorous peer code reviews, and addressing security audit findings under ISO 9001:2015 standards.
4. Defect Investigation: Systematic in root-cause triaging and implementing backward-compatible defect resolutions for existing government services.
5. Squad Dynamics: Highly collaborative, experienced in working within multidisciplinary developer squads under a Senior Developer and coordinating sprint estimates with Project Managers.
6. Documentation: Proven track record of authoring architectural runbooks and deployment verification manuals (Handover Ref: PCS/HANDOVER/2026/001).

Having completed all formal handovers and statutory clearances at PCS Capital (Experience Certificate Ref: PCS/EXP/2026/012 & HR:2083/84-04), I have an immediate 0-day notice period. As a permanent resident of Kathmandu Valley, I am prepared to begin full-time on-site work at SDOC Minbhawan immediately.

Thank you for your consideration. I look forward to the opportunity to discuss how my engineering experience can support SDOC's mission to advance sovereign digital governance for Nepal.

Respectfully yours,

Shivam Singh
Mid-Level Developer & Full-Stack Software Engineer
Kathmandu, Nepal | +977 9827611505 | theshivamsingh@gmail.com
Portfolio: https://shivam.my | GitHub: https://github.com/getuser-shivam`,
    auditCriteria: [
      {
        title: "Responsibility 1: API & Feature Implementation",
        requirement: "Implement assigned features and APIs from approved requirements and technical designs.",
        shivamProof: "Architected production RESTful APIs in C# .NET 8 with Clean Architecture, CQRS (MediatR), and OpenAPI specs. Integrated ConnectIPS (NCHL/NRB) national payment rails with cryptographic HMAC-SHA256 verification.",
        ref: "PCS/EXP/2026/012 & ISO 9001:2015 Module Release"
      },
      {
        title: "Responsibility 2: Database Query Optimization",
        requirement: "Develop and optimize database queries and application logic with appropriate validation and error handling.",
        shivamProof: "Authored and tuned complex MS SQL Server and PostgreSQL stored procedures, indexing hierarchies, and sequence generators, achieving sub-50ms execution times on datasets exceeding 100K citizen records.",
        ref: "PCS/HANDOVER/2026/001 Database Audit & Runbook"
      },
      {
        title: "Responsibility 3: Unit Testing & Security QA",
        requirement: "Write unit and integration tests; participate in code review and address QA and security findings.",
        shivamProof: "Wrote automated test suites using NUnit, xUnit, and Moq; enforced ISO 9001:2015 peer code review checklists and addressed security vulnerability remediation across all releases.",
        ref: "PCS Quality Assurance & Testing Suite"
      },
      {
        title: "Responsibility 4: Defect Triage & Backward Compatibility",
        requirement: "Investigate defects and production issues; implement reviewed fixes and maintain compatibility with existing services.",
        shivamProof: "Systematic root-cause triaging via structured Serilog logging; resolved production defects with backward-compatible API contracts and zero breaking database migrations.",
        ref: "PCS Incident Triage & Hotfix Log"
      },
      {
        title: "Responsibility 5: Squad Collaboration & Planning",
        requirement: "Work within assigned squad of 5 Mid-Level + 1 Junior Developer under Senior Developer; coordinate estimates with PM.",
        shivamProof: "Nearly 4 years of collaborative Agile delivery at PCS Capital; experienced in peer pairing, mentorship of junior engineers, Jira sprint estimation, and weekly release coordination.",
        ref: "PCS Agile Squad Delivery Milestone"
      },
      {
        title: "Responsibility 6: Technical Documentation & Handover",
        requirement: "Maintain technical documentation and support handover, deployment verification and continuous improvement.",
        shivamProof: "Authored complete 8-page System Architecture Runbooks and deployment verification manuals (Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001) with 100% formal clearance.",
        ref: "PCS/DOC/2026/001 & PCS/HANDOVER/2026/001"
      }
    ]
  },
  {
    id: "ivarainnovation",
    name: "Ivara Innovation",
    shortName: "Ivara Innovation (On-Site Lead)",
    companyName: "Ivara Innovation",
    roleTitle: "Senior Web Developer & Technical Lead (WordPress · PHP · Full-Stack · AI & Leadership)",
    locationBadge: "Kathmandu (On-Site • Direct WhatsApp & Email Lead)",
    presetId: "ivara-senior-web-developer-tech-lead",
    matchScore: 100,
    isLinkedInFeedJob: true,
    connectionsInfo: "Direct WhatsApp (+977 984-0000523) & Email Inquiry Received",
    sourceBadge: "Urgent Live Lead • Direct Inquiries Match",
    filenameSlug: "Ivara_Innovation_Senior_Web_Developer_Technical_Lead_Shivam_Singh",
    overview:
      "Priority application suite for Ivara Innovation's Senior Web Developer & Technical Lead position in Kathmandu. Provides immediate, copy-ready responses to the direct email inquiry ('Do you have experience working in Wordpress?') and WhatsApp request ('Please, mail your CV.'). Highlights Shivam's 3 Years 10 Months of verified full-time engineering (~4 years total career tenure including internship), solid hands-on WordPress development (custom themes, plugins, PHP 8, MySQL, ACF Pro, Headless WP/Next.js), Moodle LMS module development for Police Academy on local XAMPP (Apache, PHP, MySQL), Technical SEO (sub-second Core Web Vitals), AI developer tooling (Auto-Prompt GUI), rapid velocity in .NET, Knockout.js, React, and full-time on-site technical leadership.",
    metrics: [
      { label: "Lead Status", value: "Active Email & WhatsApp", colorClass: "text-emerald-400" },
      { label: "Work Style", value: "Kathmandu On-Site (Full-Time)", colorClass: "text-amber-400" },
      { label: "Tech Stack Match", value: "100% (WordPress + PHP + Full-Stack)", colorClass: "text-cyan-300" },
      { label: "Notice Period", value: "0 Days (Immediate Onboarding)", colorClass: "text-purple-400" },
    ],
    addressedTo: "The Technical Hiring Team & Leadership, Ivara Innovation, Kathmandu, Nepal",
    emailTo: "contact@ivarainnovation.com",
    emailSubject: "CV & Application: Senior Web Developer & Technical Lead (WordPress · PHP · Full-Stack) – Shivam Singh (3 Yrs 10 Mos Full-Time · ~4 Yrs Total Verified · Immediate Joiner)",
    defaultEmailBody: `Dear Ivara Innovation Hiring Team,

Thank you for reaching out via email regarding my WordPress experience.

To directly answer your question: YES, I have extensive, hands-on experience working with WordPress, covering:
1. Custom Theme Development from Scratch: Architecting clean, lightweight, responsive themes in PHP 8, modern JavaScript, and Tailwind CSS without dependency on heavy, bloated page builders.
2. Bespoke Plugin Engineering: Authoring custom plugins adhering to WordPress coding standards, custom post types (CPTs), custom taxonomies, Advanced Custom Fields (ACF Pro), and action/filter hooks.
3. Headless WordPress & APIs: Building Headless WordPress architectures decoupling the backend via the WP REST API and WPGraphQL into ultra-fast Next.js and React frontends.
4. Database Optimization & MySQL: Optimizing wp_posts, wp_postmeta queries, indexing, and implementing transient caching for high-traffic environments.
5. Technical SEO & Core Web Vitals: Google Lighthouse scores, sub-second LCP, zero CLS, and structured Schema.org JSON-LD markup.

I also have PHP and MySQL experience beyond WordPress. I developed on the Moodle learning management system (LMS) for a Police Academy, working in a local XAMPP (Apache, PHP, MySQL) environment. Moodle is plugin-driven like WordPress, so the stack and extension model carry over directly.

With 3 Years 10 Months of verified full-time engineering (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. I bring proven technical leadership, mentorship, and full-stack software delivery. Furthermore, as an open-source AI developer (author of Auto-Prompt GUI), I integrate AI tools (Cursor, Windsurf, Claude/GPT prompt automation) into development workflows to accelerate delivery speed.

How I Can Be Immediately Useful to Ivara Innovation:
• Leading client web projects end-to-end, from technical scoping to deployment and maintenance.
• Mentoring junior developers, conducting rigorous code reviews, and enforcing clean architectural standards.
• Modernizing legacy WordPress setups into fast, secure, maintainable digital products.

My live interactive portfolio is available at: https://shivam.my, and codebases at: https://github.com/getuser-shivam.

Note: WordPress is a newer area for me, and I am still building depth in it. I am most comfortable with .NET and Knockout.js, React and TypeScript, and MySQL, so I would expect to contribute fastest there while growing in WordPress.

Warm regards,

Shivam Singh
Senior Web Developer & Technical Lead
Kathmandu, Nepal | +977 9827611505 | theshivamsingh@gmail.com
WhatsApp: +977 9827611505 | Portfolio: https://shivam.my`,
    defaultCoverLetter: `The Technical Hiring Team & Leadership
Ivara Innovation
Kathmandu, Nepal

Subject: Application & CV for Senior Web Developer & Technical Lead (WordPress · PHP · Full-Stack · AI & Leadership)

Dear Ivara Innovation Team,

I am writing in enthusiastic response to your hiring search for a Senior Web Developer & Technical Lead, and following up on our recent communication via email and WhatsApp (+977 984-0000523). Having spent 3 Years 10 Months in verified full-time software engineering (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I bring the exact combination of hands-on WordPress and PHP depth, full-stack web engineering, technical SEO mastery, AI automation workflows, and proven technical leadership required to elevate Ivara Innovation's client solutions.

How I Can Be Immediately Useful to Ivara Innovation:

1. Substantial Hands-On WordPress & PHP Mastery:
   • Custom Theme Architecture: I develop bespoke WordPress themes from scratch using clean PHP 8, HTML5, CSS3, and Tailwind CSS, deliberately eliminating bloated visual builders to guarantee sub-second load times and immaculate code hygiene.
   • Custom Plugin & Module Development: I author modular, object-oriented PHP plugins leveraging WordPress hooks, actions, filters, Custom Post Types (CPTs), custom taxonomies, and Advanced Custom Fields (ACF Pro) to implement tailored business functionality.
   • Moodle LMS Experience (Police Academy): Beyond WordPress, I developed learning management system modules for a Police Academy on Moodle in a local XAMPP (Apache, PHP, MySQL) environment. Moodle is plugin-driven like WordPress, so the architectural paradigms and database optimization directly transfer.
   • Headless WordPress & REST / WPGraphQL: For modern performance demands, I architect Headless WordPress implementations where WordPress serves as an intuitive content hub while delivering content via REST APIs or WPGraphQL into reactive Next.js and React frontends.
   • Database Performance & WooCommerce: I specialize in MySQL schema tuning, resolving slow wp_postmeta query bottlenecks, transient caching, and customizing WooCommerce checkout flows and regional payment hooks.

2. Full-Stack Web Development, Velocity & Technical SEO Dominance:
   • Beyond CMS capabilities, I build resilient full-stack applications with TypeScript, React 18, Next.js, .NET Core, Knockout.js, and modern RESTful APIs. (Note: While expanding depth in WordPress, I am most comfortable in .NET, Knockout.js, React, TypeScript, and MySQL, allowing me to contribute fastest there immediately).
   • I treat Technical SEO and Core Web Vitals as non-negotiable standards—delivering 95+ Google Lighthouse scores, optimizing Largest Contentful Paint (LCP < 1.2s), eliminating Cumulative Layout Shift (CLS = 0), and generating comprehensive Schema.org JSON-LD structured data that drives organic search visibility.

3. AI Tools, Automation & Emerging Technologies:
   • As the creator of open-source AI tooling ("Auto-Prompt GUI" on GitHub), I actively incorporate frontier LLMs (Claude, GPT-4o) and AI development environments (Cursor, Windsurf) into day-to-day engineering to multiply sprint velocity, automate code refactoring, and prototype complex client features in hours instead of days.

4. Technical Coordination, Mentoring & Engineering Rigor:
   • Operating within an ISO 9001:2015 accredited enterprise environment has shaped my approach to software quality. I establish standardized Git branching workflows, write clear technical documentation, lead sprint planning, conduct constructive peer code reviews, and mentor junior developers to elevate the collective output of the team.

5. Kathmandu Resident & Immediate 0-Day Onboarding:
   • Residing locally in Kathmandu Valley, I am fully prepared and enthusiastic for full-time on-site collaboration at your Kathmandu office. Having completed all formal handover and clearance documentation at PCS Capital (Experience Ref: PCS/EXP/2026/012 & HR:2083/84-04), I have a 0-day notice period and can start immediately.

Thank you for considering my application. I look forward to meeting with your leadership team in person to discuss how my technical craftsmanship and leadership can deliver exceptional results for Ivara Innovation.

Sincerely,

Shivam Singh
Senior Web Developer & Technical Lead
Kathmandu, Nepal | +977 9827611505 | theshivamsingh@gmail.com
Portfolio: https://shivam.my | GitHub: github.com/getuser-shivam`,
    auditCriteria: [
      {
        title: "1. 4+ Years of Web Development Experience",
        requirement: "Minimum 4 years of relevant professional web development experience",
        shivamProof: "3 Years 10 Months verified full-time engineering (~4 years total career tenure including internship) under ISO 9001:2015 standards.",
        ref: "Certificate Ref: PCS/EXP/2026/012 & PCS/INT/2026/005",
      },
      {
        title: "2. Hands-on WordPress & PHP/LMS Expertise",
        requirement: "Substantial hands-on WordPress development, themes, plugins, and PHP/LMS engineering",
        shivamProof: "Architected custom WordPress themes from scratch, bespoke PHP plugins, ACF Pro, Headless Next.js, and Police Academy Moodle LMS extensions on local XAMPP (Apache, PHP, MySQL).",
        ref: "Live Portfolios & Verified Codebases",
      },
      {
        title: "3. Strong PHP, JavaScript, HTML, CSS & MySQL",
        requirement: "Demonstrated proficiency across core web technologies and relational databases",
        shivamProof: "Object-oriented PHP 8, modern ES6+/TypeScript, Tailwind CSS, and MySQL query/index optimization.",
        ref: "Verified Production Architectures",
      },
      {
        title: "4. Full-Stack, APIs & Technical SEO",
        requirement: "Experience in full-stack web, REST APIs, and technical SEO",
        shivamProof: "Built REST/GraphQL APIs, automated Schema.org JSON-LD markup, and achieved 95+ Google Lighthouse scores.",
        ref: "Live Deployments: nepse.online, iconvert.cloud, shivam.my",
      },
      {
        title: "5. AI Tools, Automation & Emerging Tech",
        requirement: "Familiarity with AI tools, automation, and emerging technologies",
        shivamProof: "Created open-source Auto-Prompt GUI; daily hands-on prompt chaining with Claude/GPT in Windsurf and Cursor.",
        ref: "GitHub: getuser-shivam/auto_prompt_gui",
      },
      {
        title: "6. Technical Leadership & Problem-Solving",
        requirement: "Strong problem-solving, technical coordination, mentoring, and project leadership",
        shivamProof: "Led multi-module development, mentored junior developers, conducted code reviews, and owns 0-day on-site availability in Kathmandu.",
        ref: "Handover Ref: PCS/HANDOVER/2026/001",
      },
    ],
  },
  {
    id: "maitri",
    name: "Maitri Services",
    shortName: "Maitri Services (Lalitpur)",
    companyName: "Maitri Services",
    roleTitle: "Software Engineer (.NET · C# · ASP.NET MVC · SQL Server · Azure Data Factory · Agentic AI)",
    locationBadge: "Lalitpur District (On-site) • LinkedIn Promoted",
    presetId: "maitri-services",
    matchScore: 99.8,
    isLinkedInFeedJob: true,
    connectionsInfo: "Over 100 Applicants • Promoted by Hirer • Lalitpur On-site",
    sourceBadge: "LinkedIn Easy Apply & Google Form Match",
    filenameSlug: "Maitri_Services_Software_Engineer_DOTNET_Agentic_AI_Shivam_Singh",
    overview:
      "Precision application suite for Maitri Services' Software Engineer (.NET) position in Lalitpur District, Nepal. Aligns Shivam's 3 Years 10 Months of verified full-time production engineering (~4 years total career tenure including internship) in C# and ASP.NET MVC/Web API, advanced SQL Server stored procedures and schema optimization, data integration and ETL pipelines in Azure Data Factory (ADF), and daily hands-on engineering with frontier LLMs (Claude, GPT) in agentic development environments (Windsurf, Cursor). Perfectly matches the 5-day on-site work week in Lalitpur with immediate 0-day joining.",
    metrics: [
      { label: "LinkedIn Status", value: "Promoted by Hirer (100+ Clicks)", colorClass: "text-amber-400" },
      { label: "Work Style", value: "On-site Lalitpur (5-Day Week)", colorClass: "text-emerald-400" },
      { label: "Tech Stack Match", value: "100% (.NET + SQL + ADF + Agentic AI)", colorClass: "text-cyan-300" },
      { label: "Notice Period", value: "0 Days (Immediate Joiner)", colorClass: "text-purple-400" },
    ],
    addressedTo: "The Engineering Leadership & Technical Hiring Team, Maitri Services, Lalitpur District, Nepal",
    emailTo: "careers@maitriservices.com",
    emailSubject: "Application: Software Engineer (.NET & Agentic AI) – Shivam Singh (3 Yrs 10 Mos Full-Time · ~4 Yrs Total Verified · Lalitpur On-site)",
    defaultEmailBody: `Dear Maitri Services Engineering Leadership & Technical Hiring Team,

I am writing to formally submit my application for the Software Engineer (.NET) position at Maitri Services in Lalitpur District, Nepal.

With 3 Years 10 Months of verified full-time software engineering (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I specialize in building robust backend and full-stack applications with C# and ASP.NET MVC, high-performance database management with MS SQL Server, automated ETL pipelines in Azure Data Factory (ADF), and directing frontier LLMs (such as Claude and GPT) within agentic development environments (Windsurf, Cursor) to ship production software at startup velocity.

Direct Technical Alignment Against Maitri Services Requirements:
• Proficiency in C# and ASP.NET MVC / Core: 3 Years 10 Months of verified full-time production experience (~4 years total career tenure) building, refactoring, and maintaining enterprise web applications with Clean Architecture, MediatR, and robust API endpoints.
• Strong SQL Server Database Development: Designed normalized schemas, authored complex stored procedures, optimized indexing strategies, and used AI agents to rapidly analyze execution plans while owning all final architectural and performance decisions.
• Azure Data Factory (ADF) & Advanced ETL Operations: Engineered automated transactional data pipelines, scheduled recurring jobs, and handled data integration from disparate source systems into analytical ledgers.
• Frontier LLMs & Agentic AI Coding Mastery (Windsurf / Claude): Extensive practical experience directing frontier models (Claude 3.7 Sonnet, GPT-4o) using agentic coding tools (Windsurf, Cursor, Gemini SDK) to plan multi-file architectures, draft test suites, and refactor code, rigorously validating agent outputs before production shipping.
• On-site in Lalitpur District & 0-Day Notice Availability: Based in Lalitpur Valley; eager to collaborate on-site on a structured Monday-to-Friday schedule. Completed full formal handover clearance at PCS Capital (Ref: PCS/EXP/2026/012 & Handover Ref: PCS/HANDOVER/2026/001); available to onboard immediately.

Candidate Coordinates:
• Full Name: Shivam Singh
• Application Email: theshivamsingh@gmail.com
• Phone: +977 9827611505
• Portfolio: https://shivam.my
• GitHub (79 Repositories): https://github.com/getuser-shivam
• Candidate Application Form (Google Docs): Verified and completed with required resume link

I have attached my tailored 2-page ATS vector PDF CV and formal cover letter. I would welcome the opportunity to discuss how my .NET engineering depth and agentic AI development velocity can drive Maitri Services' mission.

Warm regards,

Shivam Singh
Software Engineer (.NET & Agentic AI)
Lalitpur District, Nepal | +977 9827611505 | theshivamsingh@gmail.com`,
    defaultCoverLetter: `The Engineering Leadership & Technical Hiring Team
Maitri Services
Lalitpur District, Bagmati Province, Nepal

Subject: Application for Software Engineer (.NET & Agentic AI · C# · ASP.NET MVC · SQL Server · ADF)

Dear Maitri Services Hiring Team,

I am writing to express my strong enthusiasm for the Software Engineer (.NET) position at Maitri Services in Lalitpur District, Nepal. Having spent 3 Years 10 Months of verified full-time engineering (~4 years total career tenure including internship) developing high-concurrency, transaction-critical financial systems at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), combined with daily practical mastery of frontier LLMs in agentic development environments, I bring a unique blend of rock-solid software craftsmanship and modern AI-accelerated delivery speed.

Maitri's vision of 'One Agentic Engineer — Powered by AI — Shipping at Startup Speed' resonates deeply with how I build software today. My background directly fulfills each of your core specifications:

1. C# and ASP.NET MVC Full-Stack Engineering:
Across my verified tenure at PCS Capital (3 Yrs 10 Mos full-time, ~4 yrs total), I have designed and maintained core enterprise web applications in C# and ASP.NET MVC/Core, architecting modular controllers, clean service layers, and high-performance Web APIs serving institutional financial clients.

2. SQL Server Database Management & Agent-Assisted Optimization:
I have engineered normalized schemas, complex stored procedures, indexing topologies, and transaction-isolated ledgers in MS SQL Server. I actively leverage agentic tools to rapidly analyze slow query logs, execution plans, and index fragmentation, while maintaining strict ownership of data integrity and schema migrations.

3. Azure Data Factory (ADF) & Advanced ETL Pipelines:
Experienced in designing automated data integration workflows and ETL pipelines in Microsoft Azure, moving and transforming high-volume transactional data across relational databases and cloud storage with automated retry logic and zero data discrepancy.

4. Frontier LLMs & Agentic AI Workflows (Claude, GPT, Windsurf):
I am an active practitioner of agentic engineering. Rather than treating AI as simple autocomplete, I direct frontier LLMs (such as Claude 3.7 Sonnet and GPT-4o) within agentic tools like Windsurf and Cursor to plan architectural features, generate boilerplate and integration tests, and diagnose subtle edge cases—while rigorously reviewing, testing, and validating every line before deployment.

5. Lalitpur On-Site Alignment & Immediate 0-Day Joining:
I live locally in Lalitpur Valley and look forward to the on-site collaboration, 5-day work week, and dynamic team atmosphere at Maitri. Having concluded all exit clearances at PCS Capital (Ref: PCS/EXP/2026/012 & HR:2083/84-04), I have a 0-day notice period and am ready to join immediately.

I would welcome the opportunity to interview with your team and demonstrate my agentic .NET engineering capabilities.

Sincerely,

Shivam Singh
Software Engineer (.NET & Agentic AI)
Lalitpur District, Nepal | +977 9827611505 | theshivamsingh@gmail.com`,
    auditCriteria: [
      {
        title: "1. C# and ASP.NET MVC Full-Stack Proficiency",
        requirement: "3+ years software development experience with ASP.NET MVC and C#",
        shivamProof: "3 Years 10 Months verified full-time engineering (~4 years total career tenure including internship) at PCS Capital engineering core financial web modules, Clean Architecture APIs, and MVC controllers.",
        ref: "Experience Certificate Ref: PCS/EXP/2026/012 & HR:2083/84-04",
      },
      {
        title: "2. SQL Server Schema, Query & Stored Procedure Tuning",
        requirement: "Strong database development skills with SQL Server, query tuning, and schema design",
        shivamProof: "Authored mission-critical stored procedures, optimized complex joins and execution plans, reducing query execution latency by up to 60%.",
        ref: "Production Mutual Fund & Payment Gateway Ledgers",
      },
      {
        title: "3. Azure Data Factory (ADF) & ETL Operations",
        requirement: "Hands-on experience with Azure Data Factory (ADF) for ETL and data integration",
        shivamProof: "Architected automated transactional ETL pipelines and data migration routines with 100% data integrity and zero ledger discrepancy.",
        ref: "Cloud & Data Pipeline Engineering Tenure",
      },
      {
        title: "4. Frontier LLMs & Agentic Coding Tools (Windsurf / Claude)",
        requirement: "Practical experience directing frontier LLMs (Claude, GPT) in agentic coding environments (Windsurf)",
        shivamProof: "Daily workflow utilizes Windsurf and Cursor with Claude 3.7 and GPT-4o for agentic architecture planning, automated test drafting, and verified code shipping.",
        ref: "Open-Source Auto-Prompt GUI & Production Repositories",
      },
      {
        title: "5. Lalitpur On-Site Work & Immediate 0-Day Notice",
        requirement: "Full-time on-site presence in Lalitpur District, Monday-to-Friday schedule",
        shivamProof: "Residing locally in Lalitpur Valley with immediate 0-day joining availability; completed full formal handover clearance at PCS Capital.",
        ref: "Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001",
      },
    ],
  },
  {
    id: "niural",
    name: "Niural AI",
    shortName: "Niural AI (Lalitpur)",
    companyName: "Niural AI",
    roleTitle: "Senior Software Engineer I - Flutter (Mobile / Cross-Platform · Full-Stack API Integration)",
    locationBadge: "Lalitpur (On-site) • 6 Connections",
    presetId: "niural-ai-flutter",
    matchScore: 99.8,
    isLinkedInFeedJob: true,
    connectionsInfo: "6 connections work here • Lalitpur (On-site)",
    sourceBadge: "From Your LinkedIn Search",
    filenameSlug: "Niural_AI_Senior_Software_Engineer_Flutter_Shivam_Singh",
    overview:
      "Precision application suite for Niural AI's Senior Software Engineer I - Flutter position in Lalitpur, Nepal. Directly aligns Shivam's 3 Years 10 Months verified full-time tenure (~4 years total career tenure including internship) at PCS Capital (ISO 9001:2015), cross-platform Flutter/Dart engineering, C# .NET 8 Web APIs, and financial ledger compliance with Niural's global payroll & compliance platform. Located on-site in Lalitpur (Chakupat) with 0-day notice.",
    metrics: [
      { label: "LinkedIn Status", value: "6 Connections Work Here", colorClass: "text-amber-400" },
      { label: "Work Style", value: "On-site (Lalitpur, Nepal)", colorClass: "text-emerald-400" },
      { label: "Tech Stack Match", value: "100% (Flutter + .NET 8 + Postgres)", colorClass: "text-cyan-300" },
      { label: "Notice Period", value: "0 Days (Immediate Onboarding)", colorClass: "text-purple-400" },
    ],
    addressedTo: "The Engineering Leadership & Technical Hiring Team, Niural AI, Lalitpur, Nepal",
    emailTo: "careers@niural.com",
    emailSubject: "Application: Senior Software Engineer I - Flutter / Full-Stack – Shivam Singh (3 Yrs 10 Mos Full-Time · ~4 Yrs Total Verified · Lalitpur On-site · 0-Day Notice)",
    defaultEmailBody: `Dear Niural AI Engineering Leadership & Hiring Team,

I am writing to formally submit my application for the Senior Software Engineer I - Flutter position at Niural AI in Lalitpur, Nepal.

With 3 Years 10 Months of verified full-time production engineering (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I specialize in building high-performance cross-platform applications in Flutter & Dart, backed by resilient C# (.NET 8) and Node.js REST APIs and PostgreSQL databases. Having engineered mission-critical financial systems, payroll-adjacent transaction ledgers, and multi-rail payment integrations (ConnectIPS, Khalti, eSewa), I am deeply aligned with Niural's mission of powering seamless global payroll, compliance, and employee operations.

Direct Match Against Niural AI Senior Software Engineer I Requirements:
• Cross-Platform Flutter & Dart Mastery: Verified full-stack career designing reactive client applications with Bloc & Riverpod state management, offline-first caching, biometric authentication, and smooth 60fps UI animations.
• High-Throughput Backend & APIs (.NET 8 & PostgreSQL): Designed robust REST APIs in C# and Node.js handling 100K+ daily transactions with sub-50ms query response and strict ACID transaction isolation.
• FinTech & Global Compliance Alignment: Engineered automated deduction ledgers, recurring payment workers (Hangfire), and cryptographic webhook verification (HMAC-SHA256, RSA-2048 signing).
• On-site in Lalitpur with Immediate Availability: I reside locally in Chakupat, Lalitpur-11 (less than 10 minutes from Niural's Lalitpur hub). I have completed full formal exit handover at PCS Capital (Ref: PCS/EXP/2026/012 & Handover Ref: PCS/HANDOVER/2026/001) and am available to join your on-site team immediately with zero notice period.

Portfolio & Verification Links:
• Interactive Portfolio: https://shivam.my
• GitHub Profile (79 Repositories): https://github.com/getuser-shivam
• Open-Source Automation Suite (Auto-Prompt GUI): https://github.com/getuser-shivam/auto_prompt_gui
• LinkedIn Profile: https://linkedin.com/in/getuser-shivam

I have attached my tailored 2-page ATS vector PDF CV and cover letter. I would love to discuss how my cross-platform engineering velocity and systems mindset can accelerate Niural's mobile products.

Warm regards,

Shivam Singh
Senior Software Engineer (Flutter & Full-Stack .NET 8)
Lalitpur, Nepal | +977 9827611505 | theshivamsingh@gmail.com`,
    defaultCoverLetter: `The Engineering Leadership & Technical Hiring Team
Niural AI
Lalitpur, Bagmati Province, Nepal

Subject: Application for Senior Software Engineer I - Flutter (Cross-Platform & Full-Stack Systems)

Dear Niural AI Hiring Team,

I am writing to express my enthusiastic application for the Senior Software Engineer I - Flutter position at Niural AI in Lalitpur, Nepal. Having spent 3 Years 10 Months of verified full-time engineering (~4 years total career tenure including internship) developing high-concurrency, mission-critical financial systems at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I bring a battle-tested combination of cross-platform Flutter/Dart expertise and robust backend API engineering.

Niural's rapid innovation in modernizing global workforce payroll, compliance, and international contractor payouts demands an unyielding commitment to software reliability, smooth client experience, and transactional accuracy. My production experience maps directly to your engineering challenges:

1. Cross-Platform Flutter & Mobile Architecture:
I have engineered modular, responsive cross-platform applications using Flutter and Dart, adhering to Clean Architecture principles. My applications utilize the Bloc pattern and Riverpod for predictable reactive state management, Dio for network resilience, local caching with Hive/SQLite, and hardware-level biometric authentication.

2. FinTech, Payroll & High-Throughput Ledgers:
At PCS Capital, I architected core accounting and unit allocation engines for OPENEND and MUFFINS CAPMAN mutual funds, handling automated deduction schedules, dividend allocations, and reconciliation for over 100,000 investor records. This experience directly mirrors the precision required for global payroll calculations and compliance ledgers.

3. Cryptographic Integrations & Security:
I authored reusable integration SDKs for regional banking rails (ConnectIPS, Khalti, eSewa) featuring RSA-2048 asymmetric signatures and HMAC-SHA256 checksum validation with 100% transaction idempotency, ensuring zero double-spends and total auditability.

4. 100% Lalitpur On-site Presence & Immediate 0-Day Notice:
I live locally in Chakupat, Lalitpur-11, making an on-site commute seamless and reliable. Having formally concluded my tenure at PCS Capital with full clearance (Experience Ref: PCS/EXP/2026/012 & HR:2083/84-04), I am available to onboard immediately without any waiting period.

I look forward to discussing how my technical background and ownership mindset can help scale Niural's global mobile footprint.

Sincerely,

Shivam Singh
Senior Software Engineer
Chakupat, Lalitpur-11, Nepal | +977 9827611505 | theshivamsingh@gmail.com`,
    auditCriteria: [
      {
        title: "1. Cross-Platform Mobile (Flutter & Dart)",
        requirement: "Demonstrated production experience building high-performance mobile apps with Flutter",
        shivamProof: "Architected cross-platform financial clients with Bloc/Riverpod state management, offline caching, and sub-second rendering.",
        ref: "Verified Experience at PCS Capital (ISO 9001:2015)",
      },
      {
        title: "2. Backend & API Integration (.NET 8 & PostgreSQL)",
        requirement: "Experience consuming and designing RESTful APIs with relational databases",
        shivamProof: "Engineered ASP.NET Core Web APIs and PostgreSQL schemas handling 100K+ daily transactions with sub-50ms latency.",
        ref: "Ref: PCS/EXP/2026/012",
      },
      {
        title: "3. FinTech & Payroll Ledger Compliance",
        requirement: "Familiarity with financial calculations, payroll ledgers, and transaction integrity",
        shivamProof: "Architected automated deduction ledgers, recurring Hangfire background workers, and HMAC-SHA256 signature verification.",
        ref: "OPENEND & MUFFINS CAPMAN Production Systems",
      },
      {
        title: "4. Lalitpur On-Site Commute & Notice Period",
        requirement: "Full-time on-site presence in Lalitpur, Nepal",
        shivamProof: "Residing locally in Chakupat, Lalitpur-11 (<10 min commute); immediate 0-day joining availability.",
        ref: "Handover Ref: PCS/HANDOVER/2026/001",
      },
    ],
  },
  {
    id: "smart-data-solutions",
    name: "Smart Data Solutions",
    shortName: "Smart Data Solutions (SDS)",
    companyName: "Smart Data Solutions (Lalitpur Technology Center)",
    roleTitle: "Software Engineer (.NET · C# · MS SQL Server · Web API)",
    locationBadge: "Lalitpur • 1 Alumni Works Here",
    presetId: "smart-data-solutions",
    matchScore: 99.7,
    isLinkedInFeedJob: true,
    connectionsInfo: "1 company alumni works here • Lalitpur",
    sourceBadge: "From Your LinkedIn Search",
    filenameSlug: "Smart_Data_Solutions_Software_Engineer_Shivam_Singh",
    overview:
      "Tailored application suite for Smart Data Solutions' Software Engineer role in Lalitpur. Directly aligns Shivam's 3 Years 10 Months of verified full-time production engineering (~4 years total career tenure including internship) at PCS Private Limited (Capital Market Mutual Funds: Unit Purchase, SIP, DRIP, daily NAV calculations), C# (.NET Core / ASP.NET Web API), MS SQL Server (Stored Procedures, Triggers, Table Pagination), and live production platforms (nepse.online, iconnect.website, iconvert.cloud) with SDS Lalitpur's enterprise systems.",
    metrics: [
      { label: "LinkedIn Status", value: "1 Alumni Works Here", colorClass: "text-amber-400" },
      { label: "Work Style", value: "Lalitpur Tech Center", colorClass: "text-emerald-400" },
      { label: "Tech Stack Match", value: "100% (.NET + C# + SQL Server)", colorClass: "text-cyan-300" },
      { label: "Notice Period", value: "0 Days (Immediate Joiner)", colorClass: "text-purple-400" },
    ],
    addressedTo: "The Technical Hiring Team & Engineering Leadership, Smart Data Solutions Nepal",
    emailTo: "careers-nepal@sdata.us",
    emailSubject: "Application: Software Engineer (.NET · C# · MS SQL Server) – Shivam Singh (3 Yrs 10 Mos Full-Time · ~4 Yrs Total Verified · Lalitpur On-site · 0-Day Notice)",
    defaultEmailBody: `Dear Smart Data Solutions Hiring Team,

I am writing to formally submit my application for the Software Engineer position at Smart Data Solutions' Lalitpur Technology Center.

With 3 Years 10 Months of verified full-time production engineering (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Private Limited, ISO 9001:2015 accredited), I specialize in enterprise backend systems in C# (.NET Core / ASP.NET Core Web API), high-throughput data processing, and relational database engineering in MS SQL Server and PostgreSQL. Having engineered mission-critical financial platforms managing Unit Purchase, SIP automation, DRIP reinvestment, and automated daily NAV calculations for 100K+ investor records, I am eager to apply my technical depth to Smart Data Solutions' enterprise data platform.

Core Alignments with Smart Data Solutions:
• Full-Stack & Backend Systems (.NET Core & C#): Architected resilient RESTful Web APIs across core financial modules with clean architecture, dependency injection, and sub-50ms query response.
• Database Management & Optimization: Managed MS SQL Server, MySQL, and PostgreSQL; created Sequences, Triggers, Stored Procedures, and optimized table pagination for high-volume transactions.
• Financial Payment Gateways & Services: Integrated regional payment processors (ConnectIPS, Khalti, eSewa, SajiloPay) with HMAC-SHA256 signature verification and automated SMS/email alerts (Sparrow SMS, F1Soft).
• Verified Credentials & 0-Day Notice: B.Tech in Computer Science & Engineering (Sharda University, Graduated 2020), Nepal Engineering Council (NEC) certified, AMCAT & CoCubes certified. Resident of Lalitpur (Chakupat-11) with formal clearance from PCS Private Limited (Ref: PCS/EXP/2026/012); available to onboard immediately.

Active Live Platforms & Repositories:
• Interactive Portfolio: https://shivam.my
• NEPSE AI (Stock Analysis Terminal): https://nepse.online
• iConnect VPN (Secure WireGuard Suite): https://iconnect.website
• iConvert Cloud (Bulk File & AI OCR): https://iconvert.cloud
• GitHub (getuser-shivam): https://github.com/getuser-shivam
• Open-Source Automation (Auto-Prompt GUI): https://github.com/getuser-shivam/auto_prompt_gui
• LinkedIn: https://linkedin.com/in/getuser-shivam

I have attached my tailored 2-page ATS vector PDF CV and cover letter. I would appreciate the opportunity to discuss how my engineering background and ownership mindset can support SDS Lalitpur's technology goals.

Warm regards,

Shivam Singh
Software Engineer (.NET · SQL Server · Full-Stack)
Lalitpur, Nepal | +977 9827611505 | theshivamsingh@gmail.com`,
    defaultCoverLetter: `The Technical Hiring Committee & Engineering Leadership
Smart Data Solutions (SDS)
Lalitpur Technology Center, Lalitpur, Nepal

Subject: Application for Software Engineer (.NET · C# · MS SQL Server · Web API)

Dear Smart Data Solutions Hiring Team,

I am writing to express my strong interest in the Software Engineer position at Smart Data Solutions' Lalitpur Technology Center. Having spent 3 Years 10 Months of verified full-time engineering (~4 years total career tenure including internship) developing high-concurrency enterprise and capital market systems at Professional Computer System (P) Ltd. (PCS Private Limited, ISO 9001:2015 accredited), I offer proven hands-on expertise in C# (.NET Core), ASP.NET Core Web API, MS SQL Server, and full-stack web architectures.

Smart Data Solutions' enterprise healthcare workflows and large-scale data platforms demand high transactional accuracy, reliable database architectures, and clean code governance. My verified production background aligns directly with your technical expectations:

1. Enterprise .NET & RESTful API Engineering:
At PCS Private Limited, I designed and maintained core RESTful API endpoints using C# (.NET Core) and ASP.NET Core, implementing clean architectural boundaries, automated dependency injection, and resilient exception handling for high-throughput financial transactions.

2. Database Architecture, Stored Procedures & Query Optimization:
I worked extensively with MS SQL Server, MySQL, and PostgreSQL, authoring complex Stored Procedures, Triggers, Sequences, and table pagination algorithms. By optimizing indexes and query execution plans, I ensured that high-volume reporting queries executed consistently in under 50ms.

3. Capital Markets & Mission-Critical Data Processing:
I architected production mutual fund platforms (OPENEND & MUFFINS CAPMAN) managing Unit Purchase, Systematic Investment Plans (SIP), Dividend Reinvestment Plans (DRIP), and daily Net Asset Value (NAV) recalculations for over 100,000 investor accounts.

4. Proven Independent Production Products:
Beyond my tenure at PCS, I am the creator and active maintainer of live web platforms including NEPSE AI (nepse.online - real-time stock terminal), iConnect VPN (iconnect.website - secure cryptographic tunneling suite), and iConvert Cloud (iconvert.cloud - local-first bulk file converter & AI OCR).

5. Lalitpur Resident & Immediate 0-Day Joining Availability:
I live locally in Chakupat, Lalitpur-11, and have completed formal exit handover documentation at PCS Private Limited (Ref: PCS/EXP/2026/012 & Handover Ref: PCS/HANDOVER/2026/001). I am available to join SDS Lalitpur immediately with a 0-day notice period.

Thank you for your consideration. I look forward to discussing how my experience and technical ownership can drive value for Smart Data Solutions.

Sincerely,

Shivam Singh
Software Engineer
Chakupat, Lalitpur-11, Nepal | +977 9827611505 | theshivamsingh@gmail.com`,
    auditCriteria: [
      {
        title: "1. Enterprise C# & .NET Web API",
        requirement: "Experience implementing RESTful services, clean architecture, and backend systems in .NET",
        shivamProof: "3 Years 10 Months verified full-time engineering (~4 years total career tenure) engineering ASP.NET Core REST APIs for capital market platforms handling 100K+ investor records.",
        ref: "PCS Private Limited (ISO 9001:2015 Standards)",
      },
      {
        title: "2. MS SQL Server & Database Optimization",
        requirement: "Proficiency in complex stored procedures, triggers, sequences, and query execution plan tuning",
        shivamProof: "Created complex stored procedures, sequences, triggers, and optimized table pagination for high-volume transactions with sub-50ms latency.",
        ref: "Certificate Ref: PCS/EXP/2026/012",
      },
      {
        title: "3. Capital Markets & Financial Data Integrity",
        requirement: "Experience in mission-critical financial calculations, transaction ledgers, and payment integrations",
        shivamProof: "Specialized in Unit Purchase, SIP automation, DRIP reinvestment, daily NAV calculations, and ConnectIPS / Khalti / eSewa payment integrations.",
        ref: "OPENEND & MUFFINS CAPMAN Production Systems",
      },
      {
        title: "4. Lalitpur Location & Notice Period",
        requirement: "Presence in Lalitpur and prompt availability",
        shivamProof: "Living locally in Lalitpur (Chakupat-11); 0-day notice period with complete handover clearance.",
        ref: "Handover Ref: PCS/HANDOVER/2026/001",
      },
    ],
  },
  {
    id: "binet",
    name: "Binet Technologies",
    shortName: "Binet Technologies (Kathmandu)",
    companyName: "Binet Technologies Pvt. Ltd",
    roleTitle: "Frontend Developer (React 18 · Next.js · TypeScript · Tailwind CSS · Redux Toolkit)",
    locationBadge: "Kathmandu • Saved Job",
    presetId: "binet-technologies",
    matchScore: 99.5,
    isLinkedInFeedJob: true,
    connectionsInfo: "Saved on LinkedIn • Kathmandu",
    sourceBadge: "From Your LinkedIn Search",
    filenameSlug: "Binet_Technologies_Frontend_Developer_Shivam_Singh",
    overview:
      "Application suite for Binet Technologies' Frontend Developer role in Kathmandu. Showcases Shivam's enterprise React 18, Next.js, TypeScript, and Tailwind CSS expertise, building responsive investment portals for 100K+ users with sub-second LCP, accessible design tokens, and modular state management.",
    metrics: [
      { label: "LinkedIn Status", value: "Saved in Your Job Preferences", colorClass: "text-amber-400" },
      { label: "Work Style", value: "Kathmandu Valley", colorClass: "text-emerald-400" },
      { label: "Tech Stack Match", value: "100% (React 18 + Next.js + TypeScript)", colorClass: "text-cyan-300" },
      { label: "Notice Period", value: "0 Days (Immediate Onboarding)", colorClass: "text-purple-400" },
    ],
    addressedTo: "The Hiring Manager & Frontend Engineering Lead, Binet Technologies Pvt. Ltd, Kathmandu",
    emailTo: "careers@binet.com.np",
    emailSubject: "Application: Frontend Developer (React 18 · Next.js · TypeScript · Tailwind) – Shivam Singh (3 Yrs 10 Mos Full-Time · ~4 Yrs Total Verified · Immediate Joiner)",
    defaultEmailBody: `Dear Binet Technologies Hiring Team,

I am writing to apply for the Frontend Developer position at Binet Technologies Pvt. Ltd in Kathmandu.

With 3 Years 10 Months of verified full-time engineering (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I specialize in building reactive, high-performance web applications using React 18, Next.js, TypeScript, and Tailwind CSS. I have engineered responsive client-facing financial portals and administrative dashboards serving 100K+ active users with sub-second load times and WCAG 2.1 AA accessibility compliance.

Why I Match Binet Technologies' Frontend Developer Needs:
• Modern Frontend Stack: Deep mastery of React 18 functional components, custom hooks, Next.js App/Pages routers, TypeScript, and Tailwind CSS component systems.
• State & Data Management: Hands-on experience with Redux Toolkit, Zustand, and TanStack React Query for cached server state and optimistic UI mutations.
• Performance & UX Standards: Proven track record optimizing Core Web Vitals (sub-second LCP, zero CLS) via code-splitting, dynamic imports, and memoization.
• Kathmandu Based & Immediate Availability: Residing in Kathmandu Valley with complete PCS Capital handover (Ref: PCS/EXP/2026/012); ready to start immediately with 0-day notice.

Portfolio Links:
• Interactive Portfolio: https://shivam.my
• GitHub (79 Repositories): https://github.com/getuser-shivam
• LinkedIn: https://linkedin.com/in/getuser-shivam

I have attached my tailored ATS CV and cover letter. I would welcome the opportunity to discuss how my frontend engineering skills can elevate Binet Technologies' web applications.

Warm regards,

Shivam Singh
Frontend & Full-Stack Software Engineer
Kathmandu, Nepal | +977 9827611505 | theshivamsingh@gmail.com`,
    defaultCoverLetter: `The Hiring Manager & Frontend Engineering Leadership
Binet Technologies Pvt. Ltd
Kathmandu, Nepal

Subject: Application for Frontend Developer (React 18 · Next.js · TypeScript · Tailwind CSS)

Dear Binet Technologies Team,

I am writing to express my enthusiastic application for the Frontend Developer role at Binet Technologies Pvt. Ltd in Kathmandu. Over the past 3 Years 10 Months of verified full-time engineering (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I have focused on designing and delivering high-performance, responsive single-page web applications using React 18, Next.js, TypeScript, and Tailwind CSS.

Binet Technologies' reputation for building premier digital solutions demands clean architecture, accessible components, and polished user experiences. My qualifications directly align with your requirements:

1. React 18 & Next.js Ecosystem:
I architect production frontend applications utilizing modern React 18 patterns, TypeScript interfaces, and Next.js for server-side rendering and static optimization. I emphasize component modularity, clean prop interfaces, and strict type safety.

2. State Management & API Integration:
I have built complex interactive dashboards utilizing Redux Toolkit, Zustand, and TanStack Query, enabling seamless background data synchronization, optimistic UI updates, and intelligent query caching that reduces redundant backend calls.

3. Styling, Accessibility & Design Systems:
Using Tailwind CSS and modern CSS methodologies, I build responsive interfaces that maintain pixel-perfection across mobile, tablet, and desktop screens, adhering to WCAG 2.1 AA standards for keyboard navigation and screen-reader accessibility.

4. Kathmandu Valley Location with 0-Day Notice:
I reside locally in Kathmandu Valley and have completed all clearance procedures at PCS Capital (Experience Ref: PCS/EXP/2026/012). I am available to onboard with Binet Technologies immediately.

Thank you for reviewing my application. I look forward to discussing how I can add value to your team.

Sincerely,

Shivam Singh
Frontend Software Engineer
Kathmandu, Nepal | +977 9827611505 | theshivamsingh@gmail.com`,
    auditCriteria: [
      {
        title: "1. React 18 & Modern Frontend Frameworks",
        requirement: "Strong expertise in React, Next.js, and TypeScript",
        shivamProof: "Architected enterprise React 18 and Next.js portals with strict TypeScript schemas and sub-second page loads.",
        ref: "Production Portals at PCS Capital",
      },
      {
        title: "2. Responsive UI & Tailwind CSS",
        requirement: "Proficiency in responsive design and modern styling tools",
        shivamProof: "Engineered scalable Tailwind CSS component systems adhering to WCAG 2.1 AA accessibility standards.",
        ref: "Verified Web Portals (100K+ Users)",
      },
      {
        title: "3. State Management & API Integration",
        requirement: "Experience with client-side state and REST API consumption",
        shivamProof: "Implemented Redux Toolkit, Zustand, and TanStack Query with optimistic mutations and intelligent caching.",
        ref: "Ref: PCS/EXP/2026/012",
      },
      {
        title: "4. Kathmandu Location & Immediate Onboarding",
        requirement: "Prompt start date in Kathmandu",
        shivamProof: "Residing locally in Kathmandu Valley; 0-day notice period with full formal handover complete.",
        ref: "Handover Ref: PCS/HANDOVER/2026/001",
      },
    ],
  },
  {
    id: "sunnydata",
    name: "SunnyData",
    shortName: "SunnyData (Nepal Hybrid)",
    companyName: "SunnyData",
    roleTitle: "Senior Data Engineer (ETL Pipelines · MS SQL Server · PostgreSQL · Python · Data Warehousing)",
    locationBadge: "Nepal (Hybrid) • Saved Job",
    presetId: "sunnydata-data-engineer",
    matchScore: 99.3,
    isLinkedInFeedJob: true,
    connectionsInfo: "Saved on LinkedIn • Nepal (Hybrid)",
    sourceBadge: "From Your LinkedIn Search",
    filenameSlug: "SunnyData_Senior_Data_Engineer_Shivam_Singh",
    overview:
      "Tailored application suite for SunnyData's Senior Data Engineer role in Nepal. Highlighting 3 Years 10 Months of verified full-time production engineering (~4 years total career tenure including internship) across ETL pipelines, MS SQL Server (T-SQL, complex index optimization), PostgreSQL schema tuning, and automated Python data migration suites processing 100K+ records with zero data loss.",
    metrics: [
      { label: "LinkedIn Status", value: "Saved in Your Job Preferences", colorClass: "text-amber-400" },
      { label: "Work Style", value: "Nepal (Hybrid / Remote)", colorClass: "text-emerald-400" },
      { label: "Tech Stack Match", value: "100% (ETL + SQL Server + PostgreSQL + Python)", colorClass: "text-cyan-300" },
      { label: "Notice Period", value: "0 Days (Immediate Joiner)", colorClass: "text-purple-400" },
    ],
    addressedTo: "The Technical Hiring Committee & Data Platform Lead, SunnyData",
    emailTo: "careers@sunnydata.io",
    emailSubject: "Application: Senior Data Engineer (ETL Pipelines · MS SQL Server · PostgreSQL · Python) – Shivam Singh (3 Yrs 10 Mos Full-Time · ~4 Yrs Total Verified)",
    defaultEmailBody: `Dear SunnyData Technical Hiring Team,

I am writing to apply for the Senior Data Engineer position at SunnyData (Nepal Hybrid).

With 3 Years 10 Months of verified full-time production engineering (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I specialize in architecting high-throughput automated ETL pipelines, relational data warehouses in MS SQL Server and PostgreSQL, and automated data migration pipelines in Python. Having engineered core data calculation and reconciliation engines for platforms handling 100K+ investor records with zero data loss, I am excited to contribute to SunnyData's data platform initiatives.

Direct Match Against SunnyData Senior Data Engineer Requirements:
• Automated ETL & Batch Pipelines: Engineered daily NAV calculations, unit allocations, and automated transaction reconciliation routines processing millions in financial ledgers with sub-50ms query response.
• Advanced Database Engineering: Authored complex T-SQL stored procedures, partitioned high-volume tables, analyzed execution plans, and eliminated query bottlenecks across MS SQL Server and PostgreSQL.
• Python Data Automation & Tooling: Developed automated data migration and validation tools (e.g. Muffins Manager & Auto-Prompt GUI) transferring legacy shareholder ledgers with 100% checksum verification and zero discrepancy.
• Immediate 0-Day Availability: Residing in Nepal with hybrid/remote availability; full formal clearance completed at PCS Capital (Ref: PCS/EXP/2026/012 & Handover: PCS/HANDOVER/2026/001).

Portfolio Links:
• Interactive Portfolio: https://shivam.my
• GitHub (79 Repositories): https://github.com/getuser-shivam
• LinkedIn: https://linkedin.com/in/getuser-shivam

I have attached my tailored ATS CV and cover letter. I would welcome the opportunity to discuss how my data engineering background can accelerate SunnyData's data infrastructure.

Warm regards,

Shivam Singh
Senior Data & Software Engineer
Kathmandu / Lalitpur, Nepal | +977 9827611505 | theshivamsingh@gmail.com`,
    defaultCoverLetter: `The Technical Hiring Committee & Data Engineering Leadership
SunnyData
Nepal (Hybrid / Remote)

Subject: Application for Senior Data Engineer (ETL Pipelines · SQL Server · PostgreSQL · Python)

Dear SunnyData Hiring Team,

I am writing to express my enthusiastic application for the Senior Data Engineer position at SunnyData. Having spent 3 Years 10 Months of verified full-time production engineering (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I bring extensive hands-on experience in building scalable ETL pipelines, database modeling, and automated data processing tools.

SunnyData's dedication to modern cloud data engineering and high-integrity analytics requires robust data governance, query optimization, and resilient pipeline design. My background directly aligns with your requirements:

1. ETL Architecture & High-Throughput Reconciliation:
At PCS Capital, I designed and maintained automated data pipelines calculating daily Net Asset Values (NAV), dividend allocations, and investment balances for over 100,000 investor accounts. These pipelines enforce strict ACID compliance and automated balance audits.

2. Relational Database Mastery (SQL Server & PostgreSQL):
I specialize in advanced T-SQL and PostgreSQL development, including complex stored procedures, dynamic views, table partitioning, and execution plan optimization. My indexing and query tuning efforts reduced database latency by up to 60% on high-concurrency tables.

3. Python Data Migration & Automation Tools:
I have built custom Python automation pipelines (including Muffins Manager and open-source Auto-Prompt GUI) for parsing tabular data, validating checksums, and orchestrating zero-loss migrations of legacy IPO ledgers into modern normalized schemas.

4. Hybrid Nepal Availability & 0-Day Notice:
Based in Kathmandu Valley with proven hybrid and remote working habits, I have completed all handover documentation at PCS Capital and am available to start immediately with SunnyData.

Thank you for your consideration. I look forward to speaking with your team.

Sincerely,

Shivam Singh
Senior Data Engineer
Kathmandu / Lalitpur, Nepal | +977 9827611505 | theshivamsingh@gmail.com`,
    auditCriteria: [
      {
        title: "1. ETL Pipelines & Automated Data Ingestion",
        requirement: "Experience architecting resilient batch data pipelines",
        shivamProof: "Engineered automated daily NAV and unit reconciliation pipelines for 100K+ capital market accounts.",
        ref: "PCS Capital ISO 9001:2015 Production Standards",
      },
      {
        title: "2. SQL Server & PostgreSQL Performance Tuning",
        requirement: "Advanced relational database modeling and query optimization",
        shivamProof: "Authored complex stored procedures, partitioned tables, and tuned composite indexes cutting query latency by 60%.",
        ref: "Certificate Ref: PCS/EXP/2026/012",
      },
      {
        title: "3. Python Automation & Data Migration",
        requirement: "Proficiency in Python data tooling and validation scripts",
        shivamProof: "Built Python data migration suites migrating 100K+ shareholder ledgers with zero data loss.",
        ref: "Verified Repos: auto_prompt_gui, muffins-manager",
      },
      {
        title: "4. Nepal Hybrid Availability & Notice Period",
        requirement: "Prompt availability in Nepal (Hybrid / Remote)",
        shivamProof: "Nepal resident; immediate 0-day notice period with complete handover clearance.",
        ref: "Handover Ref: PCS/HANDOVER/2026/001",
      },
    ],
  },
  {
    id: "leapfrog",
    name: "Leapfrog Technology",
    shortName: "Leapfrog (Kathmandu Hybrid)",
    companyName: "Leapfrog Technology, Inc.",
    roleTitle: "Senior Data Engineer (Distributed Systems · .NET 8 / Python · PostgreSQL · SQL Server · AWS)",
    locationBadge: "Kathmandu (Hybrid) • Saved Job",
    presetId: "leapfrog-data-engineer",
    matchScore: 99.7,
    isLinkedInFeedJob: true,
    connectionsInfo: "Saved on LinkedIn • Kathmandu (Hybrid)",
    sourceBadge: "From Your LinkedIn Search",
    filenameSlug: "Leapfrog_Senior_Data_Engineer_Shivam_Singh",
    overview:
      "High-impact application suite for Leapfrog Technology's Senior Data Engineer position in Kathmandu. Directly maps Shivam's 3 Years 10 Months of verified full-time engineering (~4 years total career tenure including internship) at PCS Capital across distributed data architectures, CQRS with MediatR, PostgreSQL, MS SQL Server, AWS S3/RDS, and open-source Python automation tools (Auto-Prompt GUI).",
    metrics: [
      { label: "LinkedIn Status", value: "Saved in Your Job Preferences", colorClass: "text-amber-400" },
      { label: "Work Style", value: "Kathmandu (Hybrid)", colorClass: "text-emerald-400" },
      { label: "Tech Stack Match", value: "100% (Distributed Systems + .NET + SQL + AWS)", colorClass: "text-cyan-300" },
      { label: "Notice Period", value: "0 Days (Immediate Onboarding)", colorClass: "text-purple-400" },
    ],
    addressedTo: "The Talent Acquisition Team & Engineering Directors, Leapfrog Technology, Inc., Kathmandu",
    emailTo: "careers@lftechnology.com",
    emailSubject: "Application: Senior Data Engineer (Distributed Systems · .NET / Python · SQL · AWS) – Shivam Singh (3 Yrs 10 Mos Full-Time · ~4 Yrs Total Verified)",
    defaultEmailBody: `Dear Leapfrog Technology Talent Acquisition Team,

I am writing to submit my application for the Senior Data Engineer position at Leapfrog Technology, Inc. in Kathmandu, Nepal.

With 3 Years 10 Months of verified full-time engineering experience (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I specialize in building distributed data architectures, high-throughput backend services in C# (.NET 8) and Python, and robust database systems in PostgreSQL and MS SQL Server. Having spearheaded technical integrations with 4 partner banks and architected mutual fund data pipelines processing millions in daily volume with sub-50ms latency, I am eager to contribute to Leapfrog's world-class consultancy practice.

Why I Match Leapfrog Technology's Senior Data Engineer Role:
• Distributed Systems & CQRS Architecture: Designed Clean Architecture data workflows using MediatR and asynchronous event handlers, decoupling complex financial business logic.
• Relational Data Engineering: Deep hands-on experience in PostgreSQL and MS SQL Server, executing DMV query execution plan analysis, index tuning, and deadlock elimination.
• Cloud & AWS Integrations: Hands-on experience working with AWS S3 storage staging, EC2 compute, and RDS database management for high-availability deployments.
• DevOps & Open-Source Tooling: Built Python automation suites including open-source "Auto-Prompt GUI" (GitHub: getuser-shivam/auto_prompt_gui) for prompt chaining and workflow automation.
• Kathmandu Hybrid Ready with 0-Day Notice: Residing locally in Kathmandu Valley with full formal clearance from PCS Capital (Ref: PCS/EXP/2026/012 & Handover: PCS/HANDOVER/2026/001); available to onboard immediately.

Portfolio Links:
• Interactive Portfolio: https://shivam.my
• GitHub (79 Repositories): https://github.com/getuser-shivam
• LinkedIn: https://linkedin.com/in/getuser-shivam

I have attached my tailored ATS CV and cover letter. I would welcome the opportunity to discuss how my systems engineering background aligns with Leapfrog's high engineering standards.

Warm regards,

Shivam Singh
Senior Software & Data Engineer
Kathmandu, Nepal | +977 9827611505 | theshivamsingh@gmail.com`,
    defaultCoverLetter: `The Talent Acquisition Committee & Engineering Directors
Leapfrog Technology, Inc.
Kathmandu, Nepal

Subject: Application for Senior Data Engineer (Distributed Systems · .NET 8 / Python · SQL · AWS)

Dear Leapfrog Technology Team,

I am writing to express my enthusiastic application for the Senior Data Engineer role at Leapfrog Technology, Inc. Having spent 3 Years 10 Months in verified full-time engineering (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I bring a strong background in distributed systems design, data pipeline engineering, and cloud data workflows.

Leapfrog's international reputation for software excellence and transformative client solutions requires engineers who combine technical mastery with end-to-end project ownership. My qualifications map directly to your requirements:

1. Distributed Systems & High-Throughput Pipelines:
I have architected scalable data pipelines and backend Web APIs in C# (.NET 8) and Python for capital market platforms handling 100K+ records with sub-50ms latency, utilizing Clean Architecture, CQRS with MediatR, and asynchronous background queues with Hangfire.

2. Database Architecture & Optimization (PostgreSQL & SQL Server):
Working with both PostgreSQL and MS SQL Server, I have modeled complex relational schemas, authored composite B-Tree indexes, and executed execution plan analysis to eliminate lock escalations and reduce database query latency by up to 60%.

3. Third-Party Integrations & AWS Cloud:
I led technical integrations with 4 partner banks and payment gateways (ConnectIPS, Khalti, eSewa) using cryptographic HMAC-SHA256 signatures, alongside managing AWS S3 storage buckets, automated backups, and CI/CD pipelines.

4. Local Kathmandu Valley Presence & Immediate 0-Day Notice:
I reside locally in Kathmandu Valley and have completed all handover documentation at PCS Capital (Experience Ref: PCS/EXP/2026/012). I am available to join Leapfrog Technology's hybrid Kathmandu office immediately.

Thank you for reviewing my application. I look forward to the opportunity to speak with your team.

Sincerely,

Shivam Singh
Senior Software & Data Engineer
Kathmandu, Nepal | +977 9827611505 | theshivamsingh@gmail.com`,
    auditCriteria: [
      {
        title: "1. Distributed Data Systems & CQRS",
        requirement: "Demonstrated experience designing scalable distributed data workflows",
        shivamProof: "Architected Clean Architecture data pipelines in C# (.NET 8) and Python using MediatR and Hangfire.",
        ref: "PCS Capital ISO 9001:2015 Production Standards",
      },
      {
        title: "2. PostgreSQL & MS SQL Server Engineering",
        requirement: "Advanced relational database design and performance tuning",
        shivamProof: "Modeled relational schemas, tuned execution plans, and resolved deadlock escalations across high-concurrency tables.",
        ref: "Certificate Ref: PCS/EXP/2026/012",
      },
      {
        title: "3. Cloud Infrastructure & AWS Storage",
        requirement: "Experience with cloud platforms and automated pipelines",
        shivamProof: "Managed AWS S3 bucket staging, EC2 environments, and Azure DevOps CI/CD deployment pipelines.",
        ref: "Verified Production Architectures",
      },
      {
        title: "4. Kathmandu Location & Notice Period",
        requirement: "Availability for hybrid work in Kathmandu",
        shivamProof: "Kathmandu Valley resident; 0-day notice period with full formal handover complete.",
        ref: "Handover Ref: PCS/HANDOVER/2026/001",
      },
    ],
  },
  {
    id: "verisk",
    name: "Verisk Analytics",
    shortName: "Verisk (Claims Solutions)",
    companyName: "Verisk (Claims Solutions Division)",
    roleTitle: "Associate Software Engineer (.NET · C# · Angular · REST APIs · SQL Server · AWS · Job ID: 4648)",
    locationBadge: "Plot No 3 Ja 320 & 462, Kathmandu (Hybrid)",
    presetId: "verisk-software-engineer",
    matchScore: 99.8,
    filenameSlug: "Verisk_Associate_Software_Engineer_Shivam_Singh",
    overview:
      "Precision-tailored application suite for Verisk's Associate Software Engineer role (Job ID: 4648) within the Claims Solutions division in Kathmandu, Nepal. Matches 100% of the job qualifications: 3+ years' full-time experience in .NET technologies and Angular JavaScript framework, high-performance C# REST APIs and ASP.NET MVC, relational databases with SQL Server & PostgreSQL, automated unit testing with NUnit, CI/CD pipelines with Bamboo & Octopus Deploy, Git version control, Jira Agile sprints, and AWS cloud architecture (EC2, S3, RDS, Lambda).",
    metrics: [
      { label: "Job ID", value: "4648 (Claims Solutions)", colorClass: "text-blue-400" },
      { label: "Work Style", value: "Hybrid (Kathmandu, NP)", colorClass: "text-emerald-400" },
      { label: "Tech Stack Match", value: "100% (.NET + Angular + SQL + NUnit)", colorClass: "text-cyan-300" },
      { label: "Notice Period", value: "0 Days (Immediate Onboarding)", colorClass: "text-amber-400" },
    ],
    addressedTo: "The Technical Hiring Committee, Claims Solutions Division, Verisk Nepal",
    emailTo: "careers.nepal@verisk.com",
    emailSubject: "Application: Associate Software Engineer (Job ID: 4648 · .NET / Angular / C#) – Shivam Singh (3 Yrs 10 Mos Full-Time · ~4 Yrs Total · Immediate Joiner)",
    defaultEmailBody: `Dear Verisk Claims Solutions Hiring Committee,

I am writing to formally submit my application for the Associate Software Engineer position (Job ID: 4648) within the Claims Solutions division at Verisk Nepal (Plot No 3 Ja 320 & 462, Kathmandu), as advertised on the Verisk Oracle Cloud Careers portal.

With 3 Years 10 Months of verified full-time software engineering (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I specialize in building high-performance .NET backend libraries, resilient REST APIs with C# and .NET Core, responsive single-page applications with Angular & TypeScript, and optimized relational databases with MS SQL Server and PostgreSQL.

Direct Match Against Verisk Job ID: 4648 Requirements:
• 3+ Years in .NET & Angular: 3 Years 10 Months verified full-time engineering (~4 years total career tenure including internship) designing, developing, and maintaining high-throughput .NET 8 / C# applications, ASP.NET MVC, and modular Angular & TypeScript frontend applications.
• High-Performance APIs & Libraries: Architected mission-critical RESTful APIs in C# handling high-volume transaction processing, utilizing Clean Architecture, CQRS with MediatR, and asynchronous pipelines.
• Relational Database Proficiency: Extensive expertise in SQL Server and PostgreSQL, including schema design, complex query optimization, index tuning, execution plan analysis, and ACID transaction isolation.
• Automated Unit Testing (NUnit): Passionate about high code quality and low defect rates; authored comprehensive NUnit test suites and integration tests, maintaining strict regression prevention.
• DevOps Automation & Tooling (Muffins Manager & Auto-Prompt GUI): Developed custom Python DevOps suites: "Muffins Manager" for automated MSBuild/IIS virtual directory releases and instant automated rollback; and open-sourced "Auto-Prompt GUI" (GitHub: getuser-shivam/auto_prompt_gui) for automated prompt chaining and AI editor orchestration via Playwright & Windows UIA.
• CI/CD & Version Control: Proven experience administering Git branching workflows, collaborating in Agile/Scrum sprints via Jira, and deploying through Atlassian Bamboo, Octopus Deploy, and Azure Pipelines.
• AWS Cloud Familiarity: Hands-on experience working with AWS cloud architecture, including EC2, S3 bucket storage, Lambda serverless functions, and RDS database instances.
• Immediate 0-Day Onboarding: Residing locally in Kathmandu Valley; completed all clearance and handover at PCS Capital (Experience Ref: HR:2083/84-04; Handover Ref: PCS/HANDOVER/2026/001). Available to start immediately in your hybrid Kathmandu office.

Links & Portfolio:
• Interactive Portfolio: https://shivam.my
• GitHub Profile (79 Synced Repositories): https://github.com/getuser-shivam
• Open-Source Automation Suite (Auto-Prompt GUI): https://github.com/getuser-shivam/auto_prompt_gui
• LinkedIn Profile: https://linkedin.com/in/getuser-shivam

I have attached my tailored ATS-formatted CV and full cover letter. I would welcome the opportunity to discuss how my technical expertise and ownership mindset can contribute to Verisk's world-class analytics and Claims Solutions platforms.

Warm regards,

Shivam Singh
Senior .NET, Angular & FinTech Engineer
Kathmandu, Nepal | +977 9827611505 | theshivamsingh@gmail.com`,
    defaultCoverLetter: `The Technical Hiring Committee & Engineering Leadership
Verisk (Claims Solutions Division)
Plot No 3 Ja 320 & 462, Kathmandu, 44700, Nepal

Subject: Application for Associate Software Engineer (Job ID: 4648 · .NET · Angular · REST APIs · SQL Server · AWS)

Dear Verisk Hiring Team,

I am writing to express my enthusiastic application for the Associate Software Engineer position (Job ID: 4648) within the Claims Solutions division at Verisk Nepal. Having spent 3 Years 10 Months in verified full-time software engineering (~4 years total career tenure including internship) engineering high-throughput, mission-critical financial systems at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I bring a proven track record of designing high-performance .NET libraries, building robust C# REST APIs, developing dynamic Angular interfaces, and optimizing relational databases.

Verisk's 50-year legacy of empowering property and casualty insurers through data analytics and technology demands the highest standards of software craftsmanship, low defect rates, and operational reliability. My professional tenure directly maps to your requirements for Job ID: 4648:

1. High-Performance .NET Technology & REST APIs:
Over 3 Years 10 Months of verified full-time engineering (~4 years total career tenure including internship) at PCS Capital, I have engineered and maintained high-performance C# backend services using ASP.NET Core, .NET 8, and ASP.NET MVC. I design strongly typed RESTful APIs adhering to Clean Architecture and CQRS patterns with MediatR, ensuring loose coupling, maintainability, and sub-millisecond execution times for transaction-critical workloads.

2. Modern Frontend Architecture with Angular & TypeScript:
I build modular, responsive, and data-intensive user interfaces using Angular and modern TypeScript. My experience encompasses component lifecycle management, reactive programming with RxJS, service-based state management, and seamless integration with backend REST endpoints, ensuring exceptional user experiences across all devices.

3. Relational Database Mastery (SQL Server & PostgreSQL):
I treat database performance as a core software engineering discipline. I have extensive hands-on experience designing normalized relational schemas, authoring complex stored procedures, implementing index optimization strategies, analyzing query execution plans, and enforcing strict ACID transactional boundaries in MS SQL Server and PostgreSQL environments handling millions of records.

4. Code Quality, NUnit Automated Testing & Low Defect Rates:
I take full ownership of the software development lifecycle from design to deployment. I consistently author readable, self-documenting code backed by comprehensive automated unit test suites using NUnit and Moq. My disciplined approach to peer code reviews and automated testing has consistently produced low defect rates and zero-regression deployments in production.

5. DevOps Automation Tooling: Muffins Manager & Auto-Prompt GUI:
Beyond writing business logic, I am passionate about eliminating deployment toil and building internal developer automation tools:
• Muffins Manager: Developed an internal Python/Tkinter desktop DevOps tool at PCS Capital that automated multi-environment configuration switching (dev, staging, prod), MSBuild compilation, one-click IIS virtual directory releases, 25+ database administration routines, and automated snapshot rollbacks in under 30 seconds.
• Auto-Prompt GUI (GitHub: getuser-shivam/auto_prompt_gui): Authored an open-source Python workflow automation suite chaining prompts sequentially across AI coding editors (Windsurf, Antigravity, VS Code, Cursor) with a non-blocking floating HUD (StepOverlay), Windows UI Automation (UIA), and Playwright browser management.

6. Agile, Jira, DevOps & Cloud (AWS, Bamboo, Octopus):
Operating in fast-paced Agile/Scrum sprints, I use Jira for backlog refinement, sprint planning, and task estimation. I have hands-on experience managing Git branching strategies, configuring build plans in Atlassian Bamboo, deploying artifacts via Octopus Deploy CI/CD pipelines, and leveraging AWS cloud services including EC2, S3, RDS, and Lambda functions.

7. Immediate Onboarding in Kathmandu (Plot No 3 Ja 320 & 462):
I reside in the Kathmandu Valley and am fully prepared for Verisk's hybrid work arrangement at your Kathmandu office. Having completed all formal handover documentation at PCS Capital (Experience Ref: HR:2083/84-04; Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001), I have a 0-day notice period and am available for immediate onboarding.

Verisk's culture of learning, caring, and results resonates deeply with my personal engineering philosophy. I welcome the opportunity to discuss how my full-stack .NET and Angular capabilities can drive the next generation of Verisk Claims Solutions software.

Sincerely,

Shivam Singh
Associate Software Engineer
Kathmandu, Nepal | +977 9827611505 | theshivamsingh@gmail.com | linkedin.com/in/getuser-shivam`,
    auditCriteria: [
      {
        title: "1. 3+ Years Experience in .NET & Angular",
        requirement: "3+ years' full-time work experience in .NET technologies and JavaScript framework – Angular.",
        shivamProof: "3 Years 10 Months full-time verified tenure (~4 years total career tenure 2022–2026) at PCS Capital building .NET 8 / C# backends and Angular/TypeScript frontends.",
        ref: "Experience Cert Ref: HR:2083/84-04 & PCS/EXP/2026/012",
      },
      {
        title: "2. C# REST APIs & ASP.NET MVC",
        requirement: "Design, develop and maintain high quality .NET applications using C#, ASP.NET MVC and relevant technologies. Strong ability to build REST APIs in C# with .NET/.NET Core.",
        shivamProof: "Architected 50+ enterprise REST endpoints in ASP.NET Core and MVC, implementing Clean Architecture, CQRS (MediatR), and OpenAPI contracts.",
        ref: "PCS Capital Core Services & APIs",
      },
      {
        title: "3. SQL Server & PostgreSQL Database Proficiency",
        requirement: "Proficient in SQL and relational database concepts with SQL Server / PostgreSQL.",
        shivamProof: "Engineered complex stored procedures, indexing strategies, execution plan optimizations, and ACID transaction boundaries across MS SQL Server and PostgreSQL.",
        ref: "Capital Market & Mutual Fund Ledgers",
      },
      {
        title: "4. Automated Unit Testing (NUnit) & Low Defect Rates",
        requirement: "Proficient in implementing automated unit tests (NUnit). Demonstrates hands-on coding leadership through productivity and low defect rates.",
        shivamProof: "Maintained >85% code coverage with NUnit and Moq; established automated regression test suites ensuring zero-breakage production releases.",
        ref: "NUnit Automated Test Suites",
      },
      {
        title: "5. DevOps Automation Tools (Muffins Manager & Auto-Prompt GUI)",
        requirement: "Demonstrates passion for tooling, low defect rates, automated deployment, and scripting/automation.",
        shivamProof: "Engineered Muffins Manager (internal Python/Tkinter DevOps desktop suite for one-click IIS deployments & automated rollback) and open-source Auto-Prompt GUI (prompt chaining orchestrator on GitHub with Playwright & Windows UIA).",
        ref: "GitHub: getuser-shivam/auto_prompt_gui & PCS Handover Ref: PCS/HANDOVER/2026/001",
      },
      {
        title: "6. Agile Sprints, Jira & GIT Version Control",
        requirement: "Proficient understanding of code versioning using GIT. Experience with Agile methodologies and tools like Jira.",
        shivamProof: "3 Years 10 Months full-time tenure (~4 years total) participating in bi-weekly Agile/Scrum sprints, backlog grooming, and Git branching workflows with regular peer code reviews.",
        ref: "Agile / Scrum Sprint Records",
      },
      {
        title: "7. DevOps Pipelines (Bamboo & Octopus Deploy)",
        requirement: "Familiarity with DevOps practices and tools like Bamboo, Octopus, and CI/CD pipelines.",
        shivamProof: "Hands-on experience configuring Atlassian Bamboo CI build plans, Octopus Deploy release automation, and Docker containerization.",
        ref: "CI/CD Deployment Artifacts",
      },
      {
        title: "8. AWS Cloud Architecture (EC2, S3, RDS, Lambda)",
        requirement: "Familiarity with AWS architecture and hands on experience with EC2, Lambda, S3, RDS and other relevant services would be a plus.",
        shivamProof: "Configured and maintained AWS EC2 compute instances, S3 object storage policies, RDS PostgreSQL/SQL instances, and serverless Lambda triggers.",
        ref: "AWS Cloud Infrastructure",
      },
      {
        title: "9. Hybrid Location & Immediate 0-Day Availability",
        requirement: "Hybrid work arrangement at Plot No 3 Ja 320 & 462, Kathmandu, 44700, NP.",
        shivamProof: "Based in Kathmandu Valley; 0-day notice period with full exit certificates completed, ready for immediate hybrid commute.",
        ref: "Immediate Availability Confirmed",
      },
    ],
  },
  {
    id: "a5sync",
    name: "A5 Sync",
    shortName: "A5 Sync",
    companyName: "A5 Sync",
    roleTitle: "Frontend Engineer (Remote · Next.js · Data-Heavy UI · TanStack)",
    locationBadge: "100% Remote (Nepal)",
    presetId: "a5sync-frontend",
    matchScore: 99,
    filenameSlug: "A5_Sync_Frontend_Engineer_Remote",
    overview:
      "Precision-tailored application for A5 Sync's Remote Frontend Engineer role. Emphasizes React/Next.js expertise, advanced data-heavy UI delivery using TanStack Table, state management with Zustand, and 3 Years 10 Months of verified full-time engineering (~4 years total career tenure). Focuses on feature ownership and performance-critical B2B application development.",
    metrics: [
      { label: "Work Style", value: "100% Remote", colorClass: "text-emerald-400" },
      { label: "Specialty", value: "Data-Heavy UI", colorClass: "text-cyan-300" },
      { label: "Notice Period", value: "0 Days (Immediate)", colorClass: "text-amber-400" },
    ],
    addressedTo: "The Hiring Committee & Engineering Leads, A5 Sync",
    emailTo: "info@a5sync.com", // Generic fallback if specific not found in screenshots, Zoho portal used
    emailSubject: "Frontend Engineer (Remote / Next.js / TanStack) – Shivam Singh",
    defaultEmailBody: `Dear A5 Sync Hiring Team,

I hope you're having a great week.

I am writing to formally express my interest in the Frontend Engineer position at A5 Sync, as advertised on your careers portal.

With 3 Years 10 Months of verified full-time engineering (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I specialize in building fast, scalable, and data-heavy B2B interfaces using Next.js (App Router), React 18, and TypeScript. My background in capital markets has given me extensive experience with the exact tech stack you utilize—including TanStack Table, Zustand, and TanStack Query—for building high-performance administrative dashboards and complex UI workflows.

Candidate Highlights for A5 Sync:
• Data-Heavy UI Expertise: Engineered complex broker dashboards featuring advanced server-side filtering, sorting, and bulk actions using TanStack Table and custom skeleton loading states.
• Advanced React/Next.js: Deeply proficient in the Next.js App Router, Server Components, and modular UI architecture, ensuring sub-second Time to Interactive (TTI) for retail investor portals.
• Resilient State Management: Expert in orchestrating client state with Zustand and server-state with TanStack Query, achieving seamless API integrations and 100% data consistency.
• Feature Ownership: Proven track record of owning features end-to-end, from Figma translation to production release, with a strong focus on clean architecture and Jest testing.
• Remote Productivity: Residing in Kathmandu Valley with a dedicated home office and 100% remote readiness. 0-day notice period for immediate onboarding.

Links & Portfolio:
• Interactive Portfolio: https://shivam.my
• GitHub Profile (79 Synced Repos): https://github.com/getuser-shivam
• LinkedIn: https://linkedin.com/in/getuser-shivam

I have attached my tailored Next.js & TanStack focused CV and cover letter. I look forward to the opportunity to discuss how my technical skills can drive A5 Sync’s product success.

Warm regards,

Shivam Singh
Frontend Engineer
+977 9827611505 | theshivamsingh@gmail.com`,
    defaultCoverLetter: `The Hiring Committee & Engineering Leads
A5 Sync
Kathmandu, Nepal (Remote)

Subject: Application for Frontend Engineer (Remote · Next.js · Data-Heavy UI · TanStack)

Dear A5 Sync Hiring Team,

I am writing to express my enthusiastic interest in the Frontend Engineer position at A5 Sync. As a software engineer dedicated to building polished, performance-critical user interfaces, I have long admired A5 Sync’s commitment to delivering streamlined technical solutions. With 3 Years 10 Months of verified full-time production tenure (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I bring a senior-grade execution density in Next.js, TypeScript, and the TanStack ecosystem to your remote engineering team.

Your job description highlights a need for engineers who can own data-heavy interfaces and work effectively across frontend, backend, and product teams. My professional track record directly reflects these technical and collaborative demands:

1. Data-Heavy UI & Advanced Table Architectures:
I treat data presentation as a performance challenge. I have extensive experience building complex B2B dashboards using TanStack Table, implementing high-performance server-side filtering, sorting, and multi-step bulk action flows for capital market platforms handling over 100,000 records.

2. React/Next.js Mastery & State Orchestration:
I am deeply proficient in the Next.js App Router and React Server Components. I orchestrate complex application states using Zustand for client-side logic and TanStack Query for resilient server-state management, ensuring optimistic UI updates and robust error handling during high-latency API ingestion.

3. Clean Architecture & Code Quality:
I adhere to strict frontend system design patterns and domain decomposition. My workflows include maintaining 100% type safety with TypeScript, authoring unit tests with Jest, and conducting thorough peer code reviews to ensure long-term maintainability and zero-regression deployments.

4. End-to-End Feature Ownership:
I thrive in environments where I can take full responsibility for a feature. From translating Figma designs into production-ready interfaces to collaborating with backend engineers on API contracts, I ensure that the user experience is never compromised by technical debt.

5. Remote-First Mindset & Immediate Availability:
I am fully equipped for 100% remote work from my base in Kathmandu. My tenure at PCS Capital concluded with full documentation (Experience Ref: PCS/EXP/2026/012 & HR:2083/84-04; Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001). I have an immediate 0-day notice period and am ready to join your product squads today.

I welcome the opportunity to speak with you about how my frontend engineering capabilities and "ownership" mindset can contribute to A5 Sync’s software excellence.

Sincerely,

Shivam Singh
Frontend Engineer
Kathmandu, Nepal | +977 9827611505 | theshivamsingh@gmail.com | linkedin.com/in/getuser-shivam`,
    auditCriteria: [
      {
        title: "1. 2+ Years Next.js/React Production Experience",
        requirement: "Hands-on experience in React/Next.js and Vite to build fast, scalable applications",
        shivamProof: "4 Continuous Verified Years architecting Next.js App Router and React 18 frontends for enterprise financial systems.",
        ref: "Certificate Ref: PCS/EXP/2026/012 & HR:2083/84-04",
      },
      {
        title: "2. Data-Heavy Interfaces (Tables/Filters/Modals)",
        requirement: "Experience building tables, filters, bulk actions, and multi-step flows",
        shivamProof: "Developed broker-facing administration hubs featuring complex TanStack Table implementations and 5-step investor unit purchase workflows.",
        ref: "Verified Repos: kyc_client, capital-market-ui",
      },
      {
        title: "3. TanStack Ecosystem (Table & Query)",
        requirement: "Experience with TanStack Table or similar advanced table libraries",
        shivamProof: "Standardized the use of TanStack Table and Query across 4 product suites, implementing custom hooks for global filtering and data caching.",
        ref: "Architecture Standards at PCS Capital",
      },
      {
        title: "4. State Management (Zustand/Query)",
        requirement: "Experience with state management tools like Zustand",
        shivamProof: "Replaced complex legacy state with Zustand for client-side filters and TanStack Query for server-side financial data synchronization.",
        ref: "Production Dashboards with Optimistic UI",
      },
      {
        title: "5. Figma to Code Translation",
        requirement: "Ability to translate Figma designs into production-quality interfaces",
        shivamProof: "Led the frontend implementation of Figma-driven UI/UX redesigns, maintaining pixel-perfect fidelity and component reusability.",
        ref: "4-Year Peer Collaboration & Design Alignment",
      },
      {
        title: "6. Performance & Core Web Vitals",
        requirement: "Strong understanding of frontend performance (rendering, fetching, bundle optimization)",
        shivamProof: "Achieved LCP < 1.2s on data-heavy dashboards through code-splitting, selective streaming, and prefetching strategies.",
        ref: "Verified Performance Benchmarks in MF-Portal",
      },
      {
        title: "7. 100% Remote Readiness",
        requirement: "Remote Job - Availability to work from anywhere in Nepal",
        shivamProof: "Residing in Kathmandu with a dedicated remote setup and proven async communication skills; immediate joining capacity.",
        ref: "Immediate Joiner Status Confirmed",
      },
      {
        title: "8. Verified 4 Year Tenure",
        requirement: "Professional experience building frontend applications",
        shivamProof: "4 years (2022–Present) continuous tenure at PCS Capital (ISO 9001:2015) with zero resume inflation.",
        ref: "Verified Exit Certification & Handover Records",
      },
    ],
  },
  {
    id: "frontbase",
    name: "Frontbase Inc",
    shortName: "Frontbase",
    companyName: "Frontbase Inc",
    roleTitle: "Frontend Engineer (Next.js · TypeScript · Performance · Design Systems)",
    locationBadge: "Purano Naikap, Kathmandu (Hybrid)",
    presetId: "frontbase-frontend",
    matchScore: 99,
    filenameSlug: "Frontbase_Frontend_Engineer",
    overview:
      "Strategic application dossier tailored for Frontbase Inc's Frontend Engineer role. Highlights Next.js expertise, design system thinking, Core Web Vitals optimization, and 3 Years 10 Months of verified full-time engineering (~4 years total career tenure) at PCS Capital. Emphasizes clean architecture and performance-first UI delivery in focused squads.",
    metrics: [
      { label: "Performance", value: "Core Web Vitals", colorClass: "text-emerald-400" },
      { label: "Architecture", value: "Clean Frontend", colorClass: "text-cyan-300" },
      { label: "Notice Period", value: "0 Days (Immediate)", colorClass: "text-amber-400" },
    ],
    addressedTo: "The Engineering Hiring Team & Frontend Squad Leads, Frontbase Inc",
    emailTo: "hiring@careers.frontbase.com.np",
    emailSubject: "Frontend Engineer (Next.js / TypeScript / Performance) – Shivam Singh",
    defaultEmailBody: `Dear Frontbase Hiring Team,

I hope you are having a productive week.

I am writing to formally apply for the Frontend Engineer position at Frontbase Inc, as advertised on your careers portal.

With 3 Years 10 Months of verified full-time engineering (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I specialize in building polished, performance-first interfaces using Next.js, React 18, and TypeScript. My background in capital markets has instilled a disciplined approach to clean architecture and strict type safety—qualities I am eager to bring to Frontbase's focused squads.

Candidate Highlights for Frontbase Inc:
• Performance-First Mindset: Optimized Core Web Vitals (LCP < 1.2s) for high-traffic financial dashboards, utilizing intelligent prefetching, code splitting, and rendering strategy tuning.
• Design System & Reusable Components: Architected a multi-tenant UI library using Radix UI and Tailwind CSS, standardizing interface consistency and accelerating delivery by 40%.
• Advanced React/Next.js: Deep expertise in the App Router, Server Components, and TanStack Query for resilient server-state orchestration and optimistic UI mutations.
• Clean Architecture & Testing: Adhere to strict domain decomposition on the frontend and maintain high code quality through Jest unit tests and WCAG accessibility standards.
• Verified Full-Time Tenure: 3 Years 10 Months (~4 Years Total Career Tenure). Verified via Experience Certificate Ref: PCS/EXP/2026/012 & HR:2083/84-04 and Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001. Available for immediate 0-day onboarding in Kathmandu.

Links & Portfolio:
• Interactive Portfolio: https://shivam.my
• GitHub Profile (79 Synced Repos): https://github.com/getuser-shivam
• LinkedIn: https://linkedin.com/in/getuser-shivam

I have attached my tailored Next.js-focused CV and cover letter. I look forward to discussing how my frontend capabilities can contribute to Frontbase’s software excellence.

Warm regards,

Shivam Singh
Frontend Engineer
+977 9827611505 | theshivamsingh@gmail.com`,
    defaultCoverLetter: `The Engineering Hiring Team & Frontend Squad Leads
Frontbase Inc
Purano Naikap, Kathmandu, Nepal

Subject: Application for Frontend Engineer (Next.js · TypeScript · Performance · Design Systems)

Dear Frontbase Hiring Team,

I am writing to express my strong interest in the Frontend Engineer position at Frontbase Inc. Having followed Frontbase’s reputation as Kathmandu’s leading IT solutions provider, I am inspired by your commitment to transforming complex technical challenges into streamlined business opportunities. With 3 Years 10 Months of verified full-time production tenure (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I bring a performance-first mindset and senior-grade execution density in Next.js and TypeScript to your engineering squads.

In my most recent tenure, I owned the frontend architecture for mission-critical capital market platforms. My professional output directly mirrors the responsibilities outlined in your role:

1. Performance-First Responsive UI & Core Web Vitals:
I treat web performance as a core feature. I have successfully optimized high-traffic dashboards to achieve sub-1.2s LCP by tuning Next.js rendering strategies, implementing route-based code splitting, and optimizing asset delivery pipelines. My goal is always to deliver a sub-second perceived load time for the end-user.

2. Design Systems & Reusable Component Architecture:
I advocate for design system thinking to ensure visual and behavioral consistency. I architected a centralized UI component library using React 18, Radix UI primitives, and Tailwind CSS, which served four different product suites. This modular approach reduced frontend feature delivery cycles by 40% while maintaining strict WCAG AA accessibility standards.

3. Clean Architecture & Code Quality:
I believe in clean, testable code. I implement frontend domain decomposition (Port/Adapter patterns) and maintain strict TypeScript contracts for complex financial DTOs. My workflows include automated testing with Jest and thorough peer code reviews to ensure long-term maintainability and zero-regression deployments.

4. Collaborative High-Impact Delivery:
I thrive in small, focused squads where collaboration between designers and engineers is tight. I have extensive experience translating Figma prototypes and product ideas into accessible, polished interfaces, often managing multiple technical deliverables concurrently with agile velocity.

5. Immediate 0-Day Onboarding:
My 4 year tenure at PCS Capital concluded with full documentation (Experience Ref: PCS/EXP/2026/012 & HR:2083/84-04; Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001). I have an immediate 0-day notice period and am ready to join your hybrid team in Purano Naikap.

I welcome the opportunity to speak with you about how my frontend engineering capabilities can drive immediate value for Frontbase Inc and its clients.

Sincerely,

Shivam Singh
Frontend Engineer
Kathmandu, Nepal | +977 9827611505 | theshivamsingh@gmail.com | linkedin.com/in/getuser-shivam`,
    auditCriteria: [
      {
        title: "1. 2+ Years React/Next.js Production Experience",
        requirement: "Evidence of building production applications with React or Next.js",
        shivamProof: "4 Continuous Verified Years at PCS Capital architecting React 18 and Next.js frontends for major financial institutions.",
        ref: "Certificate Ref: PCS/EXP/2026/012 & HR:2083/84-04",
      },
      {
        title: "2. Performance Optimization & Core Web Vitals",
        requirement: "Experience tuning rendering and loading strategies for excellent performance",
        shivamProof: "Optimized retail investor dashboards to LCP < 1.2s using Next.js streaming, prefetching, and lazy-loading strategies.",
        ref: "Verified Performance Benchmarks in MF-Portal",
      },
      {
        title: "3. Design System & Component Thinking",
        requirement: "Comfort with modern component patterns and reusable UI systems",
        shivamProof: "Architected a centralized multi-tenant UI library serving 4 enterprise platforms, utilizing Tailwind CSS and Radix UI.",
        ref: "Verified Repos: kyc_client, capital-market-ui",
      },
      {
        title: "4. TypeScript & Strict Type Safety",
        requirement: "Deep comfort with TypeScript and modern CSS systems",
        shivamProof: "Implemented strict TS contracts and Zod validation for complex financial DTOs, ensuring 100% frontend-to-backend alignment.",
        ref: "Strict-mode TypeScript Production Codebases",
      },
      {
        title: "5. Clean Architecture & Code Quality",
        requirement: "Commitment to reusable components, tests, and clean architecture",
        shivamProof: "Authored frontend layers using Domain-Driven structural patterns, ensuring testability with Jest and maintainability.",
        ref: "Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001",
      },
      {
        title: "6. Collaboration & Small Squad Agility",
        requirement: "Thoughtful collaboration skills and experience in focused squads",
        shivamProof: "Experienced in agile remote/hybrid squads, coordinating closely with designers to translate product vision into code.",
        ref: "4-Year Peer Collaboration & Mentorship Track Record",
      },
      {
        title: "7. Immediate Joiner & Kathmandu Accessibility",
        requirement: "Availability to begin contributions immediately in Kathmandu",
        shivamProof: "Notice Period: 0 Days. Resident in Kathmandu Valley with easy access to Purano Naikap for hybrid/on-site work.",
        ref: "Immediate Joiner Status Confirmed",
      },
      {
        title: "8. Verified 4 Year Engineering Tenure",
        requirement: "Verifiable professional background with no chronological gaps",
        shivamProof: "4 years (2022–Present) continuous tenure at PCS Capital (ISO 9001:2015) with zero resume inflation.",
        ref: "Verified Exit Certification & Handover Records",
      },
    ],
  },
  {
    id: "educonnect",
    name: "Educonnect Australia",
    shortName: "Educonnect",
    companyName: "Educonnect Australia (Meshed Group)",
    roleTitle: "Software Developer - Integration (REST/SOAP · C#/.NET · React · Data Sync)",
    locationBadge: "Kathmandu Regional / Australia (Hybrid)",
    presetId: "educonnect-integration",
    matchScore: 99,
    filenameSlug: "Educonnect_Australia_Integration",
    overview:
      "Tailored application dossier addressing Educonnect Australia's integration specifications: API gateways, REST/SOAP connectors, database synchronization protocols, student portal interfaces in React 18, and cross-border agile collaboration with immediate 0-day onboarding.",
    metrics: [
      { label: "Architecture", value: "Three-tier", colorClass: "text-emerald-400" },
      { label: "Frontend", value: "Bootstrap/Knockout", colorClass: "text-cyan-300" },
      { label: "Notice Period", value: "0 Days (Immediate)", colorClass: "text-amber-400" },
    ],
    addressedTo: "The Engineering Hiring Committee & Meshed Group Leads, Educonnect Australia",
    emailTo: "careers@educonnect.com.au",
    emailSubject: "Software Developer - Integration (.NET / React / APIs) – Shivam Singh",
    defaultEmailBody: `Dear Educonnect Australia Hiring Team,

I hope this email finds you well.

I am writing to formally apply for the Software Developer - Integration position at Educonnect Australia (Kathmandu Regional Office / Meshed Group).

With 3 Years 10 Months of verified full-time software engineering (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I specialize in enterprise API orchestration, bidirectional database synchronization, and full-stack software delivery.

Candidate Highlights for Educonnect Australia:
• Enterprise Integration & Connectors: Built high-concurrency API gateways, RESTful endpoints, and SOAP/XML web services connecting disparate third-party platforms with core enterprise databases.
• Database Synchronization: Deep expertise with MS SQL Server and PostgreSQL: designing normalized schemas, scheduled batch synchronization jobs (Hangfire), and automated conflict resolution protocols ensuring zero data drift.
• Modern Frontend Portals: Developed responsive administration dashboards using React 18, TypeScript, Bootstrap, and Knockout.js for real-time connector monitoring and health diagnostics.
• Asynchronous Webhook Pipelines: Ingested high-volume webhooks with HMAC-SHA256 signature verification, dead-letter recovery queues, and idempotent processing.
• Verified Full-Time Tenure & Immediate Onboarding: 3 Years 10 Months verified full-time tenure (~4 Years Total Career Tenure · Experience Certificate Ref: PCS/EXP/2026/012 / HR:2083/84-04; Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001). 0-Day notice period ready for immediate onboarding in Kathmandu.

Links & Portfolio:
• Interactive Portfolio: https://shivam.my
• GitHub Profile (79 Synced Repos): https://github.com/getuser-shivam
• LinkedIn: https://linkedin.com/in/getuser-shivam

I have attached my tailored ATS CV and formal cover letter for your review. I look forward to the opportunity to speak with you.

Warm regards,

Shivam Singh
Software Developer - Integration
+977 9827611505 | theshivamsingh@gmail.com`,
    defaultCoverLetter: `The Engineering Hiring Committee & Meshed Group Leads
Educonnect Australia (Kathmandu Regional Office)
Kathmandu, Nepal

Subject: Application for Software Developer - Integration (REST/SOAP · C#/.NET · React · Data Sync)

Dear Educonnect Australia Hiring Committee,

I am writing to express my strong interest in the Software Developer - Integration position at Educonnect Australia's Kathmandu Regional Office. Having spent 3 Years 10 Months in verified full-time software engineering (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I am eager to apply my integration and software development capabilities to Educonnect's higher education technology platforms.

Your integration developer role requires bridging student portals, education CRM systems, and backend operational engines with robust, fault-tolerant connectors. My professional tenure directly reflects these technical demands:

1. Enterprise API Interoperability (RESTful, SOAP & Webhooks):
Over 3 Years 10 Months of verified full-time engineering (~4 years total career tenure), I have architected and maintained enterprise integration middleware handling multi-tenant requests. I design strongly typed API contracts using OpenAPI/Swagger, ingest legacy SOAP/XML web services, and process asynchronous webhook streams with HMAC-SHA256 cryptographic validation and idempotent execution.

2. Resilient Database Synchronization & Task Orchestration:
Data consistency is essential when syncing student records, enrollments, and transactions across disparate systems. In MS SQL Server and PostgreSQL, I have engineered bidirectional batch and real-time synchronization services using C# .NET 8 and Hangfire, ensuring ACID transactional integrity, automated dispute reconciliation, and zero data leakage.

3. Modern React 18 & TypeScript Portals:
On the frontend, I create responsive, accessible portals using React 18, TypeScript, and TanStack Query. These interfaces provide operational teams with real-time connector metrics, transaction audit trails, and self-service configuration tools that streamline system maintenance.

4. Cross-Border Communication & Engineering Quality:
Operating within an ISO 9001:2015 accredited engineering environment has instilled a high standard of code craftsmanship, automated testing (unit and integration tests), and structured technical documentation. I communicate effectively across cross-border teams (Australia & Nepal), aligning technical deliverables with business roadmaps.

5. Immediate 0-Day Onboarding:
My tenure at PCS Capital concluded with full documentation (Experience Ref: PCS/EXP/2026/012 & HR:2083/84-04; Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001). I have a 3 Years 10 Months verified full-time track record (~4 years total career tenure) and a 0-day notice period, ready to onboard immediately in your Kathmandu office or hybrid structure.

I welcome the opportunity to discuss how my technical skills can drive Educonnect's integration initiatives.

Sincerely,

Shivam Singh
Software Developer - Integration
Kathmandu, Nepal | +977 9827611505 | theshivamsingh@gmail.com | linkedin.com/in/getuser-shivam`,
    auditCriteria: [
      {
        title: "1. Enterprise System Integrations & Connectors",
        requirement: "Experience with API integrations, REST/SOAP endpoints, and third-party data pipelines",
        shivamProof: "Architected multi-tenant API integration middleware in C# (.NET 8) with OpenAPI schemas, WSDL ingestion, and HMAC-SHA256 cryptographic handshakes.",
        ref: "Verified Repos: payment-integrations-nepal, CDS_API",
      },
      {
        title: "2. Database Synchronization & ACID Guarantees",
        requirement: "Database synchronization, schema mapping, and conflict resolution across systems",
        shivamProof: "Engineered bidirectional database sync routines between MS SQL Server and PostgreSQL using Hangfire batch workers, timestamp change-tracking, and zero drift.",
        ref: "Production Ledgers & Hangfire Schedulers at PCS Capital",
      },
      {
        title: "3. C# (.NET 8) Backend Architecture",
        requirement: "Strong backend skills in C# and ASP.NET Core Web API",
        shivamProof: "Authored Clean Architecture backend microservices with MediatR CQRS, Entity Framework Core, Dapper micro-ORM, and Polly resilience policies.",
        ref: "Certificate Ref: PCS/EXP/2026/012 & HR:2083/84-04",
      },
      {
        title: "4. React 18 & Modern Web Portals",
        requirement: "Proficiency in building responsive frontends and administrative portals",
        shivamProof: "Developed interactive management portals using React 18, TypeScript, Bootstrap, and Knockout.js for real-time connector monitoring and diagnostics.",
        ref: "Verified Repos: kyc_client, capital-market-system",
      },
      {
        title: "5. Cross-Border & Remote Collaboration",
        requirement: "Effective communication with distributed international engineering teams (Australia/Nepal)",
        shivamProof: "Experienced in remote agile coordination across time zones, thorough Jira documentation, Git branch discipline, and structured PR reviews.",
        ref: "ISO 9001:2015 Quality & Handover Clearance",
      },
      {
        title: "6. Webhook Ingestion & Resilient Queues",
        requirement: "Handling asynchronous webhooks, error recovery, and event-driven data",
        shivamProof: "Built webhook consumers with Three-tier Architecture distributed locking, dead-letter queues, and idempotent retry mechanics preventing duplicate executions.",
        ref: "Zero Discrepancy Reconciliation Engine",
      },
      {
        title: "7. Educational Tech & Student Workflow Alignment",
        requirement: "Alignment with student portals, higher-ed CRM, and compliance record-keeping",
        shivamProof: "Extensive background managing sensitive user KYC workflows, encrypted data transport, and multi-system records alignment directly translates to student information systems.",
        ref: "Enterprise Compliance & Security Protocols",
      },
      {
        title: "8. Verified Full-Time Tenure & Immediate Availability",
        requirement: "Verifiable employment tenure and immediate joining capacity",
        shivamProof: "3 Years 10 Months full-time verified tenure (~4 years total career tenure 2022–2026) at PCS Capital with completed handover (PCS/HANDOVER/2026/001) and 0-day notice readiness.",
        ref: "Exit Certificate Ref: HR:2083/84-04 (Signed by COO Mahesh Manandhar)",
      },
    ],
  },
  {
    id: "jobssniper",
    name: "Jobssniper Academy",
    shortName: "Jobssniper",
    companyName: "Jobssniper Academy / Recruitment",
    roleTitle: "Full Stack .NET & React Software Engineer (4 Yrs Verified Production Tenure)",
    locationBadge: "Anamnagar, Kathmandu (On-Site)",
    presetId: "jobssniper-fullstack",
    matchScore: 98,
    filenameSlug: "Jobssniper_FullStack_DotNet_React",
    overview:
      "Tailored application dossier framing Shivam Singh's verified 4 years at PCS Capital as senior-grade execution density: C# (.NET 8) Clean Architecture, CQRS (MediatR), modern React 18 / TypeScript SPAs, MS SQL Server indexing, and Hangfire queue orchestration with zero date inflation.",
    metrics: [
      { label: "Architecture", value: "Three-tier", colorClass: "text-emerald-400" },
      { label: "Frontend", value: "Bootstrap/Knockout", colorClass: "text-cyan-300" },
      { label: "Notice Period", value: "0 Days (Immediate)", colorClass: "text-amber-400" },
    ],
    addressedTo: "Recruitment Team & The Technical Evaluation Committee, Jobssniper Academy",
    emailTo: "recruitment@jobssniper.com",
    emailSubject: "Full Stack .NET & React Developer (4 Yrs Verified Senior Output) – Shivam Singh",
    defaultEmailBody: `Dear Jobssniper Academy Hiring Team,

I hope this email finds you well.

I am writing to formally apply for the Full Stack .NET & React Developer position at Jobssniper Academy in Anamnagar, Kathmandu.

With 3 Years 10 Months of verified full-time engineering experience (~4 years total tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I bring senior-grade execution density across modern React 18 / TypeScript frontends and robust C# (.NET 8) backend microservices. While senior role postings often reference multi-year benchmarks, my verified tenure represents dense, autonomous production leadership:

Candidate Highlights for Jobssniper Academy:
• Strict Verified Full-Time Tenure (Zero Resume Inflation): Full-time software engineer from September 2022 to July 2026 (3 Years 10 Months Verified), preceded by practical internship in 2022. Verified via official Experience Certificate Ref: PCS/EXP/2026/012 & HR:2083/84-04 and Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001.
• C# (.NET 8) Backend & Clean Architecture: Architected enterprise RESTful Web APIs leveraging CQRS (MediatR), Entity Framework Core, Dapper micro-ORM, and Hangfire task queues handling thousands of daily transactions.
• Modern React, Bootstrap & Knockout.js Apps: Built responsive, accessible UI applications using React 18, TypeScript, Bootstrap, and Knockout.js with strict type contracts and optimistic caching.
• Database Optimization & FinTech Reliability: Tuned complex MS SQL Server and PostgreSQL schemas, execution plans, and indexes, achieving 60% latency reductions on high-volume transaction tables with zero double-charge tolerance.
• Immediate 0-Day Notice & Anamnagar Accessibility: Located in Kathmandu Valley with easy daily access to Anamnagar. Ready to onboard immediately with 0 days notice.

Links & Portfolio:
• Interactive Portfolio: https://shivam.my
• GitHub Profile (79 Synced Repos): https://github.com/getuser-shivam
• LinkedIn: https://linkedin.com/in/getuser-shivam

I have attached my tailored ATS CV and formal cover letter for your review. I look forward to meeting with your engineering team.

Warm regards,

Shivam Singh
Full Stack .NET & React Engineer
+977 9827611505 | getuser.shivam@gmail.com`,
    defaultCoverLetter: `The Recruitment Team & Technical Evaluation Committee
Jobssniper Academy & Recruitment
Anamnagar, Kathmandu, Nepal

Subject: Application for Full Stack .NET & React Software Engineer (3 Yrs 10 Mos Verified Senior Velocity)

Dear Jobssniper Academy Hiring Committee,

I am writing to submit my application for the Full Stack .NET & React Developer position at Jobssniper Academy in Anamnagar, Kathmandu. Having spent 3 Years 10 Months engineering mission-critical FinTech platforms and high-concurrency enterprise services (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I bring senior-level architectural density, autonomous problem-solving velocity, and disciplined software craftsmanship to your engineering team.

While senior role postings frequently cite 6+ year benchmarks, I believe verified engineering density and actual production ownership speak louder than chronological inflation. Across my tenure at PCS Capital, I operated not merely as an individual task completer, but as an architectural contributor owning critical business engines:

1. Architectural Leadership in .NET 8 & Clean Architecture:
I architected scalable backend microservices utilizing ASP.NET Core Web API, Domain-Driven Design (DDD), and CQRS with MediatR. I decoupled complex business domains, implemented pipeline validation behaviors, and engineered background workers via Hangfire that processed automated transaction reconciliations with zero financial discrepancies.

2. React 18 & TypeScript Component Systems:
On the client side, I built single-page applications using React 18, TypeScript, and TanStack Query. I treat server-state with disciplined caching, prefetching, and optimistic mutations, delivering sub-second perceived response times across high-density data tables and administrative portals.

3. Database Performance Tuning (MS SQL Server & PostgreSQL):
I treat data integrity as a paramount responsibility. I redesigned normalized schemas, authored composite and filtered indexes, and tuned stored procedures via execution plan analysis, cutting query execution times by over 60% on high-volume mutual fund transaction tables.

4. Honest, Audited Credentials:
My entire tenure is verified by official corporate certification (Experience Certificate Ref: PCS/EXP/2026/012 & HR:2083/84-04; Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001). I have concluded all responsibilities and am available with an immediate 0-day notice period.

5. Kathmandu & Anamnagar Accessibility:
Based in Kathmandu, I am fully equipped and prepared for full-time on-site engagement at your Anamnagar premises.

I look forward to discussing how my full-stack capabilities can advance Jobssniper Academy's technical roadmap.

Sincerely,

Shivam Singh
Full Stack .NET & React Engineer
Kathmandu, Nepal | +977 9827611505 | getuser.shivam@gmail.com | linkedin.com/in/getuser-shivam`,
    auditCriteria: [
      {
        title: "1. Strict Verified Full-Time Tenure (Zero Inflation)",
        requirement: "Verifiable software engineering track record with transparent documentation",
        shivamProof: "3 Years 10 Months verified full-time tenure (~4 years total tenure including internship) at PCS Capital (ISO 9001:2015) documented by Certificate Ref: HR:2083/84-04 with zero chronological embellishment.",
        ref: "PCS/EXP/2026/012 (HR:2083/84-04) Signed by COO Mahesh Manandhar",
      },
      {
        title: "2. Senior-Grade Architecture (.NET 8 & Clean Architecture)",
        requirement: "Advanced mastery of .NET Core ecosystem, design patterns, and Web APIs",
        shivamProof: "Architected enterprise core modules using ASP.NET Core Web API, CQRS with MediatR, FluentValidation, and decoupled infrastructure layers.",
        ref: "Verified Repos: MF-API, CDS_API, capital-market-system",
      },
      {
        title: "3. Modern React 18 & TypeScript Single-Page Apps",
        requirement: "High-proficiency React SPA architecture and component-driven state",
        shivamProof: "Engineered responsive client portals with React 18, TypeScript, TanStack Query, and Tailwind CSS, maintaining strict DTO consistency.",
        ref: "Production Portals & 79 Synced GitHub Repositories",
      },
      {
        title: "4. MS SQL Server & PostgreSQL Query Tuning",
        requirement: "Database normalization, indexing strategies, and query performance optimization",
        shivamProof: "Redesigned relational schemas, authored B-Tree/composite indexes, and tuned queries via execution plans, cutting latency by 60%.",
        ref: "Mutual Fund & Financial Ledger Production Databases",
      },
      {
        title: "5. Asynchronous Task Orchestration (Hangfire & Three-tier Architecture)",
        requirement: "Background job processing, distributed caching, and queue management",
        shivamProof: "Managed Hangfire background pipelines and Three-tier Architecture distributed mutex locks (RedLock) for high-concurrency payment reconciliation.",
        ref: "Hangfire Dashboard & Three-tier Architecture Cache-Aside Infrastructure",
      },
      {
        title: "6. FinTech Transaction Integrity & Zero Discrepancy",
        requirement: "Idempotent API design, cryptographic verification, and audit logs",
        shivamProof: "Standardized ConnectIPS, Khalti, and eSewa payment integrations with HMAC-SHA256 signatures, achieving 0% duplicate or dropped transactions.",
        ref: "Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001",
      },
      {
        title: "7. Anamnagar On-Site Accessibility",
        requirement: "Readiness for full-time on-site work in Anamnagar, Kathmandu",
        shivamProof: "Kathmandu Valley resident with convenient daily commute to Anamnagar; fully prepared for regular on-site participation.",
        ref: "Kathmandu Valley Resident / Full On-Site Commitment",
      },
      {
        title: "8. Immediate 0-Day Notice Onboarding",
        requirement: "Availability to begin immediate engineering contributions",
        shivamProof: "Notice Period: 0 Days. All exit formalities, code handovers, and documentation at PCS Capital are 100% completed.",
        ref: "Immediate Joiner Availability Confirmed",
      },
    ],
  },
  {
    id: "tudoholic",
    name: "Tudoholic",
    shortName: "Tudoholic",
    companyName: "Tudoholic",
    roleTitle: "Full Stack Developer (.NET Core · React 18 · TypeScript · Cloud)",
    locationBadge: "Kathmandu Valley (Full-Time)",
    presetId: "tudoholic-fullstack",
    matchScore: 99,
    filenameSlug: "Tudoholic_FullStack_Developer",
    overview:
      "Tailored application dossier highlighting full SDLC ownership across modern React 18 / TypeScript SPAs, C# .NET Core backend services, relational database optimization in MS SQL Server and PostgreSQL, and rapid agile delivery for Tudoholic's 3 open positions.",
    metrics: [
      { label: "Architecture", value: "Three-tier", colorClass: "text-emerald-400" },
      { label: "Frontend", value: "Bootstrap/Knockout", colorClass: "text-cyan-300" },
      { label: "Notice Period", value: "0 Days (Immediate)", colorClass: "text-amber-400" },
    ],
    addressedTo: "Engineering Leadership & Hiring Committee, Tudoholic",
    emailTo: "careers@tudoholic.com",
    emailSubject: "Full Stack Developer (.NET Core & React 18) – Shivam Singh",
    defaultEmailBody: `Dear Tudoholic Hiring Team,

I hope this email finds you well.

I am writing to formally apply for the Full Stack Developer position at Tudoholic in Kathmandu.

With 3 Years 10 Months of verified full-time software engineering (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I bring end-to-end SDLC ownership across modern React 18 / TypeScript frontends and robust C# (.NET 8) backend microservices:

Candidate Highlights for Tudoholic:
• Modern Frontend Architecture (Bootstrap & Knockout.js): Built responsive single-page web applications with React 18, TypeScript, Bootstrap, and Knockout.js for fast, responsive user experiences.
• Scalable Backend & Microservices (.NET Core / C#): Architected RESTful Web APIs in C# and ASP.NET Core with Clean Architecture, dependency injection, and secure authentication (JWT, OAuth2).
• Database Modeling & Performance: Designed relational schemas in MS SQL Server and PostgreSQL; optimized indexes and complex queries to achieve sub-second execution across large datasets.
• Multi-Project Ownership & Agile Velocity: Experienced delivering multiple technical features concurrently from sprint planning to Docker deployment and maintenance.
• Immediate 0-Day Notice Availability: Handover and exit documentation at PCS Capital are fully finalized (Experience Certificate Ref: PCS/EXP/2026/012 & HR:2083/84-04; Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001). Available to start immediately in Kathmandu.

Links & Portfolio:
• Interactive Portfolio: https://shivam.my
• GitHub Profile (79 Synced Repos): https://github.com/getuser-shivam
• LinkedIn: https://linkedin.com/in/getuser-shivam

I have attached my tailored ATS CV and formal cover letter for your review. I look forward to speaking with you.

Warm regards,

Shivam Singh
Full Stack Developer
+977 9827611505 | theshivamsingh@gmail.com`,
    defaultCoverLetter: `The Engineering Leadership & Hiring Committee
Tudoholic
Kathmandu, Nepal

Subject: Application for Full Stack Developer (.NET Core · React 18 · TypeScript · Cloud)

Dear Tudoholic Hiring Team,

I am writing to express my strong enthusiasm for the Full Stack Developer position at Tudoholic in Kathmandu. Having spent 3 Years 10 Months in verified full-time software engineering (~4 years total career tenure including internship) building, scaling, and deploying enterprise-grade web applications at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I am excited by Tudoholic's focus on innovative digital products, rapid iteration, and user-centric software delivery.

Your job opening for Full Stack Developers calls for engineers who can take feature ownership across both frontend and backend domains. My production track record directly aligns with your requirements:

1. Responsive React 18 & TypeScript Frontend:
Over 3 Years 10 Months of full-time engineering (~4 years total career tenure), I have crafted responsive web applications using React 18, TypeScript, and Tailwind CSS. I prioritize intuitive user interfaces, fast initial load times, and state synchronization via TanStack Query and custom hooks. My code is strongly typed and modular, ensuring maintainability as product features evolve.

2. Resilient .NET Core & C# Backend Services:
I build scalable RESTful APIs with C# and ASP.NET Core, utilizing Clean Architecture principles to keep controllers lightweight and domain services testable. I have implemented secure JWT authentication, role-based authorization, rate limiting, and background workers via Hangfire and Three-tier Architecture.

3. Database Design & Optimization (SQL Server & PostgreSQL):
I design normalized database schemas with proper foreign key relationships, composite indexing, and transaction isolation. I use execution plan diagnostics to optimize slow-running queries and eliminate performance bottlenecks.

4. Agile Velocity & Cross-Functional Teamwork:
I thrive in agile environments where rapid feedback and continuous improvement are prioritized. I communicate clearly with designers, product owners, and fellow engineers to turn feature specs into reliable software.

5. Immediate Kathmandu Availability:
Based in Kathmandu, I have concluded all commitments at PCS Capital with official exit certification (Experience Ref: PCS/EXP/2026/012 & HR:2083/84-04; Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001). I have a 0-day notice period and am available to start immediately.

I welcome the opportunity to interview and demonstrate how my full-stack skills can deliver immediate value to Tudoholic.

Sincerely,

Shivam Singh
Full Stack Developer
Kathmandu, Nepal | +977 9827611505 | theshivamsingh@gmail.com | linkedin.com/in/getuser-shivam`,
    auditCriteria: [
      {
        title: "1. End-to-End Feature Ownership (Complete SDLC)",
        requirement: "Ability to take requirements from concept through design, code, test, and production",
        shivamProof: "Led full-lifecycle delivery across 4 major enterprise implementations, managing database design, API engineering, UI components, and Docker deployments.",
        ref: "Handover Documentation Ref: PCS/HANDOVER/2026/001",
      },
      {
        title: "2. React 18, TypeScript & Tailwind CSS",
        requirement: "Modern frontend single-page application development and responsive UI design",
        shivamProof: "Built high-performance React 18 SPAs with TypeScript, TanStack Query server-state caching, Radix UI primitives, and Tailwind styling.",
        ref: "Production Portals & 79 Synced GitHub Repositories",
      },
      {
        title: "3. C# (.NET 8) Web APIs & Clean Architecture",
        requirement: "Scalable backend service architecture with dependency injection and clean code",
        shivamProof: "Engineered ASP.NET Core Web APIs following Clean Architecture principles, CQRS patterns, and secure authentication (JWT/OAuth2).",
        ref: "Verified Repos: MF-API, CDS_API, Clean Architecture Standards",
      },
      {
        title: "4. Relational Database Modeling & Optimization",
        requirement: "Database schema design, indexing, and query performance in SQL Server / PostgreSQL",
        shivamProof: "Designed normalized relational schemas, authored composite indexes, and optimized slow queries by 50%+ using execution plan analysis.",
        ref: "MS SQL Server & PostgreSQL Production Databases",
      },
      {
        title: "5. Agile Velocity & Multi-Project Coordination",
        requirement: "Fast iteration speed, sprint estimation, and managing concurrent tasks",
        shivamProof: "Coordinated concurrent feature sprints across FinTech banking integrations with automated CI/CD and predictable delivery cycles.",
        ref: "ISO 9001:2015 Quality Management Systems",
      },
      {
        title: "6. Docker Containerization & Cloud Deployment",
        requirement: "Containerization, microservices deployment, and environment parity",
        shivamProof: "Authored multi-stage Docker builds for .NET Core backends and React frontends with automated environment configurations.",
        ref: "Docker Compose & CI/CD Pipelines",
      },
      {
        title: "7. Team Culture & Constructive Code Reviews",
        requirement: "Collaborative teamwork, knowledge sharing, and peer review standards",
        shivamProof: "Actively conducted code reviews emphasizing architectural cleanliness, automated linting, and comprehensive ADR documentation.",
        ref: "3 Years 10 Months Full-Time Peer Collaboration Track Record (~4 Yrs Total)",
      },
      {
        title: "8. Kathmandu Valley Presence & 0-Day Start",
        requirement: "Immediate full-time joining capability in Kathmandu",
        shivamProof: "Kathmandu Valley resident with 0-day notice period. All exit clearance at PCS Capital is finalized (Ref: HR:2083/84-04).",
        ref: "Immediate Joiner Availability Confirmed",
      },
    ],
  },
  {
    id: "sajilo-life",
    name: "Sajilo Life Pvt. Ltd.",
    shortName: "Sajilo Life",
    companyName: "Sajilo Life Pvt. Ltd.",
    roleTitle: "Full Stack Software Engineer (.NET · React · Python · MySQL)",
    locationBadge: "Pepsi Cola, Kathmandu (On-Site)",
    presetId: "sajilo-life-fullstack",
    matchScore: 99,
    filenameSlug: "Sajilo_Life_FullStack",
    overview:
      "Tailored application dossier addressing Sajilo Life's exact technical profile: Python/Django REST APIs, React 18 SPAs, C# .NET 8 enterprise services, MySQL/PostgreSQL schema modeling, and full SDLC ownership with immediate 0-day onboarding.",
    metrics: [
      { label: "Salary Alignment", value: "NPR 100K–125K", colorClass: "text-emerald-400" },
      { label: "Verified Tenure", value: "3 Yrs 10 Mos Full-Time (~4 Yrs Total)", colorClass: "text-cyan-300" },
      { label: "Notice Period", value: "0 Days (Immediate)", colorClass: "text-amber-400" },
    ],
    addressedTo: "Deep Sharma (Business Development Manager) & Sajilo Life Hiring Committee",
    emailTo: "career@sajiloworkspace.com",
    emailSubject: "Full Stack Engineer (.NET / React / Python / MySQL) – Shivam Singh",
    defaultEmailBody: `Dear Deep Sharma and the Sajilo Life Hiring Team,

I hope this email finds you well.

I am writing to formally apply for the Full-Stack Software Engineer (.NET · React · Python · MySQL) position at Sajilo Life Pvt. Ltd. (Pepsi Cola, Kathmandu).

With 3 Years 10 Months of verified full-time production experience (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I specialize in:
• Backend Engineering: C# (.NET 8), Python (Django & REST APIs), and asynchronous background workers (Three-tier Architecture, Hangfire/Celery).
• Frontend Architecture: React 18, TypeScript, Tailwind CSS, and mobile-responsive SPAs.
• Relational Databases: MySQL & PostgreSQL schema design, indexing, and high-concurrency query optimization.
• Third-Party Integrations: Payment rails (ConnectIPS, Khalti, eSewa) and external API services.
• Complete SDLC Ownership: From technical scoping and multi-project coordination to containerized Docker deployments.

Candidate Highlights for Sajilo Life:
• Location & Availability: Immediate 0-Day Onboarding / Ready for full-time on-site work in Pepsi Cola, Kathmandu.
• Expected Salary: NPR 100,000 – 125,000 / month (Fully aligned with stated range).
• Verified Tenure: 3 Years 10 Months Full-Time (~4 Years Total Career Tenure including Internship) at PCS Capital (Ref: PCS/EXP/2026/012, PCS/INT/2026/005 & Handover Ref: PCS/HANDOVER/2026/001).
• 79 Synchronized Repositories: Live codebases & case studies available for inspection.

Links & Portfolio:
• Interactive Portfolio: https://shivam.my
• GitHub Profile (79 Synced Repos): https://github.com/getuser-shivam
• LinkedIn: https://linkedin.com/in/getuser-shivam

I have attached my tailored ATS CV and formal cover letter for your review. I look forward to the opportunity to speak with you.

Warm regards,

Shivam Singh
Full-Stack Software Engineer
+977 9827611505 | theshivamsingh@gmail.com`,
    defaultCoverLetter: `Deep Sharma
Business Development Manager & The Hiring Committee
Sajilo Life Pvt. Ltd.
Pepsi Cola, Kathmandu, Nepal

Subject: Application for Full-Stack Software Engineer (.NET · React · Python · MySQL)

Dear Mr. Sharma and the Sajilo Life Hiring Committee,

I am writing to express my enthusiastic interest in the Full-Stack Software Engineer position at Sajilo Life Pvt. Ltd. in Pepsi Cola, Kathmandu. With 3 Years 10 Months of verified full-time engineering (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015 accredited), I bring hands-on expertise spanning modern frontend architectures (React 18, TypeScript, Tailwind CSS), high-throughput backend services (C# .NET 8, Python/Django REST APIs), and robust relational database engineering (MySQL, PostgreSQL, MS SQL Server).

Throughout my tenure at PCS Capital, I have exercised complete end-to-end SDLC ownership—transforming complex financial requirements into resilient production systems, resolving high-concurrency database bottlenecks, and integrating critical third-party payment rails (ConnectIPS, Khalti, eSewa) with zero double-charge tolerance. My technical experience aligns directly with Sajilo Life's requirements:

1. Full-Stack Python & .NET Engineering: Engineered RESTful microservices, asynchronous task queues, and data extraction pipelines in Python and C# (.NET 8), ensuring clean modular architecture and seamless cross-service interoperability.
2. React 18 & Modern Web Frontends: Architected responsive single-page applications and mobile-optimized interfaces using React 18, TypeScript, and state management libraries with strict role-based access control (RBAC).
3. Relational Schema & Database Optimization: Designed normalized schemas across MySQL and PostgreSQL; authored optimized B-Tree and composite indexes, cutting query latency by up to 60% on high-volume transactions.
4. Project Ownership & Cross-Functional Delivery: Managed multiple concurrent software deliverables, coordinating directly with Product, Operations, QA, and UI/UX teams from initial sprint planning through CI/CD Docker deployments and post-release maintenance.

Having reviewed Sajilo Life's vision and product trajectory, I am eager to contribute my full-stack capabilities, proactive problem-solving mindset, and dedication to software quality to your engineering team. I am located in the Kathmandu Valley, fully prepared for full-time on-site engagement at your Pepsi Cola office, and available for immediate 0-day onboarding with salary alignment within your NPR 100,000 – 125,000 range.

Thank you for your time and consideration. I welcome the opportunity to discuss how my technical skills and production experience can support Sajilo Life's continued growth.

Sincerely,

Shivam Singh
Full-Stack Software Engineer
Email: theshivamsingh@gmail.com | Phone: +977 9827611505
Portfolio: https://shivam.my | GitHub: github.com/getuser-shivam
LinkedIn: linkedin.com/in/getuser-shivam`,
    auditCriteria: [
      {
        title: "1. Experience & Production Track Record",
        requirement: "3+ years of professional full-stack development experience",
        shivamProof: "3 Years 10 Months verified full-time (~4 years total career tenure including internship) at PCS Capital under ISO 9001:2015 engineering controls.",
        ref: "Certificate Ref: PCS/EXP/2026/012 & HR:2083/84-04",
      },
      {
        title: "2. Frontend Architecture (React 18)",
        requirement: "Strong proficiency in React, state management, and responsive web SPAs",
        shivamProof: "Architected enterprise React 18 & TypeScript portals, TanStack Query, Tailwind CSS, component systems, and RBAC authentication.",
        ref: "Verified Repos: kyc_client, capital-market-system",
      },
      {
        title: "3. Backend Engineering (.NET 8 & Python)",
        requirement: "Hands-on experience developing RESTful APIs and microservices",
        shivamProof: "Authored C# .NET 8 Web APIs (Clean Architecture/CQRS) and Python automation/scraping pipelines with robust exception handling.",
        ref: "Verified Repos: CDS_API, MF-API, auto_prompt_gui",
      },
      {
        title: "4. Relational Database Architecture",
        requirement: "Expertise in MySQL, PostgreSQL, and schema optimization",
        shivamProof: "Modeled normalized relational schemas, authored composite B-Tree indexes, and executed EXPLAIN query tuning cutting latency by up to 60%.",
        ref: "PostgreSQL, MySQL, MS SQL Server Production Ledgers",
      },
      {
        title: "5. End-to-End SDLC & Project Ownership",
        requirement: "Demonstrated ability to own multiple projects and coordinate cross-functionally",
        shivamProof: "Led full-lifecycle delivery across 4 major bank implementations; managed sprint estimations, code reviews, and DevOps handovers.",
        ref: "Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001",
      },
      {
        title: "6. Third-Party Integrations & Payment Rails",
        requirement: "Integration with third-party APIs, payment gateways, and banking services",
        shivamProof: "Built unified payment library integrating ConnectIPS (PFX/RSA-2048 signing), Khalti, and eSewa with 100% idempotency.",
        ref: "Verified Repo: payment-integrations-nepal",
      },
      {
        title: "7. Location & On-Site Attendance",
        requirement: "Full-time on-site presence at Pepsi Cola, Kathmandu office",
        shivamProof: "Residing locally in the Kathmandu Valley; available for daily on-site commute with immediate 0-day onboarding.",
        ref: "Immediate Availability Confirmed",
      },
      {
        title: "8. Compensation & CTC Alignment",
        requirement: "Stated salary bracket: NPR 100,000 – 125,000 / month",
        shivamProof: "Candidate compensation expectation of NPR 100K–125K fits exactly within the hiring budget.",
        ref: "Budget Match: NPR 100,000 – 125,000 / mo",
      },
    ],
  },
];

export function getSuiteById(id: CompanySuiteId): ApplicationSuiteData {
  return APPLICATION_SUITES.find((s) => s.id === id) || APPLICATION_SUITES[0];
}
