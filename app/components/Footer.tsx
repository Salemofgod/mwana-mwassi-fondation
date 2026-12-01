import { Link } from "react-router";
import { Heart, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[#4A6FA5] to-[#5B7FB5] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <img src="/assets/logo.png" alt="Fondation Mwana Mwassi" className="h-16 mb-4" />
            <p className="text-white/90 text-sm leading-relaxed">
              Offrir une famille, un foyer et un avenir aux orphelins du Congo.
              Les accompagner spirituellement afin qu'ils puissent grandir dans la foi et les valeurs chrétiennes.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Liens rapides</h3>
            <ul className="space-y-2 text-sm">
              {[
                { to: "/fondation", label: "À propos" },
                { to: "/actions", label: "Nos actions" },
                { to: "/hommage", label: "Hommage" }, // Étoile enlevée ici
                { to: "/faire-un-don", label: "Faire un don" },
                { to: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-white/90 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span className="text-white/90">Brazzaville, Congo</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <a href="mailto:contact@fmm.org" className="text-white/90 hover:text-white transition-colors">
                  contact@fmm.org
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span className="text-white/90">+242 068 182 098</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/20 mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/80">© 2026 Fondation Mwana Mwassi. Tous droits réservés.</p>
          <p className="text-sm text-white/80 flex items-center gap-1">
            Fait avec <Heart className="w-4 h-4 text-[#D63384] fill-[#D63384]" /> pour les enfants du Congo
          </p>
        </div>
      </div>
    </footer>
  );
}