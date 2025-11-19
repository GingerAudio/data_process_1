import React from 'react';
import { Sidebar } from './components/Sidebar';
import { IntroSection } from './components/IntroSection';
import { SheetsSection } from './components/SheetsSection';
import { ExcelSection } from './components/ExcelSection';
import { SummarySection } from './components/SummarySection';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50" dir="rtl">
      <div className="md:flex">
        {/* Navigation */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 min-w-0">
          <div className="max-w-4xl mx-auto px-4 md:px-12 py-8">
            
            <div className="mb-12 text-center md:text-right border-b border-slate-200 pb-8">
              <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">
                מדריך למידה: ניתוח ועיבוד נתונים
              </h1>
              <p className="text-xl text-slate-500">
                Excel ו-Google Sheets (גרסה משופרת)
              </p>
            </div>

            <div className="space-y-16">
              <IntroSection />
              <SheetsSection />
              <ExcelSection />
              <SummarySection />
            </div>

            <footer className="text-center py-12 text-slate-400 text-sm mt-12 border-t border-slate-200">
              © {new Date().getFullYear()} מדריך למידה אינטראקטיבי.
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
