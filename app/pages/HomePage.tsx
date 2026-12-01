import { Link } from "react-router";
import { Heart, Target, Eye, Users, GraduationCap, Cross, HandHeart, ArrowRight } from "lucide-react";
import { Button } from "../components/ui/button";
import { ProgrammeCard } from "../components/ProgrammeCard";
import { Testimonial } from "../components/Testimonial";
import { CTASection } from "../components/CTASection";
import { HERO_STATS, PROGRAMMES } from "../data";

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <div className="relative min-h-[calc(100vh-80px)] flex items-center overflow-hidden bg-gradient-to-br from-[#1a2f5e] via-[#2B5EA7] to-[#D63384]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('/assets/hero.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a2f5e]/80 via-[#2B5EA7]/60 to-[#D63384]/40" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid md:grid-cols-2 gap-16 items-center w-full">
          {/* Left Column */}
          <div>
            <span className="inline-flex items-center gap-2 bg-gradient-to-r from-[#2B5EA7] to-[#D63384] text-white text-2xl font-extrabold px-8 py-4 rounded-full uppercase tracking-widest mb-8 shadow-lg">
              Fondation Mwana Mwassi · Congo
            </span>
            <h1 className="text-5xl font-bold text-white leading-tight mb-5">
              Offrir une{" "}
              <span className="bg-gradient-to-r from-pink-300 to-rose-200 bg-clip-text text-transparent">
                famille, un foyer
              </span>{" "}
              et un avenir aux orphelins du Congo
            </h1>
            <p className="text-white/80 text-lg leading-relaxed font-light mb-8 max-w-lg">
              La Fondation Mwana Mwassi soutient les enfants orphelins en leur offrant un foyer,
              une éducation et un accompagnement spirituel afin qu'ils puissent grandir dans la dignité et la foi.
            </p>
            <div className="flex gap-4 mb-10 flex-wrap">
              <Link to="/faire-un-don">
                <Button className="bg-gradient-to-r from-[#D63384] to-[#E85D9A] text-white px-7 py-6 rounded-full shadow-lg">
                  <Heart className="w-4 h-4 fill-white mr-2" />
                  Faire un don
                </Button>
              </Link>
              <Link to="/fondation">
                <Button variant="outline" className="border-white/40 text-white bg-white/10 px-7 py-6 rounded-full">
                  Découvrir la fondation
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {HERO_STATS.map((stat) => (
                <div key={stat.label} className="bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-5 text-center">
                  <div className={`text-4xl font-bold mb-1 ${stat.color === "pink" ? "text-pink-300" : "text-blue-200"}`}>
                    {stat.value}{stat.suffix}
                  </div>
                  <div className="text-xs text-white/60 uppercase tracking-wide">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div className="relative hidden md:block">
            <img
              src="/assets/hero.png"
              alt="Enfants"
              className="w-full rounded-3xl object-contain shadow-2xl border-4 border-white/20"
            />
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-14">
          <span className="inline-block bg-[#D63384]/10 text-[#D63384] text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">
            Notre mission
          </span>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Qui sommes-nous ?</h2>
          <p className="text-gray-500 max-w-xl mx-auto leading-relaxed">
            La Fondation Mwana Mwassi est une organisation humanitaire engagée dans l'aide
            et la protection des enfants orphelins au Congo.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[#4A6FA5]/5 rounded-2xl p-9 border border-[#4A6FA5]/10">
            <div className="w-14 h-14 bg-gradient-to-br from-[#2B5EA7] to-[#4A6FA5] rounded-xl flex items-center justify-center text-white mb-5">
              <Target className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Notre mission</h3>
            <p className="text-gray-500 leading-relaxed">
              Offrir aux enfants orphelins un accès à l'éducation, un foyer sécurisé et un
              accompagnement spirituel axé sur les valeurs chrétiennes.
            </p>
          </div>
          <div className="bg-[#D63384]/5 rounded-2xl p-9 border border-[#D63384]/10">
            <div className="w-14 h-14 bg-gradient-to-br from-[#D63384] to-[#E85D9A] rounded-xl flex items-center justify-center text-white mb-5">
              <Eye className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Notre vision</h3>
            <p className="text-gray-500 leading-relaxed">
              Un Congo où chaque enfant orphelin grandit dans un environnement aimant,
              découvre son identité en Christ et devient un citoyen épanoui et responsable.
            </p>
          </div>
        </div>
      </section>

      {/* Programmes Section */}
      <div className="bg-gray-50 mx-4 sm:mx-6 lg:mx-8 rounded-3xl px-8 py-14 mb-4">
        <div className="text-center mb-12">
          <span className="inline-block bg-[#4A6FA5]/10 text-[#4A6FA5] text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">
            Nos programmes
          </span>
          <h2 className="text-4xl font-bold text-gray-900 mb-3">Comment nous aidons</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {PROGRAMMES.slice(0, 3).map((p) => (
            <ProgrammeCard key={p.title} programme={p} />
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/actions">
            <Button variant="outline" className="border-[#4A6FA5] text-[#4A6FA5] hover:bg-[#4A6FA5] hover:text-white px-8 py-6 rounded-full">
              Voir tous nos programmes
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Témoignages */}
      <Testimonial />

      {/* Parrainage Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-gradient-to-br from-[#4A6FA5]/10 to-white border border-[#4A6FA5]/20 rounded-3xl p-12 grid md:grid-cols-[1fr_auto] gap-8 items-center">
          <div>
            <span className="inline-block bg-[#D63384]/10 text-[#D63384] text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">
              <HandHeart className="w-3 h-3 inline mr-1" />
              Parrainage
            </span>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Parrainez un enfant, changez une vie</h3>
            <p className="text-gray-500 leading-relaxed mb-6 max-w-md">
              Avec un parrainage mensuel dès 25€/mois, vous pouvez aider un enfant à avoir un foyer,
              une éducation et un avenir meilleur.
            </p>
            <Link to="/faire-un-don">
              <Button className="bg-gradient-to-r from-[#D63384] to-[#E85D9A] text-white px-8 py-6 rounded-full shadow-md">
                <Heart className="w-4 h-4 fill-white mr-2" />
                Parrainer maintenant
              </Button>
            </Link>
          </div>
          <img
            src="/assets/enfants.png"
            alt="Enfant"
            className="w-52 rounded-2xl object-contain shadow-lg hidden md:block"
          />
        </div>
      </section>

      {/* Call to Action */}
      <CTASection />
    </div>
  );
}