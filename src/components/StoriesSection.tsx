/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Star, MessageSquare, Quote, Heart } from 'lucide-react';
import { SuccessStory } from '../types';

interface StoriesProps {
  stories: SuccessStory[];
}

export default function StoriesSection({ stories }: StoriesProps) {
  return (
    <div className="space-y-12 py-6 text-left animate-in fade-in duration-500">
      
      {/* Header */}
      <section className="text-center max-w-xl mx-auto space-y-3">
        <span className="text-xs uppercase font-mono font-bold bg-amber-50 dark:bg-amber-950/40 text-brand-orange px-3 py-1 rounded-full border border-brand-orange/15">
          Stories of Hope
        </span>
        <h1 className="text-3xl font-display font-bold text-gray-900 dark:text-white">
          Community Success Stories
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Hear how MealBridge is transforming lives, saving tons of food, and spreading smiles in local neighborhoods.
        </p>
      </section>

      {/* Stories Cards Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stories.map((story) => (
          <div
            key={story.id}
            className="p-6 bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl shadow-xs relative flex flex-col justify-between"
          >
            {/* Quote SVG Accent decoration */}
            <div className="absolute top-4 right-4 opacity-[0.06] text-brand-green dark:text-white pointer-events-none">
              <Quote className="w-16 h-16 transform scale-x-[-1]" />
            </div>

            <div className="space-y-4 relative z-10">
              {/* Star Rating */}
              <div className="flex gap-1">
                {Array.from({ length: story.rating }).map((_, i) => (
                  <Star key={i} className="w-4.5 h-4.5 text-brand-orange fill-brand-orange" />
                ))}
              </div>

              {/* Quote text */}
              <p className="text-sm text-gray-600 dark:text-gray-300 italic leading-relaxed">
                "{story.quote}"
              </p>
            </div>

            {/* Author Profile block */}
            <div className="mt-8 pt-4 border-t border-gray-50 dark:border-neutral-800 flex gap-3.5 items-center">
              <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-gray-100 dark:border-neutral-700/50 flex items-center justify-center text-2xl shadow-inner">
                {story.avatarUrl}
              </div>
              <div className="space-y-0.5 text-left">
                <span className="text-sm font-bold text-gray-900 dark:text-white block">
                  {story.name}
                </span>
                <span className="inline-block px-2 py-0.5 bg-brand-green/10 text-brand-green dark:text-brand-green-light rounded-md text-[10px] font-bold uppercase tracking-wider">
                  {story.role}
                </span>
              </div>
            </div>

            {/* Impact Metric tag */}
            <div className="mt-4 p-2.5 rounded-xl bg-orange-50/50 dark:bg-neutral-800/50 text-[11px] text-brand-orange font-bold flex gap-1.5 items-center">
              <span>🌱</span>
              <span>Impact: {story.impactText}</span>
            </div>
          </div>
        ))}
      </section>

      {/* Inspirational Bottom Banner */}
      <section className="p-8 rounded-3xl bg-slate-50 dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 text-center max-w-2xl mx-auto space-y-4">
        <span className="text-2xl">💖</span>
        <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white">
          "No one has ever become poor by giving."
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 max-w-md mx-auto leading-relaxed">
          Behind every meal shared is a donor who cared, a volunteer who rode, and a family who went to sleep comfortable. Join us in writing the next story.
        </p>
      </section>

    </div>
  );
}
