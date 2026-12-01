import { useState } from "react";
import { Heart, CreditCard, Building2, Smartphone, Check } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { PARRAINAGE_OPTIONS, DON_AMOUNTS, IMPACT_AMOUNTS } from "../data";
import { cn } from "../lib/utils";
import { useApp } from "../context/AppContext"; // <-- IMPORT AJOUTÉ

type PaymentMethod = "carte" | "virement" | "mobile";

export default function DonatePage() {
  // <-- RÉCUPÉRATION DES FONCTIONS DE DEVISE ET TRADUCTION
  const { formatPrice, t, currency } = useApp();
  
  // On met 25000 (FCFA) par défaut au lieu de 50
  const [selectedAmount, setSelectedAmount] = useState<number>(25000);
  const [customAmount, setCustomAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("mobile"); // Mobile Money par défaut
  const [donationType, setDonationType] = useState("mensuel");
  const [affectation, setAffectation] = useState("fondation");
  const [prenom, setPrenom] = useState("");
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [messageText, setMessageText] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  // Traduction des méthodes de paiement
  const paymentMethods: { id: PaymentMethod; label: string; icon: React.ReactNode }[] = [
    { id: "mobile", label: t("Mobile Money", "Mobile Money"), icon: <Smartphone className="w-5 h-5" /> },
    { id: "carte", label: t("Carte bancaire", "Credit Card"), icon: <CreditCard className="w-5 h-5" /> },
    { id: "virement", label: t("Virement", "Bank Transfer"), icon: <Building2 className="w-5 h-5" /> },
  ];

  return (
    <div>
      {/* Hero Section */}
      <div className="relative py-20 px-4 text-center overflow-hidden bg-gradient-to-br from-[#D63384] via-rose-700 to-[#1a2f5e]">
        <div className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=1200&q=80')" }}
        />
        <div className="relative z-10">
          <span className="inline-block bg-white/20 text-white text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">
            {t("Don", "Donation")}
          </span>
          <h1 className="text-5xl font-bold text-white mb-4">
            {t("Faire un don", "Make a donation")}
          </h1>
          <p className="text-white/80 text-lg max-w-xl mx-auto">
            {t("Votre générosité peut offrir un foyer, une éducation et un avenir meilleur aux orphelins du Congo.", "Your generosity can provide a home, an education and a better future for orphans in Congo.")}
          </p>
        </div>
      </div>

      {/* Section Parrainage */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <span className="inline-block bg-[#D63384]/10 text-[#D63384] text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">
            {t("Programmes de parrainage", "Sponsorship Programs")}
          </span>
          <h2 className="text-4xl font-bold text-gray-900 mb-3">
            {t("Choisissez votre", "Choose your")} <span className="text-[#D63384]">{t("soutien", "support")}</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {PARRAINAGE_OPTIONS.map((opt) => (
            <div key={opt.title} className={cn(
              "relative bg-white rounded-2xl p-8 text-center border transition-all hover:-translate-y-1",
              opt.featured ? "border-[#D63384]/60 shadow-xl shadow-pink-100" : "border-gray-100 shadow-sm hover:shadow-md"
            )}>
              {opt.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#D63384] to-rose-500 text-white text-xs font-bold px-4 py-1 rounded-full">
                  {t("Populaire", "Popular")}
                </div>
              )}
              <h3 className="font-bold text-lg text-gray-900 mb-2">{opt.title}</h3>
              <div className="text-3xl font-bold text-[#D63384] mb-1">
                {/* AFFICHAGE DYNAMIQUE */}
                {formatPrice(opt.price)}
                <span className="text-base font-normal text-gray-400">/{t("mois", "month")}</span>
              </div>
              <p className="text-sm text-gray-500 mb-6 mt-2 leading-relaxed">{opt.description}</p>
              <ul className="space-y-2 mb-6 text-left">
                {opt.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                    <Check className="w-4 h-4 text-[#D63384] shrink-0" />{f}
                  </li>
                ))}
              </ul>
              <Button
                onClick={() => { setSelectedAmount(opt.price); setCustomAmount(""); document.getElementById("don-form")?.scrollIntoView({ behavior: "smooth" }); }}
                className="w-full bg-gradient-to-r from-[#D63384] to-[#E85D9A] hover:from-[#C12874] hover:to-[#D63384] text-white rounded-full"
              >
                {t("Parrainer", "Sponsor")}
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* Section Formulaire */}
      <section className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold text-gray-900 mb-3">
            {t("Votre", "Your")} <span className="text-[#D63384]">{t("contribution", "contribution")}</span>
          </h2>
        </div>
        <form id="don-form" onSubmit={handleSubmit} className="bg-white rounded-3xl p-10 border border-gray-100 shadow-lg space-y-5">
          {submitted && (
            <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-green-700 text-sm font-medium text-center">
              {t("Merci pour votre générosité ! Votre don fait une vraie différence.", "Thank you for your generosity! Your donation makes a real difference.")}
            </div>
          )}
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-3">{t("Montant de votre don", "Donation amount")}</label>
            <div className="grid grid-cols-3 gap-3 mb-3">
              {DON_AMOUNTS.map((amount) => (
                <button key={amount} type="button"
                  onClick={() => { setSelectedAmount(amount); setCustomAmount(""); }}
                  className={cn("py-3 rounded-xl border-2 text-sm font-bold transition-all",
                    selectedAmount === amount && !customAmount
                      ? "border-[#D63384] bg-[#D63384]/5 text-[#D63384]"
                      : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                  )}
                >
                  {/* AFFICHAGE DYNAMIQUE */}
                  {formatPrice(amount)}
                </button>
              ))}
            </div>
            <div className="relative">
              <Input type="number" placeholder={t("Autre montant", "Other amount")} value={customAmount}
                onChange={(e) => { setCustomAmount(e.target.value); setSelectedAmount(0); }}
                className="pr-16"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 font-bold text-sm">
                {currency === 'XAF' ? 'FCFA' : currency === 'EUR' ? '€' : '$'}
              </span>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">{t("Type de don", "Donation type")}</label>
              <Select value={donationType} onValueChange={setDonationType}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="mensuel">{t("Don mensuel", "Monthly donation")}</SelectItem>
                  <SelectItem value="unique">{t("Don unique", "One-time donation")}</SelectItem>
                  <SelectItem value="annuel">{t("Parrainage annuel", "Annual sponsorship")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">{t("Affectation", "Allocation")}</label>
              <Select value={affectation} onValueChange={setAffectation}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="fondation">{t("Au choix de la fondation", "Foundation's choice")}</SelectItem>
                  <SelectItem value="education">{t("Éducation", "Education")}</SelectItem>
                  <SelectItem value="hebergement">{t("Hébergement", "Housing")}</SelectItem>
                  <SelectItem value="nourriture">{t("Nourriture", "Food")}</SelectItem>
                  <SelectItem value="sante">{t("Santé", "Health")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">{t("Prénom", "First name")} *</label>
              <Input placeholder={t("Votre prénom", "Your first name")} value={prenom} onChange={(e) => setPrenom(e.target.value)} required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">{t("Nom", "Last name")} *</label>
              <Input placeholder={t("Votre nom", "Your last name")} value={nom} onChange={(e) => setNom(e.target.value)} required />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">Email *</label>
            <Input type="email" placeholder="votre@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-3">{t("Méthode de paiement", "Payment method")}</label>
            <div className="grid grid-cols-3 gap-3">
              {paymentMethods.map((pm) => (
                <button key={pm.id} type="button" onClick={() => setPaymentMethod(pm.id)}
                  className={cn("flex flex-col items-center gap-2 py-4 rounded-xl border-2 text-sm font-semibold transition-all",
                    paymentMethod === pm.id
                      ? "border-[#2B5EA7] bg-[#2B5EA7]/5 text-[#2B5EA7]"
                      : "border-gray-200 text-gray-600 hover:border-gray-300"
                  )}
                >
                  {pm.icon}{pm.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">{t("Message (optionnel)", "Message (optional)")}</label>
            <Textarea placeholder={t("Laissez-nous un message...", "Leave us a message...")} value={messageText} onChange={(e) => setMessageText(e.target.value)} rows={3} />
          </div>
          <Button type="submit" className="w-full bg-gradient-to-r from-[#D63384] to-[#E85D9A] hover:from-[#C12874] hover:to-[#D63384] text-white py-6 rounded-full text-base shadow-lg">
            <Heart className="w-5 h-5 fill-white mr-2" />
            {t("Confirmer le don", "Confirm donation")}
          </Button>
          <p className="text-center text-xs text-gray-400">{t("Vos données sont sécurisées et ne seront jamais partagées.", "Your data is secure and will never be shared.")}</p>
        </form>
      </section>

      {/* Section Impact */}
      <div className="bg-gray-50 mx-4 sm:mx-6 lg:mx-8 rounded-3xl px-8 py-14 mb-20">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold text-gray-900 mb-2">
            {t("Votre don en", "Your donation in")} <span className="text-[#D63384]">{t("action", "action")}</span>
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {IMPACT_AMOUNTS.map((item) => (
            <div key={item.amount} className="bg-white rounded-2xl p-6 text-center border border-gray-100">
              <p className="text-2xl font-bold text-[#D63384] mb-2">{item.amount}</p>
              <p className="text-xs text-gray-500 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}