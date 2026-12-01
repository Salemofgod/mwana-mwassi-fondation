import { Link } from "react-router";
import { Heart } from "lucide-react";
import { Button } from "./ui/button";

interface CTASectionProps {
  title?: string;
  subtitle?: string;
}

export function CTASection({
  title = "Rejoignez notre mission",
  subtitle = "Votre soutien peut transformer la vie d'un enfant. Ensemble, offrons un avenir meilleur aux orphelins du Congo.",
}: CTASectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#1a2f5e] via-[#2B5EA7] to-[#1a4080] py-20 px-4 text-center">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(214,51,132,0.15)_0%,transparent_70%)]" />
      <div className="relative z-10 max-w-2xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-4">{title}</h2>
        <p className="text-white/75 text-lg mb-10 leading-relaxed">{subtitle}</p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link to="/faire-un-don">
            <Button className="bg-gradient-to-r from-[#D63384] to-[#E85D9A] hover:from-[#C12874] hover:to-[#D63384] text-white px-8 py-6 text-base rounded-full shadow-lg">
              <Heart className="w-5 h-5 fill-white mr-2" />
              Faire un don
            </Button>
          </Link>
          <Link to="/contact">
            <Button variant="outline" className="border-white/40 text-white hover:bg-white/15 hover:text-white bg-white/10 px-8 py-6 text-base rounded-full">
              Devenir bénévole
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}