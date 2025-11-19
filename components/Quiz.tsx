import React, { useState } from 'react';
import { QuizQuestion } from '../types';
import { CheckCircle2, XCircle, HelpCircle } from 'lucide-react';

interface QuizProps {
  title: string;
  questions: QuizQuestion[];
}

export const Quiz: React.FC<QuizProps> = ({ title, questions }) => {
  // Map to store selected answer for each question index
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState<Record<number, boolean>>({});

  const handleSelect = (qIndex: number, optionIndex: number) => {
    if (showResults[qIndex]) return; // Prevent changing after showing result
    setUserAnswers(prev => ({ ...prev, [qIndex]: optionIndex }));
  };

  const checkAnswer = (qIndex: number) => {
    setShowResults(prev => ({ ...prev, [qIndex]: true }));
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden my-8">
      <div className="bg-primary-50 p-4 border-b border-primary-100 flex items-center gap-2">
        <HelpCircle className="text-primary-600 w-5 h-5" />
        <h3 className="font-bold text-primary-900">{title}</h3>
      </div>
      
      <div className="divide-y divide-slate-100">
        {questions.map((q, qIndex) => {
          const isAnswered = showResults[qIndex];
          const isCorrect = userAnswers[qIndex] === q.correctAnswer;
          
          return (
            <div key={qIndex} className="p-6">
              <p className="font-medium text-slate-800 mb-4 text-lg">{qIndex + 1}. {q.question}</p>
              
              <div className="space-y-3">
                {q.options.map((option, optIndex) => (
                  <div 
                    key={optIndex}
                    onClick={() => handleSelect(qIndex, optIndex)}
                    className={`
                      relative p-3 rounded-lg border-2 cursor-pointer transition-all flex items-center justify-between
                      ${!isAnswered && userAnswers[qIndex] === optIndex ? 'border-primary-500 bg-primary-50' : ''}
                      ${!isAnswered && userAnswers[qIndex] !== optIndex ? 'border-slate-200 hover:border-slate-300' : ''}
                      ${isAnswered && optIndex === q.correctAnswer ? 'border-green-500 bg-green-50' : ''}
                      ${isAnswered && userAnswers[qIndex] === optIndex && optIndex !== q.correctAnswer ? 'border-red-500 bg-red-50' : ''}
                      ${isAnswered && optIndex !== q.correctAnswer && userAnswers[qIndex] !== optIndex ? 'opacity-50 border-slate-100' : ''}
                    `}
                  >
                    <span className="text-slate-700">{option}</span>
                    
                    {isAnswered && optIndex === q.correctAnswer && (
                      <CheckCircle2 className="text-green-600 w-5 h-5" />
                    )}
                    {isAnswered && userAnswers[qIndex] === optIndex && optIndex !== q.correctAnswer && (
                      <XCircle className="text-red-500 w-5 h-5" />
                    )}
                  </div>
                ))}
              </div>

              {!isAnswered && (
                <button
                  onClick={() => checkAnswer(qIndex)}
                  disabled={userAnswers[qIndex] === undefined}
                  className="mt-4 px-4 py-2 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  בדוק תשובה
                </button>
              )}
              
              {isAnswered && (
                <div className={`mt-4 text-sm font-medium ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                  {isCorrect ? 'כל הכבוד! תשובה נכונה.' : 'לא נורא, נסה שוב בפעם הבאה.'}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
