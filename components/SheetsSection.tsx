import React from 'react';
import { SectionTitle } from './SectionTitle';
import { Cloud, FileSpreadsheet, Table2 } from 'lucide-react';
import { SHEETS_QUIZ, VIDEOS } from '../constants';
import { Quiz } from './Quiz';
import { VideoCard } from './VideoCard';

export const SheetsSection: React.FC = () => {
  return (
    <section id="sheets" className="py-12 scroll-mt-20 border-t border-slate-200">
      <SectionTitle 
        title="חלק 2: מדריך Google Sheets" 
        subtitle="הכוח של הענן - חיבור לטפסים ועבודה משותפת"
        icon={<Cloud className="w-8 h-8" />}
      />

      <div className="prose prose-slate max-w-none">
        
        {/* Integration Guide */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm mb-8">
          <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2 mb-4">
            <FileSpreadsheet className="text-green-600" />
            איך ממירים טופס שאלון לגליון אלקטרוני?
          </h3>
          <p className="text-slate-600 mb-4">
            כשאתם יוצרים שאלון ב-Google Forms, התשובות נאספות אוטומטית. כך רואים אותן:
          </p>
          <ol className="list-decimal list-inside space-y-2 text-slate-700 marker:font-bold marker:text-primary-600">
            <li>פתחו את השאלון ב-Google Forms</li>
            <li>לחצו על הלשונית <strong>"תשובות"</strong> בחלק העליון</li>
            <li>לחצו על האייקון הירוק <strong>"צור גיליון אלקטרוני"</strong> (סמל של טבלה)</li>
            <li>בחרו <strong>"צור גיליון חדש"</strong> ולחצו "צור"</li>
          </ol>
          <div className="mt-4 text-sm bg-green-50 text-green-800 p-3 rounded">
            💡 הגיליון מתעדכן אוטומטית כשמישהו עונה על השאלון!
          </div>
        </div>

        {/* Features Grid */}
        <h3 className="text-xl font-bold text-slate-800 mb-6">מה אפשר לעשות עם Google Sheets?</h3>
        <div className="grid gap-6 md:grid-cols-2 mb-8">
          
          <div className="bg-slate-50 p-5 rounded-lg">
            <h4 className="font-bold text-slate-900 mb-2">1. מיון נתונים (Sort)</h4>
            <p className="text-sm text-slate-600 mb-2">סידור תשובות לפי גיל, שם או תאריך.</p>
            <div className="text-xs text-slate-500 bg-white p-2 rounded border border-slate-200">
              נתונים ← מיין טווח ← בחר עמודה
            </div>
          </div>

          <div className="bg-slate-50 p-5 rounded-lg">
            <h4 className="font-bold text-slate-900 mb-2">2. סינון נתונים (Filter)</h4>
            <p className="text-sm text-slate-600 mb-2">הצגת תשובות ספציפיות (למשל רק מקבוצת גיל מסוימת).</p>
            <div className="text-xs text-slate-500 bg-white p-2 rounded border border-slate-200">
              סמן שורה ראשונה ← נתונים ← צור מסנן
            </div>
          </div>

          <div className="bg-slate-50 p-5 rounded-lg md:col-span-2">
            <div className="flex justify-between items-start">
              <div>
                 <h4 className="font-bold text-slate-900 mb-2">3. עיצוב מותנה (Conditional Formatting)</h4>
                 <p className="text-sm text-slate-600 mb-3">
                  הדגשת ערכים חשובים בצבע אוטומטי. למשל: ירוק ל"כן", אדום ל"לא".
                 </p>
                 <div className="text-xs text-slate-500 bg-white p-2 rounded border border-slate-200 inline-block">
                  עיצוב ← עיצוב מותנה ← בחר כלל וצבע
                 </div>
              </div>
              <div className="shrink-0 hidden sm:block">
                  <VideoCard video={VIDEOS.SHEETS_FORMATTING} />
              </div>
            </div>
             {/* Mobile Video fallback */}
             <div className="mt-4 sm:hidden">
                  <VideoCard video={VIDEOS.SHEETS_FORMATTING} />
              </div>
          </div>
        </div>

        {/* Basic Formulas */}
        <h3 className="text-xl font-bold text-slate-800 mb-4">4. חישובים בסיסיים</h3>
        <div className="space-y-4 mb-8">
          <div className="flex flex-col md:flex-row md:items-center gap-4 border-b border-slate-100 pb-4">
            <code className="bg-slate-800 text-green-400 px-3 py-1 rounded font-mono whitespace-nowrap" dir="ltr">
              =COUNTIF(B2:B100,"כן")
            </code>
            <p className="text-slate-600 text-sm">סופר כמה פעמים המילה "כן" מופיעה בעמודה B.</p>
          </div>
          <div className="flex flex-col md:flex-row md:items-center gap-4 border-b border-slate-100 pb-4">
            <code className="bg-slate-800 text-green-400 px-3 py-1 rounded font-mono whitespace-nowrap" dir="ltr">
              =AVERAGE(C2:C100)
            </code>
            <p className="text-slate-600 text-sm">מחשב את הממוצע של המספרים בעמודה C.</p>
          </div>
          <div className="flex flex-col md:flex-row md:items-center gap-4">
             <code className="bg-slate-800 text-green-400 px-3 py-1 rounded font-mono whitespace-nowrap" dir="ltr">
              =SUM(D2:D100)
            </code>
            <p className="text-slate-600 text-sm">מחבר את כל המספרים בעמודה D.</p>
          </div>
        </div>

        <div className="bg-purple-50 p-4 rounded-lg border border-purple-100 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Table2 className="text-purple-600 shrink-0 w-6 h-6" />
            <div>
              <span className="font-bold text-purple-900 block text-lg">פיצ'ר הטבלאות (Tables)</span>
              <span className="text-purple-700 text-sm">Google Sheets מציע כעת פיצ'ר "טבלה" לארגון חכם של נתונים.</span>
            </div>
          </div>
          <div className="bg-white rounded-lg p-2 shadow-sm">
             <VideoCard video={VIDEOS.SHEETS_TABLES} />
          </div>
        </div>

        <Quiz title="שאלות לתרגול - חלק 2" questions={SHEETS_QUIZ} />
        
        <div className="mt-8">
           <h4 className="text-sm font-bold text-slate-500 uppercase mb-3">משאבים נוספים</h4>
           <VideoCard video={VIDEOS.SHEETS_PLAYLIST} />
        </div>

      </div>
    </section>
  );
};