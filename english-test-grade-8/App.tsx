
import React, { useState, useCallback } from 'react';
import { quizQuestions } from './constants';
import { Question } from './types';
import QuestionCard from './components/QuestionCard';
import ScoreCard from './components/ScoreCard';

const App: React.FC = () => {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [score, setScore] = useState<number | null>(null);

  const handleAnswerChange = useCallback((questionId: number, answer: string) => {
    if (isSubmitted) return;
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  }, [isSubmitted]);

  const handleSubmit = () => {
    let correctCount = 0;
    quizQuestions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });
    const finalScore = (correctCount / quizQuestions.length) * 10;
    setScore(parseFloat(finalScore.toFixed(2)));
    setIsSubmitted(true);
  };
  
  const handleReset = () => {
    setAnswers({});
    setIsSubmitted(false);
    setScore(null);
    window.scrollTo(0, 0);
  };

  const allQuestionsAnswered = Object.keys(answers).length === quizQuestions.length;

  return (
    <div className="min-h-screen font-sans antialiased text-slate-800">
      <main className="max-w-4xl mx-auto p-4 sm:p-6 md:p-8">
        <header className="mb-8 text-center bg-white p-6 rounded-xl shadow-lg border-b-4 border-blue-500">
          <h1 className="text-3xl sm:text-4xl font-bold text-blue-600">REVISION FOR THE FIRST MID-TERM TEST</h1>
          <h2 className="text-xl sm:text-2xl text-slate-600 mt-1">ENGLISH 8 (UNIT 1,2)</h2>
          <div className="mt-4 text-lg text-slate-500 flex justify-center items-center gap-x-6 gap-y-2 flex-wrap">
            <span><strong>Name:</strong> Linh Chi B2-elly</span>
            <span><strong>Class:</strong> 8A6</span>
          </div>
        </header>

        {isSubmitted && score !== null && <ScoreCard score={score} totalQuestions={quizQuestions.length} onReset={handleReset} />}

        <div className="space-y-6">
          {quizQuestions.map((q, index) => (
            <QuestionCard 
              key={q.id}
              question={q}
              questionNumber={index + 1}
              selectedAnswer={answers[q.id]}
              onAnswerChange={handleAnswerChange}
              isSubmitted={isSubmitted}
            />
          ))}
        </div>

        {!isSubmitted && (
          <div className="mt-8 flex justify-center">
            <button
              onClick={handleSubmit}
              disabled={!allQuestionsAnswered}
              className={`px-8 py-4 text-xl font-bold rounded-lg transition-all duration-300 shadow-lg transform hover:scale-105 ${
                allQuestionsAnswered 
                  ? 'bg-blue-600 text-white hover:bg-blue-700' 
                  : 'bg-slate-300 text-slate-500 cursor-not-allowed'
              }`}
            >
              Submit Test
            </button>
          </div>
        )}
      </main>
      <footer className="text-center p-4 text-slate-500">
        <p>Created with passion for learning.</p>
      </footer>
    </div>
  );
};

export default App;
