
import React from 'react';
import { Question } from '../types';

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  selectedAnswer?: string;
  onAnswerChange: (questionId: number, answer: string) => void;
  isSubmitted: boolean;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, questionNumber, selectedAnswer, onAnswerChange, isSubmitted }) => {
  const getOptionClass = (optionKey: string) => {
    if (!isSubmitted) {
      return selectedAnswer === optionKey
        ? 'bg-blue-100 border-blue-500 ring-2 ring-blue-500'
        : 'bg-white hover:bg-slate-50';
    }
    
    const isCorrect = optionKey === question.correctAnswer;
    const isSelected = optionKey === selectedAnswer;

    if (isCorrect) {
      return 'bg-green-100 border-green-500 ring-2 ring-green-500';
    }
    if (isSelected && !isCorrect) {
      return 'bg-red-100 border-red-500 ring-2 ring-red-500';
    }
    return 'bg-white';
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 border border-slate-200 transition-all duration-300">
      <div className="mb-4">
        <p className="text-sm font-semibold text-blue-600">{question.section}</p>
        <p className="text-lg font-semibold text-slate-800">
          <span className="font-bold mr-2">Question {questionNumber}:</span>
          {question.question}
        </p>
        {question.context && (
            <div className="mt-2 p-3 bg-slate-100 border-l-4 border-slate-300 rounded-r-lg">
                <p className="text-sm italic text-slate-600">{question.context}</p>
            </div>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {Object.entries(question.options).map(([key, value]) => (
          <button
            key={key}
            onClick={() => onAnswerChange(question.id, key)}
            disabled={isSubmitted}
            className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ${getOptionClass(key)} ${!isSubmitted ? 'cursor-pointer' : 'cursor-default'}`}
          >
            <span className="font-bold mr-3">{key}.</span>
            <span>{value}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;
