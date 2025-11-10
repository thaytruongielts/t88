
import React from 'react';

interface ScoreCardProps {
  score: number;
  totalQuestions: number;
  onReset: () => void;
}

const ScoreCard: React.FC<ScoreCardProps> = ({ score, totalQuestions, onReset }) => {
  const correctAnswers = Math.round((score / 10) * totalQuestions);
  const scoreColor = score >= 8 ? 'text-green-600' : score >= 5 ? 'text-yellow-600' : 'text-red-600';

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-8 text-center border-t-4 border-yellow-400">
      <h3 className="text-2xl font-bold text-slate-800">Test Complete!</h3>
      <p className="text-lg text-slate-600 mt-2">Here is your result:</p>
      <div className="my-6">
        <p className="text-6xl font-bold tracking-tight">
          <span className={scoreColor}>{score.toFixed(2)}</span>
          <span className="text-3xl text-slate-400">/10</span>
        </p>
        <p className="text-slate-500 mt-2">You answered {correctAnswers} out of {totalQuestions} questions correctly.</p>
      </div>
      <button
        onClick={onReset}
        className="px-6 py-3 text-lg font-semibold rounded-lg bg-yellow-400 text-yellow-900 hover:bg-yellow-500 transition-colors duration-300 shadow transform hover:scale-105"
      >
        Try Again
      </button>
    </div>
  );
};

export default ScoreCard;
