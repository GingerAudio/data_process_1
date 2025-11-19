import React from 'react';
import { SUMMARY_POINTS } from '../constants';

export const Summary: React.FC = () => {
  return (
    <section id="summary" className="py-12 bg-slate-900 text-white -mx-4 px-4 md:-mx-8 md:px-8 rounded-3xl my-12">
      <div className="max-w-4xl mx-auto text-center mb-10">
        <h2 className="text-3xl font-bold mb-4">לסיכום</h2>
        <p className="text-slate-300 text-lg">
          ניתוח נתונים הוא לא רק טכניקה, הוא שפה. הנה המילון המקוצר שלכם:
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {SUMMARY_POINTS.map((point, idx) => (
          <div key={idx} className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 backdrop-blur-sm text-center">
            <h3 className="text-primary-400 text-xl font-bold mb-2">{point.term}</h3>
            <p className="text-slate-300 text-sm">{point.def}</p>
          </div>
        ))}
      </div>
    </section>
  );
};