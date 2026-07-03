/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { HelpCircle, Check, X, ShieldAlert, Award, ArrowRight, RefreshCw, Leaf } from 'lucide-react';
import { QUIZ_QUESTIONS, AWARENESS_FACTS } from '../data';

interface AwarenessProps {
  onUnlockBadge: (badgeId: string) => void;
  triggerToast: (title: string, message: string, type: 'success' | 'info' | 'warning') => void;
}

export default function AwarenessSection({ onUnlockBadge, triggerToast }: AwarenessProps) {
  // Quiz states
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswerIndex, setSelectedAnswerIndex] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentQuestionIndex];

  const handleAnswerClick = (index: number) => {
    if (isAnswered) return;
    setSelectedAnswerIndex(index);
  };

  const handleVerifyClick = () => {
    if (selectedAnswerIndex === null || isAnswered) return;
    
    setIsAnswered(true);
    const correct = selectedAnswerIndex === currentQuestion.correctAnswerIndex;
    if (correct) {
      setScore((prev) => prev + 1);
      triggerToast('Correct Answer!', 'Fantastic. Keep learning!', 'success');
    } else {
      triggerToast('Incorrect Answer', 'Check out the scientific explanation below.', 'info');
    }
  };

  const handleNextClick = () => {
    setIsAnswered(false);
    setSelectedAnswerIndex(null);

    if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      setQuizFinished(true);
      // Unlock "Food Saver" or "Community Champion" badge if scored high
      if (score >= 4) {
        onUnlockBadge('badge-4'); // Food Saver
        triggerToast('Badge Earned! 🏆', 'You unlocked the Food Saver Badge for scoring 4/5!', 'success');
      }
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswerIndex(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
  };

  return (
    <div className="space-y-16 py-6 text-left animate-in fade-in duration-500">
      
      {/* Intro Header */}
      <section className="text-center max-w-xl mx-auto space-y-3">
        <span className="text-xs uppercase font-mono font-bold bg-emerald-50 dark:bg-emerald-950/40 text-brand-green px-3 py-1 rounded-full border border-brand-green/10">
          Be Informed
        </span>
        <h1 className="text-3xl font-display font-bold text-gray-900 dark:text-white">
          Awareness, Guidelines & Quizzes
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Learn how to manage leftovers, pack surplus meals safely, and test your carbon knowledge through interactive quizzes.
        </p>
      </section>

      {/* Guidelines Accordion Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Safe Food Donation Guidelines */}
        <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-6 shadow-xs space-y-4">
          <h3 className="font-display font-bold text-lg text-gray-950 dark:text-white flex items-center gap-2">
            <span className="text-xl">🧼</span>
            <span>Safe Food Donation Guidelines</span>
          </h3>
          <div className="space-y-4">
            {AWARENESS_FACTS.safeGuidelines.map((tip, idx) => (
              <div key={idx} className="space-y-1 pl-4 border-l-2 border-brand-orange">
                <span className="text-xs font-bold text-gray-900 dark:text-white">{tip.title}</span>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{tip.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Domestic Food Storage Tips */}
        <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-6 shadow-xs space-y-4">
          <h3 className="font-display font-bold text-lg text-gray-950 dark:text-white flex items-center gap-2">
            <span className="text-xl">🥦</span>
            <span>Smart Food Storage Tips</span>
          </h3>
          <div className="space-y-4">
            {AWARENESS_FACTS.storageTips.map((tip, idx) => (
              <div key={idx} className="space-y-1 pl-4 border-l-2 border-brand-green">
                <span className="text-xs font-bold text-gray-900 dark:text-white">{tip.title}</span>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{tip.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </section>

      {/* Interactive Quiz Arena */}
      <section className="bg-gradient-to-br from-slate-50 to-emerald-50/20 dark:from-neutral-900 dark:to-neutral-900/60 border border-gray-100 dark:border-neutral-800 rounded-3xl p-6 sm:p-8 max-w-3xl mx-auto shadow-sm">
        <div className="flex justify-between items-center border-b border-gray-100 dark:border-neutral-800 pb-4 mb-6">
          <div className="flex items-center gap-2 text-brand-green">
            <HelpCircle className="w-5 h-5 text-brand-orange" />
            <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white">
              The Eco-Hunger Quiz Arena
            </h3>
          </div>
          {!quizFinished && (
            <span className="text-xs font-mono font-bold text-gray-500 dark:text-gray-400">
              Q: {currentQuestionIndex + 1} / {QUIZ_QUESTIONS.length}
            </span>
          )}
        </div>

        {!quizFinished ? (
          <div className="space-y-6">
            <h4 className="text-base font-bold text-gray-900 dark:text-white">
              {currentQuestion.question}
            </h4>

            {/* Options list */}
            <div className="space-y-2.5">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = selectedAnswerIndex === idx;
                const isCorrect = idx === currentQuestion.correctAnswerIndex;
                
                let optionStyle = 'border-gray-200 bg-white hover:bg-slate-50 dark:border-neutral-800 dark:bg-neutral-800 text-gray-700 dark:text-gray-300';
                
                if (isAnswered) {
                  if (isCorrect) {
                    optionStyle = 'border-brand-green bg-emerald-50 text-brand-green dark:bg-neutral-800 dark:border-emerald-500 dark:text-emerald-300 font-semibold';
                  } else if (isSelected) {
                    optionStyle = 'border-red-400 bg-red-50 text-red-700 dark:bg-neutral-800 dark:border-red-900 dark:text-red-400';
                  }
                } else if (isSelected) {
                  optionStyle = 'border-brand-orange bg-orange-50 text-brand-orange dark:border-brand-orange dark:bg-neutral-800 font-semibold';
                }

                return (
                  <div
                    key={idx}
                    onClick={() => handleAnswerClick(idx)}
                    className={`p-3.5 rounded-xl border text-sm font-medium cursor-pointer transition-colors flex justify-between items-center ${optionStyle}`}
                  >
                    <span>{option}</span>
                    {isAnswered && isCorrect && <Check className="w-4 h-4 text-brand-green" />}
                    {isAnswered && isSelected && !isCorrect && <X className="w-4 h-4 text-red-500" />}
                  </div>
                );
              })}
            </div>

            {/* Answer feedback details */}
            {isAnswered && (
              <div className="p-4 rounded-xl bg-slate-100 dark:bg-neutral-800 border border-gray-200/50 dark:border-neutral-700 text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                <strong>💡 Explanation:</strong> {currentQuestion.explanation}
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3 justify-end pt-2">
              {!isAnswered ? (
                <button
                  onClick={handleVerifyClick}
                  disabled={selectedAnswerIndex === null}
                  className="px-6 py-2.5 bg-brand-orange hover:bg-brand-orange-hover disabled:bg-gray-200 text-white font-bold rounded-lg text-xs shadow-xs cursor-pointer transition-colors"
                >
                  Verify Answer
                </button>
              ) : (
                <button
                  onClick={handleNextClick}
                  className="px-6 py-2.5 bg-brand-green hover:bg-brand-green-hover text-white font-bold rounded-lg text-xs shadow-xs cursor-pointer transition-colors flex items-center gap-1.5"
                >
                  <span>{currentQuestionIndex === QUIZ_QUESTIONS.length - 1 ? 'Finish Quiz' : 'Next Question'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="text-center py-6 space-y-6">
            <div className="w-16 h-16 bg-amber-100 dark:bg-neutral-800 text-brand-orange rounded-full flex items-center justify-center mx-auto text-2xl font-bold animate-bounce">
              🏆
            </div>

            <div className="space-y-2">
              <h4 className="text-xl font-display font-bold text-gray-900 dark:text-white">
                Quiz Arena Completed!
              </h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                You scored <strong className="text-brand-green text-base">{score} / {QUIZ_QUESTIONS.length}</strong> correct answers!
              </p>
            </div>

            {score >= 4 ? (
              <div className="p-4 rounded-xl bg-amber-50 dark:bg-neutral-800 border border-amber-200 max-w-md mx-auto">
                <span className="block text-xs font-bold text-brand-orange uppercase tracking-wider mb-1">
                  Food Saver Badge Unlocked!
                </span>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                  Excellent work! Your high score demonstrates outstanding awareness of food security and climate sustainability.
                </p>
              </div>
            ) : (
              <p className="text-xs text-gray-400 max-w-sm mx-auto">
                Score at least 4/5 correct answers to unlock the official digital **Food Saver Badge**! Try reading the guidelines and attempt again.
              </p>
            )}

            <button
              onClick={handleRestartQuiz}
              className="px-6 py-2.5 bg-white hover:bg-gray-50 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-gray-900 dark:text-white border border-gray-200 dark:border-neutral-700 rounded-lg font-bold text-xs shadow-xs cursor-pointer transition-all inline-flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4 text-brand-green" />
              <span>Retry Quiz</span>
            </button>
          </div>
        )}
      </section>

    </div>
  );
}
