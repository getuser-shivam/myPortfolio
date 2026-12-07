import { useState } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Download,
  Mail,
  Printer,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Wallet,
  Calendar,
  Layers,
  Copy,
  Check,
  Lock,
  ExternalLink,
  BookOpen,
  Award,
  Terminal,
  Cpu,
  Server,
  FolderGit2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

export default function OfficialDocumentsManager() {
  const [activeDocTab, setActiveDocTab] = useState("exp-cert");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [checklistState, setChecklistState] = useState<Record<number, boolean>>({
    0: true,
    1: true,
    2: true,
    3: true,
    4: true,
  });

  const handleToggleChecklist = (idx: number) => {
    setChecklistState((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  const handlePrint = (elementId: string, title: string) => {
    const printContent = document.getElementById(elementId);
    if (!printContent) return;

    const iframe = document.createElement("iframe");
    iframe.style.position = "fixed";
    iframe.style.right = "0";
    iframe.style.bottom = "0";
    iframe.style.width = "0";
    iframe.style.height = "0";
    iframe.style.border = "0";
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow?.document;
    if (!doc) return;

    doc.open();
    doc.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${title}</title>
          <style>
            @media print {
              body { margin: 0; padding: 20mm 15mm; }
            }
            body {
              font-family: 'Times New Roman', Times, serif;
              padding: 40px;
              line-height: 1.6;
              color: #111;
              background: #fff;
            }
            h1, h2, h3, h4 { margin-bottom: 8px; color: #111; }
            .header { margin-bottom: 25px; text-align: center; border-bottom: 2px solid #333; padding-bottom: 15px; }
            .meta-row { display: flex; justify-content: space-between; margin-bottom: 20px; font-size: 14px; }
            .content { white-space: pre-wrap; font-size: 13.5px; text-align: justify; }
            .signature { margin-top: 40px; display: flex; justify-content: space-between; page-break-inside: avoid; }
            .sig-box { text-align: center; }
            .sig-line { border-bottom: 1px solid #000; width: 180px; margin-bottom: 6px; margin-top: 35px; }
            ul { padding-left: 20px; }
            li { margin-bottom: 5px; }
            table { width: 100%; border-collapse: collapse; margin-top: 10px; margin-bottom: 15px; font-size: 12px; }
            th, td { border: 1px solid #444; padding: 6px 8px; text-align: left; }
            th { background-color: #f0f0f0; }
          </style>
        </head>
        <body>
          ${printContent.innerHTML}
        </body>
      </html>
    `);
    doc.close();

    setTimeout(() => {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
      setTimeout(() => {
        document.body.removeChild(iframe);
      }, 1000);
    }, 300);
  };

  const handleDownloadDoc = (elementId: string, filename: string) => {
    const el = document.getElementById(elementId);
    if (!el) return;
    const header = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head><meta charset='utf-8'><title>${filename}</title>
    <style>
      body { font-family: 'Times New Roman', serif; font-size: 11pt; line-height: 1.5; color: #111; padding: 25pt; }
      h1, h2, h3, h4 { font-family: Arial, sans-serif; color: #0f172a; margin-bottom: 6pt; }
      table { width: 100%; border-collapse: collapse; margin: 10pt 0; font-family: Arial, sans-serif; }
      th, td { border: 1pt solid #475569; padding: 5pt 7pt; font-size: 9pt; }
      th { background-color: #f1f5f9; font-weight: bold; }
      ul { padding-left: 18pt; }
      li { margin-bottom: 4pt; }
      .header { text-align: center; border-bottom: 2pt solid #0f172a; padding-bottom: 10pt; margin-bottom: 15pt; }
      .meta-row { display: flex; justify-content: space-between; margin-bottom: 15pt; font-size: 10pt; }
      .sig-table { width: 100%; margin-top: 30pt; border: none; }
      .sig-table td { border: none; text-align: center; padding: 10pt; font-size: 10pt; }
    </style>
    </head><body>`;
    const footer = `</body></html>`;
    const sourceHTML = header + el.innerHTML + footer;
    const blob = new Blob(['\ufeff', sourceHTML], { type: 'application/msword;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyText = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (!el) return;
    navigator.clipboard.writeText(el.innerText);
    setCopiedId(elementId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handoverTasks = [
    { text: "Complete architecture and codebase documentation for ongoing .NET & React projects (PCS/ENG/DOC/2026/001).", category: "Docs", done: true },
    { text: "Transfer ownership of active GitHub/GitLab repositories, CI/CD pipelines & IIS deployments to Rabina Karn.", category: "DevOps", done: true },
    { text: "Provide detailed KT (Knowledge Transfer) sessions with Team Lead Dilip K. Raut and receiving engineers.", category: "Team", done: true },
    { text: "Submit final status report & reconciliation runbooks of Mutual Fund & Payment Gateways (eSewa, Khalti, ConnectIPS, IMEPay, NPS).", category: "Deliverables", done: true },
    { text: "Handover of physical and digital company assets signed off by COO Mahesh Manandhar.", category: "Admin", done: true },
  ];

  return (
    <div className="space-y-6">
      {/* Official Verified Documents Banner */}
      <Card className="border-emerald-500/30 bg-gradient-to-r from-emerald-950/20 via-zinc-900/60 to-zinc-950/80 shadow-lg backdrop-blur-sm">
        <CardHeader className="pb-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <CardTitle className="text-lg font-semibold text-zinc-100">
                    Official PCS Documents & Technical Handover Vault
                  </CardTitle>
                  <Badge variant="outline" className="border-emerald-500/40 text-emerald-300 bg-emerald-500/10 text-[10px] uppercase tracking-wider">
                    Verified Authentic
                  </Badge>
                </div>
                <CardDescription className="text-zinc-400 text-xs mt-0.5">
                  Official certificates, technical handover records, and 8-page system documentation issued by PCS Private Limited.
                </CardDescription>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-zinc-400">
              <Calendar className="w-4 h-4 text-emerald-400" />
              <span>Issued: September 2026</span>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Main Tabs */}
      <Tabs value={activeDocTab} onValueChange={setActiveDocTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 bg-zinc-900 border border-zinc-800 h-auto p-1">
          <TabsTrigger value="exp-cert" className="flex items-center gap-1.5 text-xs py-2">
            <Award className="w-3.5 h-3.5 text-emerald-400" />
            <span className="truncate">Experience Cert</span>
          </TabsTrigger>
          <TabsTrigger value="handover-doc" className="flex items-center gap-1.5 text-xs py-2">
            <FileText className="w-3.5 h-3.5 text-cyan-400" />
            <span className="truncate">Technical Handover</span>
          </TabsTrigger>
          <TabsTrigger value="tech-doc" className="flex items-center gap-1.5 text-xs py-2">
            <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
            <span className="truncate">8-Page Tech Doc</span>
          </TabsTrigger>
          <TabsTrigger value="internship-cert" className="flex items-center gap-1.5 text-xs py-2">
            <Award className="w-3.5 h-3.5 text-purple-400" />
            <span className="truncate">Internship Cert</span>
          </TabsTrigger>
          <TabsTrigger value="plan" className="flex items-center gap-1.5 text-xs py-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
            <span className="truncate">Labor Law & Plan</span>
          </TabsTrigger>
        </TabsList>

        {/* 1. EXPERIENCE CERTIFICATE (HR:2083/84-04) */}
        <TabsContent value="exp-cert" className="space-y-4 mt-4">
          <Card className="glass-effect border-zinc-800">
            <CardHeader className="pb-3 border-b border-zinc-800/60">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <CardTitle className="text-base font-semibold text-zinc-100">
                      Official Experience Certificate (Full-Stack Engineer)
                    </CardTitle>
                    <CardDescription className="text-xs text-zinc-400">
                      Ref: <strong className="text-emerald-400">PCS/EXP/2026/012 (HR:2083/84-04)</strong> &bull; Date: <strong className="text-zinc-200">28th September 2026</strong> &bull; Professional Computer System Pvt. Ltd.
                    </CardDescription>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleCopyText("doc-exp-cert")}
                    className="h-8 text-xs border-zinc-700 bg-zinc-800/80 hover:bg-zinc-700 text-zinc-200"
                  >
                    {copiedId === "doc-exp-cert" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span className="ml-1.5">Copy</span>
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDownloadDoc("doc-exp-cert", "Shivam_Experience_Letter.doc")}
                    className="h-8 text-xs border-zinc-700 bg-zinc-800/80 hover:bg-zinc-700 text-zinc-200 gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="hidden sm:inline">Word</span> (.DOC)
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => handlePrint("doc-exp-cert", "Experience Certificate - Shivam Singh (PCS/EXP/2026/012)")}
                    className="h-8 text-xs bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold gap-1.5"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print / PDF</span>
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <div
                id="doc-exp-cert"
                className="bg-white text-zinc-900 p-6 sm:p-10 rounded-xl shadow-md border border-zinc-300 font-serif text-sm leading-relaxed max-h-[600px] overflow-y-auto"
              >
                {/* Official Letterhead */}
                <div className="header text-center border-b-2 border-zinc-800 pb-4 mb-6">
                  <div className="flex items-center justify-center gap-3 mb-1">
                    <div className="w-10 h-10 border-2 border-blue-900 rounded-md flex items-center justify-center p-1 font-sans font-black text-blue-900 text-lg leading-none">
                      PCS
                    </div>
                    <div className="text-left">
                      <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-blue-950 font-sans">
                        Professional Computer System Pvt. Ltd.
                      </h1>
                      <p className="text-xs italic text-zinc-700 font-sans">
                        The Professional Partner for your Business Growth, Since 1988
                      </p>
                    </div>
                  </div>
                  <div className="mt-1">
                    <span className="inline-block text-xs font-bold font-sans text-zinc-900 tracking-wider">
                      ISO 9001:2015 Certified
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-center text-xs sm:text-sm font-sans mb-6 border-b border-zinc-200 pb-2">
                  <p><strong>Ref: PCS/EXP/2026/012 & HR:2083/84-04</strong></p>
                  <p><strong>Date:</strong> 28<sup>th</sup> September 2026</p>
                </div>

                <div className="text-center my-6">
                  <h2 className="text-base sm:text-lg font-bold font-sans text-zinc-950 tracking-wide">
                    To Whom It May Concern
                  </h2>
                </div>

                <div className="space-y-4 text-justify leading-relaxed text-zinc-900 text-sm">
                  <p>
                    This is to certify that <strong>Mr. Shivam Singh</strong> has been associated with <strong>Capital Market</strong> and has actively contributed on the <strong>OPENEND and MUFFINS CAPMAN project</strong>. He served as a <strong>Full-Stack Software Engineer</strong> from <strong>23<sup>rd</sup> September 2022 to 23<sup>rd</sup> July 2026</strong> (<strong>3 Years 10 Months</strong> Full-Time Verified Tenure, ~4 Years Total Tenure including Internship).
                  </p>
                  <p>
                    During his tenure, Mr. Singh demonstrated a strong command of both front-end and back-end technologies and played a pivotal role in developing, maintaining, and deploying the Muffins Capman platform — a comprehensive enterprise-grade Mutual Fund management ecosystem for our back-office and customer-facing operations.
                  </p>
                  <p className="text-xs text-zinc-600 italic">
                    (Note: A detailed technical handover document containing the full technology stack and framework configurations has been submitted separately.)
                  </p>
                  <div>
                    <p className="font-bold mb-2">Key Responsibilities & Contributions:</p>
                    <ul className="list-disc pl-6 space-y-2">
                      <li>
                        <strong>API & Backend Development:</strong> Designed and implemented RESTful API endpoints across 9 domain modules using ASP.NET Core (.NET 8) and Clean Architecture principles, alongside Hangfire background jobs.
                      </li>
                      <li>
                        <strong>Frontend Engineering:</strong> Developed and maintained the Next.js/React-based customer web client and back-office management applications for KYC, transactions, and reporting workflows.
                      </li>
                      <li>
                        <strong>DevOps & CI/CD:</strong> Set up Azure Pipelines and Docker containerization. Developed a custom Python DevOps tool (Muffins Manager) for automated builds, IIS deployments, and environment configuration.
                      </li>
                      <li>
                        <strong>Legacy Systems & Migration:</strong> Maintained legacy ADO.NET portals and engineered comprehensive SQL migration scripts and a Python Tkinter tool for massive IPO data synchronization.
                      </li>
                      <li>
                        <strong>Integrations:</strong> Developed the Payment-API library (.NET 4.8) for secure regional gateway integrations (eSewa, Khalti, ConnectIPS) and configured structured logging/alerting.
                      </li>
                    </ul>
                  </div>
                  <p>
                    Mr. Singh has proven to be a dedicated, technically proficient, and collaborative team member. We wish him the very best in his future endeavors and would recommend him without reservation. This letter is issued at the request of Mr. Shivam Singh for his personal use.
                  </p>
                </div>

                <div className="mt-10 pt-4 flex justify-between items-end">
                  <div>
                    <p className="font-sans text-xs mb-1">Sincerely,</p>
                    <div className="w-36 border-b border-zinc-900 mb-1 mt-6"></div>
                    <p className="font-bold text-sm text-zinc-950 font-sans">Mahesh Manandhar</p>
                    <p className="text-xs text-zinc-700 font-sans">Chief Operating Officer</p>
                    <p className="text-[10px] text-zinc-500 font-sans">PCS Private Limited</p>
                  </div>
                  <div className="text-right">
                    <div className="inline-flex flex-col items-center justify-center p-3 rounded-full border-2 border-red-800 text-red-800 font-sans font-black text-[9px] uppercase tracking-tighter w-24 h-24 text-center transform -rotate-12 bg-red-50/30">
                      <span>ESTD 1988</span>
                      <span className="text-[8px] leading-tight">PROFESSIONAL COMPUTER SYSTEM (P) LTD.</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-3 border-t border-zinc-300 text-center font-sans text-[11px] text-zinc-600 space-y-0.5">
                  <p>
                    Bangalamukhi Marga Chakupat, Lalitpur-11, Nepal &bull; +977-1-5269631, 5269645, 5269702
                  </p>
                  <p>
                    info@pcs.com.np &bull; www.pcs.com.np
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 2. TECHNICAL HANDOVER RECORD (PCS/HANDOVER/2026/001) */}
        <TabsContent value="handover-doc" className="space-y-4 mt-4">
          <Card className="glass-effect border-zinc-800">
            <CardHeader className="pb-3 border-b border-zinc-800/60">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <CardTitle className="text-base font-semibold text-zinc-100">
                      Project &amp; Responsibility Handover (Technical Transition Record)
                    </CardTitle>
                    <CardDescription className="text-xs text-zinc-400">
                      Official Ref: <strong className="text-cyan-400">PCS/HANDOVER/2026/001 (PCS/HANDOVER/2026/001)</strong> &bull; Effective September 2026
                    </CardDescription>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleCopyText("doc-handover-record")}
                    className="h-8 text-xs border-zinc-700 bg-zinc-800/80 hover:bg-zinc-700 text-zinc-200"
                  >
                    {copiedId === "doc-handover-record" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span className="ml-1.5">Copy</span>
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDownloadDoc("doc-handover-record", "Shivam_Handover.doc")}
                    className="h-8 text-xs border-zinc-700 bg-zinc-800/80 hover:bg-zinc-700 text-zinc-200 gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5 text-cyan-400" />
                    <span className="hidden sm:inline">Word</span> (.DOC)
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => handlePrint("doc-handover-record", "Technical Handover Record - Shivam Singh (PCS/HANDOVER/2026/001)")}
                    className="h-8 text-xs bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-semibold gap-1.5"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print / PDF</span>
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <div
                id="doc-handover-record"
                className="bg-white text-zinc-900 p-6 sm:p-10 rounded-xl shadow-md border border-zinc-300 font-serif text-sm leading-relaxed max-h-[600px] overflow-y-auto"
              >
                <div className="header text-center border-b-2 border-zinc-800 pb-4 mb-6">
                  <h1 className="text-xl sm:text-2xl font-bold tracking-wider text-zinc-950 uppercase font-sans">
                    PCS Private Limited
                  </h1>
                  <p className="text-xs text-zinc-600 font-sans mt-1">
                    Engineering Department &bull; Technical Transition &amp; Handover Protocol
                  </p>
                </div>

                <div className="flex justify-between items-center text-xs sm:text-sm font-sans mb-4 border-b border-zinc-200 pb-2">
                  <p><strong>Document Ref:</strong> PCS/HANDOVER/2026/001 (PCS/HANDOVER/2026/001)</p>
                  <p><strong>Effective Date:</strong> September 2026</p>
                </div>

                <div className="text-center my-4">
                  <h2 className="text-base sm:text-lg font-bold uppercase tracking-wide underline font-sans text-zinc-950">
                    PROJECT &amp; RESPONSIBILITY HANDOVER RECORD
                  </h2>
                  <p className="text-xs font-semibold text-zinc-700 mt-1 font-sans">
                    SUBJECT: HANDOVER OF PROJECT AND ASSOCIATED RESOURCES
                  </p>
                </div>

                <div className="space-y-4 text-justify leading-relaxed text-zinc-900 text-xs sm:text-sm">
                  <p>
                    I hope this letter finds you well. I am writing to formally hand over the following projects and all the relevant resources associated with them, in full compliance with the procedures outlined in our company policies and industry best practices.
                  </p>
                  <p>
                    As of <strong>July 2026</strong>, having completed <strong>3 Years 10 Months</strong> of verified full-time engineering (~4 years total tenure including internship), I have completed my active involvement with PCS Private Limited. To ensure a seamless transition and continuous reliability of all production systems, the following projects and core responsibilities have been formally transferred to the designated personnel as cataloged below:
                  </p>

                  {/* Project Handover Assignment Table */}
                  <div className="my-3">
                    <h4 className="font-bold text-zinc-950 font-sans text-xs uppercase tracking-wider mb-1.5">
                      Project Assignment &amp; Ownership Transition
                    </h4>
                    <table className="w-full text-xs font-sans border-collapse border border-zinc-300">
                      <thead>
                        <tr className="bg-zinc-100">
                          <th className="border border-zinc-300 p-2 text-left w-1/2">Project / Platform Component</th>
                          <th className="border border-zinc-300 p-2 text-left w-1/2">Handed Over To (Receiving Authority)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border border-zinc-300 p-2">
                            <strong>OPENEND</strong><br />
                            <span className="text-[11px] text-zinc-600">Client &amp; Operations Web Portal Architecture</span>
                          </td>
                          <td className="border border-zinc-300 p-2">
                            <strong>Rabina Karn</strong><br />
                            <span className="text-[11px] text-zinc-600">Software Engineer / Primary Receiving Engineer</span>
                          </td>
                        </tr>
                        <tr className="bg-zinc-50/50">
                          <td className="border border-zinc-300 p-2">
                            <strong>MUFFINS CAPMAN</strong><br />
                            <span className="text-[11px] text-zinc-600">Full Platform Ecosystem (.NET 8 API, Clean Architecture, Background Workers &amp; DevOps)</span>
                          </td>
                          <td className="border border-zinc-300 p-2">
                            <strong>Dilip K. Raut</strong><br />
                            <span className="text-[11px] text-zinc-600">Team Lead / Receiving Authority</span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <h3 className="font-bold text-zinc-950 font-sans text-sm mt-4 border-b border-zinc-300 pb-1">
                    1. System Handover Breakdown &amp; Transition Status
                  </h3>
                  <ul className="list-disc pl-5 space-y-1 text-xs">
                    <li><strong>Muffins CapMan API:</strong> ASP.NET Core (.NET 8) Clean Architecture service, database schemas, Hangfire background workflows, and OpenAPI specifications.</li>
                    <li><strong>Office Portal &amp; Client Portal:</strong> Next.js 14, React 18, TypeScript, and Material UI client portals (KYC, unit purchase, redemption, SIP, and dividend reinvestment).</li>
                    <li><strong>Legacy Portals &amp; Payment API:</strong> ASP.NET MVC / ADO.NET portals, RestSharp payment microservices for eSewa, Khalti, ConnectIPS, IMEPay, and NPS.</li>
                    <li><strong>Utilities &amp; Scripts:</strong> Muffins Manager (Python/Tkinter), IPO migration tool (Pandas/OpenPyxl), and SQL stored procedures.</li>
                  </ul>

                  <h3 className="font-bold text-zinc-950 font-sans text-sm mt-4 border-b border-zinc-300 pb-1">
                    2. Key Responsibilities &amp; Completed Deliverables (13 Core Contributions)
                  </h3>
                  <ol className="list-decimal pl-5 space-y-1.5 text-xs">
                    <li>Designed and implemented RESTful API endpoints across 9 domain modules (Onboarding, OpenEnd, Security, Scheme, Report, Workflow, Grievance, Payment, Setup) using ASP.NET Core (.NET 8) with Clean Architecture principles.</li>
                    <li>Developed and maintained the customer-facing web portal (muffins-capman.web.client) for KYC onboarding, contact verification, investment transactions, and SIP management.</li>
                    <li>Built and maintained the back-office management application (muffins-capman.web.office) for operations staff, including data grids, reporting dashboards, and verification workflows.</li>
                    <li>Implemented Hangfire-based background jobs for scheduled SIP installment processing, email/SMS notifications, and report generation.</li>
                    <li>Configured and managed JWT-based authentication with ASP.NET Core Identity, supporting multi-role access control across back-office and client portals.</li>
                    <li>Performed database migrations and maintained SQL scripts for schema evolution; optimized bulk data processing (e.g., Excel imports of 100,000+ records).</li>
                    <li>Developed the Muffins Manager DevOps tool in Python for automated builds, IIS deployments, environment switching, and configuration management.</li>
                    <li>Integrated Serilog for structured logging and Sentry for real-time error tracking and alerting.</li>
                    <li>Set up and maintained Azure Pipelines CI/CD workflows and Docker containerization for both API and frontend projects.</li>
                    <li>Performed code reviews, resolved production incidents, and maintained Swagger/OpenAPI documentation for all API modules.</li>
                    <li>Maintained and enhanced the legacy classic three-tier ADO.NET applications (ClientPortal and OfficePortal) — a multi-client system serving 6–7 clients — with Knockout.js and Bootstrap for the frontend interfaces.</li>
                    <li>Developed an IPO Data Comparison Tool in Python (using Tkinter) to visually compare and synchronize large Excel datasets against SQL databases.</li>
                    <li>Engineered comprehensive SQL Migration Scripts to map legacy data, create migration schemas, and safely transfer records during system upgrades.</li>
                  </ol>

                  <h3 className="font-bold text-zinc-950 font-sans text-sm mt-4 border-b border-zinc-300 pb-1">
                    3. Security, Access Credentials &amp; Repository Permissions
                  </h3>
                  <p className="text-xs">
                    All Git repositories, Azure DevOps pipelines, staging and production IIS host accesses, and API provider merchant dashboards have been transferred to Rabina Karn and Dilip K. Raut. All developer personal API keys and local tokens have been rotated and purged from local development machines.
                  </p>

                  <h3 className="font-bold text-zinc-950 font-sans text-sm mt-4 border-b border-zinc-300 pb-1">
                    4. Signatures &amp; Technical Authorization
                  </h3>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-4 font-sans text-xs">
                    <div className="text-center">
                      <div className="border-b border-zinc-900 w-32 mx-auto mb-1.5 mt-6"></div>
                      <p className="font-bold text-zinc-950">Shivam Singh</p>
                      <p className="text-[11px] text-zinc-600">Full-Stack Software Engineer (Outgoing)</p>
                    </div>
                    <div className="text-center">
                      <div className="border-b border-zinc-900 w-32 mx-auto mb-1.5 mt-6"></div>
                      <p className="font-bold text-zinc-950">Rabina Karn</p>
                      <p className="text-[11px] text-zinc-600">Primary Receiving Engineer</p>
                    </div>
                    <div className="text-center">
                      <div className="border-b border-zinc-900 w-32 mx-auto mb-1.5 mt-6"></div>
                      <p className="font-bold text-zinc-950">Dilip K. Raut</p>
                      <p className="text-[11px] text-zinc-600">Engineering Team Lead</p>
                    </div>
                    <div className="text-center">
                      <div className="border-b border-zinc-900 w-32 mx-auto mb-1.5 mt-6"></div>
                      <p className="font-bold text-zinc-950">Mahesh Manandhar</p>
                      <p className="text-[11px] text-zinc-600">Chief Operating Officer (COO)</p>
                    </div>
                    <div className="text-center sm:col-span-2">
                      <div className="border-b border-zinc-900 w-36 mx-auto mb-1.5 mt-6"></div>
                      <p className="font-bold text-zinc-950">Md. Iltaf Hussain Ansari</p>
                      <p className="text-[11px] text-zinc-600">Chief Executive Officer (CEO)</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 3. TECHNICAL PROJECT DOCUMENTATION (PCS/ENG/DOC/2026/001) */}
        <TabsContent value="tech-doc" className="space-y-4 mt-4">
          <Card className="glass-effect border-zinc-800">
            <CardHeader className="pb-3 border-b border-zinc-800/60">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <CardTitle className="text-base font-semibold text-zinc-100">
                      Technical Project Documentation: Muffins CapMan &amp; Associated Projects
                    </CardTitle>
                    <CardDescription className="text-xs text-zinc-400">
                      Official Ref: <strong className="text-indigo-400">PCS/DOC/2026/001 (PCS/ENG/DOC/2026/001)</strong> &bull; Complete 8-System Technical Reference &bull; Date: 28th September 2026
                    </CardDescription>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleCopyText("doc-tech-architecture")}
                    className="h-8 text-xs border-zinc-700 bg-zinc-800/80 hover:bg-zinc-700 text-zinc-200"
                  >
                    {copiedId === "doc-tech-architecture" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span className="ml-1.5">Copy</span>
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDownloadDoc("doc-tech-architecture", "Shivam_Project_Documentation.doc")}
                    className="h-8 text-xs border-zinc-700 bg-zinc-800/80 hover:bg-zinc-700 text-zinc-200 gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5 text-indigo-400" />
                    <span className="hidden sm:inline">Word</span> (.DOC)
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => handlePrint("doc-tech-architecture", "Technical Project Documentation (PCS/DOC/2026/001)")}
                    className="h-8 text-xs bg-indigo-500 hover:bg-indigo-400 text-zinc-950 font-semibold gap-1.5"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print / PDF</span>
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <div
                id="doc-tech-architecture"
                className="bg-white text-zinc-900 p-6 sm:p-10 rounded-xl shadow-md border border-zinc-300 font-serif text-sm leading-relaxed max-h-[600px] overflow-y-auto"
              >
                <div className="header text-center border-b-2 border-zinc-800 pb-4 mb-6">
                  <h1 className="text-xl sm:text-2xl font-bold tracking-wider text-zinc-950 uppercase font-sans">
                    PCS Private Limited
                  </h1>
                  <p className="text-xs text-zinc-600 font-sans mt-1">
                    Engineering Department &bull; Muffins CapMan Technical Documentation &bull; Ref: PCS/DOC/2026/001 (PCS/ENG/DOC/2026/001)
                  </p>
                </div>

                <div className="flex justify-between items-center text-xs sm:text-sm font-sans mb-4 border-b border-zinc-200 pb-2">
                  <p><strong>Document Ref:</strong> PCS/DOC/2026/001</p>
                  <p><strong>Author:</strong> Shivam Singh (Full-Stack Software Engineer)</p>
                  <p><strong>Effective Date:</strong> September 2026</p>
                </div>

                <div className="space-y-6 text-zinc-900 text-xs sm:text-sm">
                  {/* Section 1: Executive Summary */}
                  <div>
                    <h3 className="font-bold text-sm sm:text-base text-indigo-950 font-sans border-b border-zinc-300 pb-1 mb-2">
                      1. Executive Summary &amp; Platform Scope
                    </h3>
                    <p className="leading-relaxed">
                      This technical document accompanies the Handover Document (Ref: <strong>PCS/HANDOVER/2026/001</strong>) and provides an in-depth reference for the entire software ecosystem built and maintained by <strong>Shivam Singh</strong> during his tenure (<strong>September 2022 to July 2026, 3 Years 10 Months Full-Time Verified, ~4 Years Total Tenure</strong>) as Full-Stack Software Engineer at <strong>PCS Private Limited</strong>.
                    </p>
                    <p className="leading-relaxed mt-2">
                      The core platform, <strong>Muffins CapMan</strong>, is a next-generation enterprise Mutual Fund management ecosystem built to automate end-to-end mutual fund operations, regulatory compliance, investor servicing, and high-concurrency payment integrations for capital market institutions across Nepal.
                    </p>
                  </div>

                  {/* Section 2: Technology Stack & Framework Matrix (All 8 Systems) */}
                  <div>
                    <h3 className="font-bold text-sm sm:text-base text-indigo-950 font-sans border-b border-zinc-300 pb-1 mb-2">
                      2. System Portfolio &amp; Technology Stack Matrix
                    </h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse border border-zinc-300 font-sans text-xs">
                        <thead>
                          <tr className="bg-zinc-100 font-semibold text-zinc-900">
                            <th className="border border-zinc-300 p-2">Component</th>
                            <th className="border border-zinc-300 p-2">Runtime / Language</th>
                            <th className="border border-zinc-300 p-2">Framework &amp; Core Libraries</th>
                            <th className="border border-zinc-300 p-2">Architecture / Key Role</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="border border-zinc-300 p-2 font-bold text-indigo-950">muffins-capman.api</td>
                            <td className="border border-zinc-300 p-2">.NET 8, C# 12</td>
                            <td className="border border-zinc-300 p-2">ASP.NET Core, EF Core 8.0.4, Hangfire 1.8.17, Serilog 8.0.3, Sentry 4.9.0, AutoMapper, MailKit</td>
                            <td className="border border-zinc-300 p-2">Clean / Modular Monolith (9 domain modules: Onboarding, OpenEnd, Report, Scheme, Security, Workflow, Grievance, Setup, Payment)</td>
                          </tr>
                          <tr className="bg-zinc-50/60">
                            <td className="border border-zinc-300 p-2 font-bold text-indigo-950">muffins-capman.web.office</td>
                            <td className="border border-zinc-300 p-2">Next.js 14.1.4, React 18, TS 5.4</td>
                            <td className="border border-zinc-300 p-2">MUI v5, MUI X DataGrid v7, Tailwind CSS 3.4, React Hook Form 7.51, Yup 1.4, Zustand 4, NextAuth.js 4.24, ApexCharts</td>
                            <td className="border border-zinc-300 p-2">Back-office administration, KYC approvals, transaction audits, maker-checker workflows, PDF/Excel export</td>
                          </tr>
                          <tr>
                            <td className="border border-zinc-300 p-2 font-bold text-indigo-950">muffins-capman.web.client</td>
                            <td className="border border-zinc-300 p-2">Next.js 14.1.4, React 18, TS 5.6</td>
                            <td className="border border-zinc-300 p-2">MUI v6, MRT v3, Tailwind CSS 3.4, Framer Motion 12, nepali-date-converter, Zustand, NextAuth, Recharts</td>
                            <td className="border border-zinc-300 p-2">Customer self-service portal: investor registration, unit purchase, redemption, SIP management, portfolio analytics</td>
                          </tr>
                          <tr className="bg-zinc-50/60">
                            <td className="border border-zinc-300 p-2 font-bold text-indigo-950">Legacy Portals (Client/Office)</td>
                            <td className="border border-zinc-300 p-2">.NET Framework, C#</td>
                            <td className="border border-zinc-300 p-2">ADO.NET, Knockout.js, Bootstrap, HTML5/CSS3, Crystal Reports 13.0</td>
                            <td className="border border-zinc-300 p-2">3-Tier legacy portal maintenance for 6–7 capital market clients, operational bug fixes, data validation, reporting</td>
                          </tr>
                          <tr>
                            <td className="border border-zinc-300 p-2 font-bold text-indigo-950">Payment-API Library</td>
                            <td className="border border-zinc-300 p-2">.NET Framework 4.8, C#</td>
                            <td className="border border-zinc-300 p-2">RestSharp, Newtonsoft.Json, DBHelpers (SQL Server / PostgreSQL)</td>
                            <td className="border border-zinc-300 p-2">Unified payment gateway abstraction supporting eSewa, Khalti, ConnectIPS, IMEPay, and NPS</td>
                          </tr>
                          <tr className="bg-zinc-50/60">
                            <td className="border border-zinc-300 p-2 font-bold text-indigo-950">Muffins Manager</td>
                            <td className="border border-zinc-300 p-2">Python 3.6+</td>
                            <td className="border border-zinc-300 p-2">Tkinter GUI (zero external runtime dependencies), subprocess, configparser</td>
                            <td className="border border-zinc-300 p-2">Internal DevOps tool: environment switching (dev/prod), build automation, IIS deployment, 25+ admin scripts, sub-30s rollback</td>
                          </tr>
                          <tr>
                            <td className="border border-zinc-300 p-2 font-bold text-indigo-950">Auto-Prompt GUI</td>
                            <td className="border border-zinc-300 p-2">Python 3.8+</td>
                            <td className="border border-zinc-300 p-2">Tkinter GUI, Playwright, Windows UIA, PowerShell, GLM-4 / Simulation</td>
                            <td className="border border-zinc-300 p-2">Autonomous coding orchestrator: prompt chaining across AI editors (Windsurf, Antigravity, Cursor), floating HUD (StepOverlay), and Git PR management (github.com/getuser-shivam/auto_prompt_gui)</td>
                          </tr>
                          <tr className="bg-zinc-50/60">
                            <td className="border border-zinc-300 p-2 font-bold text-indigo-950">IPO Migration Tool</td>
                            <td className="border border-zinc-300 p-2">Python 3.8+</td>
                            <td className="border border-zinc-300 p-2">Pandas, OpenPyxl, Tkinter GUI, pyodbc</td>
                            <td className="border border-zinc-300 p-2">Massive dataset reconciliation: side-by-side Excel vs SQL data comparison, difference detection, automatic sync</td>
                          </tr>
                          <tr className="bg-zinc-50/60">
                            <td className="border border-zinc-300 p-2 font-bold text-indigo-950">SQL Migration Suite</td>
                            <td className="border border-zinc-300 p-2">T-SQL (SQL Server)</td>
                            <td className="border border-zinc-300 p-2">Sequenced scripts (00 to 07), seed scripts, database schema patches</td>
                            <td className="border border-zinc-300 p-2">Structured ETL migration: customers, persons, NAV, unit transactions, SIP plans, user logins</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Section 3: 9 Core Business Modules (API) */}
                  <div>
                    <h3 className="font-bold text-sm sm:text-base text-indigo-950 font-sans border-b border-zinc-300 pb-1 mb-2">
                      3. Core Business Modules &amp; Clean Architecture (muffins-capman.api)
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 font-sans text-xs">
                      <div className="p-2.5 bg-zinc-50 rounded border border-zinc-200">
                        <strong className="text-indigo-900 block mb-0.5">Common</strong>
                        <span>Shared utilities, string manipulation, date conversion, mathematical helpers, result pattern wrappers.</span>
                      </div>
                      <div className="p-2.5 bg-zinc-50 rounded border border-zinc-200">
                        <strong className="text-indigo-900 block mb-0.5">Onboarding</strong>
                        <span>Investor registration, KYC capture, document uploads, identity verification workflows, tiered approvals.</span>
                      </div>
                      <div className="p-2.5 bg-zinc-50 rounded border border-zinc-200">
                        <strong className="text-indigo-900 block mb-0.5">OpenEnd</strong>
                        <span>Daily NAV computation, unit purchase, redemption, SIP and Dividend Reinvestment (DRIP) operational lifecycles.</span>
                      </div>
                      <div className="p-2.5 bg-zinc-50 rounded border border-zinc-200">
                        <strong className="text-indigo-900 block mb-0.5">Report</strong>
                        <span>Statutory reporting for regulatory authorities, transaction histories, tax calculation, PDF/Excel statement engines.</span>
                      </div>
                      <div className="p-2.5 bg-zinc-50 rounded border border-zinc-200">
                        <strong className="text-indigo-900 block mb-0.5">Scheme</strong>
                        <span>Scheme configuration, pricing rules, entry/exit load limits, fee structures, lifecycle management.</span>
                      </div>
                      <div className="p-2.5 bg-zinc-50 rounded border border-zinc-200">
                        <strong className="text-indigo-900 block mb-0.5">Security</strong>
                        <span>JWT authentication, role-based access control (RBAC), password hashing (BCrypt), session validation, token refreshing.</span>
                      </div>
                      <div className="p-2.5 bg-zinc-50 rounded border border-zinc-200">
                        <strong className="text-indigo-900 block mb-0.5">Workflow</strong>
                        <span>Configurable maker-checker approval chains, transition gates, immutable audit trails.</span>
                      </div>
                      <div className="p-2.5 bg-zinc-50 rounded border border-zinc-200">
                        <strong className="text-indigo-900 block mb-0.5">Payment</strong>
                        <span>Payment initiation, multi-provider dispatch, async callback validation, reconciliation, idempotency.</span>
                      </div>
                      <div className="p-2.5 bg-zinc-50 rounded border border-zinc-200 md:col-span-2">
                        <strong className="text-indigo-900 block mb-0.5">Setup</strong>
                        <span>Master data tables: banks, branches, public holidays, system parameters, email templates, fee tiers.</span>
                      </div>
                    </div>
                  </div>

                  {/* Section 4: 7-Stage Deployment Lifecycle */}
                  <div>
                    <h3 className="font-bold text-sm sm:text-base text-indigo-950 font-sans border-b border-zinc-300 pb-1 mb-2">
                      4. 7-Stage Production Deployment Lifecycle
                    </h3>
                    <div className="space-y-1 font-sans text-xs">
                      <p><strong>1. Plan:</strong> Scope review, release notes compilation, change impact assessment, database schema change audit.</p>
                      <p><strong>2. Build:</strong> Compile with .NET 8 / Next.js pipelines, validate dependencies, run linters (Biome), generate artifacts.</p>
                      <p><strong>3. Test:</strong> Unit &amp; integration test suites, regression checks, staging environment dry-run.</p>
                      <p><strong>4. Backup:</strong> Database full snapshot, configuration file backup, transaction logs backup before deployment window.</p>
                      <p><strong>5. Deploy:</strong> Execute sequenced SQL migration scripts, deploy API binaries to IIS, promote Next.js client bundles.</p>
                      <p><strong>6. Verify:</strong> Health check endpoints, test transaction execution, Sentry telemetry and Serilog log monitoring.</p>
                      <p><strong>7. Rollback:</strong> Automated rollback script in Muffins Manager restores previous IIS virtual directory and database backup if required.</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 4. INTERNSHIP CERTIFICATE (HR:2083/84-03) */}
        <TabsContent value="internship-cert" className="space-y-4 mt-4">
          <Card className="glass-effect border-zinc-800">
            <CardHeader className="pb-3 border-b border-zinc-800/60">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <CardTitle className="text-base font-semibold text-zinc-100">
                      Official Internship Certificate (Software Engineering Intern)
                    </CardTitle>
                    <CardDescription className="text-xs text-zinc-400">
                      Ref: <strong className="text-purple-400">PCS/INT/2026/005 (HR:2083/84-03)</strong> &bull; Date: <strong className="text-zinc-200">28th September 2026</strong> &bull; PCS Private Limited
                    </CardDescription>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleCopyText("doc-intern-cert")}
                    className="h-8 text-xs border-zinc-700 bg-zinc-800/80 hover:bg-zinc-700 text-zinc-200"
                  >
                    {copiedId === "doc-intern-cert" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span className="ml-1.5">Copy</span>
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDownloadDoc("doc-intern-cert", "Shivam_Internship_Letter.doc")}
                    className="h-8 text-xs border-zinc-700 bg-zinc-800/80 hover:bg-zinc-700 text-zinc-200 gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5 text-purple-400" />
                    <span className="hidden sm:inline">Word</span> (.DOC)
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => handlePrint("doc-intern-cert", "Internship Certificate - Shivam Singh (PCS/INT/2026/005)")}
                    className="h-8 text-xs bg-purple-500 hover:bg-purple-400 text-zinc-950 font-semibold gap-1.5"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print / PDF</span>
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <div
                id="doc-intern-cert"
                className="bg-white text-zinc-900 p-6 sm:p-10 rounded-xl shadow-md border border-zinc-300 font-serif text-sm leading-relaxed max-h-[600px] overflow-y-auto"
              >
                {/* Official Letterhead */}
                <div className="header text-center border-b-2 border-zinc-800 pb-4 mb-6">
                  <div className="flex items-center justify-center gap-3 mb-1">
                    <div className="w-10 h-10 border-2 border-blue-900 rounded-md flex items-center justify-center p-1 font-sans font-black text-blue-900 text-lg leading-none">
                      PCS
                    </div>
                    <div className="text-left">
                      <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-blue-950 font-sans">
                        PCS Private Limited
                      </h1>
                      <p className="text-xs italic text-zinc-700 font-sans">
                        Chakupat &bull; Kathmandu, Nepal &bull; info@pcs.com.np
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center text-xs sm:text-sm font-sans mb-6 border-b border-zinc-200 pb-2">
                  <p><strong>Ref: PCS/INT/2026/005 (HR:2083/84-03)</strong></p>
                  <p><strong>Date:</strong> 28<sup>th</sup> September 2026</p>
                </div>

                <div className="text-center my-6">
                  <h2 className="text-base sm:text-lg font-bold font-sans text-zinc-950 tracking-wide">
                    To Whom It May Concern
                  </h2>
                </div>

                <div className="space-y-4 text-justify leading-relaxed text-zinc-900 text-sm">
                  <p>
                    This is to certify that <strong>Mr. Shivam Singh</strong> successfully completed his internship program as a <strong>Software Engineering Intern</strong> at <strong>PCS Capital</strong>. His internship tenure spanned from <strong>22<sup>nd</sup> January 2022 to August 2022</strong> (~7 Months).
                  </p>
                  <p>
                    During his internship, Mr. Singh was introduced to the <strong>OpenEnd (Product for Capital Market Solutions)</strong>. He received hands-on training and actively assisted our development team in building minor modules, writing foundational API endpoints, and understanding the core architecture of our software systems.
                  </p>
                  <p>
                    He demonstrated a keen willingness to learn, adapt, and contribute to the team. His foundational work during this period paved the way for his transition into a full-time engineering role within our organization.
                  </p>
                  <p>
                    We wish him the very best in his future endeavors.
                  </p>
                </div>

                <div className="mt-10 pt-4 flex flex-wrap justify-between gap-6 items-end">
                  <div>
                    <p className="font-sans text-xs mb-1">Sincerely,</p>
                    <div className="w-36 border-b border-zinc-900 mb-1 mt-6"></div>
                    <p className="font-bold text-sm text-zinc-950 font-sans">Mahesh Manandhar</p>
                    <p className="text-xs text-zinc-700 font-sans">Chief Operating Officer</p>
                    <p className="text-[10px] text-zinc-500 font-sans">PCS Private Limited</p>
                  </div>
                  <div>
                    <div className="w-36 border-b border-zinc-900 mb-1 mt-6"></div>
                    <p className="font-bold text-sm text-zinc-950 font-sans">Dilip K. Raut</p>
                    <p className="text-xs text-zinc-700 font-sans">Team Lead</p>
                    <p className="text-[10px] text-zinc-500 font-sans">PCS Private Limited</p>
                  </div>
                  <div className="text-right">
                    <div className="inline-flex flex-col items-center justify-center p-3 rounded-full border-2 border-red-800 text-red-800 font-sans font-black text-[9px] uppercase tracking-tighter w-24 h-24 text-center transform -rotate-12 bg-red-50/30">
                      <span>ESTD 1988</span>
                      <span className="text-[8px] leading-tight">PROFESSIONAL COMPUTER SYSTEM (P) LTD.</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-3 border-t border-zinc-300 text-center font-sans text-[11px] text-zinc-600 space-y-0.5">
                  <p>
                    Bangalamukhi Marga Chakupat, Lalitpur-11, Nepal &bull; +977-1-5269631, 5269645, 5269702
                  </p>
                  <p>
                    info@pcs.com.np &bull; www.pcs.com.np
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 5. RESIGNATION & NEPAL LABOR LAW PLAN */}
        <TabsContent value="plan" className="space-y-6 mt-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Legal Prerequisites & Entitlements */}
            <Card className="glass-effect border-zinc-800">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                    <AlertCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <CardTitle className="text-base font-semibold text-zinc-100">
                      Nepal Labor Act (2074) Entitlements
                    </CardTitle>
                    <CardDescription className="text-xs text-zinc-400">
                      Statutory documents and financial settlements to receive upon departure.
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-start gap-3">
                  <FileText className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-semibold text-zinc-200">Experience & Relieving Letters</h4>
                    <p className="text-xs text-zinc-400 mt-0.5 leading-relaxed">
                      Official certificates (HR:2083/84-04 & PCS/HANDOVER/2026/001) detailing tenure, designation, and clearance of all financial and technical obligations.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-start gap-3">
                  <Wallet className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-semibold text-zinc-200">Final Settlement & Leave Encashment</h4>
                    <p className="text-xs text-zinc-400 mt-0.5 leading-relaxed">
                      Prorated salary, remaining allowances, and encashment of accumulated unused paid leaves as per Section 45 of Labor Act, 2074.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-semibold text-zinc-200">SSF / Gratuity & PF Transfer</h4>
                    <p className="text-xs text-zinc-400 mt-0.5 leading-relaxed">
                      Social Security Fund (SSF) contribution records or Citizen Investment Trust (CIT) / Provident Fund clearance.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Handover Checklist */}
            <Card className="glass-effect border-zinc-800">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <div>
                      <CardTitle className="text-base font-semibold text-zinc-100">
                        Technical Handover Status
                      </CardTitle>
                      <CardDescription className="text-xs text-zinc-400">
                        Handover milestone checklist verified with engineering leadership.
                      </CardDescription>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {handoverTasks.map((task, idx) => (
                  <div
                    key={idx}
                    onClick={() => handleToggleChecklist(idx)}
                    className="p-3 rounded-xl bg-zinc-900/50 border border-zinc-800 flex items-center justify-between gap-3 cursor-pointer hover:bg-zinc-800/50 transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className={`w-4 h-4 rounded border flex items-center justify-center ${checklistState[idx] ? "bg-emerald-500 border-emerald-500 text-zinc-950" : "border-zinc-600"}`}>
                        {checklistState[idx] && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <span className={`text-xs ${checklistState[idx] ? "text-zinc-300 line-through opacity-80" : "text-zinc-200"}`}>
                        {task.text}
                      </span>
                    </div>
                    <Badge variant="outline" className="text-[10px] border-zinc-700 text-zinc-400 shrink-0">
                      {task.category}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
