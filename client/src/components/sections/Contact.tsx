/**
 * @file contact.tsx
 * @description Direct Recruitment & Scheduling Inquiries section.
 * Submits inquiries to Firestore and backend API, triggers toast notifications,
 * and provides verified direct contact details for candidate Shivam Singh.
 */

import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Phone, MapPin, Send, Linkedin, Github, Globe, CheckCircle2, ExternalLink, Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { fadeInUp, staggerContainer, slideInFromLeft, slideInFromRight } from "@/lib/animations";
import { trackGAEvent, trackLeadConversion, trackOptimizeConversion } from "@/lib/gtag";
import { trackFirebaseEvent, db } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";
import { useCandidateProfile } from "@/hooks";

export default function Contact() {
  const { toast } = useToast();
  const { profile } = useCandidateProfile();

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: profile.email || "getuser.shivam@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: profile.phone || "+977 9827611505",
    },
    {
      icon: MapPin,
      label: "Location",
      value: profile.location || "Kathmandu, Nepal",
    },
  ];

  const socialLinks = [
    { icon: Linkedin, href: profile.linkedin || "https://www.linkedin.com/in/getuser-shivam?utm_source=share_via&utm_content=profile&utm_medium=member_android", label: "LinkedIn" },
    { icon: Github, href: profile.github || "https://github.com/getuser-shivam", label: "GitHub" },
    { icon: Globe, href: profile.portfolioUrl || "https://shivam.my", label: "Portfolio" },
  ];

  const handleContactClick = (label: string, value: string) => {
    if (label === "Email") {
      navigator.clipboard.writeText(value);
      setCopiedEmail(true);
      toast({
        title: "Email Copied",
        description: `${value} has been copied to your clipboard.`,
      });
      trackGAEvent("copy_email", "engagement", value);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else if (label === "Phone") {
      navigator.clipboard.writeText(value);
      setCopiedPhone(true);
      toast({
        title: "Phone Copied",
        description: `${value} has been copied to your clipboard.`,
      });
      trackGAEvent("copy_phone", "engagement", value);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    trackGAEvent("submit_contact", "conversion", formData.subject);
    trackLeadConversion("contact_form", { subject: formData.subject, name: formData.name });
    trackOptimizeConversion("exp_hero_cta_2026", "variant_a");
    trackFirebaseEvent("contact_form_submitted", {
      subject: formData.subject,
      sender_name: formData.name,
    });

    try {
      // Record to server database
      await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject || "Portfolio Contact Inquiry",
          message: formData.message,
        }),
      }).catch(() => {});

      // Record to Firestore
      await addDoc(collection(db, "messages"), {
        name: formData.name,
        email: formData.email,
        subject: formData.subject || "No Subject",
        message: formData.message,
        createdAt: new Date().toISOString(),
      });
    } catch (err) {
      console.warn("Firestore message save notice:", err);
    }

    // Google Analytics 4 & Google Ads Conversion Attribution
    trackLeadConversion("contact_form", { subject: formData.subject });

    toast({
      title: "Message Sent Successfully!",
      description: "Thank you for reaching out, Shivam will review your inquiry shortly.",
    });
    setFormData({ name: "", email: "", subject: "", message: "" });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-white opacity-[0.03] rounded-full blur-3xl animate-float"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center mb-16"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <motion.h2 className="text-4xl md:text-5xl font-outfit font-semibold tracking-tight mb-6 text-zinc-100" variants={fadeInUp}>
            Get In Touch
          </motion.h2>
          <motion.p className="text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed" variants={fadeInUp}>
            Ready to collaborate on your next project? Let's discuss how I can help bring your ideas to life.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {/* Contact Info */}
          <motion.div className="space-y-6 sm:space-y-8" variants={slideInFromLeft}>
            <div className="gradient-border p-6 sm:p-10 rounded-3xl border border-zinc-800/50 bg-zinc-900/20">
              <h3 className="text-xl sm:text-2xl font-medium tracking-tight mb-6 sm:mb-8 text-zinc-100">Contact Information</h3>
              <div className="space-y-4 sm:space-y-6">
                {contactInfo.map((info) => {
                  const isInteractive = info.label === "Email" || info.label === "Phone";
                  const isCopied = info.label === "Email" ? copiedEmail : info.label === "Phone" ? copiedPhone : false;
                  return (
                    <motion.div
                      key={info.label}
                      className={`flex items-center justify-between p-3.5 sm:p-4 rounded-2xl transition-all duration-300 ${
                        isInteractive
                          ? "cursor-pointer hover:bg-zinc-800/40 bg-zinc-900/40 border border-zinc-800/60 group"
                          : "bg-zinc-900/20 border border-zinc-800/30"
                      }`}
                      onClick={() => isInteractive && handleContactClick(info.label, info.value)}
                      whileHover={isInteractive ? { x: 4 } : {}}
                    >
                      <div className="flex items-center min-w-0 pr-2">
                        <div className="w-11 h-11 sm:w-14 sm:h-14 bg-zinc-800/60 border border-zinc-700/50 rounded-2xl flex items-center justify-center mr-3 sm:mr-5 shrink-0 shadow-inner group-hover:border-cyan-500/30 group-hover:bg-cyan-500/10 transition-colors">
                          <info.icon className="w-5 h-5 sm:w-6 sm:h-6 text-zinc-300 group-hover:text-cyan-400 transition-colors" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-zinc-500 text-[11px] sm:text-xs tracking-wider uppercase mb-0.5">{info.label}</p>
                          <p className="text-zinc-100 font-medium text-sm sm:text-base truncate">{info.value}</p>
                        </div>
                      </div>

                      {isInteractive && (
                        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                          <span className="text-[10px] sm:text-xs font-mono text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2 py-1 rounded-md flex items-center gap-1">
                            {isCopied ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-400" />
                                <span className="hidden xs:inline">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span className="hidden xs:inline">Copy</span>
                              </>
                            )}
                          </span>
                          {info.label === "Email" ? (
                            <a
                              href={`mailto:${info.value}`}
                              onClick={(e) => e.stopPropagation()}
                              className="p-1.5 sm:p-2 rounded-xl bg-zinc-800/80 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors"
                              title="Send Email"
                            >
                              <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            </a>
                          ) : (
                            <a
                              href={`tel:${info.value}`}
                              onClick={(e) => e.stopPropagation()}
                              className="p-1.5 sm:p-2 rounded-xl bg-zinc-800/80 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors"
                              title="Call"
                            >
                              <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            </a>
                          )}
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Professional Profiles */}
            <div className="gradient-border p-6 sm:p-10 rounded-3xl border border-zinc-800/50 bg-zinc-900/20">
              <h3 className="text-xl sm:text-2xl font-medium tracking-tight mb-6 text-zinc-100">Professional Profiles</h3>
              <div className="flex flex-wrap gap-3 sm:gap-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-effect px-4 py-3 rounded-2xl border border-zinc-700/50 hover:border-cyan-500/40 hover:bg-zinc-800/50 transition-colors flex items-center gap-2.5 text-zinc-300 hover:text-white text-sm"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <social.icon className="w-5 h-5 text-cyan-400" />
                    <span className="font-medium">{social.label}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div className="gradient-border p-6 sm:p-10 rounded-3xl border border-zinc-800/80 bg-zinc-900/60 backdrop-blur-md shadow-xl" variants={slideInFromRight}>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-2 text-zinc-100 font-outfit">Send a Direct Message</h3>
            <p className="text-xs text-zinc-400 mb-6 sm:mb-8 leading-relaxed">
              Inquiries are securely logged to the backend API and candidate database with instant notification alerts.
            </p>
            <form onSubmit={handleSubmit} className="space-y-5" noValidate={false}>
              <div>
                <label htmlFor="contact-name" className="block text-zinc-300 text-xs mb-2 font-medium tracking-wide">
                  Full Name <span className="text-rose-400" aria-hidden="true">*</span>
                </label>
                <Input
                  id="contact-name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Sarah Jenkins"
                  required
                  aria-required="true"
                  className="w-full text-xs sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-zinc-300 text-xs mb-2 font-medium tracking-wide">
                  Work Email <span className="text-rose-400" aria-hidden="true">*</span>
                </label>
                <Input
                  id="contact-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="s.jenkins@company.com"
                  required
                  aria-required="true"
                  className="w-full text-xs sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="contact-subject" className="block text-zinc-300 text-xs mb-2 font-medium tracking-wide">
                  Subject / Role Opportunity <span className="text-rose-400" aria-hidden="true">*</span>
                </label>
                <Input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  autoComplete="off"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g. Senior .NET 8 / FinTech Opportunity"
                  required
                  aria-required="true"
                  className="w-full text-xs sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-zinc-300 text-xs mb-2 font-medium tracking-wide">
                  Message / Project Scope <span className="text-rose-400" aria-hidden="true">*</span>
                </label>
                <Textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Share details regarding your team, technology stack, timeline, or consultation needs..."
                  required
                  aria-required="true"
                  className="w-full text-xs sm:text-sm leading-relaxed"
                />
              </div>
              <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-white hover:bg-zinc-100 text-zinc-950 font-bold min-h-[48px] rounded-xl disabled:opacity-50 transition-all duration-150 shadow-lg flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
                >
                  {isSubmitting ? "Transmitting Message..." : "Send Message"}
                  <Send size={16} className="ml-1" />
                </Button>
              </motion.div>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
