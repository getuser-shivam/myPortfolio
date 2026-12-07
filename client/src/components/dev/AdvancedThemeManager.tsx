import { useState } from "react";
import { motion } from "framer-motion";
import { Palette, Check, Edit, Trash, Plus, Download, Upload, Eye, Copy, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { fadeInUp, scaleIn } from "@/lib/animations";

interface Theme {
  id: number;
  name: string;
  displayName: string;
  colors: any;
  fonts?: any;
  animations?: any;
  isActive: boolean;
  isDefault: boolean;
}

interface AdvancedThemeManagerProps {
  themes: Theme[];
}

const colorPresets = {
  "Resend Dark": {
    background: "#000000",
    foreground: "#fafafa",
    primary: "#ffffff",
    secondary: "#18181b",
    accent: "#27272a",
    dark: "#000000",
    darkBlue: "#09090b",
    darkNavy: "#121214",
    cyan: "#f4f4f5",
  },
  "Futuristic Dark": {
    background: "#0a0a0f",
    foreground: "#fafafa",
    primary: "#16d9e7",
    secondary: "#27272a",
    accent: "#27272a",
    dark: "#080814",
    darkBlue: "#0f0f23",
    darkNavy: "#1a1a2e",
    cyan: "#16d9e7",
  },
  "Minimal Light": {
    background: "#fafafa",
    foreground: "#0a0a0f",
    primary: "#3b82f6",
    secondary: "#f1f5f9",
    accent: "#f1f5f9",
    dark: "#0a0a0f",
    darkBlue: "#3b82f6",
    darkNavy: "#1e40af",
    cyan: "#3b82f6",
  },
  "Neon Cyberpunk": {
    background: "#0d0d1a",
    foreground: "#ff00ff",
    primary: "#ff00ff",
    secondary: "#1a0d1a",
    accent: "#cc00cc",
    dark: "#080808",
    darkBlue: "#1a0d1a",
    darkNavy: "#260d26",
    cyan: "#ff00ff",
  },
  "Ocean Blue": {
    background: "#0a1628",
    foreground: "#e2e8f0",
    primary: "#0ea5e9",
    secondary: "#1e293b",
    accent: "#334155",
    dark: "#020617",
    darkBlue: "#0f172a",
    darkNavy: "#1e293b",
    cyan: "#0ea5e9",
  },
  "Forest Green": {
    background: "#0f1419",
    foreground: "#f0fdf4",
    primary: "#22c55e",
    secondary: "#1c2e1a",
    accent: "#166534",
    dark: "#0a0e0a",
    darkBlue: "#14532d",
    darkNavy: "#15803d",
    cyan: "#22c55e",
  },
  "Sunset Orange": {
    background: "#1c1410",
    foreground: "#fef3c7",
    primary: "#f59e0b",
    secondary: "#292524",
    accent: "#dc2626",
    dark: "#0c0a09",
    darkBlue: "#1c1917",
    darkNavy: "#292524",
    cyan: "#f59e0b",
  },
};

const fontOptions = [
  { name: "Inter", value: "Inter, sans-serif" },
  { name: "JetBrains Mono", value: "JetBrains Mono, monospace" },
  { name: "Poppins", value: "Poppins, sans-serif" },
  { name: "Roboto", value: "Roboto, sans-serif" },
  { name: "Source Code Pro", value: "Source Code Pro, monospace" },
  { name: "Fira Code", value: "Fira Code, monospace" },
];

export default function AdvancedThemeManager({ themes }: AdvancedThemeManagerProps) {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [editingTheme, setEditingTheme] = useState<Theme | null>(null);
  const [previewMode, setPreviewMode] = useState(false);
  const [activeTab, setActiveTab] = useState("colors");
  const [themeForm, setThemeForm] = useState({
    name: "",
    displayName: "",
    colors: colorPresets["Futuristic Dark"],
    fonts: {
      primary: "Inter, sans-serif",
      secondary: "JetBrains Mono, monospace",
      headings: "Inter, sans-serif",
    },
    animations: {
      duration: 0.6,
      easing: "ease-out",
      staggerDelay: 0.1,
      enableParallax: true,
      enableHover: true,
      enableScrollAnimations: true,
    },
    spacing: {
      containerMaxWidth: "7xl",
      sectionPadding: "py-20",
      elementSpacing: "space-y-6",
    },
    borderRadius: {
      small: "0.375rem",
      medium: "0.5rem",
      large: "0.75rem",
      full: "9999px",
    },
  });
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const createThemeMutation = useMutation({
    mutationFn: async (themeData: any) => {
      const response = await fetch("/api/themes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: themeData.name,
          displayName: themeData.displayName,
          colors: themeData.colors,
          fonts: themeData.fonts,
          animations: themeData.animations,
        }),
      });
      if (!response.ok) throw new Error("Failed to create theme");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/themes"] });
      toast({ title: "Theme Created", description: "New theme has been created successfully" });
      setIsCreateDialogOpen(false);
      resetForm();
    },
  });

  const updateThemeMutation = useMutation({
    mutationFn: async ({ id, ...themeData }: any) => {
      const response = await fetch(`/api/themes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(themeData),
      });
      if (!response.ok) throw new Error("Failed to update theme");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/themes"] });
      queryClient.invalidateQueries({ queryKey: ["/api/themes/active"] });
      toast({ title: "Theme Updated", description: "Theme has been updated successfully" });
      setEditingTheme(null);
      resetForm();
    },
  });

  const activateThemeMutation = useMutation({
    mutationFn: async (id: number) => {
      const response = await fetch(`/api/themes/${id}/activate`, {
        method: "POST",
      });
      if (!response.ok) throw new Error("Failed to activate theme");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/themes"] });
      queryClient.invalidateQueries({ queryKey: ["/api/themes/active"] });
      toast({ title: "Theme Activated", description: "Theme has been applied to the site" });
    },
  });

  const resetForm = () => {
    setThemeForm({
      name: "",
      displayName: "",
      colors: colorPresets["Futuristic Dark"],
      fonts: {
        primary: "Inter, sans-serif",
        secondary: "JetBrains Mono, monospace",
        headings: "Inter, sans-serif",
      },
      animations: {
        duration: 0.6,
        easing: "ease-out",
        staggerDelay: 0.1,
        enableParallax: true,
        enableHover: true,
        enableScrollAnimations: true,
      },
      spacing: {
        containerMaxWidth: "7xl",
        sectionPadding: "py-20",
        elementSpacing: "space-y-6",
      },
      borderRadius: {
        small: "0.375rem",
        medium: "0.5rem",
        large: "0.75rem",
        full: "9999px",
      },
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const themeData = {
      name: themeForm.name,
      displayName: themeForm.displayName,
      colors: themeForm.colors,
      fonts: themeForm.fonts,
      animations: themeForm.animations,
    };

    if (editingTheme) {
      updateThemeMutation.mutate({ id: editingTheme.id, ...themeData });
    } else {
      createThemeMutation.mutate(themeData);
    }
  };

  const startEdit = (theme: Theme) => {
    setEditingTheme(theme);
    setThemeForm({
      name: theme.name,
      displayName: theme.displayName,
      colors: theme.colors || colorPresets["Futuristic Dark"],
      fonts: theme.fonts || {
        primary: "Inter, sans-serif",
        secondary: "JetBrains Mono, monospace",
        headings: "Inter, sans-serif",
      },
      animations: theme.animations || {
        duration: 0.6,
        easing: "ease-out",
        staggerDelay: 0.1,
        enableParallax: true,
        enableHover: true,
        enableScrollAnimations: true,
      },
      spacing: {
        containerMaxWidth: "7xl",
        sectionPadding: "py-20",
        elementSpacing: "space-y-6",
      },
      borderRadius: {
        small: "0.375rem",
        medium: "0.5rem",
        large: "0.75rem",
        full: "9999px",
      },
    });
  };

  const exportTheme = (theme: Theme) => {
    const exportData = {
      name: theme.name,
      displayName: theme.displayName,
      colors: theme.colors,
      fonts: theme.fonts,
      animations: theme.animations,
      exportedAt: new Date().toISOString(),
    };
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${theme.name}-theme.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const ColorPicker = ({ label, value, onChange }: { label: string; value: string; onChange: (color: string) => void }) => (
    <div className="space-y-2">
      <Label className="text-sm font-medium">{label}</Label>
      <div className="flex gap-2">
        <div 
          className="w-10 h-10 rounded border-2 border-gray-600 cursor-pointer"
          style={{ backgroundColor: value }}
          onClick={() => {
            const input = document.createElement("input");
            input.type = "color";
            input.value = value;
            input.onchange = (e) => onChange((e.target as HTMLInputElement).value);
            input.click();
          }}
        />
        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 bg-[hsl(var(--dark-navy))] border-gray-700 text-xs font-mono"
        />
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Theme Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {themes.map((theme) => (
          <motion.div key={theme.id} variants={scaleIn} whileHover={{ scale: 1.02 }}>
            <Card className="glass-effect border-gray-700 relative overflow-hidden">
              {theme.isActive && (
                <Badge className="absolute top-2 right-2 bg-green-600 z-10">
                  <Check size={12} className="mr-1" />
                  Active
                </Badge>
              )}
              
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="text-[hsl(var(--cyan))]" size={20} />
                  {theme.displayName}
                </CardTitle>
                <CardDescription>{theme.name}</CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Color Preview Grid */}
                <div>
                  <p className="text-xs text-gray-400 mb-2">Color Palette</p>
                  <div className="grid grid-cols-4 gap-1">
                    {Object.entries(theme.colors).slice(0, 8).map(([key, value]) => (
                      <div
                        key={key}
                        className="aspect-square rounded border border-gray-600 relative group"
                        style={{ backgroundColor: value as string }}
                        title={`${key}: ${value}`}
                      >
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all rounded flex items-center justify-center">
                          <span className="text-white text-xs opacity-0 group-hover:opacity-100 font-mono">
                            {key.slice(0, 3)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Theme Preview */}
                <div className="bg-gray-900 p-3 rounded-lg">
                  <div 
                    className="h-16 rounded flex items-center justify-center text-xs font-medium"
                    style={{ 
                      backgroundColor: theme.colors.background,
                      color: theme.colors.foreground,
                      border: `1px solid ${theme.colors.primary}`,
                    }}
                  >
                    <div 
                      className="px-3 py-1 rounded"
                      style={{ backgroundColor: theme.colors.primary, color: theme.colors.background }}
                    >
                      Preview
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => startEdit(theme)}
                    className="flex-1"
                  >
                    <Edit size={14} className="mr-1" />
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => exportTheme(theme)}
                    className="px-3"
                  >
                    <Download size={14} />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      navigator.clipboard.writeText(JSON.stringify(theme.colors, null, 2));
                      toast({ title: "Copied", description: "Theme colors copied to clipboard" });
                    }}
                    className="px-3"
                  >
                    <Copy size={14} />
                  </Button>
                  {!theme.isActive && (
                    <Button
                      size="sm"
                      onClick={() => activateThemeMutation.mutate(theme.id)}
                      disabled={activateThemeMutation.isPending}
                      className="bg-[hsl(var(--cyan))] text-[hsl(var(--dark))] px-3"
                    >
                      <Check size={14} />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}

        {/* Add New Theme Card */}
        <motion.div variants={scaleIn}>
          <Card 
            className="glass-effect border-gray-700 border-dashed h-full flex items-center justify-center cursor-pointer hover:border-[hsl(var(--cyan))] transition-colors"
            onClick={() => setIsCreateDialogOpen(true)}
          >
            <CardContent className="text-center py-12">
              <Plus size={48} className="text-[hsl(var(--cyan))] mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Create New Theme</h3>
              <p className="text-sm text-gray-400">Design a custom theme</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Advanced Theme Editor Dialog */}
      <Dialog 
        open={isCreateDialogOpen || !!editingTheme} 
        onOpenChange={(open) => {
          if (!open) {
            setIsCreateDialogOpen(false);
            setEditingTheme(null);
            resetForm();
          }
        }}
      >
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Wand2 size={20} className="text-[hsl(var(--cyan))]" />
              {editingTheme ? "Edit Theme" : "Create New Theme"}
            </DialogTitle>
            <DialogDescription>
              Customize colors, typography, animations, and advanced styling options
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="themeName">Theme Name</Label>
                <Input
                  id="themeName"
                  value={themeForm.name}
                  onChange={(e) => setThemeForm({ ...themeForm, name: e.target.value })}
                  placeholder="theme-name"
                  className="bg-[hsl(var(--dark-navy))] border-gray-700"
                  required
                />
              </div>
              <div>
                <Label htmlFor="displayName">Display Name</Label>
                <Input
                  id="displayName"
                  value={themeForm.displayName}
                  onChange={(e) => setThemeForm({ ...themeForm, displayName: e.target.value })}
                  placeholder="Theme Display Name"
                  className="bg-[hsl(var(--dark-navy))] border-gray-700"
                  required
                />
              </div>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="colors">Colors</TabsTrigger>
                <TabsTrigger value="typography">Typography</TabsTrigger>
                <TabsTrigger value="animations">Animations</TabsTrigger>
                <TabsTrigger value="spacing">Layout</TabsTrigger>
                <TabsTrigger value="preview">Preview</TabsTrigger>
              </TabsList>

              <TabsContent value="colors" className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Color Palette</h3>
                  <Select onValueChange={(preset) => {
                    if (colorPresets[preset as keyof typeof colorPresets]) {
                      setThemeForm({ ...themeForm, colors: colorPresets[preset as keyof typeof colorPresets] });
                    }
                  }}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Load preset" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.keys(colorPresets).map(preset => (
                        <SelectItem key={preset} value={preset}>{preset}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {Object.entries(themeForm.colors).map(([key, value]) => (
                    <ColorPicker
                      key={key}
                      label={key.charAt(0).toUpperCase() + key.slice(1)}
                      value={value as string}
                      onChange={(color) => 
                        setThemeForm({ 
                          ...themeForm, 
                          colors: { ...themeForm.colors, [key]: color } 
                        })
                      }
                    />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="typography" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label>Primary Font</Label>
                    <Select 
                      value={themeForm.fonts.primary} 
                      onValueChange={(value) => 
                        setThemeForm({ 
                          ...themeForm, 
                          fonts: { ...themeForm.fonts, primary: value } 
                        })
                      }
                    >
                      <SelectTrigger className="bg-[hsl(var(--dark-navy))] border-gray-700">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {fontOptions.map(font => (
                          <SelectItem key={font.value} value={font.value}>{font.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Secondary Font</Label>
                    <Select 
                      value={themeForm.fonts.secondary} 
                      onValueChange={(value) => 
                        setThemeForm({ 
                          ...themeForm, 
                          fonts: { ...themeForm.fonts, secondary: value } 
                        })
                      }
                    >
                      <SelectTrigger className="bg-[hsl(var(--dark-navy))] border-gray-700">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {fontOptions.map(font => (
                          <SelectItem key={font.value} value={font.value}>{font.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Headings Font</Label>
                    <Select 
                      value={themeForm.fonts.headings} 
                      onValueChange={(value) => 
                        setThemeForm({ 
                          ...themeForm, 
                          fonts: { ...themeForm.fonts, headings: value } 
                        })
                      }
                    >
                      <SelectTrigger className="bg-[hsl(var(--dark-navy))] border-gray-700">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {fontOptions.map(font => (
                          <SelectItem key={font.value} value={font.value}>{font.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="bg-gray-900 p-6 rounded-lg">
                  <h4 className="font-semibold mb-4">Typography Preview</h4>
                  <div className="space-y-4">
                    <div style={{ fontFamily: themeForm.fonts.headings }}>
                      <h1 className="text-3xl font-bold">Heading 1</h1>
                      <h2 className="text-2xl font-semibold">Heading 2</h2>
                      <h3 className="text-xl font-medium">Heading 3</h3>
                    </div>
                    <div style={{ fontFamily: themeForm.fonts.primary }}>
                      <p>Primary font: Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                    </div>
                    <div style={{ fontFamily: themeForm.fonts.secondary }}>
                      <code>Secondary font: const example = "Hello World";</code>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="animations" className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label>Animation Duration: {themeForm.animations.duration}s</Label>
                      <Slider
                        value={[themeForm.animations.duration]}
                        onValueChange={([value]) => 
                          setThemeForm({ 
                            ...themeForm, 
                            animations: { ...themeForm.animations, duration: value } 
                          })
                        }
                        min={0.1}
                        max={2}
                        step={0.1}
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label>Stagger Delay: {themeForm.animations.staggerDelay}s</Label>
                      <Slider
                        value={[themeForm.animations.staggerDelay]}
                        onValueChange={([value]) => 
                          setThemeForm({ 
                            ...themeForm, 
                            animations: { ...themeForm.animations, staggerDelay: value } 
                          })
                        }
                        min={0}
                        max={0.5}
                        step={0.05}
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label>Easing Function</Label>
                      <Select 
                        value={themeForm.animations.easing} 
                        onValueChange={(value) => 
                          setThemeForm({ 
                            ...themeForm, 
                            animations: { ...themeForm.animations, easing: value } 
                          })
                        }
                      >
                        <SelectTrigger className="bg-[hsl(var(--dark-navy))] border-gray-700">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="ease-out">Ease Out</SelectItem>
                          <SelectItem value="ease-in">Ease In</SelectItem>
                          <SelectItem value="ease-in-out">Ease In Out</SelectItem>
                          <SelectItem value="linear">Linear</SelectItem>
                          <SelectItem value="cubic-bezier(0.4, 0, 0.2, 1)">Custom Cubic</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={themeForm.animations.enableParallax}
                        onCheckedChange={(checked) => 
                          setThemeForm({ 
                            ...themeForm, 
                            animations: { ...themeForm.animations, enableParallax: checked } 
                          })
                        }
                      />
                      <Label>Enable Parallax Effects</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={themeForm.animations.enableHover}
                        onCheckedChange={(checked) => 
                          setThemeForm({ 
                            ...themeForm, 
                            animations: { ...themeForm.animations, enableHover: checked } 
                          })
                        }
                      />
                      <Label>Enable Hover Animations</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={themeForm.animations.enableScrollAnimations}
                        onCheckedChange={(checked) => 
                          setThemeForm({ 
                            ...themeForm, 
                            animations: { ...themeForm.animations, enableScrollAnimations: checked } 
                          })
                        }
                      />
                      <Label>Enable Scroll Animations</Label>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="spacing" className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label>Container Max Width</Label>
                      <Select 
                        value={themeForm.spacing.containerMaxWidth} 
                        onValueChange={(value) => 
                          setThemeForm({ 
                            ...themeForm, 
                            spacing: { ...themeForm.spacing, containerMaxWidth: value } 
                          })
                        }
                      >
                        <SelectTrigger className="bg-[hsl(var(--dark-navy))] border-gray-700">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="5xl">5XL (64rem)</SelectItem>
                          <SelectItem value="6xl">6XL (72rem)</SelectItem>
                          <SelectItem value="7xl">7XL (80rem)</SelectItem>
                          <SelectItem value="full">Full Width</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Section Padding</Label>
                      <Select 
                        value={themeForm.spacing.sectionPadding} 
                        onValueChange={(value) => 
                          setThemeForm({ 
                            ...themeForm, 
                            spacing: { ...themeForm.spacing, sectionPadding: value } 
                          })
                        }
                      >
                        <SelectTrigger className="bg-[hsl(var(--dark-navy))] border-gray-700">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="py-12">Small (3rem)</SelectItem>
                          <SelectItem value="py-16">Medium (4rem)</SelectItem>
                          <SelectItem value="py-20">Large (5rem)</SelectItem>
                          <SelectItem value="py-24">Extra Large (6rem)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <Label>Border Radius (Small): {themeForm.borderRadius.small}</Label>
                      <Slider
                        value={[parseFloat(themeForm.borderRadius.small)]}
                        onValueChange={([value]) => 
                          setThemeForm({ 
                            ...themeForm, 
                            borderRadius: { ...themeForm.borderRadius, small: `${value}rem` } 
                          })
                        }
                        min={0}
                        max={1}
                        step={0.125}
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label>Border Radius (Medium): {themeForm.borderRadius.medium}</Label>
                      <Slider
                        value={[parseFloat(themeForm.borderRadius.medium)]}
                        onValueChange={([value]) => 
                          setThemeForm({ 
                            ...themeForm, 
                            borderRadius: { ...themeForm.borderRadius, medium: `${value}rem` } 
                          })
                        }
                        min={0}
                        max={1}
                        step={0.125}
                        className="mt-2"
                      />
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="preview" className="space-y-6">
                <div className="bg-gray-900 p-6 rounded-lg">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="font-semibold">Live Preview</h4>
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => setPreviewMode(!previewMode)}
                      className="bg-[hsl(var(--cyan))] text-[hsl(var(--dark))]"
                    >
                      <Eye size={14} className="mr-1" />
                      {previewMode ? "Exit Preview" : "Full Preview"}
                    </Button>
                  </div>
                  
                  <div 
                    className="p-6 rounded-lg border-2"
                    style={{ 
                      backgroundColor: themeForm.colors.background,
                      color: themeForm.colors.foreground,
                      borderColor: themeForm.colors.primary,
                      fontFamily: themeForm.fonts.primary,
                    }}
                  >
                    <div style={{ fontFamily: themeForm.fonts.headings }}>
                      <h1 className="text-3xl font-bold mb-4" style={{ color: themeForm.colors.primary }}>
                        {themeForm.displayName}
                      </h1>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div 
                        className="p-4 rounded"
                        style={{ 
                          backgroundColor: themeForm.colors.secondary,
                          borderRadius: themeForm.borderRadius.medium,
                        }}
                      >
                        <h3 className="font-semibold mb-2">Card Component</h3>
                        <p className="text-sm opacity-80">This is a preview of how cards will look with the current theme settings.</p>
                      </div>
                      
                      <div 
                        className="p-4 rounded border"
                        style={{ 
                          backgroundColor: themeForm.colors.accent,
                          borderColor: themeForm.colors.primary,
                          borderRadius: themeForm.borderRadius.medium,
                        }}
                      >
                        <h3 className="font-semibold mb-2">Accent Card</h3>
                        <div 
                          className="px-3 py-1 rounded text-center"
                          style={{ 
                            backgroundColor: themeForm.colors.primary,
                            color: themeForm.colors.background,
                            borderRadius: themeForm.borderRadius.small,
                          }}
                        >
                          Button
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-center">
                      <p style={{ fontFamily: themeForm.fonts.secondary }}>
                        Code font preview: console.log("Theme applied successfully!");
                      </p>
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
                  setEditingTheme(null);
                  resetForm();
                }}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={createThemeMutation.isPending || updateThemeMutation.isPending}
                className="flex-1 bg-[hsl(var(--cyan))] text-[hsl(var(--dark))]"
              >
                {editingTheme ? "Update Theme" : "Create Theme"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}