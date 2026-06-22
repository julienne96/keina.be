import { Link } from "@tanstack/react-router";
import logo from "@/assets/keina-logo.png";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`flex items-center gap-2 group ${className}`}>
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-primary rounded-lg blur-md opacity-60 group-hover:opacity-100 transition-opacity" />
        <div className="relative h-9 w-9 rounded-lg bg-gradient-primary grid place-items-center font-display font-bold text-white text-lg">
          K
        </div>
      </div>
      <span className="font-display font-bold text-lg tracking-tight">
        Keina <span className="text-gradient-primary">Group</span>
      </span>
    </Link>
  );
}
