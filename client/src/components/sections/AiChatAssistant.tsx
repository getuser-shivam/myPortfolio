/**
 * @file ai-chat-assistant.tsx
 * @description Floating AI Technical Chat Assistant.
 * Grounded in candidate Shivam Singh's verified 4-year engineering portfolio,
 * architecture principles, C# .NET 8 code samples, and recruitment FAQs.
 */

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  Sparkles,
  X,
  Send,
  Minimize2,
  Maximize2,
  Trash2,
  Copy,
  Check,
  Code2,
  Cpu,
  CornerDownLeft,
  ChevronDown,
  RefreshCw,
  ExternalLink,
  MessageSquare
} from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

const PROMPT_SUGGESTIONS = [
  {
    icon: "🚀",
    label: ".NET 8 & Clean Architecture",
    prompt: "Can you explain Shivam's experience with .NET 8, Clean Architecture, and CQRS/MediatR?",
  },
  {
    icon: "💳",
    label: "FinTech & Payment Gateways",
    prompt: "What payment gateways has Shivam integrated (ConnectIPS, Khalti, eSewa), and how did he handle reconciliation?",
  },
  {
    icon: "🏦",
    label: "Mutual Fund & Capital Market",
    prompt: "Tell me about Shivam's work on Mutual Fund systems, SIP, DRIP, and NAV calculations at PCS Capital.",
  },
  {
    icon: "⚡",
    label: "Dapper vs EF Core & SQL",
    prompt: "How does Shivam optimize database performance using MS SQL Server, Dapper, and EF Core?",
  },
  {
    icon: "📞",
    label: "Contact & Hire Shivam",
    prompt: "How can I contact Shivam for engineering roles or schedule an interview?",
  },
];

export default function AiChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome-1",
      role: "assistant",
      content: `Hello! I'm **Shivam AI**, an interactive technical assistant powered by Gemini.

I can answer any questions about Shivam Singh's **4 years of verified .NET & FinTech engineering experience** at PCS Capital, his work on **Mutual Funds (SIP, DRIP, NAV)**, **ConnectIPS/Khalti/eSewa payment integrations**, and full-stack systems with **React 18 & MS SQL Server**.

Select a topic below or ask your own question:`,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);

  useEffect(() => {
    const handleOpenAiChat = (e: Event) => {
      const customEvent = e as CustomEvent<{ prompt?: string }>;
      setIsOpen(true);
      if (customEvent.detail?.prompt) {
        setTimeout(() => {
          handleSendMessage(customEvent.detail.prompt);
        }, 100);
      }
    };

    window.addEventListener("open-ai-chat", handleOpenAiChat);
    return () => {
      window.removeEventListener("open-ai-chat", handleOpenAiChat);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => {
        inputRef.current?.focus();
      }, 150);
    }
  }, [isOpen, messages]);

  const getLocalDomainReply = (query: string): string => {
    const q = query.toLowerCase();
    if (q.includes("dotnet") || q.includes(".net") || q.includes("clean arch") || q.includes("c#") || q.includes("mediatr") || q.includes("cqrs")) {
      return `### .NET 8 & Clean Architecture Expertise
Shivam has **4 years of continuous full-time production experience** at Professional Computer System (PCS Capital), engineering high-throughput backend services using:
- **C# 12 & ASP.NET Core 8**: Designed 9 core domain modules with MediatR CQRS handlers, decoupled Domain/Application/Infrastructure layers.
- **Background Orchestration**: Engineered distributed Hangfire recurring jobs for automated reconciliation and NAV processing.
- **Hybrid Persistence**: Optimized queries with **Dapper** for high-frequency financial ledgers (<50ms) and **Entity Framework Core** for complex transactional writes.
- **Quality & Standards**: Operating under ISO 9001:2015 engineering compliance with unit testing and structured audit logging.`;
    }

    if (q.includes("payment") || q.includes("esewa") || q.includes("khalti") || q.includes("ips") || q.includes("connectips") || q.includes("gateways")) {
      return `### FinTech Payment Rails Integration
Shivam developed the **Payment-API library** (.NET 4.8 / .NET 8) integrating Nepal's primary payment corridors:
- **ConnectIPS**: High-value bank-to-bank settlements, digital signatures, and merchant transaction reconciliation.
- **eSewa & Khalti**: Digital wallet checkout rails, webhook callback verification, and automated callback polling.
- **Idempotency & Double-Spend Prevention**: Implemented database-level idempotency keys, distributed Three-tier Architecture locks, and strict ledger transaction boundaries.`;
    }

    if (q.includes("mutual fund") || q.includes("sip") || q.includes("drip") || q.includes("nav") || q.includes("openend") || q.includes("muffins")) {
      return `### Mutual Fund Capital Market Systems
At PCS Capital, Shivam engineered key engines for **OPENEND** and **MUFFINS CAPMAN** platforms:
- **Unit Purchase & Redemption**: Real-time fund purchase with payment gateway verification and ledger unit allocation.
- **SIP (Systematic Investment Plans)**: Automated recurring payment collections and installment ledger updates.
- **DRIP (Dividend Reinvestment Plans)**: Auto-compounding dividend reinvestments into fund units without fractional unit slippage.
- **NAV Calculations**: Daily Net Asset Value calculation engines based on market close prices and fund liabilities.`;
    }

    if (q.includes("auto_prompt") || q.includes("autoprompt") || q.includes("prompt_gui") || q.includes("prompt chaining") || q.includes("muffins manager") || q.includes("devops tool")) {
      return `### DevOps & Automation Engineering Suites

Shivam has engineered two key automation platforms:

1. **Muffins Manager (Enterprise DevOps Desktop Suite)**:
- **Tech Stack**: Python 3.6+, Tkinter GUI, subprocess, configparser (Zero external dependencies).
- **Core Functionality**: Automated .NET & Next.js builds, one-click IIS virtual directory releases, application pool recycling, and multi-tenant environment (.config) switching across Dev, Staging, and Production.
- **Rollback Engine**: Point-in-time database snapshot & IIS directory rollback under 30 seconds.
- **Impact**: Reduced 45-minute manual release cycles to 2 minutes across 100+ production releases under ISO 9001:2015 protocol.

2. **Auto-Prompt GUI (Open-Source AI Coding Automation Engine)**:
- **GitHub**: [github.com/getuser-shivam/auto_prompt_gui](https://github.com/getuser-shivam/auto_prompt_gui)
- **Tech Stack**: Python 3.8+, Tkinter, Playwright, Windows UIA, PowerShell.
- **Core Features**: Sequential prompt chaining for hands-free coding in AI editors (Windsurf, Antigravity, Cursor, VS Code).
- **Floating HUD (StepOverlay)**: Draggable always-on-top non-blocking HUD providing real-time step execution status.
- **Automation Rails**: Automated Git commit/PR management, Playwright browser test sessions, and intelligent model fallback (GLM-4 / Simulation).`;
    }

    if (q.includes("contact") || q.includes("email") || q.includes("phone") || q.includes("hire") || q.includes("interview") || q.includes("salary")) {
      return `### Contact & Hiring Details
Shivam Singh is ready for interview discussions and technical screening:
- **Email**: [getuser.shivam@gmail.com](mailto:getuser.shivam@gmail.com)
- **Phone**: [+977 9827611505](tel:+9779827611505)
- **Location**: Kathmandu / Lalitpur, Nepal (Open to On-site, Hybrid & Remote)
- **Notice Period**: Verified transition completed with 8-page handover record (Ref: PCS/HANDOVER/2026/001). Immediate availability!`;
    }

    if (q.includes("nepfinity") || q.includes("kaii") || q.includes("softup") || q.includes("verisk") || q.includes("niural") || q.includes("cloudfactory") || q.includes("screening")) {
      return `### Company Screening Hub
Shivam has prepared tailored, copy-paste ready answers for top hiring firms including **Nepfinity Technologies**, **KAii Group**, **SoftUp**, **Verisk Nepal**, **Niural**, and **CloudFactory**.
You can view and copy these instantly in the **Company Screening Q&A** tab in the Career Dossier section!`;
    }

    return `Shivam Singh is a **Full-Stack & FinTech .NET Software Engineer** with **4 years continuous full-time production tenure** at PCS Capital (ISO 9001:2015).
Key competencies include:
- **Backend**: C# .NET 8, ASP.NET Core, Clean Architecture, CQRS (MediatR), Hangfire
- **Frontend**: React 18, Next.js 14, TypeScript, Tailwind CSS
- **Data**: MS SQL Server (T-SQL, SPs, Indexing), PostgreSQL, Three-tier Architecture, Dapper, EF Core
- **Domain**: Mutual Funds (Unit Purchase, SIP, DRIP, NAV), Payment Gateways (ConnectIPS, Khalti, eSewa)
Feel free to ask specific questions about his architecture, projects, or verified experience!`;
  };

  const handleSendMessage = async (userPrompt?: string) => {
    const textToSend = userPrompt || input.trim();
    if (!textToSend || isLoading) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    if (!userPrompt) setInput("");
    setIsLoading(true);

    try {
      const apiMessages = updatedMessages.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await fetch("/api/ai-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages }),
      });

      if (!res.ok) {
        throw new Error("HTTP error " + res.status);
      }

      const data = await res.json();

      if (data.success && data.reply) {
        const assistantMessage: Message = {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content: data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } else {
        throw new Error(data.error || "No reply returned.");
      }
    } catch {
      // Use intelligent domain fallback
      const reply = getLocalDomainReply(textToSend);
      const fallbackMessage: Message = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, fallbackMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        role: "assistant",
        content: `Chat history cleared. What would you like to know about Shivam's engineering background or project portfolio?`,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
  };

  // Helper to format basic markdown (bold, bullets, code, links)
  const formatMarkdown = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, idx) => {
      // Check for code blocks / markers
      if (line.startsWith("```") || line.endsWith("```")) {
        return null;
      }

      // Check for bullet list
      const isBullet = line.trim().startsWith("- ") || line.trim().startsWith("* ");
      const cleanLine = isBullet ? line.trim().substring(2) : line;

      // Parse bolding & inline code
      const parts = cleanLine.split(/(\*\*.*?\*\*|`.*?`|\[.*?\]\(.*?\))/g);

      const parsedParts = parts.map((part, pIdx) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={pIdx} className="font-semibold text-zinc-100">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("`") && part.endsWith("`")) {
          return (
            <code
              key={pIdx}
              className="bg-zinc-800/90 text-cyan-300 px-1.5 py-0.5 rounded text-[12px] font-mono border border-zinc-700/50"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.startsWith("[") && part.includes("](") && part.endsWith(")")) {
          const match = part.match(/\[(.*?)\]\((.*?)\)/);
          if (match) {
            return (
              <a
                key={pIdx}
                href={match[2]}
                target="_blank"
                rel="noreferrer"
                className="text-cyan-400 hover:underline inline-flex items-center gap-0.5"
              >
                {match[1]} <ExternalLink size={10} />
              </a>
            );
          }
        }
        return part;
      });

      if (isBullet) {
        return (
          <li key={idx} className="ml-4 list-disc text-zinc-300 leading-relaxed my-1">
            {parsedParts}
          </li>
        );
      }

      if (line.trim() === "") {
        return <div key={idx} className="h-2" />;
      }

      return (
        <p key={idx} className="text-zinc-300 leading-relaxed my-1">
          {parsedParts}
        </p>
      );
    });
  };

  return (
    <>
      {/* Floating Action Button (FAB) - Desktop only; docked on mobile */}
      <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 hidden md:block">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className={`relative flex items-center gap-2.5 px-4 py-2.5 rounded-full shadow-2xl transition-all duration-300 border backdrop-blur-md ${
            isOpen
              ? "bg-zinc-900 border-zinc-700 text-zinc-300 hover:text-white"
              : "bg-zinc-900/90 hover:bg-zinc-800 border-zinc-700/80 hover:border-zinc-500 text-zinc-100 shadow-[0_4px_24px_rgba(0,0,0,0.5)]"
          }`}
          aria-label={isOpen ? "Close AI Assistant" : "Open AI Assistant"}
          id="ai-assistant-fab-btn"
        >
          {isOpen ? (
            <>
              <X size={18} className="text-zinc-300" />
              <span className="text-xs font-semibold tracking-wide">Close</span>
            </>
          ) : (
            <>
              <Bot size={17} className="text-zinc-300" />
              <span className="text-xs font-medium tracking-wide flex items-center gap-1.5 whitespace-nowrap text-zinc-100">
                Ask AI <Sparkles size={12} className="text-amber-400" />
              </span>
            </>
          )}
        </motion.button>
      </div>

      {/* Chat Window Modal / Sheet */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={`fixed z-50 flex flex-col overflow-hidden bg-zinc-950/98 border border-zinc-800 shadow-[0_10px_50px_rgba(0,0,0,0.85)] backdrop-blur-xl rounded-2xl ${
              isExpanded
                ? "inset-x-3 top-[64px] bottom-[72px] md:inset-10 md:top-20"
                : "inset-x-3 top-[64px] bottom-[72px] sm:inset-auto sm:bottom-20 sm:right-6 sm:w-[420px] sm:h-[560px] sm:max-h-[78dvh]"
            }`}
            id="ai-assistant-chat-window"
          >
            {/* Header */}
            <div className="px-4 py-3.5 bg-zinc-900/90 border-b border-zinc-800 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="relative p-2 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 text-cyan-400">
                  <Bot size={18} />
                  <span className="absolute bottom-0 right-0 w-2 h-2 bg-emerald-400 rounded-full ring-2 ring-zinc-900" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-zinc-100 tracking-tight flex items-center gap-1.5">
                      Shivam AI <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">Gemini 3.7</span>
                    </h3>
                  </div>
                  <p className="text-[11px] text-zinc-400 font-sans">
                    Full-Stack & FinTech Technical Assistant
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-1">
                <button
                  onClick={handleClearChat}
                  title="Clear chat history"
                  className="p-1.5 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 rounded-lg transition-colors"
                  aria-label="Clear chat history"
                >
                  <Trash2 size={15} />
                </button>
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  title={isExpanded ? "Restore size" : "Expand window"}
                  className="hidden sm:inline-flex p-1.5 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 rounded-lg transition-colors"
                  aria-label={isExpanded ? "Minimize chat" : "Maximize chat"}
                >
                  {isExpanded ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  title="Close chat"
                  className="p-1.5 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 rounded-lg transition-colors"
                  aria-label="Close assistant"
                >
                  <X size={17} />
                </button>
              </div>
            </div>

            {/* Message Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 font-sans text-sm">
              {messages.map((msg) => {
                const isUser = msg.role === "user";
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
                  >
                    <div className="flex items-center gap-1.5 mb-1 px-1">
                      <span className="text-[10px] font-mono text-zinc-500">
                        {isUser ? "You" : "Shivam AI"}
                      </span>
                      <span className="text-[10px] text-zinc-600">· {msg.timestamp}</span>
                    </div>

                    <div
                      className={`relative group max-w-[90%] sm:max-w-[85%] rounded-2xl px-4 py-3 text-xs sm:text-sm ${
                        isUser
                          ? "bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-tr-none shadow-md shadow-cyan-950/40 font-medium"
                          : "bg-zinc-900/90 border border-zinc-800/80 text-zinc-200 rounded-tl-none shadow-lg shadow-black/40"
                      }`}
                    >
                      {formatMarkdown(msg.content)}

                      {/* Copy Action for Assistant */}
                      {!isUser && (
                        <div className="mt-2 pt-2 border-t border-zinc-800/60 flex items-center justify-between">
                          <span className="text-[10px] font-mono text-zinc-500 flex items-center gap-1">
                            <Cpu size={10} className="text-cyan-400" /> .NET Architecture Verified
                          </span>
                          <button
                            onClick={() => handleCopy(msg.id, msg.content)}
                            className="text-[11px] text-zinc-400 hover:text-zinc-200 flex items-center gap-1 transition-colors p-1 rounded hover:bg-zinc-800"
                            title="Copy response"
                          >
                            {copiedId === msg.id ? (
                              <>
                                <Check size={12} className="text-emerald-400" />
                                <span className="text-emerald-400">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy size={12} />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}

              {/* Loading Indicator */}
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-start"
                >
                  <div className="flex items-center gap-1.5 mb-1 px-1">
                    <span className="text-[10px] font-mono text-zinc-500">Shivam AI</span>
                    <span className="text-[10px] text-zinc-600">· Thinking...</span>
                  </div>
                  <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl rounded-tl-none px-4 py-3 text-zinc-300 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                    <div className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                    <div className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: "300ms" }} />
                    <span className="text-xs text-zinc-400 ml-1 font-mono">Analyzing codebase...</span>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompt Suggestions */}
            {messages.length <= 2 && (
              <div className="px-4 py-2 border-t border-zinc-800/80 bg-zinc-900/40">
                <p className="text-[11px] font-medium text-zinc-400 mb-1.5 flex items-center gap-1">
                  <Sparkles size={11} className="text-amber-400" /> Suggested topics:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {PROMPT_SUGGESTIONS.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(item.prompt)}
                      className="text-[11px] px-2.5 py-1 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 hover:text-white border border-zinc-700/60 transition-colors flex items-center gap-1.5 min-h-[30px]"
                    >
                      <span>{item.icon}</span>
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Bar */}
            <div className="p-3 bg-zinc-900 border-t border-zinc-800 shrink-0">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="flex items-center gap-2"
              >
                <input
                  ref={inputRef as any}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about .NET 8, CQRS, FinTech, or hiring..."
                  disabled={isLoading}
                  className="flex-1 bg-zinc-950 border border-zinc-700/80 focus:border-cyan-500 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-zinc-100 placeholder:text-zinc-500 outline-none transition-colors"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className={`p-2.5 rounded-xl flex items-center justify-center transition-all min-w-[42px] min-h-[42px] ${
                    input.trim() && !isLoading
                      ? "bg-cyan-500 hover:bg-cyan-400 text-zinc-950 shadow-md shadow-cyan-500/20 font-bold"
                      : "bg-zinc-800 text-zinc-600 cursor-not-allowed"
                  }`}
                  aria-label="Send message"
                >
                  {isLoading ? (
                    <RefreshCw size={16} className="animate-spin text-zinc-400" />
                  ) : (
                    <Send size={16} />
                  )}
                </button>
              </form>
              <div className="flex items-center justify-between mt-1.5 px-1">
                <span className="text-[10px] font-mono text-zinc-500">
                  Backed by Google Gemini & ISO 9001:2015 Portfolio Knowledge
                </span>
                <span className="text-[10px] text-zinc-600 hidden sm:inline">Press Enter ↵</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
