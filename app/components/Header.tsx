import { Link, useLocation } from "react-router";
import { Heart } from "lucide-react";
import { Button } from "./ui/button";

export default function Header() {
  const location = useLocation();

  const navLinks = [
    { path: "/", label: "Accueil" },
    { path: "/fondation", label: "La fondation" },
    { path: "/actions", label: "Nos actions" },
    { path: "/hommage", label: "Hommage" }, // Enlevé l'étoile ✨
    { path: "/contact", label: "Contact" },
  ];

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3">
            <img src="/assets/logo.png" alt="Fondation Mwana Mwassi" className="h-14" />
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-[#4A6FA5] ${
                  isActive(link.path) ? "text-[#4A6FA5]" : "text-gray-700"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link to="/faire-un-don">
            <Button className="bg-gradient-to-r from-[#D63384] to-[#E85D9A] hover:from-[#C12874] hover:to-[#D63384] text-white">
              <Heart className="w-4 h-4 mr-2" />
              Faire un don
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}