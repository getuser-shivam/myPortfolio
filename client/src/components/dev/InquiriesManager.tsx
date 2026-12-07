import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Star,
  Trash2,
  CheckCircle,
  Clock,
  Search,
  RefreshCw,
  Send,
  ExternalLink,
  Download,
  AlertCircle,
  Inbox,
  User,
  Building,
  Sparkles,
  Copy,
  Check
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { useCandidateProfile } from "@/hooks";

interface Inquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  company?: string;
  createdAt: string;
  status: "unread" | "read" | "replied" | "archived";
  starred?: boolean;
}

export default function InquiriesManager() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { profile } = useCandidateProfile();

  const [searchTerm, setSearchTerm] = useState("");
  const [filterTab, setFilterTab] = useState<"all" | "unread" | "starred">("all");
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const { data, isLoading, refetch, isFetching } = useQuery<{ success: boolean; inquiries: Inquiry[] }>({
    queryKey: ["/api/inquiries"],
    queryFn: async () => {
      const res = await fetch("/api/inquiries");
      if (!res.ok) throw new Error("Failed to load inquiries");
      return res.json();
    },
  });

  const inquiries = data?.inquiries || [];

  const updateMutation = useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: Partial<Inquiry> }) => {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      if (!res.ok) throw new Error("Failed to update inquiry");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/inquiries"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete inquiry");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/inquiries"] });
      if (selectedInquiry) setSelectedInquiry(null);
      toast({
        title: "Inquiry Deleted",
        description: "The message has been removed.",
      });
    },
  });

  const filteredInquiries = inquiries.filter((inq) => {
    const matchesSearch =
      inq.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inq.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inq.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inq.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (inq.company && inq.company.toLowerCase().includes(searchTerm.toLowerCase()));

    if (!matchesSearch) return false;
    if (filterTab === "unread") return inq.status === "unread";
    if (filterTab === "starred") return Boolean(inq.starred);
    return true;
  });

  const unreadCount = inquiries.filter((i) => i.status === "unread").length;
  const starredCount = inquiries.filter((i) => i.starred).length;

  const handleSelectInquiry = (inq: Inquiry) => {
    setSelectedInquiry(inq);
    if (inq.status === "unread") {
      updateMutation.mutate({ id: inq.id, updates: { status: "read" } });
    }
  };

  const handleToggleStar = (e: React.MouseEvent, inq: Inquiry) => {
    e.stopPropagation();
    updateMutation.mutate({ id: inq.id, updates: { starred: !inq.starred } });
  };

  const handleCopy = (email: string) => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(email);
    setTimeout(() => setCopiedEmail(null), 2000);
    toast({
      title: "Email Copied",
      description: `${email} copied to clipboard.`,
    });
  };

  const handleExportJSON = () => {
    const blob = new Blob([JSON.stringify(inquiries, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Shivam_Singh_Recruiter_Inquiries_${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const generateMailto = (inq: Inquiry, template: "availability" | "cv" | "custom") => {
    let body = "";
    if (template === "availability") {
      body = `Hi ${inq.name},\n\nThank you for reaching out regarding "${inq.subject}".\n\nI am currently available for an introductory technical discussion. I have 4 continuous years of production experience in ASP.NET Core (.NET 8) Clean Architecture, Capital Market transaction engines, and high-throughput backend systems.\n\nPlease let me know what time works best for you this week, or feel free to send a calendar invite.\n\nBest regards,\nShivam Singh\n${profile.phone || "+977 9827611505"}\n${profile.portfolioUrl || "https://shivam.my"}`;
    } else if (template === "cv") {
      body = `Hi ${inq.name},\n\nThank you for your inquiry regarding "${inq.subject}".\n\nI have attached my comprehensive ATS-optimized CV highlighting my experience with .NET 8, CQRS, MS SQL Server, Three-tier Architecture, and high-throughput financial architectures.\n\nYou can also explore my live interactive portfolio and verified experience certificate at: ${profile.portfolioUrl || "https://shivam.my"}\n\nLooking forward to connecting.\n\nBest regards,\nShivam Singh`;
    } else {
      body = `Hi ${inq.name},\n\nThank you for reaching out.\n\n[Your custom response here]\n\nBest regards,\nShivam Singh`;
    }

    return `mailto:${encodeURIComponent(inq.email)}?subject=${encodeURIComponent("Re: " + inq.subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="space-y-6">
      {/* Header & Quick Stats */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Mail className="h-6 w-6 text-cyan-400" />
            Recruiter Inquiries & Contact Hub
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Real-time inbox of recruiter inquiries, inbound messages, and opportunity leads.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            disabled={isFetching}
            className="border-zinc-700 bg-zinc-900 text-xs h-8 text-zinc-300 hover:text-white"
          >
            <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${isFetching ? "animate-spin text-cyan-400" : ""}`} />
            Refresh
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleExportJSON}
            className="border-zinc-700 bg-zinc-900 text-xs h-8 text-cyan-300 hover:text-cyan-200"
          >
            <Download className="w-3.5 h-3.5 mr-1.5 text-cyan-400" />
            Export JSON
          </Button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="glass-effect border-zinc-800 bg-zinc-900/60">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-zinc-400">Total Inquiries</p>
              <p className="text-2xl font-bold text-white">{inquiries.length}</p>
            </div>
            <Inbox className="w-8 h-8 text-zinc-600" />
          </CardContent>
        </Card>

        <Card className="glass-effect border-zinc-800 bg-zinc-900/60">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-zinc-400">Unread Messages</p>
              <p className="text-2xl font-bold text-emerald-400">{unreadCount}</p>
            </div>
            <Badge className="bg-emerald-950/80 border-emerald-500/30 text-emerald-400">
              Needs Action
            </Badge>
          </CardContent>
        </Card>

        <Card className="glass-effect border-zinc-800 bg-zinc-900/60">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-zinc-400">Starred / Priority</p>
              <p className="text-2xl font-bold text-amber-400">{starredCount}</p>
            </div>
            <Star className="w-8 h-8 text-amber-500/40 fill-amber-500/20" />
          </CardContent>
        </Card>
      </div>

      {/* Main Inbox Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left List Pane (5 cols) */}
        <div className="lg:col-span-5 space-y-3">
          {/* Search and Filters */}
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-zinc-400" />
              <Input
                placeholder="Search inquiries, sender, keyword..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 bg-zinc-900/90 border-zinc-800 text-xs h-9 text-zinc-200"
              />
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 p-1 bg-zinc-900/80 rounded-lg border border-zinc-800 text-xs">
            <button
              onClick={() => setFilterTab("all")}
              className={`flex-1 py-1 px-2.5 rounded text-center transition-colors ${
                filterTab === "all" ? "bg-zinc-800 text-white font-semibold" : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              All ({inquiries.length})
            </button>
            <button
              onClick={() => setFilterTab("unread")}
              className={`flex-1 py-1 px-2.5 rounded text-center transition-colors ${
                filterTab === "unread" ? "bg-emerald-950 text-emerald-300 font-semibold" : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              Unread ({unreadCount})
            </button>
            <button
              onClick={() => setFilterTab("starred")}
              className={`flex-1 py-1 px-2.5 rounded text-center transition-colors ${
                filterTab === "starred" ? "bg-amber-950 text-amber-300 font-semibold" : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              Starred ({starredCount})
            </button>
          </div>

          {/* List of Messages */}
          <div className="space-y-2 max-h-[580px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-zinc-800">
            {isLoading ? (
              <div className="p-8 text-center text-zinc-500 text-xs">Loading inquiries...</div>
            ) : filteredInquiries.length === 0 ? (
              <div className="p-8 text-center border border-dashed border-zinc-800 rounded-xl space-y-2">
                <Inbox className="w-8 h-8 text-zinc-600 mx-auto" />
                <p className="text-zinc-400 text-xs">No inquiries matching your filter.</p>
              </div>
            ) : (
              filteredInquiries.map((inq) => {
                const isSelected = selectedInquiry?.id === inq.id;
                const dateFormatted = new Date(inq.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                });

                return (
                  <div
                    key={inq.id}
                    onClick={() => handleSelectInquiry(inq)}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-zinc-800/90 border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.15)]"
                        : inq.status === "unread"
                        ? "bg-zinc-900/90 border-emerald-500/30 hover:border-zinc-700"
                        : "bg-zinc-900/40 border-zinc-800/80 hover:bg-zinc-900/80"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        {inq.status === "unread" && (
                          <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0 animate-pulse" />
                        )}
                        <h4 className="text-xs font-semibold text-white truncate">{inq.name}</h4>
                        {inq.company && (
                          <span className="text-[10px] text-zinc-400 truncate max-w-[100px]">
                            • {inq.company}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <span className="text-[10px] text-zinc-500 font-mono">{dateFormatted}</span>
                        <button
                          onClick={(e) => handleToggleStar(e, inq)}
                          className="text-zinc-500 hover:text-amber-400 p-0.5"
                        >
                          <Star
                            className={`w-3.5 h-3.5 ${
                              inq.starred ? "text-amber-400 fill-amber-400" : ""
                            }`}
                          />
                        </button>
                      </div>
                    </div>

                    <p className="text-xs font-medium text-cyan-300/90 mt-1 truncate">
                      {inq.subject}
                    </p>
                    <p className="text-[11px] text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
                      {inq.message}
                    </p>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Detail Pane (7 cols) */}
        <div className="lg:col-span-7">
          {selectedInquiry ? (
            <Card className="glass-effect border-zinc-800 bg-zinc-900/80 shadow-2xl h-full flex flex-col">
              <CardHeader className="p-4 sm:p-6 border-b border-zinc-800/80 space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Badge className="bg-cyan-950/80 border-cyan-500/30 text-cyan-300 text-[10px] mb-1.5">
                      Recruiter Inquiry
                    </Badge>
                    <CardTitle className="text-base sm:text-lg font-bold text-white">
                      {selectedInquiry.subject}
                    </CardTitle>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        updateMutation.mutate({
                          id: selectedInquiry.id,
                          updates: {
                            status: selectedInquiry.status === "unread" ? "read" : "unread",
                          },
                        })
                      }
                      className="text-xs h-8 text-zinc-300 hover:text-white"
                    >
                      Mark as {selectedInquiry.status === "unread" ? "Read" : "Unread"}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteMutation.mutate(selectedInquiry.id)}
                      className="text-xs h-8 text-red-400 hover:bg-red-500/10 hover:text-red-300"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>

                {/* Sender Info Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 text-xs bg-zinc-950/60 p-3 rounded-lg border border-zinc-800/60">
                  <div className="flex items-center gap-2">
                    <User className="w-3.5 h-3.5 text-cyan-400" />
                    <span className="font-semibold text-white">{selectedInquiry.name}</span>
                    {selectedInquiry.company && (
                      <span className="text-zinc-400 flex items-center gap-1">
                        <Building className="w-3 h-3 text-zinc-500" />
                        {selectedInquiry.company}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-zinc-300 font-mono">{selectedInquiry.email}</span>
                    <button
                      onClick={() => handleCopy(selectedInquiry.email)}
                      className="text-zinc-400 hover:text-cyan-400"
                      title="Copy Email"
                    >
                      {copiedEmail === selectedInquiry.email ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <span className="text-zinc-500 text-[10px]">
                      {new Date(selectedInquiry.createdAt).toLocaleString()}
                    </span>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-4 sm:p-6 space-y-6 flex-1 flex flex-col justify-between">
                {/* Body Message */}
                <div className="p-4 bg-zinc-950/70 border border-zinc-800/80 rounded-xl text-zinc-200 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap font-sans">
                  {selectedInquiry.message}
                </div>

                {/* Quick Reply & Outreach Actions */}
                <div className="space-y-3 pt-4 border-t border-zinc-800/80">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5">
                      <Send className="w-3.5 h-3.5 text-cyan-400" />
                      One-Click Fast Reply Templates
                    </h4>
                    <span className="text-[10px] text-zinc-500">Opens default email client</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <a
                      href={generateMailto(selectedInquiry, "availability")}
                      className="inline-flex items-center justify-center gap-1.5 p-2.5 rounded-lg bg-cyan-950/40 hover:bg-cyan-900/50 border border-cyan-500/30 text-cyan-300 text-xs font-medium transition-colors text-center"
                    >
                      <Clock className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span>Reply with Interview Availability</span>
                    </a>

                    <a
                      href={generateMailto(selectedInquiry, "cv")}
                      className="inline-flex items-center justify-center gap-1.5 p-2.5 rounded-lg bg-emerald-950/40 hover:bg-emerald-900/50 border border-emerald-500/30 text-emerald-300 text-xs font-medium transition-colors text-center"
                    >
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>Reply with Full .NET ATS Resume</span>
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="h-full min-h-[380px] border border-dashed border-zinc-800 rounded-xl flex flex-col items-center justify-center p-8 text-center space-y-3 text-zinc-500">
              <Inbox className="w-12 h-12 text-zinc-700" />
              <div>
                <h4 className="text-sm font-semibold text-zinc-400">Select an inquiry to read</h4>
                <p className="text-xs text-zinc-500 max-w-sm mt-1">
                  Choose a recruiter message from the list on the left to inspect details and use automated fast reply templates.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
