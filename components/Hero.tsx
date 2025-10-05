import React from 'react';
import { useTranslation } from '../i18n/LanguageProvider';

const Hero: React.FC = () => {
  const { t } = useTranslation();
  return (
    <section id="home" className="relative text-white min-h-[70vh] flex items-center justify-center text-center overflow-visible py-28 md:py-32" style={{ background: 'linear-gradient(180deg, #0a0d1a 0%, #0b1020 100%)' }}>
      <div className="relative z-10 container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-5xl md:text-7xl xl:text-8xl font-extrabold leading-[1.3] tracking-tight mb-6 pb-3 md:pb-4 inline-block text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-accent drop-shadow-sm">
            {t.heroTitle}
          </h1>
          <p className="text-lg md:text-2xl text-white/85 max-w-4xl mx-auto mb-6">
            {t.heroSubtitle}
          </p>
          {/* CTA removed as requested */}
        </div>
      </div>
    </section>
  );
};

export default Hero;