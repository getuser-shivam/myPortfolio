# Codebase Architecture & Modular Organization Guide

## 1. System Taxonomy & Directory Layout

The application follows an enterprise modular structure cleanly separating presentation layers, domain datasets, custom React hooks, shared libraries, administrative tools, and backend microservices.

```
├── client/
│   ├── src/
│   │   ├── assets/                 # High-fidelity graphical assets, SVGs, diagrams, and headshots
│   │   ├── components/             # Reusable UI component modules
│   │   │   ├── common/             # Cross-cutting primitives (Avatars, Theme, SEO, Error Boundary)
│   │   │   │   └── index.ts        # Common components barrel registry
│   │   │   ├── dev/                # Administrative suite, diagnostic consoles & ATS studios
│   │   │   │   └── index.ts        # Dev component master barrel registry
│   │   │   ├── modals/             # Interactive dialogues, overlays, PDF previewers & screening dossiers
│   │   │   │   └── index.ts        # Modals barrel registry
│   │   │   ├── sections/           # Flagship homepage portfolio sections
│   │   │   │   └── index.ts        # Sections barrel registry
│   │   │   ├── tools/              # Engineering learning apparatus, sandbox, and automation utilities
│   │   │   │   └── index.ts        # Tools barrel registry
│   │   │   ├── ui/                 # Atomic design primitives (Radix UI / Tailwind primitives)
│   │   │   └── index.ts            # Component master barrel registry
│   │   ├── data/                   # Static domain datasets (presets, screenings, blogs)
│   │   │   ├── blogData.ts         # Technical articles, keywords & link topologies
│   │   │   ├── company-screening-answers.ts # 11-company screening dossiers
│   │   │   ├── cv-customization-presets.ts  # ATS-tailored resume configurations
│   │   │   └── index.ts            # Data master barrel registry
│   │   ├── hooks/                  # React custom hooks (stateful lifecycle helpers)
│   │   │   ├── use-mobile.tsx      # Viewport breakpoint detection
│   │   │   ├── use-scroll.tsx      # Active navigation scrollspy and offset tracking
│   │   │   ├── use-theme.tsx       # System/dark/light aesthetic synchronization
│   │   │   ├── use-toast.ts        # Notification toast dispatcher
│   │   │   ├── useAuth.tsx         # Developer authentication state & session context
│   │   │   ├── useCandidateProfile.ts # Profile & document state management
│   │   │   └── index.ts            # Hooks master barrel registry
│   │   ├── lib/                    # Foundation libraries & SDK wrappers
│   │   │   ├── animations.ts       # Framer Motion entrance & stagger transitions
│   │   │   ├── firebase.ts         # Firestore real-time persistence & telemetry
│   │   │   ├── gtag.ts             # Google Analytics & Core Web Vitals telemetry dispatchers
│   │   │   ├── image-utils.ts      # Canvas-based client-side image optimization
│   │   │   ├── queryClient.ts      # TanStack React Query client & API request helpers
│   │   │   ├── utils.ts            # Tailwind CSS className merge helper (cn)
│   │   │   └── index.ts            # Lib master barrel registry
│   │   ├── pages/                  # Route entrypoints
│   │   │   ├── home.tsx            # Main flagship portfolio & recruiter dashboard
│   │   │   ├── developer.tsx       # Secure admin dashboard & diagnostic panel
│   │   │   ├── embed.tsx           # Google Sites iframe embedding view
│   │   │   ├── google-sites.tsx    # Google Sites integration & audit hub
│   │   │   ├── sql-test.tsx        # SQL Server & PostgreSQL connectivity test bench
│   │   │   └── not-found.tsx       # 404 fallback handler
│   │   ├── types/                  # Centralized TypeScript interfaces
│   │   │   └── index.ts            # Master domain models & schema definitions
│   │   ├── types.ts                # Direct root re-export for standard paths
│   │   └── utils/                  # Algorithmic calculation & document utilities
│   │       ├── generateCvPdf.ts    # Client-side multi-page ATS vector PDF engine
│   │       └── index.ts            # Utils master barrel registry
│   ├── index.html                  # HTML5 entry with preconnects, SEO metadata & JSON-LD
│   └── vite-env.d.ts               # Vite TypeScript environment declarations
├── server/
│   ├── entities/                   # TypeORM database models
│   │   ├── ContactSubmission.ts    # Inbound recruiter inquiries
│   │   ├── ContentPost.ts          # Technical publications & articles
│   │   ├── Developer.ts            # Developer credentials and passkey hash
│   │   ├── GitCommit.ts            # Cached GitHub commit history
│   │   ├── JobApplication.ts       # Tracked employer applications
│   │   ├── PortfolioSection.ts     # Dynamic section content overrides
│   │   ├── Role.ts                 # Access control roles
│   │   ├── Secret.ts               # Encrypted environment credentials
│   │   ├── SiteSettings.ts         # Global metadata & toggle settings
│   │   ├── Theme.ts                # Color palette & font definitions
│   │   ├── User.ts                 # User accounts
│   │   ├── UserSession.ts          # Session tokens & expiration
│   │   └── index.ts                # Master entity barrel export
│   ├── services/                   # Business logic & microservices
│   │   ├── aiService.ts            # Gemini AI reasoning & chat assistant
│   │   ├── authService.ts          # Passkey & session authentication
│   │   ├── contentService.ts       # Blog & dynamic content management
│   │   ├── emailService.ts         # Recruiter notification dispatch (SendGrid / SMTP)
│   │   ├── jobAutomationService.ts # Automated application workflows
│   │   └── index.ts                # Master services barrel export
│   ├── db.ts                       # Multi-driver database connection manager (MSSQL, Postgres, SQLite)
│   ├── db_diagnostics.ts           # Diagnostic utility for database connection verification
│   ├── index.ts                    # Express server initialization & lifecycle
│   ├── nepalTargetsData.ts         # Nepal tech company database
│   ├── routes.ts                   # Express API endpoints & middleware routing
│   ├── seed.ts                     # Database seeding routine
│   ├── storage.ts                  # Persistent storage abstraction layer
│   ├── test_db.ts                  # DB smoke test runner
│   └── vite.ts                     # Development Vite middleware integration
├── server.ts                       # Entrypoint importing ./server/index
└── CODEBASE_GUIDE.md               # This architectural reference
```

---

## 2. Component Taxonomy & Layered Structure

Components are strictly cataloged into logical functional layers. Developers can import via master barrel `@/components` or through dedicated sub-module paths:

### A. Primary Page Sections (`@/components/sections`)
Flagship components rendered sequentially on the primary homepage:
1. **`Navigation` (`navigation.tsx`)**: Unified desktop & mobile header with scroll-spy, download actions, theme palette selector, and drawer navigation.
2. **`Hero` (`hero.tsx`)**: High-impact above-the-fold introduction with 4-year ISO 9001:2015 accreditation badge, live stats ticker, and primary CTAs.
3. **`About` (`about.tsx`)**: Professional background, core competencies, verified contact coordinates, and interactive profile drawer.
4. **`Experience` (`experience.tsx`)**: Professional Computer System (PCS Capital) enterprise tenure timeline with 1-click verification reference copying (`PCS/EXP/2026/012`).
5. **`RecruiterScreening` (`recruiter-screening.tsx`)**: Fast-track recruiter answers for salary expectations, work authorization, 30-day notice period, and technical depth.
6. **`ProfessionalShowcase` (`professional-showcase.tsx`)**: Deep dive into the 9 mutual fund modules engineered at PCS Capital across 8 commercial banks.
7. **`Projects` (`projects.tsx`)**: Interactive 4-archetype system architecture explorer (.NET 8 Clean Architecture, FinTech Idempotency, Dapper Micro-ORM, Distributed Hangfire).
8. **`Skills` (`skills.tsx`)**: Categorized technical competencies with self-evaluated proficiency meters.
9. **`DotNetLearningLibrary` (`dotnet-learning-library.tsx`)**: Curated reference guides, C# code recipes, and system design patterns.
10. **`ResumeSection` (`resume-section.tsx`)**: ATS customization studio with 1-click tailored resume preset generation.
11. **`Education` (`education.tsx`)**: Verified B.Tech Computer Science degree and professional certifications.
12. **`Endorsements` (`endorsements.tsx`)**: Verified peer testimonials and executive recommendations.
13. **`BlogPosts` (`blog-posts.tsx`)**: Search engine optimized technical articles with keyword metrics, internal linking topology, and Google indexing toolkit.
14. **`Contact` (`contact.tsx`)**: Direct inquiry form with real-time feedback, Firestore persistence, and email notification dispatch.
15. **`Footer` (`footer.tsx`)**: Standard application footer displaying copyright, ISO 9001 accreditation note, and verified engineering references.
16. **`AiChatAssistant` (`ai-chat-assistant.tsx`)**: Floating Gemini-powered conversational assistant grounded in candidate engineering portfolio.

### B. Specialized Modals & Viewers (`@/components/modals`)
Interactive dialogs and overlay workflows:
- **`CvPdfPreviewModal` (`CvPdfPreviewModal.tsx`)**: In-browser vector PDF renderer supporting print, download, zoom controls, and multi-preset switching.
- **`CandidatePhotoModal` (`CandidatePhotoModal.tsx`)**: High-resolution identity photo preview with verified profile data and avatar frames.
- **`JobApplicationModal` (`job-application-modal.tsx`)**: 1-click application submission modal pre-configured for target employers.
- **`CompanyScreeningSection` (`CompanyScreeningSection.tsx`)**: Comprehensive screening dossiers across 11 target tech companies in Nepal and abroad.
- **`LinkedInAboutOptimizerModal` (`LinkedInAboutOptimizerModal.tsx`)**: High-impact, keyword-optimized LinkedIn summary variants generator.
- **`LinkedInAutoConnectModal` (`LinkedInAutoConnectModal.tsx`)**: LinkedIn networking copy generator and outreach automation.
- **`PortfolioPreviewModal` (`dev/PortfolioPreviewModal.tsx`)**: Dev previewer for live component states.

### C. Common Utility & UI Elements (`@/components/common`)
Reusable visual primitives and global helpers:
- **`CandidateAvatar` (`CandidateAvatar.tsx`)**: Multi-size avatar frame with active availability indicator and photo modal trigger.
- **`ErrorBoundary` (`ErrorBoundary.tsx`)**: React class error boundary preventing catastrophic UI crashes with graceful recovery.
- **`ThemeSynchronizer` (`ThemeSynchronizer.tsx`)**: Global CSS variables synchronizer mapping active themes to root DOM styles.
- **`SocialShare` (`social-share.tsx`)**: Accessible social share action bar (X, LinkedIn, Copy Link).
- **`SeoIndexingHub` (`seo-indexing-hub.tsx`)**: Search engine ping dispatcher and JSON-LD structured data inspector.

### D. Engineering Tools & Learning Apparatus (`@/components/tools`)
Interactive developer tooling and simulators:
- **`DotNetBookshelf` (`DotNetBookshelf.tsx`)**: 20 software architecture classics with chapter notes and key takeaways.
- **`DotNetSidebar` (`DotNetSidebar.tsx`)**: Category filter and navigation sidebar for .NET learning library.
- **`ImageToVideoStudio` (`ImageToVideoStudio.tsx`)**: Generative HTML5 animated visual demonstrations for architectures.
- **`GitActivity` (`git-activity.tsx`)**: Real-time GitHub commit feed and repository tracker.
- **`InnovationRadar` (`innovation-radar.tsx`)**: Technology radar evaluating tech stacks across Adopt/Trial/Assess/Hold.
- **`ResignationHandover` (`resignation-handover.tsx`)**: Transition records, 8-page architecture handover dossier, and Nepal Labor Act compliance.
- **`ResignationLetters` (`resignation-letters.tsx`)**: Official letters, formal transition correspondence, and print utilities.
- **`TodoList` (`todo-list.tsx`)**: Engineering roadmap and interactive sprint task tracker.
- **`WaftTechDotNetPrep` (`dev/WaftTechDotNetPrep.tsx`)**: Targeted interview prep and live coding challenges for Waft Technology.
- **`GoogleSitesEmbedHub` (`dev/GoogleSitesEmbedHub.tsx`)**: Google Sites iframe configuration generator and audit suite.

### E. Developer & Admin Suite (`@/components/dev`)
Secure administrative dashboard components for managing candidate profile data, SEO keywords, employer pipelines, and system diagnostics.

---

## 3. Data Flow & State Management

- **Candidate Profile State**: Managed via `useCandidateProfile.ts` hook backed by `localStorage` with initial defaults representing Shivam Singh's verified 4-year tenure.
- **Event-Driven Workflows**:
  - `open-cv-pdf-preview`: Custom DOM event triggered across components (`hero`, `experience`, `resume-section`, `recruiter-screening`) to open the CV PDF preview modal with a specific preset (`default`, `wafttech`, `fintech`, `dotnet-core`).
- **Telemetry & Analytics**:
  - **Google Analytics (GA4)**: Dispatched via `client/src/lib/gtag.ts` with custom event tracking (`cv_download`, `contact_submit`, `filter_change`).
  - **Core Web Vitals**: Automatic reporting of CLS, FID, LCP, INP, and TTFB to analytics.
  - **Firebase Analytics**: Real-time telemetry via `trackFirebaseEvent()` in `client/src/lib/firebase.ts`.
- **Dynamic Theming**: Managed by `use-theme.tsx` and dynamically synced to CSS custom properties via `ThemeSynchronizer.tsx`.

---

## 4. Backend Microservices & API Architecture

The Express server (`server/routes.ts`) exposes production-grade REST endpoints:
- **AI Reasoning**:
  - `POST /api/chat`: Gemini-powered conversational assistant grounded in candidate domain context.
- **Recruitment & Intake**:
  - `POST /api/contact`: Form submission intake with validation, Firestore persistence, and email dispatch.
  - `GET /api/endorsements` & `POST /api/endorsements`: Testimonial retrieval and submission.
- **Diagnostics & Health**:
  - `GET /api/diagnostics`: Server health check, environment validation, and database latency telemetry.
- **SEO & Search Syndication**:
  - `GET /sitemap.xml`: Dynamic XML sitemap generation.
  - `GET /robots.txt`: Crawler instructions and sitemap directives.
  - `GET /rss.xml`: Automated RSS 2.0 feed of technical publications.
  - `GET /api/seo/keywords`: Keyword research and search volume dataset.
  - `POST /api/seo/ping`: Search engine ping dispatcher (Google, Bing).

---

## 5. Architectural Standards

- **Anti-AI Slop & Visual Discipline**: High information density, subtle borders (`zinc-800`), purposeful animations (`framer-motion`), and strict zero-pill discipline (using middle dots `·` instead of arbitrary badge pills for metadata).
- **Color Distribution (60-30-10)**:
  - 60% Dark neutral canvas (`zinc-950`, `zinc-900`)
  - 30% Structural borders and cards (`zinc-800`, `zinc-700`)
  - 10% High-contrast accents (Cyan `cyan-400` primary, Emerald `emerald-400` secondary, Orange `orange-400` tertiary)
- **Accessibility (WCAG AA)**:
  - All interactive controls have minimum touch targets of **44×44px** (or 36-40px compact with adequate padding).
  - Explicit focus rings (`focus-visible:ring-2 focus-visible:ring-cyan-500`).
  - Screen-reader semantic tags and ARIA attributes (`role="tab"`, `role="tablist"`, `aria-selected`, `aria-label`).
- **Core Web Vitals Optimization**:
  - Explicit image dimensions (`width`, `height`, and 16:9 aspect ratios) to eliminate CLS.
  - Native lazy loading (`loading="lazy"`) and asynchronous image decoding (`decoding="async"`).
  - Preconnect and DNS-prefetch directives for fonts and CDN resources.

---

## 6. Verification & Quality Assurance Commands

- **Type Checking & Linting**:
  ```bash
  npm run lint
  ```
- **Production Build Verification**:
  ```bash
  npm run build
  ```
- **Development Server**:
  ```bash
  npm run dev
  ```
