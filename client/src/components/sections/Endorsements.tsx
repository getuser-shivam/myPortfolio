/**
 * @file endorsements.tsx
 * @description Executive Endorsements & Peer Recommendations Section.
 * Displays verified testimonials from engineering leads, FinTech product managers,
 * and allows recruiters to submit real-time endorsements.
 */

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Star, MessageSquare, PlusCircle, CheckCircle2, Award, Quote, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { trackGAEvent } from "@/lib/gtag";

export default function Endorsements() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    skillBadge: ".NET / React Full Stack",
    content: "",
    rating: 5,
  });

  const { data: endorsements = [], isLoading } = useQuery<any[]>({
    queryKey: ["/api/endorsements"],
  });

  const submitMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const res = await fetch("/api/endorsements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to post recommendation");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/endorsements"] });
      toast({
        title: "Recommendation Published!",
        description: "Your peer endorsement is now live on Shivam's portfolio.",
      });
      setFormData({ name: "", role: "", skillBadge: ".NET / React Full Stack", content: "", rating: 5 });
      setShowForm(false);
      trackGAEvent("submit_endorsement", "user_content", formData.name);
    },
    onError: () => {
      toast({
        title: "Submission Error",
        description: "Please fill out all required fields.",
        variant: "destructive",
      });
    },
  });

  return (
    <section id="endorsements" className="py-20 relative bg-zinc-950/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Verified Peer Recommendations
          </div>
          <motion.h2 className="text-4xl md:text-5xl font-outfit font-bold tracking-tight text-white mb-4" variants={fadeInUp}>
            Peer Endorsements & Feedback
          </motion.h2>
          <motion.p className="text-zinc-400 max-w-2xl mx-auto text-base" variants={fadeInUp}>
            Real feedback from engineering managers, technical leads, and team collaborators
          </motion.p>
        </motion.div>

        {/* Action Button */}
        <div className="flex justify-center mb-10">
          <Button
            onClick={() => {
              setShowForm(!showForm);
              trackGAEvent("toggle_endorsement_form", "engagement");
            }}
            className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-semibold shadow-lg shadow-cyan-500/20 rounded-full px-6 py-5 flex items-center gap-2 text-sm transition-all"
          >
            {showForm ? (
              "Close Submission Form"
            ) : (
              <>
                <PlusCircle className="w-4 h-4" />
                Leave a Public Recommendation
              </>
            )}
          </Button>
        </div>

        {/* Submission Form Modal / Drawer */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="max-w-2xl mx-auto mb-12 overflow-hidden"
            >
              <div className="p-6 md:p-8 rounded-3xl bg-zinc-900 border border-cyan-500/30 glass-card">
                <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                  <Award className="w-5 h-5 text-cyan-400" />
                  Add Your Peer Endorsement
                </h3>
                <p className="text-xs text-zinc-400 mb-6">
                  Share your experience working alongside Shivam Singh on software projects or technical delivery.
                </p>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    submitMutation.mutate(formData);
                  }}
                  className="space-y-4 text-xs"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-zinc-300 font-medium mb-1">Your Full Name *</label>
                      <Input
                        required
                        placeholder="e.g. Rahul Sharma"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="bg-zinc-950 border-zinc-800 text-white focus:border-cyan-500"
                      />
                    </div>
                    <div>
                      <label className="block text-zinc-300 font-medium mb-1">Your Professional Role / Company</label>
                      <Input
                        placeholder="e.g. Tech Lead at Financial Systems"
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        className="bg-zinc-950 border-zinc-800 text-white focus:border-cyan-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-zinc-300 font-medium mb-1">Endorsed Skill Focus</label>
                      <Input
                        placeholder="e.g. .NET Core, React, Payment APIs"
                        value={formData.skillBadge}
                        onChange={(e) => setFormData({ ...formData, skillBadge: e.target.value })}
                        className="bg-zinc-950 border-zinc-800 text-white focus:border-cyan-500"
                      />
                    </div>
                    <div>
                      <label className="block text-zinc-300 font-medium mb-1">Rating (1 to 5 Stars)</label>
                      <select
                        value={formData.rating}
                        onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })}
                        className="w-full h-10 rounded-md bg-zinc-950 border border-zinc-800 text-white px-3 focus:border-cyan-500 outline-none"
                      >
                        <option value={5}>⭐⭐⭐⭐⭐ (5 Stars - Exceptional)</option>
                        <option value={4}>⭐⭐⭐⭐ (4 Stars - Strong Delivery)</option>
                        <option value={3}>⭐⭐⭐ (3 Stars - Satisfactory)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-zinc-300 font-medium mb-1">Endorsement Message *</label>
                    <Textarea
                      required
                      rows={3}
                      placeholder="Write a brief recommendation detailing Shivam's technical problem solving, clean code, or collaboration..."
                      value={formData.content}
                      onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                      className="bg-zinc-950 border-zinc-800 text-white focus:border-cyan-500"
                    />
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => setShowForm(false)}
                      className="text-zinc-400 hover:text-white"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={submitMutation.isPending}
                      className="bg-cyan-500 text-zinc-950 hover:bg-cyan-400 font-semibold"
                    >
                      {submitMutation.isPending ? "Posting..." : "Submit Recommendation"}
                    </Button>
                  </div>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Endorsements Grid */}
        {isLoading ? (
          <div className="text-center py-12 text-zinc-500">Loading verified feedback...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {endorsements.map((item: any, index: number) => (
              <motion.div
                key={item.id}
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-3xl bg-zinc-900/60 border border-zinc-800/80 glass-card-hover flex flex-col justify-between relative overflow-hidden"
              >
                <Quote className="absolute -top-2 -right-2 w-16 h-16 text-zinc-800/20" />
                
                <div>
                  <div className="flex items-center gap-1 text-amber-400 mb-3">
                    {Array.from({ length: item.rating || 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>

                  <p className="text-zinc-300 text-sm leading-relaxed mb-6 italic">
                    "{item.content}"
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="w-10 h-10 rounded-full border border-cyan-500/30 object-cover bg-zinc-800"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-white flex items-center gap-1">
                        {item.name}
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                      </h4>
                      <p className="text-[11px] text-zinc-400">{item.role}</p>
                    </div>
                  </div>

                  <span className="px-2 py-0.5 rounded text-[10px] bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-medium">
                    {item.skillBadge}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
