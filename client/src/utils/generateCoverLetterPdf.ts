import { jsPDF } from "jspdf";
import type { CandidateProfile } from "@/hooks";

export interface GenerateCoverLetterPdfOptions {
  profile?: Partial<CandidateProfile>;
  companyName: string;
  roleTitle: string;
  hiringManager?: string;
  letterContent: string;
  filename?: string;
}

/**
 * Generates an executive letterhead PDF for a tailored cover letter.
 */
export function generateCoverLetterPdf(options: GenerateCoverLetterPdfOptions): jsPDF {
  const {
    profile = {},
    companyName,
    roleTitle,
    hiringManager = "Hiring Team",
    letterContent,
  } = options;

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
    compress: true,
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const marginX = 20;
  const marginTop = 20;
  const marginBottom = 20;
  const contentWidth = pageWidth - marginX * 2; // 170mm

  let currentY = marginTop;

  // Metadata
  doc.setProperties({
    title: `Cover Letter — ${profile.name || "Shivam Singh"} for ${companyName}`,
    subject: `Application for ${roleTitle} at ${companyName}`,
    author: profile.name || "Shivam Singh",
    keywords: "Cover Letter, .NET Software Engineer, FinTech, PCS Capital",
    creator: "Shivam Singh Portfolio Platform (jsPDF Vector Engine)",
  });

  // Colors
  const darkNavy: [number, number, number] = [15, 23, 42]; // Slate 900
  const cyanTeal: [number, number, number] = [8, 145, 178]; // Cyan 600
  const mutedGray: [number, number, number] = [100, 116, 139]; // Slate 500
  const bodyColor: [number, number, number] = [30, 41, 59]; // Slate 800

  // 1. Candidate Header (Letterhead)
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.setTextColor(...darkNavy);
  doc.text((profile.name || "SHIVAM SINGH").toUpperCase(), marginX, currentY);

  currentY += 6;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(...cyanTeal);
  doc.text(
    (profile.title || "Full-Stack Software Engineer (.NET 8 & FinTech)").toUpperCase(),
    marginX,
    currentY
  );

  currentY += 5;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(...mutedGray);
  const contactLine = `${profile.email || "getuser.shivam@gmail.com"}  |  ${profile.phone || "+977 9827611505"}  |  ${profile.location || "Kathmandu, Nepal"}  |  https://shivam.my`;
  doc.text(contactLine, marginX, currentY);

  currentY += 3;
  // Decorative separator
  doc.setDrawColor(...cyanTeal);
  doc.setLineWidth(0.6);
  doc.line(marginX, currentY, marginX + contentWidth, currentY);

  currentY += 8;

  // 2. Date and Recipient Info
  const todayStr = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(...mutedGray);
  doc.text(todayStr, marginX, currentY);

  currentY += 6;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(...darkNavy);
  doc.text(`Attn: ${hiringManager}`, marginX, currentY);

  currentY += 4.5;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text(companyName, marginX, currentY);

  currentY += 4.5;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(...cyanTeal);
  doc.text(`RE: Application for ${roleTitle}`, marginX, currentY);

  currentY += 7;

  // 3. Body Text
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(...bodyColor);

  // Split content into paragraphs
  const rawParagraphs = letterContent.split(/\n\s*\n/);

  for (const para of rawParagraphs) {
    const trimmed = para.trim();
    if (!trimmed) continue;

    // Check if we need page break
    const lines = doc.splitTextToSize(trimmed, contentWidth);
    const neededHeight = lines.length * 4.6 + 4;

    if (currentY + neededHeight > pageHeight - marginBottom - 15) {
      doc.addPage();
      currentY = marginTop;
    }

    doc.text(lines, marginX, currentY);
    currentY += lines.length * 4.6 + 3.5;
  }

  // 4. Verification Footer / Badge
  if (currentY + 22 > pageHeight - marginBottom) {
    doc.addPage();
    currentY = marginTop;
  }

  currentY += 4;
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.3);
  doc.line(marginX, currentY, marginX + contentWidth, currentY);

  currentY += 5;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...cyanTeal);
  doc.text(
    "VERIFIED EMPLOYMENT RECORD • PROFESSIONAL COMPUTER SYSTEM (P) LTD. (PCS CAPITAL, ISO 9001:2015)",
    marginX,
    currentY
  );

  currentY += 4;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(...mutedGray);
  doc.text(
    "Experience Ref: PCS/EXP/2026/012 & HR:2083/84-04  |  Handover Ref: PCS/HANDOVER/2026/001  |  Notice Period: 0-Day Immediate",
    marginX,
    currentY
  );

  return doc;
}

export function downloadCoverLetterPdf(options: GenerateCoverLetterPdfOptions): void {
  const doc = generateCoverLetterPdf(options);
  const safeCompany = options.companyName.replace(/[^a-zA-Z0-9]/g, "_");
  const filename = options.filename || `Shivam_Singh_Cover_Letter_${safeCompany}.pdf`;
  doc.save(filename);
}
