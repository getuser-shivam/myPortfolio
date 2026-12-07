import { useState } from "react";
import { motion } from "framer-motion";
import { Settings, Save, Plus, Edit, Trash, Globe, Shield, Zap, Code, Database, Bell, Briefcase } from "lucide-react";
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
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { fadeInUp, scaleIn } from "@/lib/animations";
import JobApplicationSettingsManager from "@/components/dev/JobApplicationSettingsManager";

interface SiteSetting {
  id: number;
  key: string;
  value: any;
  description: string;
}

interface AdvancedSettingsManagerProps {
  settings: SiteSetting[];
}

const settingCategories = {
  job_kit: {
    icon: Briefcase,
    title: "Job Kit & Candidate",
    description: "Upload profile photo, active CV, cover letter & apply package",
  },
  general: {
    icon: Globe,
    title: "General",
    description: "Basic site configuration",
  },
  seo: {
    icon: Shield,
    title: "SEO & Meta",
    description: "Search engine optimization",
  },
  performance: {
    icon: Zap,
    title: "Performance",
    description: "Site optimization settings",
  },
  integrations: {
    icon: Code,
    title: "Integrations",
    description: "Third-party services",
  },
  database: {
    icon: Database,
    title: "Database",
    description: "Data management settings",
  },
  notifications: {
    icon: Bell,
    title: "Notifications",
    description: "Alert and notification settings",
  },
};

const settingTemplates = {
  "site_title": {
    category: "general",
    type: "text",
    defaultValue: "Portfolio Website",
    description: "Main site title displayed in browser tabs",
    validation: { required: true, maxLength: 100 },
  },
  "site_description": {
    category: "seo",
    type: "textarea",
    defaultValue: "Professional portfolio website",
    description: "Site description for SEO and social sharing",
    validation: { required: true, maxLength: 160 },
  },
  "site_keywords": {
    category: "seo",
    type: "array",
    defaultValue: ["portfolio", "developer", "professional"],
    description: "SEO keywords for better search visibility",
    validation: { maxItems: 10 },
  },
  "contact_email": {
    category: "general",
    type: "email",
    defaultValue: "contact@example.com",
    description: "Primary contact email address",
    validation: { required: true, format: "email" },
  },
  "contact_phone": {
    category: "general",
    type: "tel",
    defaultValue: "+1234567890",
    description: "Primary contact phone number",
    validation: { format: "phone" },
  },
  "social_links": {
    category: "general",
    type: "object",
    defaultValue: {
      linkedin: "",
      github: "",
      twitter: "",
      instagram: "",
      facebook: "",
    },
    description: "Social media profile links",
    validation: { format: "urls" },
  },
  "analytics_code": {
    category: "integrations",
    type: "textarea",
    defaultValue: "",
    description: "Google Analytics or other tracking code",
    validation: { format: "code" },
  },
  "custom_css": {
    category: "performance",
    type: "textarea",
    defaultValue: "",
    description: "Custom CSS styles",
    validation: { format: "css" },
  },
  "custom_js": {
    category: "integrations",
    type: "textarea",
    defaultValue: "",
    description: "Custom JavaScript code",
    validation: { format: "javascript" },
  },
  "enable_animations": {
    category: "performance",
    type: "boolean",
    defaultValue: true,
    description: "Enable site-wide animations",
  },
  "lazy_loading": {
    category: "performance",
    type: "boolean",
    defaultValue: true,
    description: "Enable lazy loading for images",
  },
  "compression_enabled": {
    category: "performance",
    type: "boolean",
    defaultValue: true,
    description: "Enable GZIP compression",
  },
  "cache_duration": {
    category: "performance",
    type: "number",
    defaultValue: 3600,
    description: "Cache duration in seconds",
    validation: { min: 0, max: 86400 },
  },
  "email_notifications": {
    category: "notifications",
    type: "boolean",
    defaultValue: true,
    description: "Enable email notifications",
  },
  "backup_frequency": {
    category: "database",
    type: "select",
    defaultValue: "daily",
    options: ["hourly", "daily", "weekly", "monthly"],
    description: "Database backup frequency",
  },
};

export default function AdvancedSettingsManager({ settings }: AdvancedSettingsManagerProps) {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [editingSetting, setEditingSetting] = useState<SiteSetting | null>(null);
  const [activeCategory, setActiveCategory] = useState("general");
  const [searchQuery, setSearchQuery] = useState("");
  const [settingForm, setSettingForm] = useState({
    key: "",
    value: "",
    description: "",
    category: "general",
    type: "text",
    validation: {},
  });
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const createSettingMutation = useMutation({
    mutationFn: async (settingData: any) => {
      const response = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          key: settingData.key,
          value: parseValue(settingData.value, settingData.type),
          description: settingData.description,
        }),
      });
      if (!response.ok) throw new Error("Failed to create setting");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/settings"] });
      toast({ title: "Setting Created", description: "New setting has been created successfully" });
      setIsCreateDialogOpen(false);
      resetForm();
    },
  });

  const updateSettingMutation = useMutation({
    mutationFn: async ({ key, value }: any) => {
      const response = await fetch(`/api/settings/${key}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ value }),
      });
      if (!response.ok) throw new Error("Failed to update setting");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/settings"] });
      toast({ title: "Setting Updated", description: "Setting has been updated successfully" });
      setEditingSetting(null);
      resetForm();
    },
  });

  const parseValue = (value: string, type: string) => {
    try {
      switch (type) {
        case "boolean":
          return value === "true";
        case "number":
          return parseFloat(value);
        case "array":
        case "object":
          return JSON.parse(value);
        default:
          return value;
      }
    } catch {
      return value;
    }
  };

  const formatValue = (value: any, type: string): string => {
    if (type === "array" || type === "object") {
      return JSON.stringify(value, null, 2);
    }
    return String(value);
  };

  const resetForm = () => {
    setSettingForm({
      key: "",
      value: "",
      description: "",
      category: "general",
      type: "text",
      validation: {},
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingSetting) {
      updateSettingMutation.mutate({
        key: editingSetting.key,
        value: parseValue(settingForm.value, settingForm.type),
      });
    } else {
      createSettingMutation.mutate(settingForm);
    }
  };

  const startEdit = (setting: SiteSetting) => {
    setEditingSetting(setting);
    const template = settingTemplates[setting.key as keyof typeof settingTemplates];
    setSettingForm({
      key: setting.key,
      value: formatValue(setting.value, template?.type || "text"),
      description: setting.description,
      category: template?.category || "general",
      type: template?.type || "text",
      validation: (template as any)?.validation || {},
    });
  };

  const groupedSettings = settings.reduce((acc, setting) => {
    const template = settingTemplates[setting.key as keyof typeof settingTemplates];
    const category = template?.category || "general";
    if (!acc[category]) acc[category] = [];
    acc[category].push(setting);
    return acc;
  }, {} as Record<string, SiteSetting[]>);

  const filteredSettings = searchQuery
    ? settings.filter(setting => 
        setting.key.toLowerCase().includes(searchQuery.toLowerCase()) ||
        setting.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : groupedSettings[activeCategory] || [];

  const renderSettingControl = (setting: SiteSetting, template: any) => {
    const handleQuickUpdate = (newValue: any) => {
      updateSettingMutation.mutate({ key: setting.key, value: newValue });
    };

    switch (template?.type) {
      case "boolean":
        return (
          <Switch
            checked={Boolean(setting.value)}
            onCheckedChange={handleQuickUpdate}
            disabled={updateSettingMutation.isPending}
          />
        );
      case "select":
        return (
          <Select
            value={String(setting.value)}
            onValueChange={handleQuickUpdate}
            disabled={updateSettingMutation.isPending}
          >
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {template.options?.map((option: string) => (
                <SelectItem key={option} value={option}>
                  {option.charAt(0).toUpperCase() + option.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );
      default:
        return (
          <Button
            size="sm"
            variant="outline"
            onClick={() => startEdit(setting)}
          >
            <Edit size={14} className="mr-1" />
            Edit
          </Button>
        );
    }
  };

  const getSettingIcon = (category: string) => {
    const IconComponent = settingCategories[category as keyof typeof settingCategories]?.icon || Settings;
    return <IconComponent size={16} className="text-[hsl(var(--cyan))]" />;
  };

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex-1 max-w-md">
          <Input
            placeholder="Search settings..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-[hsl(var(--dark-navy))] border-gray-700"
          />
        </div>
        <div className="flex gap-2">
          <Button
            onClick={() => setIsCreateDialogOpen(true)}
            className="bg-[hsl(var(--cyan))] text-[hsl(var(--dark))]"
          >
            <Plus size={16} className="mr-2" />
            Add Setting
          </Button>
        </div>
      </div>

      {/* Category Tabs */}
      {!searchQuery && (
        <Tabs value={activeCategory} onValueChange={setActiveCategory}>
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 h-auto p-1 gap-1">
            {Object.entries(settingCategories).map(([key, category]) => (
              <TabsTrigger key={key} value={key} className="flex items-center gap-1.5 py-2">
                <category.icon size={14} />
                <span className="text-xs">{category.title}</span>
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      )}

      {/* Settings Grid */}
      <div className="space-y-4">
        {searchQuery ? (
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Search Results ({filteredSettings.length})
            </h3>
            <div className="grid gap-4">
              {filteredSettings.map((setting: SiteSetting) => {
                const template = settingTemplates[setting.key as keyof typeof settingTemplates];
                return (
                  <Card key={setting.id} className="glass-effect border-gray-700">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            {getSettingIcon(template?.category || "general")}
                            <span className="font-medium font-mono text-sm">{setting.key}</span>
                            <Badge variant="outline" className="text-xs">
                              {template?.category || "general"}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-400 mb-2">{setting.description}</p>
                          <div className="text-xs text-gray-500 bg-gray-900 px-2 py-1 rounded font-mono">
                            {template?.type === "object" || template?.type === "array"
                              ? JSON.stringify(setting.value)
                              : String(setting.value)
                            }
                          </div>
                        </div>
                        <div className="ml-4">
                          {renderSettingControl(setting, template)}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        ) : (
          <div>
            {Object.entries(settingCategories).map(([categoryKey, category]) => {
              if (activeCategory !== categoryKey) return null;

              if (categoryKey === "job_kit") {
                return (
                  <div key={categoryKey} className="space-y-6">
                    <JobApplicationSettingsManager />
                  </div>
                );
              }

              const categorySettings = groupedSettings[categoryKey] || [];
              
              return (
                <div key={categoryKey}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-[hsl(var(--cyan))] bg-opacity-20 rounded-lg flex items-center justify-center">
                      <category.icon size={20} className="text-[hsl(var(--cyan))]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">{category.title}</h3>
                      <p className="text-sm text-gray-400">{category.description}</p>
                    </div>
                  </div>

                  <div className="grid gap-4">
                    {categorySettings.map((setting) => {
                      const template = settingTemplates[setting.key as keyof typeof settingTemplates];
                      return (
                        <motion.div key={setting.id} variants={scaleIn}>
                          <Card className="glass-effect border-gray-700">
                            <CardHeader className="pb-3">
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <CardTitle className="text-base font-mono">
                                    {setting.key}
                                  </CardTitle>
                                  <CardDescription className="text-sm mt-1">
                                    {setting.description}
                                  </CardDescription>
                                </div>
                                <div className="flex items-center gap-2 ml-4">
                                  {(template as any)?.validation?.required && (
                                    <Badge variant="destructive" className="text-xs">Required</Badge>
                                  )}
                                  <Badge variant="outline" className="text-xs">
                                    {template?.type || "text"}
                                  </Badge>
                                </div>
                              </div>
                            </CardHeader>
                            <CardContent className="pt-0">
                              <div className="flex items-center justify-between">
                                <div className="flex-1 mr-4">
                                  <div className="text-sm bg-gray-900 p-3 rounded font-mono">
                                    {template?.type === "object" || template?.type === "array"
                                      ? JSON.stringify(setting.value, null, 2)
                                      : String(setting.value)
                                    }
                                  </div>
                                </div>
                                <div className="flex-shrink-0">
                                  {renderSettingControl(setting, template)}
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      );
                    })}

                    {categorySettings.length === 0 && (
                      <Card className="glass-effect border-gray-700 border-dashed">
                        <CardContent className="text-center py-12">
                          <category.icon size={48} className="text-gray-600 mx-auto mb-4" />
                          <h3 className="text-lg font-semibold mb-2">No {category.title} Settings</h3>
                          <p className="text-sm text-gray-400 mb-4">
                            Create your first {category.title.toLowerCase()} setting
                          </p>
                          <Button
                            onClick={() => {
                              setSettingForm({ ...settingForm, category: categoryKey });
                              setIsCreateDialogOpen(true);
                            }}
                            variant="outline"
                          >
                            <Plus size={16} className="mr-2" />
                            Add Setting
                          </Button>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Create/Edit Setting Dialog */}
      <Dialog 
        open={isCreateDialogOpen || !!editingSetting} 
        onOpenChange={(open) => {
          if (!open) {
            setIsCreateDialogOpen(false);
            setEditingSetting(null);
            resetForm();
          }
        }}
      >
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Settings size={20} className="text-[hsl(var(--cyan))]" />
              {editingSetting ? "Edit Setting" : "Create New Setting"}
            </DialogTitle>
            <DialogDescription>
              Configure a site setting with proper validation and type handling
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="key">Setting Key</Label>
                <Input
                  id="key"
                  value={settingForm.key}
                  onChange={(e) => setSettingForm({ ...settingForm, key: e.target.value })}
                  placeholder="setting_key"
                  className="bg-[hsl(var(--dark-navy))] border-gray-700"
                  disabled={!!editingSetting}
                  required
                />
              </div>
              <div>
                <Label htmlFor="category">Category</Label>
                <Select 
                  value={settingForm.category} 
                  onValueChange={(value) => setSettingForm({ ...settingForm, category: value })}
                  disabled={!!editingSetting}
                >
                  <SelectTrigger className="bg-[hsl(var(--dark-navy))] border-gray-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(settingCategories).map(([key, category]) => (
                      <SelectItem key={key} value={key}>{category.title}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                value={settingForm.description}
                onChange={(e) => setSettingForm({ ...settingForm, description: e.target.value })}
                placeholder="Setting description"
                className="bg-[hsl(var(--dark-navy))] border-gray-700"
                required
              />
            </div>

            <div>
              <Label htmlFor="type">Value Type</Label>
              <Select 
                value={settingForm.type} 
                onValueChange={(value) => setSettingForm({ ...settingForm, type: value })}
                disabled={!!editingSetting}
              >
                <SelectTrigger className="bg-[hsl(var(--dark-navy))] border-gray-700">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="text">Text</SelectItem>
                  <SelectItem value="textarea">Textarea</SelectItem>
                  <SelectItem value="number">Number</SelectItem>
                  <SelectItem value="boolean">Boolean</SelectItem>
                  <SelectItem value="email">Email</SelectItem>
                  <SelectItem value="tel">Phone</SelectItem>
                  <SelectItem value="url">URL</SelectItem>
                  <SelectItem value="array">Array (JSON)</SelectItem>
                  <SelectItem value="object">Object (JSON)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="value">Value</Label>
              {settingForm.type === "textarea" ? (
                <Textarea
                  id="value"
                  value={settingForm.value}
                  onChange={(e) => setSettingForm({ ...settingForm, value: e.target.value })}
                  rows={6}
                  className="bg-[hsl(var(--dark-navy))] border-gray-700"
                  placeholder={
                    (settingForm.type as string) === "array" ? '["item1", "item2"]' :
                    (settingForm.type as string) === "object" ? '{"key": "value"}' :
                    "Setting value"
                  }
                  required
                />
              ) : (
                <Input
                  id="value"
                  type={settingForm.type === "boolean" ? "text" : settingForm.type}
                  value={settingForm.value}
                  onChange={(e) => setSettingForm({ ...settingForm, value: e.target.value })}
                  placeholder={
                    settingForm.type === "boolean" ? "true or false" :
                    settingForm.type === "number" ? "123" :
                    "Setting value"
                  }
                  className="bg-[hsl(var(--dark-navy))] border-gray-700"
                  required
                />
              )}
            </div>
            
            <div className="flex gap-2 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsCreateDialogOpen(false);
                  setEditingSetting(null);
                  resetForm();
                }}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={createSettingMutation.isPending || updateSettingMutation.isPending}
                className="flex-1 bg-[hsl(var(--cyan))] text-[hsl(var(--dark))]"
              >
                <Save size={16} className="mr-2" />
                {editingSetting ? "Update Setting" : "Create Setting"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}