import React from 'react';
import { COURSE_PHASES } from '../constants';
import { SectionTitle } from './SectionTitle';
import { Award } from 'lucide-react';

export const CourseStructure: React.FC = () => {
  return (
    <section id="course" className="py-12 scroll-mt-20">
      <SectionTitle 
        title="איך נעבוד בקורס?" 
        subtitle="תוכנית העבודה שלנו בנויה בצורה הדרגתית כדי להבטיח הבנה מלאה ויכולת יישום."
        icon={<Award className="w-8 h-8" />}
      />

      <div className="relative">
        {/* Vertical Line for Desktop */}
        <div className="hidden md:block absolute right-1/2 top-0 bottom-0 w-0.5 bg-slate-200 -mr-[1px]"></div>

        <div className="space-y-8 md:space-y-0">
          {COURSE_PHASES.map((phase, index) => (
            <div key={index} className={`md:flex items-center justify-between gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
              
              {/* Content Side */}
              <div className="w-full md:w-[45%] mb-4 md:mb-0">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:border-primary-200 transition-all">
                  <div className={`inline-block px-3 py-1 rounded-full text-white text-xs font-bold mb-3 ${phase.color}`}>
                    {phase.tool}
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">{phase.phase}: {phase.focus}</h3>
                  <ul className="space-y-2">
                    {phase.details.map((detail, i) => (
                      <li key={i} className="flex items-center text-slate-600 text-sm">
                        <span className="w-1.5 h-1.5 bg-slate-400 rounded-full ml-2"></span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Center Marker */}
              <div className="absolute right-4 md:right-1/2 w-8 h-8 bg-white border-4 border-primary-500 rounded-full -mr-4 hidden md:flex items-center justify-center z-10">
                <div className="w-2.5 h-2.5 bg-primary-500 rounded-full"></div>
              </div>

              {/* Empty Side for Desktop Balance */}
              <div className="w-full md:w-[45%] hidden md:block"></div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};