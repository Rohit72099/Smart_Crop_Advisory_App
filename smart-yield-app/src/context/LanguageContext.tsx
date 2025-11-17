import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'hi';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Translation dictionary
const translations: Record<Language, Record<string, string>> = {
  en: {
    home: 'Home',
    dashboard: 'Dashboard',
    cropRecommendation: 'Crop Recommendation',
    fertilizerGuide: 'Fertilizer Guide',
    weather: 'Weather',
    askExpert: 'Ask Expert',
    login: 'Login',
    signup: 'Sign Up',
    logout: 'Logout',
    welcomeMessage: 'Welcome to Smart Crop Advisory System',
    heroTitle: 'Empowering Farmers with Smart Agricultural Solutions',
    heroSubtitle: 'Get personalized crop recommendations, weather insights, and expert guidance',
    getStarted: 'Get Started',
    learnMore: 'Learn More',
    features: 'Features',
    aboutUs: 'About Us',
    contact: 'Contact',
    allRightsReserved: 'All rights reserved',
  },
  hi: {
    home: 'होम',
    dashboard: 'डैशबोर्ड',
    cropRecommendation: 'फसल सिफारिश',
    fertilizerGuide: 'उर्वरक गाइड',
    weather: 'मौसम',
    askExpert: 'विशेषज्ञ से पूछें',
    login: 'लॉगिन',
    signup: 'साइन अप',
    logout: 'लॉगआउट',
    welcomeMessage: 'स्मार्ट फसल सलाहकार प्रणाली में आपका स्वागत है',
    heroTitle: 'स्मार्ट कृषि समाधानों के साथ किसानों को सशक्त बनाना',
    heroSubtitle: 'व्यक्तिगत फसल सिफारिशें, मौसम की जानकारी और विशेषज्ञ मार्गदर्शन प्राप्त करें',
    getStarted: 'शुरू करें',
    learnMore: 'और जानें',
    features: 'विशेषताएं',
    aboutUs: 'हमारे बारे में',
    contact: 'संपर्क',
    allRightsReserved: 'सर्वाधिकार सुरक्षित',
  },
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
