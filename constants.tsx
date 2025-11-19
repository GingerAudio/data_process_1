import { ComparisonRow, QuizQuestion, TermDefinition, VideoResource } from './types';
import { LayoutGrid, Filter, Calculator, BarChart3 } from 'lucide-react';

export const APP_TITLE = "ניתוח ועיבוד נתונים";
export const APP_SUBTITLE = "מדריך למידה: Excel ו-Google Sheets";

export const COMPARISON_TABLE: ComparisonRow[] = [
  { feature: 'עלות', sheets: 'חינם', excel: 'בתשלום (Microsoft 365)' },
  { feature: 'גישה', sheets: 'דפדפן - מכל מקום', excel: 'תוכנה במחשב / אונליין' },
  { feature: 'עבודה משותפת', sheets: 'מעולה - כמה אנשים בו זמנית', excel: 'אפשרית אבל מסובכת יותר' },
  { feature: 'חיבור לטפסים', sheets: 'קל מאוד - Google Forms ישירות', excel: 'צריך עבודה ידנית' },
  { feature: 'גודל נתונים', sheets: 'טוב עד 10,000 שורות', excel: 'מצוין - מאות אלפי שורות' },
  { feature: 'פונקציות', sheets: 'בסיסיות ומספיקות', excel: 'מתקדמות מאוד' },
  { feature: 'עיצוב מותנה', sheets: 'קיים וקל ✓', excel: 'קיים ומתקדם ✓' },
  { feature: 'מתאים ל...', sheets: 'עבודה קבוצתית, שאלונים', excel: 'נתונים גדולים, חישובים מורכבים' },
];

export const INTRO_QUIZ: QuizQuestion[] = [
  {
    question: 'מה זה "ניתוח נתונים"?',
    options: [
      'העתקה של נתונים ממקום למקום',
      'הפיכת נתונים גולמיים למידע שימושי',
      'מחיקת נתונים ישנים',
      'שמירת נתונים בענן'
    ],
    correctAnswer: 1
  },
  {
    question: 'באיזה מהמקרים הבאים עדיף להשתמש ב-Google Sheets?',
    options: [
      'יש לי 500,000 שורות נתונים',
      'אני רוצה שכל הצוות יעבוד על אותו קובץ בו זמנית',
      'אני צריך פונקציות מתקדמות מאוד',
      'אין לי חיבור לאינטרנט'
    ],
    correctAnswer: 1
  },
  {
    question: 'מה ההבדל בין מיון לסינון?',
    options: [
      'אין הבדל - זה אותו דבר',
      'מיון משנה את סדר השורות, סינון מציג רק חלק מהן',
      'מיון מוחק שורות, סינון מוסיף שורות',
      'מיון עובד רק באקסל, סינון רק ב-Sheets'
    ],
    correctAnswer: 1
  }
];

export const SHEETS_QUIZ: QuizQuestion[] = [
  {
    question: 'איך יוצרים גיליון אלקטרוני מטופס Google Forms?',
    options: [
      'מעתיקים ידנית כל תשובה',
      'לוחצים על "תשובות" ואז על האייקון הירוק "צור גיליון"',
      'שולחים בקשה לגוגל',
      'מורידים קובץ PDF'
    ],
    correctAnswer: 1
  },
  {
    question: 'הנוסחה =COUNTIF(A1:A50,"כן") עושה מה?',
    options: [
      'סופרת כמה פעמים המילה "כן" מופיעה בטווח A1 עד A50',
      'מוחקת את המילה "כן"',
      'מחליפה "כן" ב"לא"',
      'צובעת תאים עם "כן"'
    ],
    correctAnswer: 0
  }
];

export const EXCEL_QUIZ: QuizQuestion[] = [
  {
    question: 'איך מתחילה כל נוסחה באקסל?',
    options: [
      'במספר',
      'בסימן שווה (=)',
      'באות',
      'בסימן פלוס (+)'
    ],
    correctAnswer: 1
  },
  {
    question: 'מה תעשה הנוסחה =SUM(A1:A5) אם בתאים A1 עד A5 יש: 10, 20, 30, 40, 50?',
    options: [
      'תציג את המספר הראשון (10)',
      'תחשב את הממוצע (30)',
      'תחבר הכל ותציג 150',
      'תמצא את המספר הגדול ביותר (50)'
    ],
    correctAnswer: 2
  },
  {
    question: 'מה ההבדל בין DELETE (ניקוי) למחיקת תא?',
    options: [
      'אין הבדל',
      'DELETE מוחק רק תוכן, מחיקה מסירה את התא לגמרי',
      'DELETE מוחק את כל הגיליון',
      'מחיקה רק משנה צבע'
    ],
    correctAnswer: 1
  }
];

export const GLOSSARY_TERMS: TermDefinition[] = [
  { term: 'תא (Cell)', definition: 'מפגש של עמודה ושורה, למשל A1' },
  { term: 'טווח (Range)', definition: 'קבוצת תאים, למשל A1:B10' },
  { term: 'נוסחה (Formula)', definition: 'חישוב המתחיל ב-=' },
  { term: 'פונקציה (Function)', definition: 'פעולה מוגדרת מראש, כמו SUM או AVERAGE' },
  { term: 'עמודה (Column)', definition: 'קו אנכי, מסומן באותיות (A, B, C)' },
  { term: 'שורה (Row)', definition: 'קו אופקי, מסומן במספרים (1, 2, 3)' },
  { term: 'מיון (Sort)', definition: 'סידור נתונים לפי סדר מסוים' },
  { term: 'סינון (Filter)', definition: 'הצגת רק חלק מהנתונים לפי קריטריון' },
  { term: 'עיצוב מותנה', definition: 'הדגשה בצבע בהתאם לערך' },
  { term: 'טבלה (Table)', definition: 'ארגון מסודר של נתונים עם כותרות וקישורים דינמיים' },
];

export const VIDEOS = {
  INTRO: { title: 'לפענח אקסל - מנתונים להחלטות', url: 'https://youtu.be/YZgKL9_hMx4', duration: '5:33' },
  SHEETS_TABLES: { title: 'טבלאות ב-Google Sheets', url: 'https://youtu.be/DziBcx-ih2k' },
  SHEETS_FORMATTING: { title: 'עיצוב מותנה ב-Google Sheets', url: 'https://www.youtube.com/watch?v=vJcP0wro97k' },
  SHEETS_PLAYLIST: { title: 'פלייליסט מלא - Google Sheets', url: 'https://www.youtube.com/playlist?list=PLCnu1tca0GNOSyCKAIYUXM5kOF2C6vafy' },
  EXCEL_INTRO: { title: 'הכרות עם תוכנת Excel - שיעור 1', url: 'https://www.youtube.com/watch?v=W9HxzkZfs4c', duration: '7:51' },
  EXCEL_PLAYLIST: { title: 'פלייליסט מלא - Excel', url: 'https://www.youtube.com/playlist?list=PLBIMsvMf0TG8XP1-FH1Uv65X9yMLxuwAP' }
};

export const PRINCIPLES_DATA = [
  {
    title: 'ארגון הנתונים',
    description: 'כל שורה = ישות אחת (אדם/תשובה), כל עמודה = משתנה אחד. טבלה מסודרת היא הבסיס להכל.',
    example: 'Name | Age | City\nDani | 28 | TA',
    icon: LayoutGrid
  },
  {
    title: 'מיון וסינון',
    description: 'להתמקד במה שחשוב. מיון עוזר למצוא קיצון, סינון עוזר להתמקד בקבוצה ספציפית.',
    icon: Filter
  },
  {
    title: 'חישובים',
    description: 'להפוך מספרים בודדים למדדים מסכמים: סכום, ממוצע, מקסימום.',
    icon: Calculator
  },
  {
    title: 'ויזואליזציה',
    description: 'המוח האנושי מעבד תמונות מהר יותר ממספרים. גרף טוב שווה אלף מילים.',
    icon: BarChart3
  }
];

export const COMPARISON_DATA = [
    { criteria: 'מחיר', excel: 'בתשלום (חלק מ-Office)', sheets: 'חינם (חשבון Google)', winner: 'sheets' },
    { criteria: 'עבודה משותפת', excel: 'מסורבלת, דורשת OneDrive', sheets: 'מעולה, בזמן אמת', winner: 'sheets' },
    { criteria: 'נפח נתונים', excel: 'מיליוני שורות, ביצועים חזקים', sheets: 'מתחיל לגמגם ב-50,000 שורות', winner: 'excel' },
    { criteria: 'פונקציות מתקדמות', excel: 'חזק מאוד (Power Query, VBA)', sheets: 'טוב, עם Apps Script', winner: 'excel' },
    { criteria: 'נגישות', excel: 'התקנה מקומית (בעיקר)', sheets: 'מכל דפדפן ומכשיר', winner: 'sheets' }
];

export const COURSE_PHASES = [
    {
        tool: 'Excel & Sheets',
        phase: 'שלב 1',
        focus: 'יסודות וארגון',
        color: 'bg-blue-500',
        details: ['מבנה הגליון', 'סוגי נתונים', 'מיון וסינון בסיסי']
    },
    {
        tool: 'Google Sheets',
        phase: 'שלב 2',
        focus: 'איסוף ושיתוף',
        color: 'bg-green-600',
        details: ['Google Forms', 'שיתוף והרשאות', 'פונקציות ענן']
    },
    {
        tool: 'Microsoft Excel',
        phase: 'שלב 3',
        focus: 'עיבוד מתקדם',
        color: 'bg-green-700',
        details: ['נוסחאות מתקדמות', 'ניקוי נתונים', 'אוטומציה בסיסית']
    },
    {
        tool: 'סיכום',
        phase: 'שלב 4',
        focus: 'הצגת נתונים',
        color: 'bg-purple-600',
        details: ['עקרונות ויזואליזציה', 'בחירת הגרף הנכון', 'בניית דשבורד פשוט']
    }
];

export const SUMMARY_POINTS = [
    { term: 'ניתוח נתונים', def: 'הפקת תובנות ממידע גולמי' },
    { term: 'Excel', def: 'כלי חזק לעיבוד עמוק' },
    { term: 'Sheets', def: 'כלי גמיש לעבודה משותפת' },
    { term: 'ויזואליזציה', def: 'הצגה גרפית של נתונים' }
];