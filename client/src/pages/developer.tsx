import { useAuth, AuthProvider } from "@/hooks";
import { DevLogin, DevDashboard } from "@/components/dev";

function DeveloperContent() {
  const { developer, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[hsl(var(--dark))] flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[hsl(var(--cyan))]"></div>
      </div>
    );
  }

  return developer ? <DevDashboard /> : <DevLogin />;
}

export default function Developer() {
  return (
    <AuthProvider>
      <DeveloperContent />
    </AuthProvider>
  );
}