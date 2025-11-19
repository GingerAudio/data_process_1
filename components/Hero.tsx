import React from 'react';
import { APP_TITLE, APP_SUBTITLE } from '../constants';
import { BarChart3 } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <header id="intro" className="pt-12 pb-16 scroll-mt-20">
      <div className="flex items-start gap-4 mb-6">
        <div className="bg-primary-100 p-3 rounded-xl text-primary-600">
          <BarChart3 className="w-10 h-10" />
        </div>
        <div>
          <div className="text-sm font-bold text-primary-600 tracking-wider uppercase mb-1">מדריך למידה מס' 1</div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-3 leading-tight">
            {APP_TITLE}
          </h1>
          <p className="text-xl md:text-2xl text-slate-500 font-light">
            {APP_SUBTITLE}
          </p>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 mt-8">
        <h3 className="text-2xl font-bold text-slate-800 mb-4">להתחיל: מה זה בעצם ניתוח נתונים?</h3>
        <p className="text-lg text-slate-600 leading-relaxed mb-6">
          שאלתם את הקהילה, התגובות התחילו להגיע. עשרות, מאות תשובות. טוב, אבל עכשיו מה?
          <br /><br />
          <strong className="text-primary-700">ניתוח נתונים</strong> הוא התהליך של הפיכת ערימת נתונים גולמיים לסיפור מובן ופעיל. 
          כלומר: לקיחת מידע ו<span className="bg-yellow-100 px-1">בחירה בחלקים החשובים</span>, כמו צלם שמחפש את הפריים המושלם מתוך מאות תמונות.
        </p>
        <div className="flex items-center gap-4 text-sm font-medium text-slate-500 border-t border-slate-100 pt-4">
          <span>🎯 למה זה משנה?</span>
          <span>• 200 תשובות ללא סדר = רעש</span>
          <span>• 200 תשובות מנותחות = החלטות מבוססות</span>
        </div>
      </div>
    </header>
  );
};