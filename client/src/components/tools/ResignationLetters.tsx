/**
 * @file resignation-letters.tsx
 * @description Official Resignation & Experience Verification Letters Section.
 * Renders verified employment letters, formal transition correspondence,
 * and print/download utilities.
 */

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, slideInFromLeft, slideInFromRight } from "@/lib/animations";
import { FileText, Download, Mail } from "lucide-react";

export default function ResignationLetters() {
  const handlePrint = (elementId: string) => {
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
          <title>PCS Capital Official Document</title>
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; padding: 40px; line-height: 1.6; color: #111; }
            h1, h2, h3 { text-align: center; }
            .header { margin-bottom: 30px; }
            table { width: 100%; border-collapse: collapse; margin: 16px 0; }
            th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
            th { background: #0f172a; color: #fff; }
            .signature { margin-top: 50px; }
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

  return (
    <section id="resignation-letters" className="py-20 relative bg-zinc-950/50 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <motion.h2 className="text-4xl md:text-5xl font-outfit font-semibold tracking-tight mb-6 text-zinc-100" variants={fadeInUp}>
            Official Documents Drafts
          </motion.h2>
          <motion.p className="text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed" variants={fadeInUp}>
            Drafts for the official <strong className="text-zinc-200">Handover Document</strong> and <strong className="text-zinc-200">Experience Letter</strong> related to PCS tenure ending in September 27, 2026.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {/* Official Handover Document */}
          <motion.div className="space-y-6" variants={slideInFromLeft}>
            <div className="gradient-border p-4 sm:p-6 rounded-3xl h-full flex flex-col">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <FileText className="w-6 h-6 text-cyan-400" />
                  <div>
                    <h3 className="text-xl font-medium tracking-tight text-zinc-100">Official Handover Document</h3>
                    <p className="text-xs text-zinc-400">Ref: PCS/HANDOVER/2026/001 &bull; 27th September 2026</p>
                  </div>
                </div>
                <button 
                  onClick={() => handlePrint('handover-doc')}
                  className="p-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors text-zinc-300"
                  title="Print / Save as PDF"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
              
              <div className="bg-white text-zinc-900 p-4 sm:p-8 rounded-xl flex-grow overflow-y-auto max-h-[500px] shadow-inner text-sm font-serif" id="handover-doc">
                <div className="text-center font-bold mb-4 border-b-2 border-zinc-800 pb-3">
                  <h2 className="text-lg uppercase font-sans text-blue-950 font-bold tracking-wider">PCS Capital</h2>
                  <p className="text-xs font-normal text-zinc-600 font-sans">Muffins CapMan Division &bull; Kathmandu, Nepal &bull; info@pcs.com.np</p>
                </div>
                
                <div className="flex justify-between items-center text-xs font-sans mb-3 border-b border-zinc-200 pb-2">
                  <p><strong>Ref No:</strong> PCS/HANDOVER/2026/001</p>
                  <p><strong>Date:</strong> 27<sup>th</sup> September 2026</p>
                </div>
                
                <div className="text-center my-3">
                  <h3 className="text-sm font-bold uppercase underline font-sans text-zinc-900">
                    Subject: Handover of Project and Associated Resources
                  </h3>
                </div>

                <div className="space-y-3 text-xs leading-relaxed text-justify">
                  <p>
                    I hope this letter finds you well. I am writing to formally hand over the following projects and all the relevant resources associated with them, in compliance with the procedures outlined in our company policies.
                  </p>
                  <p>
                    As of <strong>July 2026</strong>, having completed <strong>3 Years 10 Months</strong> of verified full-time engineering (~4 years total career tenure including internship) as a Full-Stack Software Engineer, I have completed my involvement with PCS, and I want to ensure a smooth transition for its continued progress. Included in this handover are the following resources to the mentioned persons:
                  </p>

                  <table className="w-full border-collapse my-2 text-xs font-sans">
                    <thead>
                      <tr className="bg-blue-950 text-white">
                        <th className="border border-zinc-400 p-1.5 text-left">Project Involvement</th>
                        <th className="border border-zinc-400 p-1.5 text-left">Handed To</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="bg-zinc-50">
                        <td className="border border-zinc-300 p-1.5 font-medium">OPENEND</td>
                        <td className="border border-zinc-300 p-1.5">Rabina Karn (Receiving Engineer)</td>
                      </tr>
                      <tr>
                        <td className="border border-zinc-300 p-1.5 font-medium">MUFFINS CAPMAN</td>
                        <td className="border border-zinc-300 p-1.5">Dilip K. Raut (Team Lead)</td>
                      </tr>
                    </tbody>
                  </table>

                  <p>
                    The <strong>Muffins CapMan</strong> platform is an enterprise-grade Mutual Fund management system comprising four major components: a RESTful API backend (.NET 8 Clean Architecture), a Customer Web Client (Next.js 14), a Back-Office Web Application, and a Deployment & Configuration Manager (Muffins Manager). In addition, the ecosystem includes the Legacy Mutual Fund Portal and IPO Data Migration tools.
                  </p>

                  <p>
                    I would like to express my gratitude for the opportunity to contribute to PCS and to work alongside such a dedicated team. All credentials, code repositories, and documentation have been transferred successfully.
                  </p>

                  <div className="pt-2">
                    <p className="font-sans text-xs">Sincerely,</p>
                    <p className="font-bold text-xs text-blue-950 font-sans mt-1">Shivam Singh</p>
                    <p className="text-[10px] text-zinc-600 font-sans">Full-Stack Software Engineer | PCS Capital</p>
                  </div>

                  <div className="pt-4 border-t border-zinc-200 mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-sans text-[10px]">
                    <div>
                      <div className="border-b border-zinc-700 w-16 mx-auto mb-1 mt-4"></div>
                      <p className="font-bold text-zinc-900">Rabina Karn</p>
                      <p className="text-zinc-500 text-[9px]">Receiving Engineer</p>
                    </div>
                    <div>
                      <div className="border-b border-zinc-700 w-16 mx-auto mb-1 mt-4"></div>
                      <p className="font-bold text-zinc-900">Dilip K. Raut</p>
                      <p className="text-zinc-500 text-[9px]">Team Lead</p>
                    </div>
                    <div>
                      <div className="border-b border-zinc-700 w-16 mx-auto mb-1 mt-4"></div>
                      <p className="font-bold text-zinc-900">Mahesh Manandhar</p>
                      <p className="text-zinc-500 text-[9px]">Chief Operating Officer</p>
                    </div>
                    <div>
                      <div className="border-b border-zinc-700 w-16 mx-auto mb-1 mt-4"></div>
                      <p className="font-bold text-zinc-900">Md. Iltaf Hussain</p>
                      <p className="text-zinc-500 text-[9px]">Chief Executive Officer</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Official Experience Certificate */}
          <motion.div className="space-y-6" variants={slideInFromRight}>
            <div className="gradient-border p-4 sm:p-6 rounded-3xl h-full flex flex-col">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Mail className="w-6 h-6 text-emerald-400" />
                  <div>
                    <h3 className="text-xl font-medium tracking-tight text-zinc-100">Official Experience Letter</h3>
                    <p className="text-xs text-zinc-400">Ref: PCS/EXP/2026/012 & HR:2083/84-04 &bull; 27th September 2026</p>
                  </div>
                </div>
                <button 
                  onClick={() => handlePrint('experience-letter')}
                  className="p-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors text-zinc-300"
                  title="Print / Save as PDF"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
              
              <div className="bg-white text-zinc-900 p-4 sm:p-8 rounded-xl flex-grow overflow-y-auto max-h-[500px] shadow-inner text-sm font-serif" id="experience-letter">
                <div className="text-center font-bold mb-6 border-b pb-4">
                  <div className="flex items-center justify-center gap-3 mb-1">
                    <div className="w-8 h-8 border-2 border-blue-900 rounded flex items-center justify-center font-sans font-black text-blue-900 text-sm leading-none">
                      PCS
                    </div>
                    <div className="text-left">
                      <h1 className="text-lg font-bold tracking-tight text-blue-950 font-sans">
                        Professional Computer System Pvt. Ltd.
                      </h1>
                      <p className="text-[10px] italic text-zinc-700 font-sans font-normal">
                        The Professional Partner for your Business Growth, Since 1988
                      </p>
                    </div>
                  </div>
                  <p className="text-[10px] font-sans text-zinc-800 font-bold uppercase tracking-wider">ISO 9001:2015 Certified</p>
                </div>
                
                <div className="mb-4 flex justify-between text-xs font-sans">
                  <p><strong>Ref: PCS/EXP/2026/012 & HR:2083/84-04</strong></p>
                  <p><strong>Date:</strong> 27<sup>th</sup> September 2026</p>
                </div>
                
                <div className="text-center font-bold mb-4 pb-2 border-b">
                  <h2 className="text-base font-sans uppercase">TO WHOM IT MAY CONCERN</h2>
                </div>
                
                <div className="space-y-3 text-justify leading-relaxed text-xs sm:text-sm">
                  <p>
                    This is to certify that <strong>Mr. Shivam Singh</strong> has been associated with <strong>Capital Market</strong> and has actively contributed on the <strong>OPENEND and MUFFINS CAPMAN project</strong>. He served as a <strong>Full-Stack Software Engineer</strong> from <strong>September 2022 to July 2026</strong> (<strong>3 Years 10 Months</strong> Full-Time Verified Tenure, ~4 Years Total Tenure including Internship).
                  </p>
                  <p>
                    During his tenure, Mr. Singh demonstrated a strong command of both front-end and back-end technologies and played a pivotal role in developing, maintaining, and deploying the Muffins Capman platform — a comprehensive enterprise-grade Mutual Fund management ecosystem for our back-office and customer-facing operations.
                  </p>
                  <p className="text-xs text-zinc-600 italic">
                    (Note: A detailed technical handover document containing the full technology stack and framework configurations has been submitted separately.)
                  </p>
                  <div>
                    <p className="font-bold mb-1">Key Responsibilities & Contributions:</p>
                    <ul className="list-disc pl-5 space-y-1 text-xs">
                      <li><strong>API & Backend Development:</strong> Designed and implemented RESTful API endpoints across 9 domain modules using ASP.NET Core (.NET 8) and Clean Architecture principles, alongside Hangfire background jobs.</li>
                      <li><strong>Frontend Engineering:</strong> Developed and maintained the Next.js/React-based customer web client and back-office management applications for KYC, transactions, and reporting workflows.</li>
                      <li><strong>DevOps & CI/CD:</strong> Set up Azure Pipelines and Docker containerization. Developed a custom Python DevOps tool (Muffins Manager) for automated builds, IIS deployments, and environment configuration.</li>
                      <li><strong>Legacy Systems & Migration:</strong> Maintained legacy ADO.NET portals and engineered comprehensive SQL migration scripts and a Python Tkinter tool for massive IPO data synchronization.</li>
                      <li><strong>Integrations:</strong> Developed the Payment-API library (.NET 4.8) for secure regional gateway integrations (eSewa, Khalti, ConnectIPS) and configured structured logging/alerting.</li>
                    </ul>
                  </div>
                  <p>
                    Mr. Singh has proven to be a dedicated, technically proficient, and collaborative team member. We wish him the very best in his future endeavors and would recommend him without reservation. This letter is issued at the request of Mr. Shivam Singh for his personal use.
                  </p>
                  
                  <div className="mt-8 pt-4 flex justify-between items-end">
                    <div>
                      <p className="font-sans text-xs">Sincerely,</p>
                      <div className="w-36 border-b border-zinc-900 mb-1 mt-4"></div>
                      <p className="font-bold text-xs text-zinc-950 font-sans">Mahesh Manandhar</p>
                      <p className="text-[10px] text-zinc-700 font-sans">Chief Operating Officer</p>
                      <p className="text-[9px] text-zinc-500 font-sans">PCS Private Limited</p>
                    </div>
                    <div className="text-right">
                      <div className="inline-flex flex-col items-center justify-center p-2 rounded-full border border-red-800 text-red-800 font-sans font-black text-[7px] uppercase tracking-tighter w-16 h-16 text-center transform -rotate-12 bg-red-50/30">
                        <span>ESTD 1988</span>
                        <span>PCS (P) LTD.</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-2 border-t border-zinc-200 text-center font-sans text-[9px] text-zinc-500">
                    Bangalamukhi Marga Chakupat, Lalitpur-11, Nepal &bull; info@pcs.com.np &bull; www.pcs.com.np
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
