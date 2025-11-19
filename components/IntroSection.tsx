import React from 'react';
import { SectionTitle } from './SectionTitle';
import { BarChart3, Filter, Calculator, LayoutGrid } from 'lucide-react';
import { COMPARISON_TABLE, INTRO_QUIZ, VIDEOS } from '../constants';
import { Quiz } from './Quiz';
import { VideoCard } from './VideoCard';

export const IntroSection: React.FC = () => {
  return (
    <section id="intro" className="py-12 scroll-mt-20">
      <SectionTitle 
        title="חלק 1: מבוא לניתוח נתונים" 
        subtitle="למה אנחנו בכלל צריכים את זה? ואיך הופכים מספרים לתובנות?"
        icon={<BarChart3 className="w-8 h-8" />}
      />

      <div className="prose prose-slate max-w-none">
        <h3 className="text-xl font-bold text-slate-800 mb-4">למה ניתוח נתונים?</h3>
        <p className="text-slate-600 mb-6">
          אספתם תשובות מהשאלון - עשרות, מאות. אבל בלי ניתוח, זה רק רשימה של מספרים. 
          <span className="font-bold text-primary-700"> ניתוח נתונים</span> הופך את המספרים האלה לתובנות שאפשר להשתמש בהן.
        </p>

        <div className="bg-blue-50 p-6 rounded-xl border-l-4 border-blue-500 mb-8">
          <h4 className="font-bold text-blue-900 mb-2">דוגמה מהחיים:</h4>
          <ul className="list-disc list-inside space-y-1 text-blue-800">
            <li>יש לכם 200 תשובות מהקהילה על שירותי הספרייה</li>
            <li><strong>בלי ניתוח:</strong> פשוט רשימה ארוכה</li>
            <li><strong>עם ניתוח:</strong> אתם יודעים כמה אחוז רוצים שעות פתיחה מאוחרות, באיזו קבוצת גיל, ומה השירות הכי מבוקש</li>
          </ul>
        </div>

        <h3 className="text-xl font-bold text-slate-800 mb-6">עקרונות בסיסיים</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm">
            <div className="flex items-center gap-3 mb-3 text-primary-600">
              <LayoutGrid size={24} />
              <span className="font-bold">1. ארגון הנתונים</span>
            </div>
            <p className="text-sm text-slate-600 mb-3">כל שורה = תשובה אחת. כל עמודה = שאלה אחת.</p>
            <div className="bg-slate-900 text-slate-300 p-3 rounded text-xs font-mono" dir="ltr">
              Name | Age | City<br/>
              -----|-----|-----<br/>
              Dani | 28  | TA<br/>
              Ruth | 45  | Haifa
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm">
            <div className="flex items-center gap-3 mb-3 text-primary-600">
              <Filter size={24} />
              <span className="font-bold">2. סינון ומיון</span>
            </div>
            <p className="text-sm text-slate-600">
              <strong>מיון:</strong> סידור הנתונים (א-ב, 1-10).<br/>
              <strong>סינון:</strong> הצגת רק חלק מהנתונים (למשל: רק תושבי חיפה).
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm">
            <div className="flex items-center gap-3 mb-3 text-primary-600">
              <Calculator size={24} />
              <span className="font-bold">3. חישובים</span>
            </div>
            <p className="text-sm text-slate-600">
              <strong>COUNT:</strong> כמה תשובות?<br/>
              <strong>SUM:</strong> מה הסך הכל?<br/>
              <strong>AVERAGE:</strong> מה הממוצע?
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm">
            <div className="flex items-center gap-3 mb-3 text-primary-600">
              <BarChart3 size={24} />
              <span className="font-bold">4. הצגה ויזואלית</span>
            </div>
            <p className="text-sm text-slate-600">
              גרף או תרשים עוזר להבין את הנתונים בשנייה אחת, במקום לקרוא מאות שורות.
            </p>
          </div>
        </div>

        <div className="mb-10">
           <h4 className="text-lg font-bold text-slate-800 mb-3">📺 סרטון הדרכה</h4>
           <VideoCard video={VIDEOS.INTRO} />
           <p className="text-sm text-slate-500 mt-2 text-center italic">הסרטון הזה מהווה מבוא מעולה להבנת למה אקסל חשובה וכיצד תוכלו להשתמש בה</p>
        </div>

        <h3 className="text-xl font-bold text-slate-800 mb-6">השוואה: Google Sheets מול Excel</h3>
        <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-slate-200 mb-10">
          <table className="w-full text-right border-collapse">
            <thead className="bg-slate-50">
              <tr>
                <th className="p-4 text-sm font-bold text-slate-900 border-b border-slate-200">תכונה</th>
                <th className="p-4 text-sm font-bold text-green-700 border-b border-slate-200">Google Sheets</th>
                <th className="p-4 text-sm font-bold text-green-900 border-b border-slate-200">Excel</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {COMPARISON_TABLE.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50">
                  <td className="p-4 font-medium text-slate-800">{row.feature}</td>
                  <td className="p-4 text-slate-600">{row.sheets}</td>
                  <td className="p-4 text-slate-600">{row.excel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-amber-50 p-5 rounded-lg border border-amber-200 mb-8">
          <h4 className="font-bold text-amber-900 mb-2">🤔 אז איך בוחרים?</h4>
          <ul className="space-y-1 text-sm text-amber-800">
            <li>• אם אתם עובדים עם <strong>Google Forms</strong> ← בחרו ב-<strong>Sheets</strong></li>
            <li>• אם אתם צריכים לעבוד עם <strong>הרבה מאוד נתונים</strong> ← בחרו ב-<strong>Excel</strong></li>
            <li>• אם אתם רוצים ש<strong>כמה אנשים יעבדו ביחד</strong> ← בחרו ב-<strong>Sheets</strong></li>
          </ul>
        </div>

        <Quiz title="שאלות לתרגול - חלק 1" questions={INTRO_QUIZ} />
      </div>
    </section>
  );
};