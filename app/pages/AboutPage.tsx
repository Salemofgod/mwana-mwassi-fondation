import { CTASection } from "../components/CTASection";
import { TEAM } from "../data";
import { Heart, Users, GraduationCap, Cross, Target, Eye } from "lucide-react";

const VALUES = [
  { 
    icon: Heart, 
    title: "Amour et compassion", 
    text: "Nous accueillons chaque enfant avec amour inconditionnel.",
    bg: "from-[#2B5EA7] to-[#4A6FA5]" 
  },
  { 
    icon: Users, 
    title: "Famille et communauté", 
    text: "Nous créons un environnement familial où chaque enfant se sent appartenir.",
    bg: "from-[#D63384] to-[#E85D9A]" 
  },
  { 
    icon: GraduationCap, 
    title: "Excellence éducative", 
    text: "Nous visons l'excellence dans l'éducation et le développement personnel.",
    bg: "from-emerald-600 to-teal-500" 
  },
  { 
    icon: Cross, 
    title: "Croissance spirituelle", 
    text: "Nous accompagnons les enfants dans leur développement spirituel et moral.",
    bg: "from-violet-600 to-purple-500" 
  },
];

export default function AboutPage() {
  return (
    <div>
      <div className="relative py-32 px-4 text-center overflow-hidden bg-gradient-to-br from-[#1a2f5e] via-[#2B5EA7] to-[#D63384]">
        <div
          className="absolute inset-0 bg-auto bg-center bg-no-repeat opacity-15"
          style={{ backgroundImage: "url('/assets/logo.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a2f5e]/80 via-[#2B5EA7]/60 to-[#D63384]/40" />
        <div className="relative z-10">
          <span className="inline-block bg-white/20 text-white text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">
            À propos
          </span>
          <h1 className="text-5xl font-bold text-white mb-4">À propos de la fondation</h1>
          <p className="text-white/80 text-lg max-w-xl mx-auto">
            Découvrez notre histoire, notre mission et les valeurs qui nous animent.
          </p>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[#4A6FA5]/5 rounded-2xl p-9 border border-[#4A6FA5]/10">
            <div className="w-14 h-14 bg-gradient-to-br from-[#2B5EA7] to-[#4A6FA5] rounded-xl flex items-center justify-center text-white mb-5">
              <Target className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Notre mission</h3>
            <p className="text-gray-500 leading-relaxed mb-3">
              La Fondation Mwana Mwassi est une organisation humanitaire engagée dans l'aide et la protection des enfants orphelins au Congo.
            </p>
            <p className="text-gray-500 leading-relaxed">
              Notre mission est d'offrir aux enfants un accès à l'éducation et un accompagnement spirituel axé sur les valeurs chrétiennes.
            </p>
          </div>
          <div className="bg-[#D63384]/5 rounded-2xl p-9 border border-[#D63384]/10">
            <div className="w-14 h-14 bg-gradient-to-br from-[#D63384] to-[#E85D9A] rounded-xl flex items-center justify-center text-white mb-5">
              <Eye className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Notre vision</h3>
            <p className="text-gray-500 leading-relaxed mb-3">
              Nous aspirons à un Congo où chaque enfant orphelin a la possibilité de grandir dans un environnement aimant et sécurisé.
            </p>
            <p className="text-gray-500 leading-relaxed">
              Nous voulons que ces enfants découvrent leur identité en Christ et deviennent des citoyens épanouis et responsables.
            </p>
          </div>
        </div>
      </section>

      <div className="bg-gray-50 mx-4 sm:mx-6 lg:mx-8 rounded-3xl px-8 py-14 mb-4">
        <div className="text-center mb-12">
          <span className="inline-block bg-[#4A6FA5]/10 text-[#4A6FA5] text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">
            Ce qui nous guide
          </span>
          <h2 className="text-4xl font-bold text-gray-900 mb-3">Nos valeurs</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {VALUES.map((v) => {
            const IconComponent = v.icon;
            return (
              <div key={v.title} className="bg-white rounded-2xl p-8 text-center border border-gray-100 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${v.bg} flex items-center justify-center mx-auto mb-5 text-white`}>
                  <IconComponent className="w-8 h-8" />
                </div>
                <h4 className="font-bold text-lg text-gray-900 mb-2">{v.title}</h4>
                <p className="text-sm text-gray-500 leading-relaxed">{v.text}</p>
              </div>
            );
          })}
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <span className="inline-block bg-[#4A6FA5]/10 text-[#4A6FA5] text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">
            Notre équipe
          </span>
          <h2 className="text-4xl font-bold text-gray-900 mb-3">
            Des personnes <span className="text-[#D63384]">dévouées</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {TEAM.map((member) => (
            <div key={member.name} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all text-center">
              <img src={member.imageUrl} alt={member.name} className="w-full h-52 object-cover" />
              <div className="p-6">
                <h4 className="font-bold text-lg text-gray-900 mb-1">{member.name}</h4>
                <p className="text-sm text-[#4A6FA5] font-semibold">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTASection
        title="Rejoignez notre famille"
        subtitle="Vous aussi, vous pouvez faire partie de cette belle aventure humaine."
      />
    </div>
  );
}