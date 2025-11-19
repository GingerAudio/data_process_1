import React from 'react';
import { PRINCIPLES_DATA } from '../constants';
import { SectionTitle } from './SectionTitle';
import { Lightbulb } from 'lucide-react';

export const PrinciplesSection: React.FC = () => {
  return (
    <section id="principles" className="py-12 scroll-mt-20">
      <SectionTitle 
        title="עקרונות בסיסיים" 
        subtitle="לפני שצוללים לכלים, חייבים להבין את היסודות. ארבעת עמודי התווך של ניתוח נתונים:"
        icon={<Lightbulb className="w-8 h-8" />}
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PRINCIPLES_DATA.map((item, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 hover:shadow-md transition-shadow duration-300">
            <div className="flex items-start gap-4">
              <div className="bg-primary-50 p-3 rounded-lg text-primary-600 shrink-0">
                <item.icon size={24} />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-slate-800 mb-2">{index + 1}. {item.title}</h3>
                <p className="text-slate-600 leading-relaxed mb-4">{item.description}</p>
                
                {item.example && (
                  <div className="bg-slate-900 text-slate-200 p-3 rounded-md font-mono text-sm overflow-x-auto" dir="ltr">
                    <pre>{item.example}</pre>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-blue-50 border-r-4 border-blue-500 p-4 rounded-l-md">
        <p className="text-blue-800 font-medium">
          💡 טיפ זהב: סדר נכון של הנתונים יחסוך לכם שעות בשלב העיבוד. זו עבודה "שחורה", אבל היא קריטית להצלחה.
        </p>
      </div>
    </section>
  );
};