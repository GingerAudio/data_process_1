import React from 'react';
import { GLOSSARY_TERMS } from '../constants';
import { BookOpen, ArrowDown } from 'lucide-react';

export const SummarySection: React.FC = () => {
  return (
    <section id="summary" className="pt-12 pb-24 scroll-mt-20 border-t border-slate-200">
      
      <div className="bg-slate-900 rounded-2xl p-8 text-white mb-16">
         <div className="flex items-center gap-3 mb-6 text-primary-400">
            <BookOpen className="w-6 h-6" />
            <h2 className="text-2xl font-bold">גלוסריום (מילון מונחים)</h2>
         </div>
         
         <div className="grid sm:grid-cols-2 gap-x-12 gap-y-4">
            {GLOSSARY_TERMS.map((item, idx) => (
                <div key={idx} className="flex flex-col border-b border-slate-800 pb-2">
                    <span className="font-bold text-slate-200 mb-1">{item.term}</span>
                    <span className="text-sm text-slate-400">{item.definition}</span>
                </div>
            ))}
         </div>
      </div>

      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-6">כל הכבוד! סיימתם את המדריך 🎉</h2>
        <p className="text-lg text-slate-600 mb-8">
            עכשיו אתם יודעים לאסוף נתונים, לארגן אותם, לבצע חישובים ולמצוא תובנות.
        </p>
        
        <div className="inline-flex flex-col items-center">
            <button className="group bg-primary-600 hover:bg-primary-700 text-white text-lg font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center gap-3 cursor-default">
                נווטו למדריך הלמידה הבא בכפתורים למטה כאן
                <ArrowDown className="group-hover:translate-y-1 transition-transform" />
            </button>
        </div>
      </div>

      {/* Support Links */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 text-center border-t border-slate-100 pt-12">
        <div>
            <h4 className="font-bold text-slate-800 mb-2">נתקעתם?</h4>
            <p className="text-sm text-slate-600">לחצו על F1 או סמל העזרה (?) בתוכנה</p>
        </div>
        <div>
            <h4 className="font-bold text-slate-800 mb-2">חיפוש חכם</h4>
            <p className="text-sm text-slate-600">חפשו בגוגל: "Excel how to [השאלה שלכם]"</p>
        </div>
        <div>
            <h4 className="font-bold text-slate-800 mb-2">קהילות</h4>
            <p className="text-sm text-slate-600">Stack Overflow, Reddit, קבוצות פייסבוק</p>
        </div>
      </div>

    </section>
  );
};