import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

export type Currency = 'XAF' | 'EUR' | 'USD';
export type Language = 'fr' | 'en';

const RATES = {
  XAF: 1,
  EUR: 0.001524, 
  USD: 0.0017,   
};

interface AppContextType {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  language: Language;
  setLanguage: (l: Language) => void;
  formatPrice: (amountInXAF: number) => string;
  t: (fr: string, en: string) => string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<Currency>('XAF');
  const [language, setLanguage] = useState<Language>('fr');

  const formatPrice = (amountInXAF: number) => {
    const converted = amountInXAF * RATES[currency];
    const locale = language === 'fr' ? 'fr-FR' : 'en-US';
    
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: currency === 'XAF' ? 0 : 2,
      maximumFractionDigits: currency === 'XAF' ? 0 : 2,
    }).format(converted);
  };

  const t = (fr: string, en: string) => {
    return language === 'fr' ? fr : en;
  };

  return (
    <AppContext.Provider value={{ currency, setCurrency, language, setLanguage, formatPrice, t }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp doit être utilisé dans un AppProvider");
  return context;
}