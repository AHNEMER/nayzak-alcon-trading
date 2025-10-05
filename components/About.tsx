import React from 'react';
import { useTranslation } from '../i18n/LanguageProvider';

const About: React.FC = () => {
  const { t, language } = useTranslation();

  const renderAboutP1 = () => {
    const text = t.aboutP1;
    if (language === 'ar') {
      const target = 'نيزك الكون التجارية';
      if (text.includes(target)) {
        const [before, after] = text.split(target);
        return (
          <>
            {before}
            <span className="font-bold text-brand-blue">{t.companyName} التجارية</span>
            {after}
          </>
        );
      }
      return text;
    } else {
      const target = 'Nayzak Alcon Trading';
      if (text.includes(target)) {
        const [before, after] = text.split(target);
        return (
          <>
            {before}
            <span className="font-bold text-brand-blue">{t.companyName}</span> Trading
            {after}
          </>
        );
      }
      return text;
    }
  };

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-1 gap-16 items-center">
          <div className="md:pe-10">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4">{t.aboutTitle}</h2>
            <div className="w-24 h-1 bg-brand-accent mb-8 rounded"></div>
            <div className="text-lg text-gray-700 space-y-6">
              <p>
                {renderAboutP1()}
              </p>
              <p>
                {t.aboutP2}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
