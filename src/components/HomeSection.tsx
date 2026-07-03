/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Heart, Utensils, Sparkles, Users, Leaf, ArrowRight, ShieldCheck, Trophy, CheckCircle } from 'lucide-react';

interface HomeProps {
  onNavigate: (tabId: string) => void;
  stats: {
    mealsShared: number;
    wastePrevented: number;
    familiesHelped: number;
    activeVolunteers: number;
  };
}

export default function HomeSection({ onNavigate, stats }: HomeProps) {
  const [activeStep, setActiveStep] = useState(0);

  // Auto-play the donation pipeline simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const pipelineSteps = [
    {
      id: 0,
      title: 'Donor Shares Surplus',
      desc: 'A wedding, hotel, or household registers clean leftover food on our portal.',
      icon: '🏢',
      color: 'border-brand-orange text-brand-orange bg-brand-orange-light dark:bg-neutral-800'
    },
    {
      id: 1,
      title: 'Volunteer Notification',
      desc: 'MealBridge immediately alerts local volunteers of the available meal package.',
      icon: '🚴',
      color: 'border-brand-green text-brand-green bg-brand-green-light dark:bg-neutral-800'
    },
    {
      id: 2,
      title: 'Secure Food Collection',
      desc: 'A verified volunteer picks up the food, checking safety standards.',
      icon: '🧼',
      color: 'border-indigo-500 text-indigo-500 bg-indigo-50 dark:bg-neutral-800'
    },
    {
      id: 3,
      title: 'Delivered to Shelter',
      desc: 'Fresh food is safely shared with shelters, orphanages, or families in need.',
      icon: '👨‍👩-👧‍👦',
      color: 'border-rose-500 text-rose-500 bg-rose-50 dark:bg-neutral-800'
    }
  ];

  return (
    <div className="space-y-16 py-6 animate-in fade-in duration-500">
      
      {/* Hero Section */}
      <section className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-radial from-emerald-500/5 via-transparent to-transparent">
        {/* Left text column */}
        <div className="lg:col-span-7 space-y-6 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-green-light dark:bg-emerald-950/40 text-brand-green dark:text-emerald-300 rounded-full text-xs font-semibold tracking-wide border border-brand-green/20">
            <Sparkles className="w-4.5 h-4.5 animate-spin-slow" />
            <span>Connecting surplus with hunger</span>
          </div>
          
          <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-gray-900 dark:text-white leading-tight">
            Meal<span className="text-brand-green">Bridge</span>
          </h1>
          <h2 className="font-display font-semibold text-2xl sm:text-3xl text-brand-orange">
            "Every Meal Shared is a Step Towards Ending Hunger."
          </h2>
          
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-xl leading-relaxed">
            MealBridge is an intuitive social impact platform acting as an instant bridge between restaurants, wedding halls, and households with surplus food, and local NGOs, shelters, and volunteers who deliver it directly to those in need.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => onNavigate('donate')}
              className="px-6 py-3.5 bg-brand-green hover:bg-brand-green-hover text-white rounded-xl font-bold shadow-lg shadow-green-900/15 hover:shadow-green-900/25 transition-all flex items-center gap-2 cursor-pointer text-base"
            >
              <Utensils className="w-5 h-5" />
              <span>Donate Surplus Food</span>
            </button>
            <button
              onClick={() => onNavigate('request')}
              className="px-6 py-3.5 bg-white hover:bg-gray-50 text-gray-900 border border-gray-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 dark:text-white dark:border-neutral-700 rounded-xl font-bold shadow-sm transition-all flex items-center gap-2 cursor-pointer text-base"
            >
              <span>Request Food Support</span>
              <ArrowRight className="w-5 h-5 text-brand-orange" />
            </button>
          </div>

          {/* Core Highlights */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-100 dark:border-neutral-800">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-green-50 dark:bg-neutral-800 text-brand-green">
                <CheckCircle className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-gray-600 dark:text-gray-400">100% Secure</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-orange-50 dark:bg-neutral-800 text-brand-orange">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Safety Checked</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-indigo-50 dark:bg-neutral-800 text-indigo-500">
                <Trophy className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Earn Badges</span>
            </div>
          </div>
        </div>

        {/* Right column: Interactive Pipeline Visualizer (Illustration placeholder) */}
        <div className="lg:col-span-5">
          <div className="relative p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 shadow-xl overflow-hidden">
            {/* Visual background accent */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-brand-green-light/20 dark:bg-emerald-950/20 rounded-full filter blur-3xl -z-10" />
            
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-mono font-bold uppercase text-brand-green dark:text-emerald-400 tracking-wider">
                Live Donation Pipeline
              </span>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-orange opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-orange"></span>
              </span>
            </div>

            <div className="space-y-4">
              {pipelineSteps.map((step) => {
                const isActive = activeStep === step.id;
                return (
                  <div
                    key={step.id}
                    onClick={() => setActiveStep(step.id)}
                    className={`flex items-start gap-4 p-4 rounded-xl transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-slate-50 dark:bg-neutral-800/80 scale-[1.02] border-l-4 border-brand-green shadow-sm'
                        : 'hover:bg-slate-50/50 dark:hover:bg-neutral-800/30 border-l-4 border-transparent'
                    }`}
                  >
                    <div className={`w-10 h-10 shrink-0 flex items-center justify-center rounded-lg text-lg border font-semibold ${step.color}`}>
                      {step.icon === '👨‍👩-👧‍👦' ? '👨‍👩‍👧‍👦' : step.icon}
                    </div>
                    <div className="space-y-1 text-left">
                      <h4 className={`text-sm font-bold ${isActive ? 'text-brand-green font-extrabold' : 'text-gray-800 dark:text-gray-200'}`}>
                        {step.title}
                      </h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 p-3 rounded-lg bg-orange-50 dark:bg-neutral-800 border border-brand-orange/15 text-center">
              <span className="text-xs font-semibold text-brand-orange">
                💡 Every delivery takes under 60 minutes on average!
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats Banner */}
      <section className="bg-slate-50 dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-3xl p-8 shadow-sm">
        <div className="text-center space-y-2 mb-8">
          <h3 className="text-xs uppercase font-mono tracking-widest text-brand-orange font-bold">MealBridge by the Numbers</h3>
          <p className="text-2xl font-display font-bold text-gray-900 dark:text-white">Our Shared Community Impact</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="p-4 rounded-2xl bg-white dark:bg-neutral-800 shadow-xs border border-gray-50 dark:border-neutral-700/50">
            <span className="block text-3xl font-display font-bold text-brand-green">
              {stats.mealsShared.toLocaleString()}+
            </span>
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">Meals Distributed</span>
          </div>
          <div className="p-4 rounded-2xl bg-white dark:bg-neutral-800 shadow-xs border border-gray-50 dark:border-neutral-700/50">
            <span className="block text-3xl font-display font-bold text-brand-orange">
              {stats.wastePrevented.toLocaleString()} kg
            </span>
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">Food Waste Saved</span>
          </div>
          <div className="p-4 rounded-2xl bg-white dark:bg-neutral-800 shadow-xs border border-gray-50 dark:border-neutral-700/50">
            <span className="block text-3xl font-display font-bold text-indigo-600 dark:text-indigo-400">
              {stats.familiesHelped.toLocaleString()}+
            </span>
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">Families Nourished</span>
          </div>
          <div className="p-4 rounded-2xl bg-white dark:bg-neutral-800 shadow-xs border border-gray-50 dark:border-neutral-700/50">
            <span className="block text-3xl font-display font-bold text-teal-600 dark:text-teal-400">
              {stats.activeVolunteers.toLocaleString()}+
            </span>
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">Active Volunteers</span>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center text-left">
        <div className="space-y-6">
          <div className="inline-block px-3 py-1 bg-emerald-50 dark:bg-emerald-950/40 text-brand-green dark:text-emerald-300 rounded-lg text-xs font-semibold border border-brand-green/10">
            Our Noble Mission
          </div>
          <h2 className="text-3xl font-display font-bold text-gray-900 dark:text-white leading-tight">
            Fighting Hunger & Climate Change Simultanously
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            Did you know that food rotting in landfills is responsible for nearly 8-10% of global greenhouse emissions? Meanwhile, hundreds of millions suffer from malnutrition. 
          </p>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed font-medium">
            MealBridge was founded to address this critical gap. We leverage simple, beginner-friendly technology to ensure that surplus, high-quality, safe food goes into bellies, not bins.
          </p>
          <div className="flex gap-4">
            <button
              onClick={() => onNavigate('about')}
              className="text-brand-green hover:text-brand-green-hover dark:text-brand-green-light font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer text-sm"
            >
              <span>Read Our Full Story</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-8 rounded-2xl bg-radial from-brand-orange/5 to-transparent border border-gray-100 dark:border-neutral-800 shadow-sm relative overflow-hidden">
          <div className="space-y-6">
            <div className="bg-white dark:bg-neutral-900 p-6 rounded-xl shadow-xs border border-gray-50 dark:border-neutral-800">
              <span className="text-xl font-bold text-brand-orange block mb-2">🌱 The Environmental Angle</span>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Saving food directly lowers methane gas production in landfills. For every 100 kg of food rescued, we prevent approximately 250 kg of CO2 equivalent emissions!
              </p>
            </div>
            <div className="bg-white dark:bg-neutral-900 p-6 rounded-xl shadow-xs border border-gray-50 dark:border-neutral-800">
              <span className="text-xl font-bold text-brand-green block mb-2">🤝 The Community Angle</span>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                By mobilizing students, office workers, and delivery riders on their normal routes, we build an empathetic community network that fights hunger organically.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why MealBridge Section */}
      <section className="space-y-10">
        <div className="text-center max-w-xl mx-auto space-y-3">
          <span className="text-xs uppercase font-mono tracking-widest text-brand-green font-bold">Why MealBridge?</span>
          <h2 className="text-3xl font-display font-bold text-gray-900 dark:text-white">Built for High Social Impact</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            We make food donation safe, lightning fast, transparent, and extremely rewarding.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 shadow-xs hover:shadow-md hover:scale-[1.01] transition-all space-y-4">
            <div className="w-12 h-12 rounded-xl bg-orange-100 dark:bg-orange-950/40 text-brand-orange flex items-center justify-center font-bold text-xl">
              ⚡
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Lightning Fast Pickup</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              Our automated system alerts nearby local volunteers immediately so your surplus fresh meals reach beneficiaries while hot and safe to consume.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 shadow-xs hover:shadow-md hover:scale-[1.01] transition-all space-y-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-950/40 text-brand-green flex items-center justify-center font-bold text-xl">
              🛡️
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">High Safety Standards</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              We enforce safe preparation guidelines and estimated safe consumption windows, ensuring zero risk of contamination.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 shadow-xs hover:shadow-md hover:scale-[1.01] transition-all space-y-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-xl">
              🏆
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Gamified Rewards System</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              Earn specialized badging like "Hunger Hero" or "Community Champion" with digital certificates to highlight your real-world humanitarian efforts.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-brand-green text-white p-8 md:p-12 shadow-xl shadow-green-950/20 text-center md:text-left">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full filter blur-3xl" />
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8 space-y-4">
            <h3 className="text-2xl md:text-4xl font-display font-bold tracking-tight">
              Ready to Share a Portion of Happiness?
            </h3>
            <p className="text-emerald-100 text-sm md:text-base max-w-xl">
              Join MealBridge today as an individual donor, restaurant partner, shelter home, or local logistics volunteer. Together, let\'s move closer to Zero Hunger.
            </p>
          </div>
          <div className="md:col-span-4 flex flex-wrap md:justify-end gap-3 justify-center">
            <button
              onClick={() => onNavigate('donate')}
              className="px-6 py-3 bg-white hover:bg-slate-50 text-brand-green rounded-xl font-bold shadow-md hover:scale-105 transition-all cursor-pointer text-sm"
            >
              Donate surplus food
            </button>
            <button
              onClick={() => onNavigate('volunteers')}
              className="px-6 py-3 bg-brand-orange hover:bg-brand-orange-hover text-white rounded-xl font-bold shadow-md hover:scale-105 transition-all cursor-pointer text-sm"
            >
              Join as Volunteer
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
