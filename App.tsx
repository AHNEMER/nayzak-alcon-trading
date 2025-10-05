import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import About from './components/About';
import Products from './components/Products';
import Footer from './components/Footer';
import { useTranslation } from './i18n/LanguageProvider';

function App() {
  const { language } = useTranslation();

  React.useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.body.className = language === 'ar' ? 'bg-gray-50 font-sans' : 'bg-gray-50 font-sans-en';
  }, [language]);

  return (
    <div className="text-brand-dark">
      <Header />
      <main>
        <Hero />
        <About />
        <Features />
        <Products />
      </main>
      <Footer />
    </div>
  );
}

export default App;