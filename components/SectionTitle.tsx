import React from 'react';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle, icon }) => {
  return (
    <div className="mb-8 border-b border-slate-200 pb-4">
      <div className="flex items-center gap-3 mb-2">
        {icon && <div className="text-primary-600">{icon}</div>}
        <h2 className="text-3xl font-bold text-slate-900">{title}</h2>
      </div>
      {subtitle && <p className="text-lg text-slate-600 max-w-3xl">{subtitle}</p>}
    </div>
  );
};