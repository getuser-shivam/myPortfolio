/**
 * @file professional-showcase.tsx
 * @description Professional FinTech Showcase detailing the 9 enterprise mutual fund
 * modules engineered at PCS Capital across 8 major commercial banking clients.
 */

import { useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { Building2, ExternalLink, MessageCircle, ShieldCheck, Wifi, Mail, Wallet, Sparkles, FileText } from "lucide-react";
import { LinkedInAboutOptimizerModal } from "../modals/LinkedInAboutOptimizerModal";

const linkedinProfile = {
  name: "Shivam Singh",
  title: "Full Stack Engineer",
  company: "PCS Private Limited",
  url: "https://www.linkedin.com/in/getuser-shivam?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  headline: "Full Stack Engineer | .NET Core • React • TypeScript | Mutual Fund & Financial Systems Developer",
};

const clients = ["NIMB", "Siddhartha", "NMB", "NIC Asia", "Nabil", "Kumari", "Laxmi", "Citizen"];

const integrationGroups = [
  {
    title: "SMS & Notification",
    icon: MessageCircle,
    items: [
      { name: "SparrowSMS", description: "Bulk OTP & transactional messaging", url: "https://www.sparrowsms.com/" },
      { name: "F1Soft SMS Hub", description: "Enterprise grade SMS orchestration", url: "https://www.f1soft.com/" },
    ],
  },
  {
    title: "Email Infrastructure",
    icon: Mail,
    items: [
      { name: "Gmail API", description: "Secure OAuth & Gmail send APIs", url: "https://developers.google.com/gmail/api" },
      { name: "Outlook SMTP", description: "Office365 SMTP + Graph alerts", url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/authenticated-client-smtp-submission" },
      { name: "AWS SMTP", description: "Amazon SES & SMTP pipelines", url: "https://aws.amazon.com/ses/" },
    ],
  },
  {
    title: "Payment Methods",
    icon: ShieldCheck,
    items: [
      { name: "Request-to-Pay (R2P)", description: "Recurring pull mandates for wallets", url: "https://www.connectips.com/" },
      { name: "eMandate", description: "Automated SIP collections", url: "https://www.imepay.com.np/" },
    ],
  },
];

const paymentStack = [
  {
    name: "SajiloPay",
    description: "Unified PSP with subscription-friendly APIs.",
    url: "https://www.sajilopay.com.np/",
    accent: "from-pink-500/40 to-red-500/10",
  },
  {
    name: "eSewa",
    description: "Digital wallet integrations for instant settlements.",
    url: "https://esewa.com.np/",
    accent: "from-emerald-500/40 to-green-500/10",
  },
  {
    name: "Khalti",
    description: "Wallet + PSP rails for merchant onboarding.",
    url: "https://www.khalti.com/",
    accent: "from-purple-500/40 to-violet-500/10",
  },
  {
    name: "ConnectIPS",
    description: "Inter-bank transfers & high-value settlements.",
    url: "https://www.connectips.com/",
    accent: "from-sky-500/40 to-blue-500/10",
  },
  {
    name: "IMEPay",
    description: "QR payments & remittance friendly APIs.",
    url: "https://www.imepay.com.np/",
    accent: "from-amber-500/40 to-orange-500/10",
  },
  {
    name: "NPS",
    description: "National Payment Switch middleware and compliance.",
    url: "https://www.nchl.com.np/",
    accent: "from-cyan-500/40 to-blue-500/10",
  },
];

export default function ProfessionalShowcase() {
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);

  return (
    <section id="professional-stack" className="py-20 bg-background border-t border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <motion.p className="text-sm uppercase tracking-widest text-zinc-500 font-outfit font-semibold" variants={fadeInUp}>
            FinTech Footprint
          </motion.p>
          <motion.h2 className="text-4xl md:text-5xl font-outfit font-semibold tracking-tight text-zinc-100 mt-4 mb-6" variants={fadeInUp}>
            LinkedIn Presence & Delivery Stack
          </motion.h2>
          <motion.p className="text-zinc-400 max-w-3xl mx-auto text-lg leading-relaxed" variants={fadeInUp}>
            Current mandate revolves around Mutualfund platforms for PCS Private Limited — pairing compliance-focused
            engineering with deep integrations across payment gateways, SMS partners, and enterprise mail relays.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <motion.div
            className="glass-effect rounded-3xl border border-zinc-800/50 p-8 flex flex-col gap-6 hover:bg-zinc-900/30 transition-colors"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-4 pb-4 border-b border-zinc-800/50">
              <div className="w-14 h-14 bg-zinc-800/50 border border-zinc-700/50 rounded-2xl flex items-center justify-center shadow-inner">
                <Building2 className="text-zinc-300" size={24} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest font-outfit font-semibold text-zinc-500 mb-1">LinkedIn Spotlight</p>
                <h3 className="text-xl font-outfit font-semibold tracking-tight text-zinc-100">{linkedinProfile.name}</h3>
              </div>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed">{linkedinProfile.headline}</p>
            <div className="rounded-2xl bg-zinc-800/30 border border-zinc-800/50 p-5 mt-auto">
              <p className="text-xs text-zinc-500 mb-2 font-medium tracking-wide uppercase">Current Role</p>
              <p className="text-zinc-200 font-medium text-lg tracking-tight">
                {linkedinProfile.title} <span className="text-zinc-500 mx-1">@</span> {linkedinProfile.company}
              </p>
              <p className="text-xs text-zinc-500 mt-1.5">Mutualfund for FinTech Solutions</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 mt-2">
              <Button
                asChild
                className="bg-zinc-100 text-zinc-950 font-semibold hover:bg-zinc-200 transition-colors rounded-xl min-h-[44px] flex-1 touch-manipulation focus-visible:ring-2 focus-visible:ring-cyan-500"
              >
                <a href={linkedinProfile.url} target="_blank" rel="noopener noreferrer" aria-label="View Shivam Singh LinkedIn Profile" className="flex items-center justify-center gap-2 min-h-[44px]">
                  <span>View Profile</span>
                  <ExternalLink size={14} />
                </a>
              </Button>
              <Button
                type="button"
                onClick={() => setIsAboutModalOpen(true)}
                variant="outline"
                aria-label="Optimize LinkedIn About copy"
                className="border-blue-500/40 bg-blue-950/30 text-blue-300 hover:bg-blue-900/50 hover:text-white rounded-xl min-h-[44px] flex-1 gap-1.5 text-xs font-semibold shadow-sm touch-manipulation focus-visible:ring-2 focus-visible:ring-cyan-500"
              >
                <Sparkles size={14} className="text-blue-400" />
                <span>Optimize About</span>
              </Button>
            </div>
          </motion.div>

          <motion.div
            className="glass-effect rounded-3xl border border-zinc-800/50 p-8 hover:bg-zinc-900/30 transition-colors"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <p className="text-xs uppercase tracking-widest text-zinc-500 font-outfit font-semibold mb-6">Mutualfund Clients</p>
            <h3 className="text-2xl font-outfit font-semibold tracking-tight text-zinc-100 mb-8">Open-end Funds Served</h3>
            <div className="flex flex-wrap gap-3">
              {clients.map((client) => (
                <Badge
                  key={client}
                  variant="secondary"
                  className="px-5 py-2.5 rounded-full bg-zinc-800/50 border border-zinc-700/50 text-zinc-300 font-medium hover:bg-zinc-700/50 transition-colors"
                >
                  {client}
                </Badge>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="glass-effect rounded-3xl border border-zinc-800/50 p-8 flex flex-col justify-between hover:bg-zinc-900/30 transition-colors"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <div>
              <p className="text-xs uppercase tracking-widest text-zinc-500 font-outfit font-semibold mb-6">Services Shipped</p>
              <h3 className="text-2xl font-outfit font-semibold tracking-tight text-zinc-100 mb-4">Mutualfund for FinTech Solutions</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Architected SIP, DRIP, R2P, and eMandate rails with automated KYC, NAV processing, and distribution
                pipelines.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-zinc-400">
              <div className="p-5 rounded-2xl border border-zinc-800/50 bg-zinc-800/30">
                <p className="font-medium text-zinc-200 mb-2">Core Modules</p>
                <p>Unit Purchase • Redemption • Settlement</p>
              </div>
              <div className="p-5 rounded-2xl border border-zinc-800/50 bg-zinc-800/30">
                <p className="font-medium text-zinc-200 mb-2">Compliance</p>
                <p>SEBON, AML, Audit Trails</p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {integrationGroups.map((group) => (
            <motion.div
              key={group.title}
              className="glass-effect rounded-3xl border border-zinc-800/50 p-8 flex flex-col gap-6 hover:bg-zinc-900/30 transition-colors"
              variants={fadeInUp}
            >
              <div className="flex items-center gap-4 pb-4 border-b border-zinc-800/50">
                <div className="w-14 h-14 bg-zinc-800/50 border border-zinc-700/50 rounded-2xl flex items-center justify-center shadow-inner">
                  <group.icon className="text-zinc-300" size={24} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest font-outfit font-semibold text-zinc-500 mb-1">{group.title}</p>
                  <h4 className="text-xl font-outfit font-semibold tracking-tight text-zinc-100">{group.items.length} Integrations</h4>
                </div>
              </div>
              <div className="space-y-4">
                {group.items.map((item) => (
                  <a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block p-5 border border-zinc-800/50 rounded-2xl hover:bg-zinc-800/50 hover:border-zinc-700/50 transition-all group"
                  >
                    <div className="flex justify-between items-center mb-1">
                      <p className="text-zinc-200 font-medium tracking-wide">{item.name}</p>
                      <ExternalLink size={14} className="text-zinc-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <p className="text-xs text-zinc-500 leading-relaxed">{item.description}</p>
                  </a>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="glass-effect rounded-3xl border border-zinc-800/50 p-10 mb-12"
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 mb-10 pb-8 border-b border-zinc-800/50">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-widest text-zinc-500 font-outfit font-semibold mb-3">Payment Services</p>
              <h3 className="text-3xl font-outfit font-semibold tracking-tight text-zinc-100 mt-2">Wallets, Gateways & Switches</h3>
              <p className="text-zinc-400 mt-4 text-sm leading-relaxed">
                Deep links with eSewa, Khalti, ConnectIPS, IMEPay, SajiloPay, NPS and more — powering on/off ramp flows,
                mandate authorisations, and recon dashboards.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-xs text-zinc-400">
              <span className="px-4 py-2 rounded-full border border-zinc-700/50 flex items-center gap-2 font-medium bg-zinc-800/30">
                <Wallet size={14} className="text-zinc-300" />
                Wallets
              </span>
              <span className="px-4 py-2 rounded-full border border-zinc-700/50 flex items-center gap-2 font-medium bg-zinc-800/30">
                <Wifi size={14} className="text-zinc-300" />
                APIs
              </span>
              <span className="px-4 py-2 rounded-full border border-zinc-700/50 flex items-center gap-2 font-medium bg-zinc-800/30">
                <ShieldCheck size={14} className="text-zinc-300" />
                Compliance
              </span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {paymentStack.map((partner) => (
              <motion.a
                key={partner.name}
                href={partner.url}
                target="_blank"
                rel="noreferrer"
                className={`rounded-2xl border border-zinc-700/50 p-8 bg-gradient-to-br ${partner.accent} hover:border-zinc-500/50 transition-all shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] group`}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex justify-between items-center mb-4">
                  <p className="text-xs uppercase tracking-widest text-zinc-300 font-outfit font-semibold">{partner.name}</p>
                  <ExternalLink size={16} className="text-zinc-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <p className="text-zinc-100 font-medium text-lg leading-snug">{partner.description}</p>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>

      <LinkedInAboutOptimizerModal
        open={isAboutModalOpen}
        onOpenChange={setIsAboutModalOpen}
      />
    </section>
  );
}

