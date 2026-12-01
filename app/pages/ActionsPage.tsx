import { ProgrammeCard } from "../components/ProgrammeCard";
import { Testimonial } from "../components/Testimonial";
import { CTASection } from "../components/CTASection";
import { PROGRAMMES, HERO_STATS } from "../data";
import { Heart, Target, Eye, Users, GraduationCap, Cross, HandHeart, Activity } from "lucide-react";

export default function ActionsPage() {
  return (
    <div>
      <div className="relative py-20 px-4 text-center overflow-hidden bg-gradient-to-br from-[#D63384] via-rose-600 to-[#1a2f5e]">
        <div
          className="absolute inset-0 bg-contain bg-center bg-no-repeat opacity-10"
          style={{ backgroundImage: "url('/assets/logo.png')" }}
        />
        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 bg-white/20 text-white text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">
            <Activity className="w-3 h-3" />
            Impact
          </span>
          <h1 className="text-5xl font-bold text-white mb-4">Nos actions</h1>
          <p className="text-white/80 text-lg max-w-xl mx-auto">
            Découvrez comment nous œuvrons au quotidien pour offrir un avenir meilleur aux orphelins du Congo.
          </p>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="bg-white rounded-2xl p-7 text-center border border-gray-100 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all">
              <div className={`text-5xl font-bold mb-2 ${stat.color === "pink" ? "text-[#D63384]" : "text-[#2B5EA7]"}`}>
                {stat.value}{stat.suffix}
              </div>
              <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 bg-[#4A6FA5]/10 text-[#4A6FA5] text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">
            <Target className="w-3 h-3" />
            Nos programmes
          </span>
          <h2 className="text-4xl font-bold text-gray-900 mb-3">
            Un accompagnement <span className="text-[#D63384]">complet</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {PROGRAMMES.map((p) => (
            <ProgrammeCard key={p.title} programme={p} />
          ))}
        </div>
      </section>

      <Testimonial />
      <CTASection />
    </div>
  );
}