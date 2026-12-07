import { useState } from "react";
import { motion } from "framer-motion";
import { Palette, Check, Edit, Trash, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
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

interface ThemeManagerProps {
  themes: Theme[];
}

const defaultThemeColors = {
  background: "hsl(240, 10%, 3.9%)",
  foreground: "hsl(0, 0%, 98%)",
  primary: "hsl(188, 85%, 49%)",
  secondary: "hsl(240, 3.7%, 15.9%)",
  accent: "hsl(240, 3.7%, 15.9%)",
  dark: "hsl(240, 33%, 3%)",
  darkBlue: "hsl(240, 39%, 9%)",
  darkNavy: "hsl(240, 29%, 15%)",
  cyan: "hsl(188, 85%, 49%)",
};

export default function ThemeManager({ themes }: ThemeManagerProps) {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [editingTheme, setEditingTheme] = useState<Theme | null>(null);
  const [themeForm, setThemeForm] = useState({
    name: "",
    displayName: "",
    colors: JSON.stringify(defaultThemeColors, null, 2),
    fonts: "{}",
    animations: "{}",
  });
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const createThemeMutation = useMutation({
    mutationFn: async (themeData: any) => {
      const response = await fetch("/api/themes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(themeData),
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
      toast({ title: "Theme Activated", description: "Theme has been applied to the site" });
    },
  });

  const resetForm = () => {
    setThemeForm({
      name: "",
      displayName: "",
      colors: JSON.stringify(defaultThemeColors, null, 2),
      fonts: "{}",
      animations: "{}",
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const themeData = {
        name: themeForm.name,
        displayName: themeForm.displayName,
        colors: JSON.parse(themeForm.colors),
        fonts: JSON.parse(themeForm.fonts),
        animations: JSON.parse(themeForm.animations),
      };

      if (editingTheme) {
        updateThemeMutation.mutate({ id: editingTheme.id, ...themeData });
      } else {
        createThemeMutation.mutate(themeData);
      }
    } catch (error) {
      toast({
        title: "Invalid JSON",
        description: "Please check your JSON syntax in the configuration fields",
        variant: "destructive",
      });
    }
  };

  const startEdit = (theme: Theme) => {
    setEditingTheme(theme);
    setThemeForm({
      name: theme.name,
      displayName: theme.displayName,
      colors: JSON.stringify(theme.colors, null, 2),
      fonts: JSON.stringify(theme.fonts || {}, null, 2),
      animations: JSON.stringify(theme.animations || {}, null, 2),
    });
  };

  return (
    <div className="space-y-6">
      {/* Theme Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {themes.map((theme) => (
          <motion.div key={theme.id} variants={scaleIn} whileHover={{ scale: 1.02 }}>
            <Card className="glass-effect border-gray-700 relative">
              {theme.isActive && (
                <Badge className="absolute top-2 right-2 bg-green-600">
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
              <CardContent>
                {/* Color Preview */}
                <div className="grid grid-cols-4 gap-1 mb-4">
                  {Object.entries(theme.colors).slice(0, 8).map(([key, value]) => (
                    <div
                      key={key}
                      className="w-8 h-8 rounded border border-gray-600"
                      style={{ backgroundColor: value as string }}
                      title={`${key}: ${value}`}
                    />
                  ))}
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
                  {!theme.isActive && (
                    <Button
                      size="sm"
                      onClick={() => activateThemeMutation.mutate(theme.id)}
                      disabled={activateThemeMutation.isPending}
                      className="flex-1 bg-[hsl(var(--cyan))] text-[hsl(var(--dark))]"
                    >
                      Activate
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Create/Edit Theme Dialog */}
      <Dialog 
        open={isCreateDialogOpen || !!editingTheme} 
        onOpenChange={(open) => {
          if (!open) {
            setIsCreateDialogOpen(false);
            setEditingTheme(null);
            resetForm();
          } else {
            setIsCreateDialogOpen(true);
          }
        }}
      >
        <DialogTrigger asChild>
          <Button className="bg-[hsl(var(--cyan))] text-[hsl(var(--dark))]">
            <Plus size={16} className="mr-2" />
            Create New Theme
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingTheme ? "Edit Theme" : "Create New Theme"}
            </DialogTitle>
            <DialogDescription>
              Configure colors, fonts, and animations for your theme
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Theme Name</label>
                <Input
                  value={themeForm.name}
                  onChange={(e) => setThemeForm({ ...themeForm, name: e.target.value })}
                  placeholder="theme-name"
                  className="bg-[hsl(var(--dark-navy))] border-gray-700"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">Display Name</label>
                <Input
                  value={themeForm.displayName}
                  onChange={(e) => setThemeForm({ ...themeForm, displayName: e.target.value })}
                  placeholder="Theme Display Name"
                  className="bg-[hsl(var(--dark-navy))] border-gray-700"
                  required
                />
              </div>
            </div>
            
            <div>
              <label className="text-sm font-medium">Colors (JSON)</label>
              <Textarea
                value={themeForm.colors}
                onChange={(e) => setThemeForm({ ...themeForm, colors: e.target.value })}
                rows={10}
                className="bg-[hsl(var(--dark-navy))] border-gray-700 font-mono text-sm"
                required
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Fonts (JSON)</label>
                <Textarea
                  value={themeForm.fonts}
                  onChange={(e) => setThemeForm({ ...themeForm, fonts: e.target.value })}
                  rows={4}
                  className="bg-[hsl(var(--dark-navy))] border-gray-700 font-mono text-sm"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Animations (JSON)</label>
                <Textarea
                  value={themeForm.animations}
                  onChange={(e) => setThemeForm({ ...themeForm, animations: e.target.value })}
                  rows={4}
                  className="bg-[hsl(var(--dark-navy))] border-gray-700 font-mono text-sm"
                />
              </div>
            </div>
            
            <div className="flex gap-2 pt-4">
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