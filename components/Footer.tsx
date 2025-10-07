import React from 'react';
import Logo from './Logo';
import { useTranslation } from '../i18n/LanguageProvider';

const Footer: React.FC = () => {
  const { t } = useTranslation();
  return (
    <footer className="bg-brand-dark text-white pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Column 1: Logo & About */}
          <div className="md:col-span-2">
            <Logo textColorClass="text-white" text={t.companyName} />
            <p className="mt-4 text-gray-400 max-w-md">
              {t.footerDescription}
            </p>
          </div>
          
          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">{t.footerLinksTitle}</h3>
            <ul className="space-y-3">
              <li><a href="#home" className="text-gray-400 hover:text-white transition-colors">{t.navHome}</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-white transition-colors">{t.navAbout}</a></li>
              <li><a href="#features" className="text-gray-400 hover:text-white transition-colors">{t.navFeatures}</a></li>
              <li><a href="#products" className="text-gray-400 hover:text-white transition-colors">{t.navProducts}</a></li>
            </ul>
          </div>
          
          {/* Column 3: Contact ss*/}
          <div>
             <h3 className="text-xl font-bold mb-4">{t.footerContactTitle}</h3>
            <ul className="space-y-3 text-gray-400">
              <li>sales@nayzak.sa</li>
              <li><span dir="ltr" className="inline-block">+966 55 729 2962</span></li>
              <li>{t.footerContactLocation}</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 pt-8 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} {t.footerRights}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;