import React, { useState } from 'react';
import { LuGlobe } from 'react-icons/lu';
import Logo from './Logo';
import { useTranslation } from '../i18n/LanguageProvider';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t, language, setLanguage } = useTranslation();

  const navLinks = [
    { name: t.navHome, href: '#home' },
    { name: t.navAbout, href: '#about' },
    { name: t.navFeatures, href: '#features' },
    { name: t.navProducts, href: '#products' },
  ];

  const toggleLanguage = () => {
    setLanguage(language === 'ar' ? 'en' : 'ar');
  };
  
  return (
    <header className="bg-white/90 backdrop-blur-lg shadow-sm sticky top-0 z-50">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <a href="#home"><Logo text={t.companyName} /></a>
          <div className="hidden md:flex items-center gap-x-8">
            <div className="flex items-center space-x-8 rtl:space-x-reverse">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-gray-700 hover:text-brand-blue transition-colors duration-300 font-semibold text-lg relative group"
                  >
                    <span>{link.name}</span>
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-right rtl:origin-right ltr:origin-left group-hover:origin-left rtl:group-hover:origin-right duration-300"></span>
                  </a>
                ))}
            </div>
            <button
              onClick={toggleLanguage}
              className="relative inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-brand-blue bg-white border-2 border-brand-blue shadow-[0_0_0_3px_rgba(59,130,246,0.2)_inset] hover:bg-brand-light-blue/20 transition-colors text-lg"
              aria-label="Change language"
            >
              <LuGlobe size={20} aria-hidden />
              <span className="font-bold tracking-wide">{language === 'ar' ? 'EN' : 'AR'}</span>
            </button>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-brand-dark focus:outline-none">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
            </button>
          </div>
        </div>
         {isMenuOpen && (
          <div className="md:hidden mt-4">
            <div className="flex flex-col items-center space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-gray-700 hover:text-brand-blue transition-colors duration-300 font-semibold text-lg"
                >
                  {link.name}
                </a>
              ))}
              <button
                onClick={() => {
                  toggleLanguage();
                  setIsMenuOpen(false);
                }}
                className="relative inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-brand-blue bg-white border-2 border-brand-blue shadow-[0_0_0_3px_rgba(59,130,246,0.2)_inset] hover:bg-brand-light-blue/20 transition-colors text-lg"
                aria-label="Change language"
              >
                <LuGlobe size={20} aria-hidden />
                <span className="font-bold tracking-wide">{language === 'ar' ? 'EN' : 'AR'}</span>
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;