import { CTASection } from "../components/CTASection";
import { Heart, Cross, HandHeart } from "lucide-react";

export default function TributePage() {
  return (
    <div>
      <div className="relative py-24 px-4 text-center overflow-hidden bg-gradient-to-br from-[#1a2f5e] via-[#2B5EA7] to-[#D63384]">
        <div
          className="absolute inset-0 bg-auto bg-center bg-no-repeat opacity-15"
          style={{ backgroundImage: "url('/assets/logo.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a2f5e]/80 via-[#2B5EA7]/60 to-[#D63384]/40" />
        <div className="relative z-10">
          <span className="inline-block bg-white/20 text-white text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">
            Hommage
          </span>
          <h1 className="text-5xl font-bold text-white mb-4">Un hommage du cœur</h1>
          <p className="text-white/80 text-lg max-w-xl mx-auto">À celle qui a tout inspiré</p>
        </div>
      </div>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
          <div className="relative">
            <img
              src="/assets/grandmere.png"
              alt="Iloki Ndangui Alphonsine"
              className="w-full h-[520px] object-contain object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-0 right-0 text-center">
              <h2 className="text-4xl font-bold text-white drop-shadow-lg">
                Iloki Ndangui Alphonsine
              </h2>
              <p className="text-white/90 text-lg mt-1 drop-shadow">
                Chaleureusement appelée{" "}
                <span className="text-pink-300 font-bold italic">Mwana Mwassi</span>
              </p>
              <p className="text-white/80 text-base mt-1 drop-shadow">
                Une femme d'amour et au grand cœur
              </p>
            </div>
          </div>

          <div className="px-12 py-14 text-center">
            {/* Supprimé le div avec Bird */}
            <blockquote className="text-2xl font-semibold text-gray-800 leading-relaxed mb-8 italic">
              "Cette fondation est en l'honneur de ma chère grand-mère{" "}
              <span className="text-[#D63384] not-italic font-bold">
                Iloki Ndangui Alphonsine
              </span>
              , chaleureusement appelée{" "}
              <span className="text-[#4A6FA5] not-italic font-bold">Mwana Mwassi</span>."
            </blockquote>
            <div className="w-20 h-1 bg-gradient-to-r from-[#4A6FA5] to-[#D63384] rounded-full mx-auto mb-8" />
            <p className="text-gray-500 text-lg leading-relaxed max-w-2xl mx-auto mb-6">
              C'est en son honneur et en mémoire de son amour inépuisable que la
              Fondation Mwana Mwassi a vu le jour. Elle nous a appris que prendre
              soin des autres, c'est la plus belle façon d'honorer la vie.
            </p>
            <p className="text-gray-500 text-lg leading-relaxed max-w-2xl mx-auto mb-10">
              Son souvenir guide chacune de nos actions, chaque enfant que nous
              accompagnons, chaque foyer que nous offrons. Elle vit à travers
              chaque sourire que nous redonnons aux orphelins du Congo.
            </p>
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-[#4A6FA5]/10 to-[#D63384]/10 border border-[#4A6FA5]/20 rounded-2xl px-8 py-4">
              <div className="w-2 h-2 bg-[#D63384] rounded-full" />
              <p className="text-[#4A6FA5] font-semibold text-lg">
                Salem Gnagna — Fondatrice & Directrice, FMM
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="text-center mb-12">
          <span className="inline-block bg-[#D63384]/10 text-[#D63384] text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">
            Son héritage
          </span>
          <h2 className="text-3xl font-bold text-gray-900">
            Les valeurs qu'elle nous a transmises
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { 
              icon: HandHeart, 
              title: "Générosité", 
              text: "Elle donnait sans compter, sans jamais attendre en retour." 
            },
            { 
              icon: Cross, 
              title: "Foi profonde", 
              text: "Sa foi inébranlable était le pilier de toute sa vie et de sa famille." 
            },
            { 
              icon: Heart, 
              title: "Amour familial", 
              text: "Elle plaçait la famille et les enfants au centre de tout." 
            },
          ].map((v) => (
            <div key={v.title} className="bg-white rounded-2xl p-8 text-center border border-gray-100 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all">
              <div className="w-16 h-16 bg-gradient-to-br from-[#4A6FA5] to-[#D63384] rounded-full mx-auto mb-4 flex items-center justify-center text-white">
                <v.icon className="w-8 h-8" />
              </div>
              <h4 className="font-bold text-lg text-gray-900 mb-2">{v.title}</h4>
              <p className="text-sm text-gray-500 leading-relaxed">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      <CTASection
        title="Perpétuer son héritage"
        subtitle="En soutenant la Fondation Mwana Mwassi, vous contribuez à perpétuer les valeurs d'amour et de générosité d'Iloki Ndangui Alphonsine."
      />
    </div>
  );
}