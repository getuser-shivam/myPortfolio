import { useState } from "react";
import { motion } from "framer-motion";
import { Edit, Trash, Plus, Save, X, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { fadeInUp, scaleIn } from "@/lib/animations";

interface PortfolioSection {
  id: number;
  sectionKey: string;
  title: string;
  content: any;
  isActive: boolean;
  sortOrder: number;
}

interface SectionEditorProps {
  sections: PortfolioSection[];
}

export default function SectionEditor({ sections }: SectionEditorProps) {
  const [editingSection, setEditingSection] = useState<PortfolioSection | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [sectionForm, setSectionForm] = useState({
    sectionKey: "",
    title: "",
    content: "{}",
    sortOrder: 0,
  });
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const createSectionMutation = useMutation({
    mutationFn: async (sectionData: any) => {
      const response = await fetch("/api/portfolio/sections", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(sectionData),
      });
      if (!response.ok) throw new Error("Failed to create section");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/portfolio/sections"] });
      toast({ title: "Section Created", description: "New section has been created successfully" });
      setIsCreateDialogOpen(false);
      resetForm();
    },
  });

  const updateSectionMutation = useMutation({
    mutationFn: async ({ id, ...sectionData }: any) => {
      const response = await fetch(`/api/portfolio/sections/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(sectionData),
      });
      if (!response.ok) throw new Error("Failed to update section");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/portfolio/sections"] });
      toast({ title: "Section Updated", description: "Section has been updated successfully" });
      setEditingSection(null);
      resetForm();
    },
  });

  const deleteSectionMutation = useMutation({
    mutationFn: async (id: number) => {
      const response = await fetch(`/api/portfolio/sections/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Failed to delete section");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/portfolio/sections"] });
      toast({ title: "Section Deleted", description: "Section has been removed" });
    },
  });

  const resetForm = () => {
    setSectionForm({
      sectionKey: "",
      title: "",
      content: "{}",
      sortOrder: 0,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const sectionData = {
        sectionKey: sectionForm.sectionKey,
        title: sectionForm.title,
        content: JSON.parse(sectionForm.content),
        sortOrder: sectionForm.sortOrder,
      };

      if (editingSection) {
        updateSectionMutation.mutate({ id: editingSection.id, ...sectionData });
      } else {
        createSectionMutation.mutate(sectionData);
      }
    } catch (error) {
      toast({
        title: "Invalid JSON",
        description: "Please check your JSON syntax in the content field",
        variant: "destructive",
      });
    }
  };

  const startEdit = (section: PortfolioSection) => {
    setEditingSection(section);
    setSectionForm({
      sectionKey: section.sectionKey,
      title: section.title,
      content: JSON.stringify(section.content, null, 2),
      sortOrder: section.sortOrder,
    });
  };

  const getContentPreview = (content: any) => {
    if (typeof content === "object") {
      const keys = Object.keys(content);
      return keys.length > 0 ? `${keys.length} properties: ${keys.slice(0, 3).join(", ")}${keys.length > 3 ? "..." : ""}` : "Empty object";
    }
    return String(content).substring(0, 100) + (String(content).length > 100 ? "..." : "");
  };

  return (
    <div className="space-y-6">
      {/* Add Section Button */}
      <div className="flex justify-end">
        <Button
          onClick={() => setIsCreateDialogOpen(true)}
          className="bg-[hsl(var(--cyan))] text-[hsl(var(--dark))]"
        >
          <Plus size={16} className="mr-2" />
          Add Section
        </Button>
      </div>

      {/* Sections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sections.map((section) => (
          <motion.div key={section.id} variants={scaleIn} whileHover={{ scale: 1.02 }}>
            <Card className="glass-effect border-gray-700">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{section.title}</CardTitle>
                    <CardDescription className="font-mono text-xs">
                      {section.sectionKey}
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={section.isActive ? "default" : "secondary"}>
                      {section.isActive ? "Active" : "Inactive"}
                    </Badge>
                    <span className="text-xs text-gray-400">#{section.sortOrder}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-sm text-gray-400">
                    <strong>Content:</strong> {getContentPreview(section.content)}
                  </div>
                  
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => startEdit(section)}
                      className="flex-1"
                    >
                      <Edit size={14} className="mr-1" />
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => deleteSectionMutation.mutate(section.id)}
                      disabled={deleteSectionMutation.isPending}
                      className="text-red-400 hover:text-red-300"
                    >
                      <Trash size={14} />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Create/Edit Section Dialog */}
      <Dialog 
        open={isCreateDialogOpen || !!editingSection} 
        onOpenChange={(open) => {
          if (!open) {
            setIsCreateDialogOpen(false);
            setEditingSection(null);
            resetForm();
          }
        }}
      >
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingSection ? "Edit Section" : "Create New Section"}
            </DialogTitle>
            <DialogDescription>
              Configure the content and settings for your portfolio section
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Section Key</label>
                <Input
                  value={sectionForm.sectionKey}
                  onChange={(e) => setSectionForm({ ...sectionForm, sectionKey: e.target.value })}
                  placeholder="hero, about, skills..."
                  className="bg-[hsl(var(--dark-navy))] border-gray-700"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">Title</label>
                <Input
                  value={sectionForm.title}
                  onChange={(e) => setSectionForm({ ...sectionForm, title: e.target.value })}
                  placeholder="Section Title"
                  className="bg-[hsl(var(--dark-navy))] border-gray-700"
                  required
                />
              </div>
            </div>
            
            <div>
              <label className="text-sm font-medium">Sort Order</label>
              <Input
                type="number"
                value={sectionForm.sortOrder}
                onChange={(e) => setSectionForm({ ...sectionForm, sortOrder: parseInt(e.target.value) || 0 })}
                className="bg-[hsl(var(--dark-navy))] border-gray-700"
              />
            </div>
            
            <div>
              <label className="text-sm font-medium">Content (JSON)</label>
              <Textarea
                value={sectionForm.content}
                onChange={(e) => setSectionForm({ ...sectionForm, content: e.target.value })}
                rows={15}
                className="bg-[hsl(var(--dark-navy))] border-gray-700 font-mono text-sm"
                placeholder='{"description": "Section content...", "items": []}'
                required
              />
            </div>
            
            <div className="flex gap-2 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsCreateDialogOpen(false);
                  setEditingSection(null);
                  resetForm();
                }}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={createSectionMutation.isPending || updateSectionMutation.isPending}
                className="flex-1 bg-[hsl(var(--cyan))] text-[hsl(var(--dark))]"
              >
                {editingSection ? "Update Section" : "Create Section"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}