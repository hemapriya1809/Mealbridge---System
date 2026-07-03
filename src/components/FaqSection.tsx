/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { FAQS } from '../data';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="max-w-3xl mx-auto py-6 space-y-10 text-left animate-in fade-in duration-500">
      
      {/* Header */}
      <section className="text-center space-y-3">
        <span className="text-xs uppercase font-mono font-bold bg-emerald-50 dark:bg-emerald-950/40 text-brand-green px-3 py-1 rounded-full border border-brand-green/10">
          Got Questions?
        </span>
        <h1 className="text-3xl font-display font-bold text-gray-900 dark:text-white">
          Frequently Asked Questions
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Find fast, reliable answers to general guidelines, safety checklists, and logistics setups.
        </p>
      </section>

      {/* Accordion container */}
      <section className="space-y-4">
        {FAQS.map((faq, idx) => {
          const isOpen = openIndex === idx;

          return (
            <div
              key={idx}
              className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl overflow-hidden shadow-xs transition-colors"
            >
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full p-5 text-left flex justify-between items-center gap-4 cursor-pointer focus:outline-hidden hover:bg-slate-50/40 dark:hover:bg-neutral-800/30"
              >
                <div className="flex gap-3 items-start">
                  <HelpCircle className="w-5 h-5 text-brand-orange mt-0.5 shrink-0" />
                  <span className="font-display font-bold text-sm sm:text-base text-gray-900 dark:text-white">
                    {faq.q}
                  </span>
                </div>
                {isOpen ? (
                  <ChevronUp className="w-5 h-5 text-brand-green shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400 shrink-0" />
                )}
              </button>

              {/* Accordion expand block */}
              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-500 dark:text-gray-400 leading-relaxed border-t border-gray-50 dark:border-neutral-800 animate-in fade-in slide-in-from-top-1 duration-200">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </section>

    </div>
  );
}
