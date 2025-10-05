import React from 'react';
import { useTranslation } from '../i18n/LanguageProvider';
import { HiShieldCheck } from 'react-icons/hi2';
import { FaPuzzlePiece, FaUsers } from 'react-icons/fa6';
import { LuLightbulb } from 'react-icons/lu';

// Ready-made icons
const ShieldCheckIcon = () => (
  <span className="text-brand-blue"><HiShieldCheck size={40} aria-hidden /></span>
);
const PuzzlePieceIcon = () => (
  <span className="text-brand-blue"><FaPuzzlePiece size={40} aria-hidden /></span>
);
const UsersIcon = () => (
  <span className="text-brand-blue"><FaUsers size={40} aria-hidden /></span>
);
const LightBulbIcon = () => (
  <span className="text-brand-blue"><LuLightbulb size={40} aria-hidden /></span>
);


const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="flex items-start gap-6 bg-white rounded-2xl shadow-[0_8px_24px_rgba(20,40,80,0.08)] p-8 border border-white/60">
    <div className="flex-shrink-0 w-20 h-20 rounded-full bg-[#eaf2ff] flex items-center justify-center">
      {icon}
    </div>
    <div>
      <h3 className="text-2xl font-extrabold text-brand-dark mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed text-lg">{description}</p>
    </div>
  </div>
);

const Features: React.FC = () => {
  const { t } = useTranslation();

  const features = [
    {
      title: t.feature1Title,
      description: t.feature1Desc,
      icon: <ShieldCheckIcon />,
    },
    {
      title: t.feature2Title,
      description: t.feature2Desc,
      icon: <PuzzlePieceIcon />,
    },
    {
      title: t.feature3Title,
      description: t.feature3Desc,
      icon: <UsersIcon />,
    },
    {
      title: t.feature4Title,
      description: t.feature4Desc,
      icon: <LightBulbIcon />,
    },
  ];

  return (
    <section id="features" className="py-24 bg-[#f7f9fc]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-brand-dark">{t.featuresTitle}</h2>
          <p className="text-xl text-gray-600 mt-3">{t.featuresSubtitle}</p>
          <div className="w-28 h-1.5 bg-brand-accent/90 mx-auto mt-5 rounded"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;