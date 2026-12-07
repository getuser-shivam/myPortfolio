import { useState } from "react";
import { motion } from "framer-motion";
import { Edit, Trash, Plus, Save, X, Eye, Code, Settings, Image, Type, Layout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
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

interface AdvancedSectionEditorProps {
  sections: PortfolioSection[];
}

export default function AdvancedSectionEditor({ sections }: AdvancedSectionEditorProps) {
  const [editingSection, setEditingSection] = useState<PortfolioSection | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("content");
  const [sectionForm, setSectionForm] = useState({
    sectionKey: "",
    title: "",
    content: "{}",
    sortOrder: 0,
    isActive: true,
    metadata: {
      description: "",
      category: "",
      tags: [],
      visibility: "public",
      enableAnimations: true,
      customStyles: "",
    },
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
      isActive: true,
      metadata: {
        description: "",
        category: "",
        tags: [],
        visibility: "public",
        enableAnimations: true,
        customStyles: "",
      },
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
        isActive: sectionForm.isActive,
        metadata: sectionForm.metadata,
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
      isActive: section.isActive,
      metadata: (section.content as any).metadata || {
        description: "",
        category: "",
        tags: [],
        visibility: "public",
        enableAnimations: true,
        customStyles: "",
      },
    });
  };

  const formatPreview = (content: any) => {
    if (!content || typeof content !== "object") return "Empty content";
    
    const keys = Object.keys(content);
    if (keys.includes("title")) return `Title: ${content.title}`;
    if (keys.includes("name")) return `Name: ${content.name}`;
    if (keys.includes("description")) return content.description.substring(0, 100) + "...";
    
    return `${keys.length} properties: ${keys.slice(0, 3).join(", ")}${keys.length > 3 ? "..." : ""}`;
  };

  const sectionTemplates = {
    hero: {
      name: "Shivam Singh",
      title: "Software Engineer",
      subtitle: "Full Stack Development Expert",
      description: "Passionate about creating innovative solutions",
      buttons: { primary: "Get In Touch", secondary: "Learn More" },
      contact: { email: "example@email.com", phone: "+977 0000000000" },
    },
    about: {
      title: "About Me",
      description: "Professional description here",
      expertise: [
        { title: "Skill Area", description: "Description of expertise" }
      ],
      achievements: ["Achievement 1", "Achievement 2"],
    },
    skills: {
      title: "Skills & Technologies",
      description: "Technical skills overview",
      categories: [
        {
          title: "Frontend",
          skills: [{ name: "React", level: 90 }]
        }
      ],
    },
  };

  return (
    <div className="space-y-6">
      {/* Section Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sections.map((section) => (
          <motion.div key={section.id} variants={scaleIn} whileHover={{ scale: 1.02 }}>
            <Card className="glass-effect border-gray-700 h-full">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Layout size={18} className="text-[hsl(var(--cyan))]" />
                      {section.title}
                    </CardTitle>
                    <CardDescription className="font-mono text-xs mt-1">
                      {section.sectionKey}
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={section.isActive ? "default" : "secondary"} className="text-xs">
                      {section.isActive ? "Active" : "Inactive"}
                    </Badge>
                    <span className="text-xs text-gray-400 bg-gray-800 px-2 py-1 rounded">
                      #{section.sortOrder}
                    </span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-sm text-gray-400 bg-gray-900 p-3 rounded-lg">
                  <strong className="text-white">Preview:</strong>
                  <div className="mt-1 text-xs">
                    {formatPreview(section.content)}
                  </div>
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
                    onClick={() => {
                      navigator.clipboard.writeText(JSON.stringify(section.content, null, 2));
                      toast({ title: "Copied", description: "Section content copied to clipboard" });
                    }}
                    className="px-3"
                  >
                    <Code size={14} />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => deleteSectionMutation.mutate(section.id)}
                    disabled={deleteSectionMutation.isPending}
                    className="text-red-400 hover:text-red-300 px-3"
                  >
                    <Trash size={14} />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}

        {/* Add New Section Card */}
        <motion.div variants={scaleIn}>
          <Card 
            className="glass-effect border-gray-700 border-dashed h-full flex items-center justify-center cursor-pointer hover:border-[hsl(var(--cyan))] transition-colors"
            onClick={() => setIsCreateDialogOpen(true)}
          >
            <CardContent className="text-center py-12">
              <Plus size={48} className="text-[hsl(var(--cyan))] mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Add New Section</h3>
              <p className="text-sm text-gray-400">Create a new portfolio section</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Advanced Section Editor Dialog */}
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
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Settings size={20} className="text-[hsl(var(--cyan))]" />
              {editingSection ? "Edit Section" : "Create New Section"}
            </DialogTitle>
            <DialogDescription>
              Configure content, styling, and advanced options for your portfolio section
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="content">Content</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
                <TabsTrigger value="styling">Styling</TabsTrigger>
                <TabsTrigger value="advanced">Advanced</TabsTrigger>
              </TabsList>

              <TabsContent value="content" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="sectionKey">Section Key</Label>
                    <Input
                      id="sectionKey"
                      value={sectionForm.sectionKey}
                      onChange={(e) => setSectionForm({ ...sectionForm, sectionKey: e.target.value })}
                      placeholder="hero, about, skills..."
                      className="bg-[hsl(var(--dark-navy))] border-gray-700"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      value={sectionForm.title}
                      onChange={(e) => setSectionForm({ ...sectionForm, title: e.target.value })}
                      placeholder="Section Title"
                      className="bg-[hsl(var(--dark-navy))] border-gray-700"
                      required
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <Label htmlFor="content">Content (JSON)</Label>
                    <div className="flex gap-2">
                      <Select 
                        onValueChange={(value) => {
                          if (sectionTemplates[value as keyof typeof sectionTemplates]) {
                            setSectionForm({ 
                              ...sectionForm, 
                              content: JSON.stringify(sectionTemplates[value as keyof typeof sectionTemplates], null, 2) 
                            });
                          }
                        }}
                      >
                        <SelectTrigger className="w-40 h-8">
                          <SelectValue placeholder="Use template" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="hero">Hero Template</SelectItem>
                          <SelectItem value="about">About Template</SelectItem>
                          <SelectItem value="skills">Skills Template</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          try {
                            const formatted = JSON.stringify(JSON.parse(sectionForm.content), null, 2);
                            setSectionForm({ ...sectionForm, content: formatted });
                          } catch (e) {
                            toast({ title: "Invalid JSON", variant: "destructive" });
                          }
                        }}
                      >
                        Format
                      </Button>
                    </div>
                  </div>
                  <Textarea
                    id="content"
                    value={sectionForm.content}
                    onChange={(e) => setSectionForm({ ...sectionForm, content: e.target.value })}
                    rows={20}
                    className="bg-[hsl(var(--dark-navy))] border-gray-700 font-mono text-sm"
                    placeholder='{"title": "Section Title", "description": "Section description..."}'
                    required
                  />
                </div>
              </TabsContent>

              <TabsContent value="settings" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="sortOrder">Sort Order</Label>
                    <Input
                      id="sortOrder"
                      type="number"
                      value={sectionForm.sortOrder}
                      onChange={(e) => setSectionForm({ ...sectionForm, sortOrder: parseInt(e.target.value) || 0 })}
                      className="bg-[hsl(var(--dark-navy))] border-gray-700"
                    />
                  </div>
                  <div>
                    <Label htmlFor="category">Category</Label>
                    <Select 
                      value={sectionForm.metadata.category} 
                      onValueChange={(value) => setSectionForm({ 
                        ...sectionForm, 
                        metadata: { ...sectionForm.metadata, category: value } 
                      })}
                    >
                      <SelectTrigger className="bg-[hsl(var(--dark-navy))] border-gray-700">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="introduction">Introduction</SelectItem>
                        <SelectItem value="professional">Professional</SelectItem>
                        <SelectItem value="technical">Technical</SelectItem>
                        <SelectItem value="contact">Contact</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    id="isActive"
                    checked={sectionForm.isActive}
                    onCheckedChange={(checked) => setSectionForm({ ...sectionForm, isActive: checked })}
                  />
                  <Label htmlFor="isActive">Section Active</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    id="enableAnimations"
                    checked={sectionForm.metadata.enableAnimations}
                    onCheckedChange={(checked) => 
                      setSectionForm({ 
                        ...sectionForm, 
                        metadata: { ...sectionForm.metadata, enableAnimations: checked } 
                      })
                    }
                  />
                  <Label htmlFor="enableAnimations">Enable Animations</Label>
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={sectionForm.metadata.description}
                    onChange={(e) => setSectionForm({ 
                      ...sectionForm, 
                      metadata: { ...sectionForm.metadata, description: e.target.value } 
                    })}
                    rows={3}
                    className="bg-[hsl(var(--dark-navy))] border-gray-700"
                    placeholder="Brief description of this section"
                  />
                </div>
              </TabsContent>

              <TabsContent value="styling" className="space-y-4">
                <div>
                  <Label htmlFor="customStyles">Custom CSS Styles</Label>
                  <Textarea
                    id="customStyles"
                    value={sectionForm.metadata.customStyles}
                    onChange={(e) => setSectionForm({ 
                      ...sectionForm, 
                      metadata: { ...sectionForm.metadata, customStyles: e.target.value } 
                    })}
                    rows={10}
                    className="bg-[hsl(var(--dark-navy))] border-gray-700 font-mono text-sm"
                    placeholder=".custom-section { background: linear-gradient(...); }"
                  />
                </div>
              </TabsContent>

              <TabsContent value="advanced" className="space-y-4">
                <div>
                  <Label htmlFor="visibility">Visibility</Label>
                  <Select 
                    value={sectionForm.metadata.visibility} 
                    onValueChange={(value) => setSectionForm({ 
                      ...sectionForm, 
                      metadata: { ...sectionForm.metadata, visibility: value } 
                    })}
                  >
                    <SelectTrigger className="bg-[hsl(var(--dark-navy))] border-gray-700">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="public">Public</SelectItem>
                      <SelectItem value="private">Private</SelectItem>
                      <SelectItem value="draft">Draft</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="bg-gray-900 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Section Analytics</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-400">Created:</span>
                      <span className="ml-2">Today</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Modified:</span>
                      <span className="ml-2">Today</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Views:</span>
                      <span className="ml-2">--</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Status:</span>
                      <span className="ml-2">{sectionForm.isActive ? "Active" : "Inactive"}</span>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
            
            <div className="flex gap-2 pt-4 border-t border-gray-700">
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