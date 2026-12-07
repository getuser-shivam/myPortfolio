import { Link } from "react-router-dom";
import { AlertCircle, Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-zinc-950 text-white p-4">
      <div className="w-full max-w-md p-8 rounded-3xl bg-zinc-900/80 border border-zinc-800 text-center shadow-2xl backdrop-blur-xl">
        <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mx-auto mb-6 text-cyan-400">
          <AlertCircle className="w-8 h-8" />
        </div>
        
        <h1 className="text-3xl font-bold font-outfit text-zinc-100 mb-2">404 - Page Not Found</h1>
        <p className="text-sm text-zinc-400 mb-8 leading-relaxed">
          The page you are looking for does not exist or has been moved.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-semibold rounded-full px-6 py-2.5">
            <Link to="/" className="flex items-center justify-center gap-2">
              <Home className="w-4 h-4" />
              <span>Return Home</span>
            </Link>
          </Button>
          <Button asChild variant="outline" className="border-zinc-800 hover:border-zinc-700 text-zinc-300 rounded-full px-6 py-2.5">
            <Link to="/developer" className="flex items-center justify-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              <span>Dev Dashboard</span>
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
