import React from 'react';

const Logo: React.FC<{ className?: string; textColorClass?: string; text: string; }> = ({ className, textColorClass = 'text-brand-blue', text }) => (
  <div className={`flex items-center gap-2 ${className}`}>
    <img
      src={new URL('../logo with no background.png', import.meta.url).href}
      alt="Nayzak Alcon Logo"
      className="w-10 h-10 object-contain"
    />
    <span className={`text-2xl font-bold ${textColorClass}`}>{text}</span>
  </div>
);

export default Logo;