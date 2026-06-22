import { Link } from "@tanstack/react-router";
import logo from "@/assets/keina-logo.png";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`flex items-center gap-2 group ${className}`}>
      <img
        src={logo}
        alt="Keina Group"
        width={40}
        height={40}
        className="h-10 w-10 object-contain"
      />
      <span className="font-display font-bold text-lg tracking-tight">
        Keina <span className="text-gradient-primary">Group</span>
      </span>
    </Link>
  );
}
