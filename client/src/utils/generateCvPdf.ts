import { jsPDF } from "jspdf";
import type { CandidateProfile } from "@/hooks";
import type { CvCustomizationProfile } from "@/data/cv-customization-presets";
import { SHIVAM_PHOTO_BASE64 } from "@/assets/shivamPhotoBase64";

export interface GenerateCvPdfOptions {
  profile?: Partial<CandidateProfile>;
  preset?: CvCustomizationProfile | null;
  formatFocus?: "chronological" | "dotnet-core" | "fintech-capital";
  filename?: string;
  photoDataUrl?: string;
}

export function generateCvPdf(options: GenerateCvPdfOptions = {}): jsPDF {
  const { profile = {}, preset = null, formatFocus = "dotnet-core", photoDataUrl } = options;

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
    compress: true,
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const marginX = 14;
  const marginTop = 14;
  const marginBottom = 15;
  const contentWidth = pageWidth - marginX * 2; // 182 mm

  let currentY = marginTop;

  // --- HEADER & METADATA ---
  const name = (profile.name || "SHIVAM SINGH").toUpperCase();
  let title = preset
    ? preset.roleTitle
    : formatFocus === "dotnet-core"
    ? "Software Engineer — .NET & Backend Systems"
    : formatFocus === "fintech-capital"
    ? "Software Engineer — Capital Markets & FinTech"
    : "Software Engineer (Full-Stack .NET & Capital Markets)";

  // Determine if this is an SDOC government target export
  const isSdocTarget = Boolean(
    preset?.id?.includes("sdoc") ||
    preset?.companyTarget?.toLowerCase().includes("sdoc") ||
    preset?.companyTarget?.toLowerCase().includes("government of nepal")
  );

  // PDF Document Metadata
  doc.setProperties({
    title: `${name} — Software Engineer CV`,
    subject: "Shivam Singh — Curriculum Vitae (Senior Software Engineer)",
    author: "Shivam Singh",
    keywords: isSdocTarget
      ? "C#, .NET 8, ASP.NET Core Web API, Clean Architecture, CQRS, MediatR, MS SQL Server, PostgreSQL, Moodle LMS, ConnectIPS NCHL, Unit Testing, NUnit, SDOC, Government of Nepal"
      : "C#, .NET Core, ASP.NET Core Web API, React, Knockout.js, MS SQL Server, MySQL, PostgreSQL, Capital Markets, Mutual Funds, Unit Purchase, SIP, DRIP, NAV, ConnectIPS, Khalti, eSewa, nepse.online, iconnect.website, iconvert.cloud",
    creator: "Shivam Singh Engineering Portfolio (jsPDF Vector Engine)",
  });

  // Helper colors
  const primaryColor: [number, number, number] = [15, 23, 42]; // Slate 900
  const accentColor: [number, number, number] = [14, 116, 144]; // Cyan 700 / Deep Teal
  const mutedColor: [number, number, number] = [71, 85, 105]; // Slate 600
  const lightBg: [number, number, number] = [248, 250, 252]; // Slate 50
  const borderColor: [number, number, number] = [226, 232, 240]; // Slate 200

  function checkPageBreak(neededHeight: number): void {
    if (currentY + neededHeight > pageHeight - marginBottom) {
      doc.addPage();
      currentY = marginTop;
    }
  }

  function drawSectionHeading(title: string): void {
    checkPageBreak(18); // Ensure heading stays with at least 1-2 following lines
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
    doc.text(title.toUpperCase(), marginX, currentY);

    // Decorative line
    doc.setDrawColor(accentColor[0], accentColor[1], accentColor[2]);
    doc.setLineWidth(0.4);
    doc.line(marginX, currentY + 1.5, marginX + contentWidth, currentY + 1.5);
    currentY += 6.5;
  }

  // --- CANDIDATE HEADSHOT PHOTO & HEADER LAYOUT ---
  const photoW = 24; // 24mm wide
  const photoH = 28; // 28mm tall (standard 4:5 executive headshot)
  const photoX = marginX + contentWidth - photoW;
  const photoY = marginTop;
  const textContentWidth = contentWidth - photoW - 7; // 151mm width reserved strictly for left header block

  // Render candidate headshot with elegant border and verification badge
  const photoToRender = photoDataUrl || (profile.photoUrl && profile.photoUrl.startsWith("data:image") ? profile.photoUrl : SHIVAM_PHOTO_BASE64);
  if (photoToRender) {
    try {
      // Background card & subtle border
      doc.setFillColor(241, 245, 249); // Slate 100
      doc.rect(photoX, photoY, photoW, photoH, "F");
      doc.addImage(photoToRender, "JPEG", photoX, photoY, photoW, photoH);
      doc.setDrawColor(203, 213, 225); // Slate 300
      doc.setLineWidth(0.35);
      doc.rect(photoX, photoY, photoW, photoH);

      // Compact verification badge right below photo
      doc.setFillColor(248, 250, 252); // Slate 50
      doc.setDrawColor(203, 213, 225);
      doc.rect(photoX, photoY + photoH, photoW, 4.2, "FD");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(5.5);
      doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
      doc.text("VERIFIED SOFTWARE ENG", photoX + photoW / 2, photoY + photoH + 2.8, { align: "center" });
    } catch (photoErr) {
      console.warn("Could not render photo in CV PDF:", photoErr);
    }
  }

  // Candidate Name (bounded within textContentWidth)
  doc.setFont("helvetica", "bold");
  doc.setFontSize(15.5);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.text(name, marginX, currentY);
  currentY += 5.2;

  // Title / Role Headline (strictly wrapped to textContentWidth)
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
  const splitTitle = doc.splitTextToSize(title, textContentWidth);
  doc.text(splitTitle, marginX, currentY, { lineHeightFactor: 1.2 });
  currentY += splitTitle.length * 4.0 + 1;

  // Professional Subtitle (clean, human, no "99% ATS", no "ISO")
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.2);
  doc.setTextColor(mutedColor[0], mutedColor[1], mutedColor[2]);
  const tenureLine = "4 Years Full-Time Production Experience  •  Kathmandu / Lalitpur, Nepal";
  const splitTenure = doc.splitTextToSize(tenureLine, textContentWidth);
  doc.text(splitTenure, marginX, currentY);
  currentY += splitTenure.length * 3.8 + 0.8;

  // Contact Details (strictly bounded inside textContentWidth to guarantee zero photo collision)
  const email = profile.email || "theshivamsingh@gmail.com";
  const phone = profile.phone || "+977 9827611505";
  const linkedin = "linkedin.com/in/getuser-shivam";
  const github = "github.com/getuser-shivam";
  const portfolio = "shivam.my";

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.8);

  // Line 1: Email & Phone
  let lineX = marginX;
  doc.setTextColor(mutedColor[0], mutedColor[1], mutedColor[2]);
  doc.text("Email: ", lineX, currentY);
  lineX += doc.getTextWidth("Email: ");
  doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
  doc.textWithLink(email, lineX, currentY, { url: `mailto:${email}` });
  lineX += doc.getTextWidth(email);

  doc.setTextColor(mutedColor[0], mutedColor[1], mutedColor[2]);
  doc.text("   •   Phone: ", lineX, currentY);
  lineX += doc.getTextWidth("   •   Phone: ");
  doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
  doc.textWithLink(phone, lineX, currentY, { url: `tel:${phone.replace(/\s+/g, "")}` });

  currentY += 3.6;

  // Line 2: Portfolio, GitHub & LinkedIn
  lineX = marginX;
  doc.setTextColor(mutedColor[0], mutedColor[1], mutedColor[2]);
  doc.text("Portfolio: ", lineX, currentY);
  lineX += doc.getTextWidth("Portfolio: ");
  doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
  doc.textWithLink(portfolio, lineX, currentY, { url: "https://shivam.my" });
  lineX += doc.getTextWidth(portfolio);

  doc.setTextColor(mutedColor[0], mutedColor[1], mutedColor[2]);
  doc.text("   •   GitHub: ", lineX, currentY);
  lineX += doc.getTextWidth("   •   GitHub: ");
  doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
  doc.textWithLink(github, lineX, currentY, { url: "https://github.com/getuser-shivam" });
  lineX += doc.getTextWidth(github);

  doc.setTextColor(mutedColor[0], mutedColor[1], mutedColor[2]);
  doc.text("   •   LinkedIn: ", lineX, currentY);
  lineX += doc.getTextWidth("   •   LinkedIn: ");
  doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
  doc.textWithLink(linkedin, lineX, currentY, { url: "https://www.linkedin.com/in/getuser-shivam" });

  currentY += 3.6;

  // Line 3: Core Production Systems
  lineX = marginX;
  doc.setTextColor(mutedColor[0], mutedColor[1], mutedColor[2]);
  const prodsLabel = isSdocTarget ? "Sovereign Systems: " : "Core Production Systems: ";
  doc.text(prodsLabel, lineX, currentY);
  lineX += doc.getTextWidth(prodsLabel);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  const prodsList = isSdocTarget
    ? "OPENEND  •  MUFFINS CAPMAN  •  IRD PAN API  •  ConnectIPS NCHL"
    : "OPENEND  •  MUFFINS CAPMAN  •  IRD PAN Search  •  ConnectIPS";
  doc.text(prodsList, lineX, currentY);

  // Ensure header clears photo and badge height
  currentY = Math.max(currentY + 4, photoY + photoH + 5.5);

  // Header Divider
  doc.setDrawColor(borderColor[0], borderColor[1], borderColor[2]);
  doc.setLineWidth(0.4);
  doc.line(marginX, currentY, marginX + contentWidth, currentY);
  currentY += 4.5;

  // --- PROFESSIONAL SUMMARY ---
  drawSectionHeading("Professional Summary");

  const rawSummary = preset
    ? preset.summary
    : "Software Engineer with 4 continuous years of verified production experience at Professional Computer System (P) Ltd. (PCS Capital). Specialized in Capital Market Mutual Fund software with deep expertise in Unit Purchase, Systematic Investment Plan (SIP), Dividend Reinvestment Plan (DRIP), daily NAV calculation, C# (.NET Core / ASP.NET Core REST APIs), React, Knockout.js, MS SQL Server, and regional financial payment gateways (ConnectIPS, Khalti, eSewa, SajiloPay). Creator and architect of active production platforms.";

  // Strip repetitive ISO mentions
  const summaryText = rawSummary
    .replace(/,\s*ISO\s*9001:2015\s*(accredited|certified)?/gi, "")
    .replace(/\(?\s*ISO\s*9001:2015\s*(accredited|certified)?\s*\)?/gi, "");

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(51, 65, 85);
  const splitSummary = doc.splitTextToSize(summaryText, contentWidth);
  checkPageBreak(splitSummary.length * 4.2 + 4);
  doc.text(splitSummary, marginX, currentY, { lineHeightFactor: 1.35 });
  currentY += splitSummary.length * 4.5 + 3.5;

  // --- CORE TECHNICAL SKILLS ---
  drawSectionHeading("Core Technical Skills & Expertise");

  const skillGroups: { category: string; skills: string }[] = preset?.skillCategories
    ? preset.skillCategories.map((c) => ({
        category: c.category,
        skills: c.skills.join(", "),
      }))
    : [
        {
          category: "Capital Markets & Mutual Funds",
          skills: "Unit Purchase, Systematic Investment Plan (SIP), Dividend Reinvestment Plan (DRIP), Daily Net Asset Value (NAV) Recalculations, Capital Market Compliance.",
        },
        {
          category: "Backend & .NET Architecture",
          skills: "C# (.NET Core, .NET 8/7), ASP.NET Core Web API, RESTful APIs, Clean Architecture, Dependency Injection, NuGet Packages, Python, Java, C/C++.",
        },
        {
          category: "Database Management & Tuning",
          skills: "MS SQL Server & MySQL (Sequences, Triggers, Stored Procedures, Table Pagination Optimization), PostgreSQL, Database Migration & Deployment.",
        },
        {
          category: "Frontend & UI Engineering",
          skills: "React, Knockout.js, Redux, Saga, Next.js, TypeScript, Material UI, Tailwind CSS, Bootstrap, Figma & Adobe XD Design Patterns.",
        },
        {
          category: "Payment Gateways & Communications",
          skills: "ConnectIPS, Khalti, eSewa, SajiloPay, Sparrow SMS, F1Soft SMS, Mail Services (Gmail, MDaemon, Office365).",
        },
        {
          category: "Cloud, Mobile & Security",
          skills: "AWS, Azure, GCP Infrastructure, Android Mobile Development (Kotlin VPN Apps, WireGuard Tunneling, Cryptographic DNS).",
        },
      ];

  doc.setFontSize(8.5);
  for (const group of skillGroups) {
    const prefix = `• ${group.category}: `;
    
    // Set font to normal to measure full text width accurately
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    
    const fullLine = `${prefix}${group.skills}`;
    const wrappedLines = doc.splitTextToSize(fullLine, contentWidth);

    checkPageBreak(wrappedLines.length * 4.2 + 1.5);

    // Get exact width of bold prefix to offset the first line
    doc.setFont("helvetica", "bold");
    const prefixWidth = doc.getTextWidth(prefix);

    // Draw bullet and category bold
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.text(prefix, marginX, currentY);

    // Draw first line of skills text
    doc.setFont("helvetica", "normal");
    doc.setTextColor(51, 65, 85);
    
    const remainingFirstLine = doc.splitTextToSize(group.skills, contentWidth - prefixWidth)[0];
    doc.text(remainingFirstLine, marginX + prefixWidth, currentY);

    // Draw remaining lines indented
    if (wrappedLines.length > 1) {
      for (let i = 1; i < wrappedLines.length; i++) {
        currentY += 4.2;
        doc.text(wrappedLines[i], marginX + 3.5, currentY);
      }
    }
    currentY += 5;
  }
  currentY += 2;

  // --- TARGET KEYWORDS (If preset active) ---
  if (preset && preset.targetKeywords && preset.targetKeywords.length > 0) {
    checkPageBreak(12);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
    const label = "Prioritized ATS Keywords: ";
    doc.text(label, marginX, currentY);
    const labelWidth = doc.getTextWidth(label);

    const kwText = preset.targetKeywords.join("  •  ");
    doc.setFont("helvetica", "normal");
    doc.setTextColor(51, 65, 85);
    const kwLines = doc.splitTextToSize(kwText, contentWidth - labelWidth - 2);
    
    doc.text(kwLines, marginX + labelWidth, currentY, { lineHeightFactor: 1.35 });
    currentY += kwLines.length * 4.2 + 3;
  }

  // --- VERIFIED PROFESSIONAL EXPERIENCE ---
  drawSectionHeading("Verified Professional Experience (3 Years 10 Months Full-Time · ~4 Yrs Total)");

  const experiences = preset?.experience || [
    {
      id: "pcs-fullstack",
      company: "Professional Computer System (P) Ltd. (PCS Capital)",
      role: "Full-Stack Software Engineer",
      location: "Lalitpur, Nepal",
      period: "September 2022 – July 2026 (3 Yrs 10 Mos Full-Time Verified)",
      isVerified: true,
      refCode: "PCS/EXP/2026/012 & HR:2083/84-04 | Handover: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001 | Signatory: Mahesh Manandhar (COO)",
      bullets: [
        {
          id: "b1",
          tags: ["Core Architecture"],
          text: "Designed and maintained RESTful API endpoints across 9 core domain modules using ASP.NET Core (.NET 8), CQRS (MediatR), Dapper, and Clean Architecture.",
        },
        {
          id: "b2",
          tags: ["Capital Markets"],
          text: "Architected and maintained OPENEND & MUFFINS CAPMAN mutual fund platforms processing unit purchase, SIP automation, DRIP dividend payouts, and daily NAV calculations for 100K+ investor records with sub-50ms query response.",
        },
        {
          id: "b3",
          tags: ["Payment Integrations"],
          text: "Engineered the reusable Payment-API client library (.NET 4.8 / Core) integrating ConnectIPS, Khalti, and eSewa with HMAC-SHA256 signature verification and automated transaction reconciliation.",
        },
        {
          id: "b4",
          tags: ["Frontend & Portals"],
          text: "Developed reactive customer-facing investment portals and back-office administrative portals in Next.js, React 18, TypeScript, and Tailwind CSS.",
        },
        {
          id: "b5",
          tags: ["Background Jobs"],
          text: "Orchestrated Hangfire background task processing for automated recurring SIP execution, payment webhook verification, and batch statement generation.",
        },
        {
          id: "b6",
          tags: ["DevOps & Tooling"],
          text: "Automated Azure CI/CD pipelines; built Python tools (Muffins Manager for one-click IIS releases/rollback & Auto-Prompt GUI for AI prompt chaining and browser automation).",
        },
      ],
    },
    {
      id: "pcs-intern",
      company: "Professional Computer System (P) Ltd. (PCS Capital)",
      role: "Software Engineering Intern",
      location: "Lalitpur, Nepal",
      period: "22 January 2022 – August 2022 (~7 Months Internship · Ref: PCS/INT/2026/005)",
      isVerified: true,
      bullets: [
        {
          id: "bi1",
          tags: ["Foundations"],
          text: "Assisted senior software architects on foundational capital market modules, database query optimization, and RESTful endpoint implementation on OpenEnd systems.",
        },
      ],
    },
  ];

  for (const exp of experiences) {
    checkPageBreak(18);

    // Role & Period (with overlap protection)
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    const roleWidth = doc.getTextWidth(exp.role);
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    const periodWidth = doc.getTextWidth(exp.period);
    
    const totalHeaderWidth = roleWidth + periodWidth + 5; // 5mm gap
    
    if (totalHeaderWidth > contentWidth) {
      // Stack them
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9.5);
      doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      const roleLines = doc.splitTextToSize(exp.role, contentWidth);
      doc.text(roleLines, marginX, currentY);
      currentY += roleLines.length * 4;
      
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(mutedColor[0], mutedColor[1], mutedColor[2]);
      doc.text(exp.period, marginX, currentY);
      currentY += 4.5;
    } else {
      // Side by side
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9.5);
      doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.text(exp.role, marginX, currentY);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(mutedColor[0], mutedColor[1], mutedColor[2]);
      doc.text(exp.period, marginX + contentWidth, currentY, { align: "right" });
      currentY += 4.2;
    }

    // Company & Location & Reference
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
    const companyLine = exp.company;
    doc.text(companyLine, marginX, currentY);

    doc.setFont("helvetica", "normal");
    doc.setTextColor(mutedColor[0], mutedColor[1], mutedColor[2]);
    doc.text(exp.location, marginX + contentWidth, currentY, { align: "right" });
    currentY += 3.8;

    if (exp.refCode) {
      doc.setFont("helvetica", "italic");
      doc.setFontSize(7.5);
      doc.setTextColor(100, 116, 139);
      doc.text(`Ref: ${exp.refCode}`, marginX, currentY);
      currentY += 3.8;
    }

    // Bullets
    for (const bullet of exp.bullets) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(51, 65, 85);

      const tagPrefix = bullet.tags?.[0] ? `[${bullet.tags[0]}] ` : "";
      const bulletFull = `• ${tagPrefix}${bullet.text}`;
      const wrapped = doc.splitTextToSize(bulletFull, contentWidth - 2);

      checkPageBreak(wrapped.length * 4.2 + 1.5);

      doc.text(wrapped, marginX + 2, currentY, { lineHeightFactor: 1.35 });
      currentY += wrapped.length * 4.2 + 1.5;
    }
    currentY += 4;
  }

  // --- FEATURED TECHNICAL PROJECTS & PRODUCTION SYSTEMS ---
  const projectsToDisplay = (preset?.projects && preset.projects.length > 0)
    ? preset.projects
    : [
        {
          id: "proj-openend",
          title: "OPENEND Mutual Fund Online Platform (Unit Purchase, SIP, DRIP & Daily NAV)",
          subtitle: "High-Throughput Open-Ended Investment Platform (100K+ Active Investors)",
          techStack: ["C#", ".NET Core", "ASP.NET Core Web API", "React", "MS SQL Server", "ConnectIPS NCHL", "Hangfire"],
          description: "Architected and maintained the high-throughput OPENEND mutual fund platform handling automated unit purchase, SIP monthly debit scheduling, DRIP reinvestment payouts, and daily NAV recalculations for 100K+ unitholders with sub-50ms query response.",
          bullets: []
        },
        {
          id: "proj-muffins",
          title: "MUFFINS CAPMAN — Core Capital Market Management System",
          subtitle: "9 Core Domain Modules, Investor Portfolios & High-Concurrency Ledgers",
          techStack: [".NET 8", "C#", "Clean Architecture", "CQRS", "MediatR", "Dapper", "MS SQL Server"],
          description: "Engineered core back-office capital market system spanning 9 domain modules (portfolio tracking, trade accounting, investor statements, corporate actions). Achieved 60% query latency reduction by refactoring stored procedures and index hierarchies.",
          bullets: []
        },
        {
          id: "proj-ird-pan",
          title: "IRD PAN Search & Citizen KYC Verification Module (Government Integration)",
          subtitle: "Nepal Inland Revenue Department Real-Time PAN API & Tax Deductions",
          techStack: ["C#", "RESTful APIs", "Government Integration", "MS SQL Server", "HMAC-SHA256", "Serilog"],
          description: "Engineered real-time Inland Revenue Department (IRD) PAN search & verification API integration for citizen/investor KYC, automated TDS tax deductions, and bulk shareholder PAN status synchronization with zero data drift.",
          bullets: []
        },
        {
          id: "proj-connectips",
          title: "National Payment Gateway & Payment-API (ConnectIPS NCHL)",
          subtitle: "Cryptographic HMAC-SHA256 Payment Rails & Atomic Transaction Engine",
          techStack: ["C#", ".NET Core", "ConnectIPS API", "MS SQL Server", "HMAC-SHA256", "Idempotency"],
          description: "Architected production integration middleware connecting enterprise portals to ConnectIPS (national payment switch owned by Nepal Rastra Bank / NCHL) with cryptographic HMAC-SHA256 signature verification, transactional idempotency, and automated reconciliation.",
          bullets: []
        },
      ];

  if (projectsToDisplay.length > 0) {
    drawSectionHeading("Featured Technical Projects & Production Systems");
    for (const proj of projectsToDisplay.slice(0, 4)) {
      checkPageBreak(16);
      // Line 1: Title
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.8);
      doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      const titleLines = doc.splitTextToSize(proj.title, contentWidth);
      doc.text(titleLines, marginX, currentY);
      currentY += titleLines.length * 3.8 + 0.5;

      // Line 2: Stacked Tech Badges / Keywords below title (no horizontal collision!)
      if (proj.techStack && proj.techStack.length > 0) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(7.5);
        doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
        const stackText = proj.techStack.slice(0, 6).join("  •  ");
        const stackLines = doc.splitTextToSize(stackText, contentWidth);
        doc.text(stackLines, marginX, currentY);
        currentY += stackLines.length * 3.3 + 1;
      }

      // Line 3: Description
      if (proj.description) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8);
        doc.setTextColor(51, 65, 85);
        const descLines = doc.splitTextToSize(proj.description, contentWidth);
        checkPageBreak(descLines.length * 3.7 + 2);
        doc.text(descLines, marginX, currentY, { lineHeightFactor: 1.25 });
        currentY += descLines.length * 3.7 + 2;
      }
    }
    currentY += 1.5;
  }

  // --- EDUCATION & ACADEMIC QUALIFICATIONS ---
  drawSectionHeading("Education & Academic Qualifications");

  const eduDegree = "Bachelor of Technology (B.Tech) in Computer Science & Engineering";
  const eduInstitution = "Sharda University, Greater Noida, India";
  const eduYear = "Graduation: 2020";

  checkPageBreak(18);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.2);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.text(eduDegree, marginX, currentY);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.2);
  doc.setTextColor(mutedColor[0], mutedColor[1], mutedColor[2]);
  doc.text(eduYear, marginX + contentWidth, currentY, { align: "right" });
  currentY += 4;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.2);
  doc.setTextColor(51, 65, 85);
  doc.text(eduInstitution, marginX, currentY);
  currentY += 3.8;

  // Secondary education
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.8);
  doc.setTextColor(mutedColor[0], mutedColor[1], mutedColor[2]);
  doc.text("• National InfoTech, Birgunj: +2 Science (Maths with Bio)", marginX, currentY);
  currentY += 3.5;
  doc.text("• Delhi Public School (DPS), Birgunj: CBSE 10th (8.6 CGPA, Class Prefect & House Captain)", marginX, currentY);
  currentY += 4.5;

  // --- CERTIFICATIONS & PROFESSIONAL ACCREDITATIONS ---
  drawSectionHeading("Certifications & Professional Accreditations");

  const credentials = [
    "Nepal Engineering Council (NEC) — Certified Engineer & Registered Member",
    "AMCAT & CoCubes Certified Software Engineer",
    "Global English Certification (Level 4 to 6 – All Three Levels Completed)",
    "JITTER Journal Publication — Certified Research Author",
    "Summer Technical Bootcamp Certifications (University & Udemy)",
    "Verified Production Tenure: PCS Private Limited (Ref: PCS/EXP/2026/012 & HR:2083/84-04)",
    "Availability: Immediate / 0-Day Notice Period (Formal Handover Completed)",
  ];

  for (const cred of credentials) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(51, 65, 85);

    const wrappedCred = doc.splitTextToSize(`•  ${cred}`, contentWidth - 2);
    checkPageBreak(wrappedCred.length * 3.8 + 1);

    doc.text(wrappedCred, marginX + 2, currentY, { lineHeightFactor: 1.25 });
    currentY += wrappedCred.length * 3.8 + 1;
  }

  // --- RUNNING FOOTER & PAGE NUMBERS (Post-processing all pages) ---
  const totalPages = doc.getNumberOfPages();
  for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
    doc.setPage(pageNum);

    // Top subtle bar on subsequent pages
    if (pageNum > 1) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.5);
      doc.setTextColor(mutedColor[0], mutedColor[1], mutedColor[2]);
      doc.text("SHIVAM SINGH  |  CURRICULUM VITAE", marginX, 8);
      doc.text("Software Engineer", marginX + contentWidth, 8, { align: "right" });
      doc.setDrawColor(borderColor[0], borderColor[1], borderColor[2]);
      doc.setLineWidth(0.3);
      doc.line(marginX, 9.5, marginX + contentWidth, 9.5);
    }

    // Bottom Footer
    const footerY = pageHeight - 8;
    doc.setDrawColor(borderColor[0], borderColor[1], borderColor[2]);
    doc.setLineWidth(0.3);
    doc.line(marginX, footerY - 2.5, marginX + contentWidth, footerY - 2.5);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(mutedColor[0], mutedColor[1], mutedColor[2]);
    doc.text("Shivam Singh  •  Curriculum Vitae  •  theshivamsingh@gmail.com  •  +977 9827611505", marginX, footerY);

    const pageStr = `Page ${pageNum} of ${totalPages}`;
    doc.text(pageStr, marginX + contentWidth, footerY, { align: "right" });
  }

  return doc;
}

/**
 * Downloads the generated PDF directly to user's device
 */
export function downloadCvPdf(options: GenerateCvPdfOptions = {}): string {
  const doc = generateCvPdf(options);
  const safeCompany = options.preset?.companyTarget
    ? options.preset.companyTarget.replace(/[^a-zA-Z0-9]/g, "_")
    : "";
  const filename =
    options.filename ||
    (safeCompany
      ? `Shivam_Singh_CV_${safeCompany}.pdf`
      : "Shivam_Singh_Software_Engineer_Resume_2026.pdf");

  doc.save(filename);
  return filename;
}

/**
 * Compiles and serves the official PDF Resume for recruiters.
 * Utilizes a hidden iframe to deliver the compiled PDF document for seamless download,
 * with direct anchor download and window.open fallback as requested.
 */
export function downloadCompiledPdfResume(options: GenerateCvPdfOptions = {}): string {
  try {
    const doc = generateCvPdf(options);
    const safeCompany = options.preset?.companyTarget
      ? options.preset.companyTarget.replace(/[^a-zA-Z0-9]/g, "_")
      : "";
    const filename =
      options.filename ||
      (safeCompany
        ? `Shivam_Singh_Resume_${safeCompany}.pdf`
        : "Shivam_Singh_Software_Engineer_Resume_2026.pdf");

    const blob = doc.output("blob");
    const blobUrl = URL.createObjectURL(blob);

    // 1. Utilize a hidden iframe to serve the compiled PDF document
    let iframe = document.getElementById("recruiter-pdf-download-iframe") as HTMLIFrameElement;
    if (!iframe) {
      iframe = document.createElement("iframe");
      iframe.id = "recruiter-pdf-download-iframe";
      iframe.style.position = "fixed";
      iframe.style.top = "-9999px";
      iframe.style.left = "-9999px";
      iframe.style.width = "1px";
      iframe.style.height = "1px";
      iframe.style.border = "none";
      iframe.style.visibility = "hidden";
      iframe.setAttribute("aria-hidden", "true");
      document.body.appendChild(iframe);
    }
    iframe.src = blobUrl;

    // 2. Trigger direct download for recruiters
    const link = document.createElement("a");
    link.href = blobUrl;
    link.download = filename;
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // 3. Dispatch analytics / event
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("pdf-resume-download-success", {
          detail: { filename, presetId: options.preset?.id || "default" },
        })
      );
    }

    const timer = setTimeout(() => {
      URL.revokeObjectURL(blobUrl);
    }, 60000);
    timer.unref?.();

    return filename;
  } catch (err) {
    console.error("Failed to serve PDF via iframe/download:", err);
    // Fallback using window.open if iframe download is restricted
    try {
      const doc = generateCvPdf(options);
      const dataUri = doc.output("datauristring");
      const win = window.open();
      if (win) {
        win.document.write(
          `<iframe src="${dataUri}" frameborder="0" style="border:0; top:0; left:0; bottom:0; right:0; width:100%; height:100%;" allowfullscreen></iframe>`
        );
      }
    } catch (fallbackErr) {
      console.error("Window.open fallback failed:", fallbackErr);
    }
    return "Shivam_Singh_Software_Engineer_Resume_2026.pdf";
  }
}

/**
 * Generates a Blob URL suitable for embedding in an iframe / object preview
 */
export function getCvPdfBlobUrl(options: GenerateCvPdfOptions = {}): {
  url: string;
  revoke: () => void;
  blob: Blob;
} {
  const doc = generateCvPdf(options);
  const blob = doc.output("blob");
  const url = URL.createObjectURL(blob);
  return {
    url,
    blob,
    revoke: () => {
      URL.revokeObjectURL(url);
    },
  };
}

/**
 * Generates a Data URI string
 */
export function getCvPdfDataUri(options: GenerateCvPdfOptions = {}): string {
  const doc = generateCvPdf(options);
  return doc.output("datauristring");
}

/**
 * Generates ATS-optimized UTF-8 plain text resume
 */
export function generateAtsPlainText(options: GenerateCvPdfOptions = {}): string {
  const { profile = {}, preset = null, formatFocus = "dotnet-core" } = options;

  const name = (profile.name || "SHIVAM SINGH").toUpperCase();
  const title = preset
    ? preset.roleTitle
    : formatFocus === "dotnet-core"
    ? "Senior .NET 8 & Backend Software Engineer"
    : formatFocus === "fintech-capital"
    ? "FinTech & Capital Market .NET Engineer"
    : "Full-Stack Software Engineer (.NET 8 & Distributed FinTech)";

  const email = profile.email || "getuser.shivam@gmail.com";
  const phone = profile.phone || "+977 9827611505";
  const location = profile.location || "Lalitpur / Kathmandu, Nepal";
  const linkedin = profile.linkedin || "https://linkedin.com/in/getuser-shivam";
  const github = profile.github || "https://github.com/getuser-shivam";
  const portfolio = "https://shivam.my";

  const summary = preset
    ? preset.summary
    : "Full-Stack Software Engineer with 3 Years 10 Months of verified full-time tenure (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015). Specialized in enterprise .NET Core (C#), Clean Architecture, CQRS, MS SQL Server, PostgreSQL, Hangfire background task orchestration, and reactive frontend architectures in React 18 & Next.js. Architected high-throughput mutual fund systems (Unit Purchase, SIP, DRIP) and multi-rail regional payment integrations (ConnectIPS, Khalti, eSewa).";

  const skillsCategories = preset
    ? preset.skillCategories.map((cat) => `• ${cat.category}: ${cat.skills.join(", ")}`).join("\n")
    : `• Backend & Architecture: C# (.NET 8/7/6), ASP.NET Core Web API, Clean Architecture (Onion Pattern), CQRS & MediatR, Entity Framework Core, Dapper, Hangfire Background Jobs, RESTful APIs, gRPC
• Database & Storage: MS SQL Server (T-SQL, Stored Procedures, Index Tuning), PostgreSQL, Three-tier Architecture Caching, MySQL, High-Volume Data ETL Migration
• Frontend Engineering: React 18, Next.js 14, TypeScript, Tailwind CSS, TanStack Query, Redux Toolkit, Responsive SPA/PWA
• FinTech & Cloud: ConnectIPS, Khalti, eSewa, IMEPay, Payment Gateway Integration, WireGuard, Docker, Linux, CI/CD`;

  const experienceText = preset
    ? preset.experience
        .map(
          (e) =>
            `${e.role.toUpperCase()} | ${e.company} (ISO 9001:2015)\n${e.period} | ${e.location}${e.refCode ? ` | Ref: ${e.refCode}` : ""}\n${e.bullets.map((b) => `• ${b.text}`).join("\n")}`
        )
        .join("\n\n")
    : `FULL-STACK SOFTWARE ENGINEER | Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015)
September 2022 – July 2026 (3 Years 10 Months Full-Time Verified) | Lalitpur, Nepal
HR Ref: HR:2083/84-04 | Handover Ref: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001
• Designed and developed core modules for OPENEND, an automated mutual fund platform, implementing unit purchase processing, SIP debit mandates, DRIP auto-compounding, and daily Net Asset Value (NAV) recalculation routines with automated audit logging.
• Built MUFFINS CAPMAN financial portfolio accounting software, automating multi-tier branch ledger reconciliation, corporate actions, and transaction audit trails across high-concurrency SQL Server databases.
• Architected Payment-API client integration engine uniting ConnectIPS, Khalti, eSewa, IMEPay, and NPS with idempotent transaction validation and automated retry queues.
• Engineered automated ETL data migration tools (Python/T-SQL) transitioning legacy IPO share ledgers from DBF/FoxPro systems into normalized MS SQL Server enterprise schemas with zero record loss.

SOFTWARE ENGINEERING INTERN | Professional Computer System (P) Ltd. (PCS Capital)
22 January 2022 – August 2022 (~7 Months Internship) | Lalitpur, Nepal
Ref: PCS/INT/2026/005 & HR:2083/84-03
• Assisted senior architects on foundational capital market modules, database query optimization, and RESTful endpoint implementation on OpenEnd systems.`;

  const educationText = preset?.education
    ? `${preset.education.degree.toUpperCase()}\n${preset.education.distinction} | ${preset.education.institution} (${preset.education.year})\n• National InfoTech, Birgunj: +2 Science (Maths with Bio)\n• Delhi Public School (DPS), Birgunj: CBSE 10th (8.6 CGPA)`
    : `BACHELOR OF TECHNOLOGY (B.TECH) IN COMPUTER SCIENCE & ENGINEERING\nGraduated (2020) | Sharda University, Greater Noida, India (2016 – 2020)\n• National InfoTech, Birgunj: +2 Science (Maths with Bio)\n• Delhi Public School (DPS), Birgunj: CBSE 10th (8.6 CGPA)`;

  const isSdoc =
    preset?.id === "sdoc-mid-level-developer" ||
    preset?.companyTarget?.toLowerCase().includes("sdoc") ||
    Boolean((profile as any).companyTarget?.toLowerCase().includes("sdoc"));

  const projectsSectionTitle = isSdoc
    ? "PUBLIC SOFTWARE DEPLOYMENTS & PRODUCTION SYSTEMS"
    : "PRODUCTION DEPLOYMENTS & LIVE SYSTEMS";

  let projectsText: string;
  if (preset?.projects && preset.projects.length > 0) {
    projectsText = preset.projects
      .map(
        (p) =>
          `• ${p.title} (${p.subtitle})\n  ${p.description}${
            p.techStack && p.techStack.length > 0 ? `\n  Tech Stack: ${p.techStack.join(" • ")}` : ""
          }`
      )
      .join("\n\n");
  } else if (isSdoc) {
    projectsText = `• National Payment Gateway & Public-Service API (ConnectIPS NCHL)
  Architected production integration middleware connecting enterprise citizen portals to ConnectIPS (national payment switch owned by Nepal Rastra Bank / NCHL) with cryptographic HMAC-SHA256 signature verification, transactional idempotency, and automated double-spend dispute resolution.
  Tech Stack: C# • .NET Core • ConnectIPS API • MS SQL Server • HMAC-SHA256 • RESTful APIs

• Police Academy Moodle LMS Portal — PHP & MySQL Extension Engineering
  Developed and customized learning management portal for a Police Academy on Moodle LMS running in a local XAMPP (Apache, PHP, MySQL) environment, engineering custom plugins, course tracking workflows, and database queries for law enforcement education.
  Tech Stack: PHP 8 • MySQL • Apache (XAMPP) • Moodle LMS • Plugin Architecture

• Enterprise Clean Architecture & Transaction Engine Platform
  Architected core business modules adhering to Clean Architecture and CQRS patterns, decoupling domain use cases from infrastructure adapters and automating background tasks via Hangfire with comprehensive unit test coverage.
  Tech Stack: .NET 8 • C# • ASP.NET Core Web API • CQRS • MS SQL Server • Hangfire • NUnit

• iConvert Cloud (https://iconvert.cloud) — Privacy-First Document & File Engine
  Created iconvert.cloud, a secure privacy-first bulk converter that processes documents, images, and tabular data locally inside the client browser via WebAssembly without transferring data to external servers.
  Tech Stack: Next.js • React 18 • WebAssembly • Web Workers • Tailwind CSS`;
  } else {
    projectsText = `• NEPSE Alpha Terminal (https://nepse.online) - Real-time stock trading & market intelligence platform
• IConnect VPN (https://iconnect.website) - High-throughput WireGuard network with zero-knowledge DNS
• IConvert Cloud (https://iconvert.cloud) - High-speed client-side WASM document and file transformation platform`;
  }

  return `================================================================================
${name}
${title}
================================================================================
Email: ${email} | Phone: ${phone} | Location: ${location}
LinkedIn: ${linkedin}
GitHub: ${github}
Portfolio: ${portfolio}
Notice Period: Immediate (0 Days) | Status: Verified Active

--------------------------------------------------------------------------------
EXECUTIVE SUMMARY
--------------------------------------------------------------------------------
${summary}

--------------------------------------------------------------------------------
CORE TECHNICAL PROFICIENCIES & ATS KEYWORDS
--------------------------------------------------------------------------------
${skillsCategories}

--------------------------------------------------------------------------------
VERIFIED PROFESSIONAL EXPERIENCE
--------------------------------------------------------------------------------
${experienceText}

--------------------------------------------------------------------------------
EDUCATION & ACADEMIC DISTINCTION
--------------------------------------------------------------------------------
${educationText}

--------------------------------------------------------------------------------
${projectsSectionTitle}
--------------------------------------------------------------------------------
${projectsText}

--------------------------------------------------------------------------------
HR VERIFICATION & CREDENTIAL REFERENCES
--------------------------------------------------------------------------------
• Experience Certificate Ref: HR:2083/84-04 (Professional Computer System P. Ltd., ISO 9001:2015)
• System Handover Clearance: PCS/HANDOVER/2026/001 & PCS/ENG/HDO/2026/001 (100% Completed 27 Sept 2026)
• 8-Page System Architecture Runbook Release: PCS/DOC/2026/001 & PCS/ENG/DOC/2026/001
• Statutory Clearance: Nepal Labor Act (2074) Compliant (Tax/TDS & Settlement 100% Cleared)
• Signatories: Rabina Karn (Receiving Engineer), Dilip K. Raut (Team Lead), Mahesh Manandhar (COO), Md. Iltaf Hussain Ansari (CEO)
• Notice Period: 0 Days (Immediate Onboarding for Kathmandu Valley or Global Remote)
================================================================================`;
}

/**
 * Downloads the ATS-optimized plain text resume (.txt)
 */
export function downloadAtsTxtResume(options: GenerateCvPdfOptions = {}): string {
  const text = generateAtsPlainText(options);
  const safeCompany = options.preset?.companyTarget
    ? options.preset.companyTarget.replace(/[^a-zA-Z0-9]/g, "_")
    : "";
  const filename =
    options.filename ||
    (safeCompany
      ? `Shivam_Singh_Resume_${safeCompany}.txt`
      : "Shivam_Singh_Software_Engineer_Resume_2026.txt");

  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("txt-resume-download-success", {
        detail: { filename, presetId: options.preset?.id || "default" },
      })
    );
  }

  return filename;
}

/**
 * Downloads the Complete Recruiter Application Bundle (Vector ATS PDF + Pure Plain Text TXT)
 * in a seamless 1-click dual export!
 */
export function downloadApplicationBundle(options: GenerateCvPdfOptions = {}): {
  pdfFilename: string;
  txtFilename: string;
} {
  // 1. Download official compiled ATS Vector PDF Resume
  const pdfFilename = downloadCompiledPdfResume(options);

  // 2. Download ATS UTF-8 Plain Text Dossier
  const txtFilename = downloadAtsTxtResume(options);

  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("bundle-download-success", {
        detail: {
          pdfFilename,
          txtFilename,
          presetId: options.preset?.id || "default",
        },
      })
    );
  }

  return { pdfFilename, txtFilename };
}
