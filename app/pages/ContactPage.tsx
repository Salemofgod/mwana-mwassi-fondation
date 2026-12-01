import { useState } from "react";
import { MapPin, Mail, Phone, Clock, Send } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";

export default function ContactPage() {
  const [prenom, setPrenom] = useState("");
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [sujet, setSujet] = useState("");
  const [messageText, setMessageText] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setPrenom(""); setNom(""); setEmail(""); setTelephone(""); setSujet(""); setMessageText("");
    setTimeout(() => setSubmitted(false), 5000);
  };

  const infoCards = [
    { icon: <MapPin className="w-5 h-5 text-[#4A6FA5]" />, bg: "bg-[#4A6FA5]/10", label: "Adresse", value: "Brazzaville\nRépublique du Congo" },
    { icon: <Mail className="w-5 h-5 text-[#D63384]" />, bg: "bg-[#D63384]/10", label: "Email", value: "contact@fmm.org\ninfo@fmm.org" },
    { icon: <Phone className="w-5 h-5 text-emerald-600" />, bg: "bg-emerald-50", label: "Téléphone", value: "+242 068 182 098" },
    { icon: <Clock className="w-5 h-5 text-orange-500" />, bg: "bg-orange-50", label: "Horaires", value: "Lun - Ven : 8h - 17h\nSam : 9h - 13h" },
  ];

  return (
    <div>
      <div className="relative py-32 px-4 text-center overflow-hidden bg-gradient-to-br from-[#1a2f5e] to-[#2B5EA7]">
        <div
          className="absolute inset-0 bg-auto bg-center bg-no-repeat opacity-15"
          style={{ backgroundImage: "url('/assets/logo.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a2f5e]/80 to-[#2B5EA7]/80" />
        <div className="relative z-10">
          <span className="inline-block bg-white/20 text-white text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">
            Contact
          </span>
          <h1 className="text-5xl font-bold text-white mb-4">Contactez-nous</h1>
          <p className="text-white/80 text-lg max-w-xl mx-auto">
            Nous sommes à votre écoute pour toute question ou demande d'information.
          </p>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {infoCards.map((card) => (
            <div key={card.label} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <div className={`${card.bg} w-11 h-11 rounded-xl flex items-center justify-center mb-4`}>{card.icon}</div>
              <p className="font-semibold text-sm text-gray-900 mb-1">{card.label}</p>
              <p className="text-sm text-gray-500 leading-relaxed whitespace-pre-line">{card.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-12 items-start">
          <div className="bg-white rounded-3xl p-10 border border-gray-100 shadow-md">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Envoyez-nous un message</h2>
            <p className="text-sm text-gray-500 mb-6">Nous vous répondrons dans les plus brefs délais.</p>
            {submitted && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-green-700 text-sm font-medium text-center mb-5">
                ✅ Message envoyé ! Nous vous répondrons très bientôt.
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">Prénom *</label>
                  <Input placeholder="Prénom" value={prenom} onChange={(e) => setPrenom(e.target.value)} required />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">Nom *</label>
                  <Input placeholder="Nom" value={nom} onChange={(e) => setNom(e.target.value)} required />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">Email *</label>
                  <Input type="email" placeholder="votre@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">Téléphone</label>
                  <Input type="tel" placeholder="+242 068 182 098" value={telephone} onChange={(e) => setTelephone(e.target.value)} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Sujet *</label>
                <Select value={sujet} onValueChange={setSujet}>
                  <SelectTrigger><SelectValue placeholder="Sélectionnez un sujet" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="renseignements">Demande de renseignements</SelectItem>
                    <SelectItem value="don">Faire un don</SelectItem>
                    <SelectItem value="benevole">Devenir bénévole</SelectItem>
                    <SelectItem value="partenariat">Partenariat</SelectItem>
                    <SelectItem value="autre">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Message *</label>
                <Textarea placeholder="Écrivez votre message ici..." value={messageText} onChange={(e) => setMessageText(e.target.value)} required rows={4} />
              </div>
              <Button type="submit" className="w-full bg-gradient-to-r from-[#2B5EA7] to-[#4A6FA5] hover:from-[#1a4080] hover:to-[#2B5EA7] text-white py-6 rounded-full shadow-md">
                <Send className="w-4 h-4 mr-2" />Envoyer le message
              </Button>
            </form>
          </div>

          <div className="space-y-5">
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
              <h3 className="font-bold text-xl text-gray-900 mb-5">Informations pratiques</h3>
              <div className="space-y-4">
                {[
                  { icon: <MapPin className="w-4 h-4 text-[#4A6FA5]" />, bg: "bg-[#4A6FA5]/10", label: "Adresse", value: "Brazzaville, République du Congo" },
                  { icon: <Mail className="w-4 h-4 text-[#D63384]" />, bg: "bg-[#D63384]/10", label: "Email", value: "contact@fmm.org\ninfo@fmm.org" },
                  { icon: <Phone className="w-4 h-4 text-emerald-600" />, bg: "bg-emerald-50", label: "Téléphone", value: "+242 068 182 098" },
                  { icon: <Clock className="w-4 h-4 text-orange-500" />, bg: "bg-orange-50", label: "Horaires", value: "Lun - Ven : 8h - 17h\nSam : 9h - 13h\nDim : Fermé" },
                ].map((item) => (
                  <div key={item.label} className="flex gap-3 items-start">
                    <div className={`${item.bg} w-9 h-9 rounded-lg flex items-center justify-center shrink-0`}>{item.icon}</div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-gray-700">{item.label}</p>
                      <p className="text-sm text-gray-500 mt-0.5 whitespace-pre-line">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
              <h3 className="font-bold text-xl text-gray-900 mb-4">Fondatrice & Directrice</h3>
              <div className="flex items-center gap-4">
                <img
                  src="/assets/salem.png"
                  alt="Salem Gnanga"
                  className="w-16 h-16 rounded-full object-cover border-2 border-[#4A6FA5]/20"
                />
                <div>
                  <p className="font-bold text-gray-900">Salem Gnanga</p>
                  <p className="text-sm text-[#4A6FA5]">Fondatrice & Directrice</p>
                  <p className="text-xs text-gray-400 mt-1">Brazzaville, Congo</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}