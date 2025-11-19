import React from 'react';
import { SectionTitle } from './SectionTitle';
import { FileSpreadsheet, Sigma, AlertTriangle, Lightbulb } from 'lucide-react';
import { EXCEL_QUIZ, VIDEOS } from '../constants';
import { Quiz } from './Quiz';
import { VideoCard } from './VideoCard';

export const ExcelSection: React.FC = () => {
  return (
    <section id="excel" className="py-12 scroll-mt-20 border-t border-slate-200">
      <SectionTitle 
        title="חלק 3: מדריך Excel" 
        subtitle="הכלי המקצועי לעיבוד נתונים מתקדם"
        icon={<FileSpreadsheet className="w-8 h-8" />}
      />

      <div className="mb-8">
        <VideoCard video={VIDEOS.EXCEL_INTRO} />
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-10">
        <div className="flex items-center gap-3 mb-4">
            <div className="bg-green-100 p-2 rounded-full">
                <Sigma className="text-green-700 w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">הכלל החשוב ביותר</h3>
        </div>
        <p className="text-lg font-medium text-slate-800 mb-2">
            כל נוסחה באקסל מתחילה בסימן שווה (=)
        </p>
        <p className="text-slate-600 text-sm mb-4">
            הסימן = אומר לאקסל: "תפסיק להתייחס לזה כטקסט, ותתחיל לחשב!"
        </p>
        <div className="grid grid-cols-2 gap-4 text-center">
            <div className="bg-slate-100 p-3 rounded">
                <div className="text-xs text-slate-500 mb-1">כתיבה</div>
                <code className="font-mono font-bold text-red-500">10+5</code>
                <div className="text-xs text-slate-500 mt-1">אקסל רואה: טקסט</div>
            </div>
            <div className="bg-green-50 p-3 rounded border border-green-200">
                <div className="text-xs text-green-700 mb-1">כתיבה נכונה</div>
                <code className="font-mono font-bold text-green-700">=10+5</code>
                <div className="text-xs text-green-700 mt-1">אקסל מחשב: 15</div>
            </div>
        </div>
      </div>

      <h3 className="text-xl font-bold text-slate-800 mb-6">פונקציות נפוצות</h3>
      <div className="grid md:grid-cols-2 gap-4 mb-10">
         {[
            { name: 'SUM', desc: 'סכום - מחבר את כל המספרים', code: '=SUM(A1:A10)' },
            { name: 'AVERAGE', desc: 'ממוצע - מחשב את הממוצע', code: '=AVERAGE(B1:B20)' },
            { name: 'COUNT', desc: 'ספירה - כמה תאים מכילים מספרים', code: '=COUNT(C1:C50)' },
            { name: 'MAX/MIN', desc: 'מציאת הערך הגבוה או הנמוך ביותר', code: '=MAX(D1:D30)' },
            { name: 'COUNTIF', desc: 'ספירה עם תנאי (למשל רק "כן")', code: '=COUNTIF(E1:E100,"כן")' },
         ].map((func, i) => (
            <div key={i} className="bg-white border border-slate-200 p-4 rounded-lg hover:border-primary-300 transition-colors">
                <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-slate-800">{func.name}</h4>
                    <code className="bg-slate-100 text-slate-600 text-xs px-2 py-1 rounded" dir="ltr">{func.code}</code>
                </div>
                <p className="text-sm text-slate-600">{func.desc}</p>
            </div>
         ))}
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-10">
        {/* Mistakes */}
        <div className="bg-red-50 p-6 rounded-xl border border-red-100">
            <h4 className="font-bold text-red-900 flex items-center gap-2 mb-4">
                <AlertTriangle className="w-5 h-5" />
                טעויות נפוצות
            </h4>
            <ul className="space-y-3 text-sm">
                <li className="flex gap-2">
                    <span className="text-red-500 font-bold">❌</span>
                    <span className="text-red-800">לא לסמן כותרות בעת מיון (הנתונים מתערבבים!)</span>
                </li>
                <li className="flex gap-2">
                    <span className="text-red-500 font-bold">❌</span>
                    <span className="text-red-800">מחיקה של טבלה כולה במקום ניקוי תוכן</span>
                </li>
                <li className="flex gap-2">
                    <span className="text-red-500 font-bold">❌</span>
                    <span className="text-red-800">כתיבת טווח שגוי (למשל A-B במקום A:B)</span>
                </li>
            </ul>
        </div>

        {/* Pro Tips */}
        <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
            <h4 className="font-bold text-blue-900 flex items-center gap-2 mb-4">
                <Lightbulb className="w-5 h-5" />
                קיצורי מקלדת למקצוענים
            </h4>
            <ul className="space-y-2 text-sm text-blue-800" dir="ltr">
                <li className="flex justify-between bg-white/50 p-1 rounded">
                    <span>Undo</span>
                    <kbd className="font-mono bg-white px-1 rounded border">Ctrl+Z</kbd>
                </li>
                <li className="flex justify-between bg-white/50 p-1 rounded">
                    <span>Select All</span>
                    <kbd className="font-mono bg-white px-1 rounded border">Ctrl+A</kbd>
                </li>
                <li className="flex justify-between bg-white/50 p-1 rounded">
                    <span>Copy / Paste</span>
                    <kbd className="font-mono bg-white px-1 rounded border">Ctrl+C / V</kbd>
                </li>
                <li className="flex justify-between bg-white/50 p-1 rounded">
                    <span>Edit Formula</span>
                    <kbd className="font-mono bg-white px-1 rounded border">F2</kbd>
                </li>
            </ul>
        </div>
      </div>

      <Quiz title="שאלות לתרגול - חלק 3" questions={EXCEL_QUIZ} />

      <div className="mt-8">
           <VideoCard video={VIDEOS.EXCEL_PLAYLIST} />
      </div>

    </section>
  );
};
