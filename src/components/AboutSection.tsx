/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Leaf, Award, Globe, Shield, Users, Info, ArrowUpRight } from 'lucide-react';
import { AWARENESS_FACTS } from '../data';

export default function AboutSection() {
  return (
    <div className="space-y-16 py-6 text-left animate-in fade-in duration-500">
      
      {/* Intro Header */}
      <section className="text-center max-w-2xl mx-auto space-y-4">
        <span className="text-xs uppercase font-mono font-extrabold tracking-widest text-brand-orange bg-brand-orange-light dark:bg-neutral-800 px-3 py-1 rounded-full">
          Who We Are
        </span>
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 dark:text-white">
          Our Vision for a Hunger-Free World
        </h1>
        <p className="text-gray-500 dark:text-gray-400">
          MealBridge was built in response to one of humanity's most unnecessary paradoxes: massive food waste co-existing alongside devastating hunger.
        </p>
      </section>

      {/* The Paradox Problem Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Card 1: Food Waste Problem */}
        <div className="p-8 rounded-2xl bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-950/40 text-brand-orange flex items-center justify-center font-bold">
              🗑️
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">The Food Waste Tragedy</h3>
          </div>
          
          <div className="space-y-4">
            {AWARENESS_FACTS.foodWaste.map((item, idx) => (
              <div key={idx} className="flex gap-4 items-start pb-3 border-b border-gray-50 dark:border-neutral-800/50 last:border-0 last:pb-0">
                <span className="text-lg font-bold text-brand-orange font-mono whitespace-nowrap min-w-[70px]">{item.stat}</span>
                <p className="text-xs text-gray-600 dark:text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Card 2: Hunger Statistics */}
        <div className="p-8 rounded-2xl bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-950/40 text-brand-green flex items-center justify-center font-bold">
              💔
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">The Hunger Reality</h3>
          </div>

          <div className="space-y-4">
            {AWARENESS_FACTS.hungerStats.map((item, idx) => (
              <div key={idx} className="flex gap-4 items-start pb-3 border-b border-gray-50 dark:border-neutral-800/50 last:border-0 last:pb-0">
                <span className="text-lg font-bold text-brand-green font-mono whitespace-nowrap min-w-[70px]">{item.stat}</span>
                <p className="text-xs text-gray-600 dark:text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why MealBridge Was Created: Timeline */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white">How MealBridge Fills the Gap</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Our journey from inspiration to a fully functioning social network.</p>
        </div>

        <div className="relative max-w-3xl mx-auto pl-6 border-l-2 border-brand-green/20 space-y-10">
          {/* Timeline Step 1 */}
          <div className="relative">
            <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-brand-green border-4 border-white dark:border-neutral-950 shadow-sm" />
            <h4 className="font-bold text-base text-gray-900 dark:text-white">Step 1: Real-time Surplus Auditing</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Commercial kitchens prepare food for large events. MealBridge gives them a 1-minute digital registration portal to share details of clean leftovers instantly instead of discarding them.
            </p>
          </div>

          {/* Timeline Step 2 */}
          <div className="relative">
            <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-brand-orange border-4 border-white dark:border-neutral-950 shadow-sm" />
            <h4 className="font-bold text-base text-gray-900 dark:text-white">Step 2: Instant Volunteer Dispatch</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Rather than relying on fixed cargo drivers, local students, office commuters, and bikers are notified nearby to pick up and securely transport food during their ongoing routes.
            </p>
          </div>

          {/* Timeline Step 3 */}
          <div className="relative">
            <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-indigo-500 border-4 border-white dark:border-neutral-950 shadow-sm" />
            <h4 className="font-bold text-base text-gray-900 dark:text-white">Step 3: Safe Hygienic Verification</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Food is packed using insulated thermal bags, and safety checklists (preparation timestamp, allergen alerts, and safe container seals) are verified before distributing to local shelter networks.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-8 rounded-2xl bg-brand-green-light/40 dark:bg-emerald-950/20 border border-brand-green/10 space-y-3">
          <span className="text-2xl">🎯</span>
          <h3 className="text-lg font-bold text-brand-green dark:text-brand-green-light">Our Mission</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
            To make food waste socially unacceptable and logistically avoidable by empowering local communities with simple, collaborative digital tools to redirect nutritious surplus food to vulnerable populations.
          </p>
        </div>

        <div className="p-8 rounded-2xl bg-brand-orange-light/40 dark:bg-orange-950/20 border border-brand-orange/10 space-y-3">
          <span className="text-2xl">👁️</span>
          <h3 className="text-lg font-bold text-brand-orange">Our Vision</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
            A sustainable, compassionate future with zero municipal food waste where local neighborhoods work in absolute harmony with restaurants and shelters to completely eliminate daily hunger in our cities.
          </p>
        </div>
      </section>

      {/* Environmental & Community Impact */}
      <section className="space-y-6 p-8 rounded-2xl bg-slate-50 dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white text-center">Double-Fold Social Yields</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 text-center max-w-xl mx-auto">
          Rescuing food goes far beyond feeding people—it protects our planet and strengthens our community ties.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          <div className="flex gap-4 items-start">
            <div className="p-3 bg-white dark:bg-neutral-800 rounded-xl text-brand-green shadow-xs border border-gray-100 dark:border-neutral-700/50">
              <Leaf className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-sm text-gray-800 dark:text-gray-200">Environmental Savings</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                By preventing fresh food from rotting in garbage dumps, we directly save thousands of liters of freshwater and lower carbon emissions. Every meal rescued is a carbon credit earned!
              </p>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <div className="p-3 bg-white dark:bg-neutral-800 rounded-xl text-indigo-500 shadow-xs border border-gray-100 dark:border-neutral-700/50">
              <Users className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-sm text-gray-800 dark:text-gray-200">Strengthening Human Bonds</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                We empower regular individuals to make hands-on contributions, fostering civic responsibility, cross-neighborhood empathy, and direct friendships between donors, youth volunteers, and NGOs.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
