import React, { useState } from 'react';
import { COMPARISON_DATA } from '../constants';
import { SectionTitle } from './SectionTitle';
import { Layers, FileSpreadsheet, Cloud, Check, X } from 'lucide-react';

export const PlatformsComparison: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'table'>('overview');

  return (
    <section id="platforms" className="py-12 scroll-mt-20">
      <SectionTitle 
        title="Excel vs. Google Sheets" 
        subtitle="הענקית החזקה מול הענן הגמיש. במה כדאי לבחור?"
        icon={<Layers className="w-8 h-8" />}
      />

      {/* Tabs */}
      <div className="flex gap-4 mb-8 bg-white p-1 rounded-lg border border-slate-200 w-fit mx-auto md:mx-0">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
            activeTab === 'overview' 
              ? 'bg-primary-600 text-white shadow-sm' 
              : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          סקירה כללית
        </button>
        <button
          onClick={() => setActiveTab('table')}
          className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
            activeTab === 'table' 
              ? 'bg-primary-600 text-white shadow-sm' 
              : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          טבלת השוואה מלאה
        </button>
      </div>

      {activeTab === 'overview' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Excel Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden group">
            <div className="bg-excel h-2 group-hover:h-3 transition-all duration-300"></div>
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <FileSpreadsheet className="text-excel w-8 h-8" />
                <h3 className="text-2xl font-bold text-slate-800">Microsoft Excel</h3>
              </div>
              <p className="text-slate-600 mb-6">
                התוכנה המסורתית והחזקה ביותר בשוק. מעולה לחישובים מורכבים, נתונים בנפח עצום ואוטומציה עסקית.
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 shrink-0" />
                  <span className="text-sm text-slate-700">כוח עיבוד ענק (מאות אלפי שורות)</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 shrink-0" />
                  <span className="text-sm text-slate-700">פונקציות מתקדמות (Pivot, Query)</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 shrink-0" />
                  <span className="text-sm text-slate-700">פרטיות מלאה (שמירה מקומית)</span>
                </div>
                <div className="flex items-start gap-2">
                   <X className="w-5 h-5 text-red-400 mt-0.5 shrink-0" />
                   <span className="text-sm text-slate-500">בתשלום (חלק מ-Office)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sheets Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden group">
            <div className="bg-sheets h-2 group-hover:h-3 transition-all duration-300"></div>
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Cloud className="text-sheets w-8 h-8" />
                <h3 className="text-2xl font-bold text-slate-800">Google Sheets</h3>
              </div>
              <p className="text-slate-600 mb-6">
                הפתרון הגמיש שחי בענן. אידיאלי לשיתוף פעולה בזמן אמת, עבודה מכל מכשיר ואיסוף נתונים.
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 shrink-0" />
                  <span className="text-sm text-slate-700">חינם ונגיש מכל דפדפן</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 shrink-0" />
                  <span className="text-sm text-slate-700">שיתוף מושלם בזמן אמת</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-0.5 shrink-0" />
                  <span className="text-sm text-slate-700">חיבור אוטומטי ל-Google Forms</span>
                </div>
                <div className="flex items-start gap-2">
                   <X className="w-5 h-5 text-red-400 mt-0.5 shrink-0" />
                   <span className="text-sm text-slate-500">ביצועים איטיים בנתונים גדולים</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-slate-200">
          <table className="w-full text-right border-collapse">
            <thead className="bg-slate-50">
              <tr>
                <th className="p-4 text-sm font-bold text-slate-900 border-b border-slate-200">קריטריון</th>
                <th className="p-4 text-sm font-bold text-excel border-b border-slate-200">Excel</th>
                <th className="p-4 text-sm font-bold text-sheets border-b border-slate-200">Google Sheets</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_DATA.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-0">
                  <td className="p-4 font-medium text-slate-800">{row.criteria}</td>
                  <td className={`p-4 text-slate-600 ${row.winner === 'excel' ? 'bg-green-50/50' : ''}`}>{row.excel}</td>
                  <td className={`p-4 text-slate-600 ${row.winner === 'sheets' ? 'bg-green-50/50' : ''}`}>{row.sheets}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};