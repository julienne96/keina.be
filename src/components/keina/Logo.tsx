import { Link } from "@tanstack/react-router";
import logo from "@/assets/keina-logo.png";

/**
 * Larger Keina Group logo, no accompanying text.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`flex items-center group ${className}`} aria-label="Keina Group">
      <img
        src={logo}
        alt="Keina Group"
        width={96}
        height={96}
        className="h-14 w-auto sm:h-16 object-contain transition-transform group-hover:scale-105"
      />
    </Link>
  );
}
