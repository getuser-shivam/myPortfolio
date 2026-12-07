import { useState } from "react";
import { motion } from "framer-motion";
import { Key, Eye, EyeOff, Save, Plus, Trash, Shield, AlertTriangle, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fadeInUp, scaleIn } from "@/lib/animations";

interface Secret {
  id: number;
  key: string;
  value: string;
  description: string;
  category: string;
  isRequired: boolean;
  isConfigured: boolean;
  lastUpdated: string;
}

const secretCategories = {
  email: {
    title: "Email & SMTP",
    description: "Email service configuration",
    icon: "📧",
    secrets: [
      {
        key: "GMAIL_USER",
        description: "Gmail email address for SMTP sending",
        placeholder: "your-email@gmail.com",
        type: "email",
        required: true,
      },
      {
        key: "GMAIL_APP_PASSWORD", 
        description: "Gmail app-specific password (not your regular password)",
        placeholder: "16-character app password",
        type: "password",
        required: true,
      },
    ],
  },
  oauth: {
    title: "OAuth & Social Login",
    description: "Social authentication providers",
    icon: "🔐",
    secrets: [
      {
        key: "GOOGLE_CLIENT_ID",
        description: "Google OAuth 2.0 client ID",
        placeholder: "your-google-client-id.googleusercontent.com",
        type: "text",
        required: false,
      },
      {
        key: "GOOGLE_CLIENT_SECRET",
        description: "Google OAuth 2.0 client secret",
        placeholder: "GOCSPX-...",
        type: "password",
        required: false,
      },
      {
        key: "FACEBOOK_APP_ID",
        description: "Facebook App ID for social login",
        placeholder: "123456789012345",
        type: "text",
        required: false,
      },
      {
        key: "FACEBOOK_APP_SECRET",
        description: "Facebook App Secret",
        placeholder: "facebook-app-secret",
        type: "password",
        required: false,
      },
    ],
  },
  integrations: {
    title: "Third-party Integrations",
    description: "External service APIs",
    icon: "🔌",
    secrets: [
      {
        key: "GITHUB_TOKEN",
        description: "GitHub personal access token for commit tracking",
        placeholder: "ghp_...",
        type: "password",
        required: false,
      },
      {
        key: "OPENAI_API_KEY",
        description: "OpenAI API key for AI content generation (optional - using free alternative)",
        placeholder: "sk-...",
        type: "password",
        required: false,
      },
    ],
  },
  security: {
    title: "Security & Authentication",
    description: "Security-related configurations",
    icon: "🛡️",
    secrets: [
      {
        key: "JWT_SECRET",
        description: "JWT signing secret for token generation",
        placeholder: "your-super-secret-jwt-key",
        type: "password",
        required: true,
      },
      {
        key: "ENCRYPTION_KEY",
        description: "Data encryption key for sensitive information",
        placeholder: "32-character encryption key",
        type: "password",
        required: true,
      },
    ],
  },
};

export default function SecretsManager() {
  const [activeCategory, setActiveCategory] = useState("email");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [showValues, setShowValues] = useState<Record<string, boolean>>({});
  const [secretForm, setSecretForm] = useState({
    key: "",
    value: "",
    description: "",
    category: "email",
    isRequired: false,
  });
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch current secrets
  const { data: secrets = [], isLoading } = useQuery<any[]>({
    queryKey: ["/api/dev/secrets"],
    retry: false,
  });

  const updateSecretMutation = useMutation({
    mutationFn: async ({ key, value }: { key: string; value: string }) => {
      const response = await fetch("/api/dev/secrets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, value }),
      });
      if (!response.ok) throw new Error("Failed to update secret");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/dev/secrets"] });
      toast({ title: "Secret Updated", description: "Environment variable has been saved securely" });
    },
    onError: () => {
      toast({ 
        title: "Update Failed", 
        description: "Failed to save the secret. Please try again.", 
        variant: "destructive" 
      });
    },
  });

  const deleteSecretMutation = useMutation({
    mutationFn: async (key: string) => {
      const response = await fetch(`/api/dev/secrets/${key}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Failed to delete secret");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/dev/secrets"] });
      toast({ title: "Secret Deleted", description: "Environment variable has been removed" });
    },
  });

  const toggleShowValue = (key: string) => {
    setShowValues(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSecretUpdate = (key: string, value: string) => {
    updateSecretMutation.mutate({ key, value });
  };

  const getSecretValue = (key: string) => {
    const secret = secrets.find((s: any) => s.key === key);
    return secret?.value || "";
  };

  const isSecretConfigured = (key: string) => {
    const secret = secrets.find((s: any) => s.key === key);
    return secret && secret.value && secret.value.length > 0;
  };

  const generateSecretKey = (length: number = 32) => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  const testConnection = async (category: string) => {
    try {
      const response = await fetch(`/api/dev/test-connection/${category}`, {
        method: "POST",
      });
      const result = await response.json();
      
      if (result.success) {
        toast({ 
          title: "Connection Test Successful", 
          description: result.message,
        });
      } else {
        toast({ 
          title: "Connection Test Failed", 
          description: result.message,
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({ 
        title: "Test Failed", 
        description: "Unable to test connection. Please check your configuration.",
        variant: "destructive",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-32 bg-gray-800 rounded-lg animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Shield className="text-[hsl(var(--cyan))]" size={24} />
            Secrets Management
          </h2>
          <p className="text-gray-400 mt-1">
            Securely configure API keys and environment variables
          </p>
        </div>
        <Button
          onClick={() => setIsAddDialogOpen(true)}
          className="bg-[hsl(var(--cyan))] text-[hsl(var(--dark))]"
        >
          <Plus size={16} className="mr-2" />
          Add Secret
        </Button>
      </div>

      {/* Category Selection */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Object.entries(secretCategories).map(([key, category]) => (
          <Card 
            key={key}
            className={`cursor-pointer transition-colors ${
              activeCategory === key 
                ? 'border-[hsl(var(--cyan))] bg-[hsl(var(--cyan))]/10' 
                : 'glass-effect border-gray-700 hover:border-gray-600'
            }`}
            onClick={() => setActiveCategory(key)}
          >
            <CardContent className="p-4 text-center">
              <div className="text-2xl mb-2">{category.icon}</div>
              <h3 className="font-semibold text-sm">{category.title}</h3>
              <p className="text-xs text-gray-400 mt-1">{category.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Secrets Configuration */}
      <Card className="glass-effect border-gray-700">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">{secretCategories[activeCategory as keyof typeof secretCategories].icon}</span>
                {secretCategories[activeCategory as keyof typeof secretCategories].title}
              </CardTitle>
              <CardDescription>
                {secretCategories[activeCategory as keyof typeof secretCategories].description}
              </CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => testConnection(activeCategory)}
              disabled={updateSecretMutation.isPending}
            >
              Test Connection
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {secretCategories[activeCategory as keyof typeof secretCategories].secrets.map((secretConfig) => (
            <motion.div key={secretConfig.key} variants={scaleIn}>
              <Card className="bg-gray-900 border-gray-700">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Label className="font-mono text-sm font-medium">
                          {secretConfig.key}
                        </Label>
                        {secretConfig.required && (
                          <Badge variant="destructive" className="text-xs">Required</Badge>
                        )}
                        {isSecretConfigured(secretConfig.key) && (
                          <Badge className="bg-green-600 text-xs">
                            <CheckCircle size={10} className="mr-1" />
                            Configured
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-gray-400">{secretConfig.description}</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <div className="flex-1 relative">
                      <Input
                        type={showValues[secretConfig.key] ? "text" : "password"}
                        value={getSecretValue(secretConfig.key)}
                        onChange={(e) => {
                          const key = secretConfig.key;
                          const value = e.target.value;
                          // Update immediately for better UX, but debounce the API call
                          const timer = setTimeout(() => {
                            if (value !== getSecretValue(key)) {
                              handleSecretUpdate(key, value);
                            }
                          }, 1000);
                          return () => clearTimeout(timer);
                        }}
                        placeholder={secretConfig.placeholder}
                        className="bg-[hsl(var(--dark-navy))] border-gray-600 pr-10"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-1 top-1 h-8 w-8 p-0"
                        onClick={() => toggleShowValue(secretConfig.key)}
                      >
                        {showValues[secretConfig.key] ? (
                          <EyeOff size={14} />
                        ) : (
                          <Eye size={14} />
                        )}
                      </Button>
                    </div>
                    
                    {secretConfig.type === "password" && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          const generated = generateSecretKey();
                          handleSecretUpdate(secretConfig.key, generated);
                        }}
                        className="px-3"
                      >
                        <Key size={14} />
                      </Button>
                    )}
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleSecretUpdate(secretConfig.key, getSecretValue(secretConfig.key))}
                      disabled={updateSecretMutation.isPending}
                      className="px-3"
                    >
                      <Save size={14} />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
          
          {/* Configuration Status */}
          <Card className="bg-blue-950 border-blue-800">
            <CardContent className="p-4">
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                <AlertTriangle size={16} className="text-blue-400" />
                Configuration Status
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                {secretCategories[activeCategory as keyof typeof secretCategories].secrets.map((secretConfig) => (
                  <div key={secretConfig.key} className="flex items-center justify-between">
                    <span className="font-mono">{secretConfig.key}</span>
                    <div className="flex items-center gap-2">
                      {isSecretConfigured(secretConfig.key) ? (
                        <>
                          <CheckCircle size={14} className="text-green-400" />
                          <span className="text-green-400">Configured</span>
                        </>
                      ) : (
                        <>
                          <AlertTriangle size={14} className="text-yellow-400" />
                          <span className="text-yellow-400">
                            {secretConfig.required ? "Required" : "Optional"}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>

      {/* Add Custom Secret Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Custom Secret</DialogTitle>
            <DialogDescription>
              Add a custom environment variable for your application
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={(e) => {
            e.preventDefault();
            handleSecretUpdate(secretForm.key, secretForm.value);
            setIsAddDialogOpen(false);
            setSecretForm({ key: "", value: "", description: "", category: "email", isRequired: false });
          }} className="space-y-4">
            <div>
              <Label htmlFor="key">Secret Key</Label>
              <Input
                id="key"
                value={secretForm.key}
                onChange={(e) => setSecretForm({ ...secretForm, key: e.target.value.toUpperCase() })}
                placeholder="MY_CUSTOM_SECRET"
                className="bg-[hsl(var(--dark-navy))] border-gray-700"
                required
              />
            </div>
            
            <div>
              <Label htmlFor="value">Secret Value</Label>
              <Textarea
                id="value"
                value={secretForm.value}
                onChange={(e) => setSecretForm({ ...secretForm, value: e.target.value })}
                placeholder="Secret value..."
                className="bg-[hsl(var(--dark-navy))] border-gray-700"
                rows={3}
                required
              />
            </div>
            
            <div>
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                value={secretForm.description}
                onChange={(e) => setSecretForm({ ...secretForm, description: e.target.value })}
                placeholder="What this secret is used for"
                className="bg-[hsl(var(--dark-navy))] border-gray-700"
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <Switch
                id="required"
                checked={secretForm.isRequired}
                onCheckedChange={(checked) => setSecretForm({ ...secretForm, isRequired: checked })}
              />
              <Label htmlFor="required">Required for application</Label>
            </div>
            
            <div className="flex gap-2 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsAddDialogOpen(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex-1 bg-[hsl(var(--cyan))] text-[hsl(var(--dark))]"
              >
                Add Secret
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}