/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, ArrowRight, CheckCircle, Smartphone, Bell, Bike, ClipboardCheck, Gift, BarChart } from 'lucide-react';

export default function HowItWorksSection() {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  const steps = [
    {
      num: '1',
      title: 'Donor Registers Food',
      desc: 'The food donor uses our form to enter details about surplus dishes, safe consuming periods, quantity, and pickup address.',
      icon: <Smartphone className="w-6 h-6 text-brand-green" />,
      bg: 'bg-emerald-50 dark:bg-emerald-950/20 text-brand-green'
    },
    {
      num: '2',
      title: 'Donation Published',
      desc: 'Our cloud platform registers the request, checks coordinates, and publishes it securely to the local volunteer queue.',
      icon: <Sparkles className="w-6 h-6 text-brand-orange" />,
      bg: 'bg-orange-50 dark:bg-orange-950/20 text-brand-orange'
    },
    {
      num: '3',
      title: 'NGO Alerted',
      desc: 'Registered partner shelters and NGOs in the immediate neighborhood receive dynamic alerts based on the meal quantity.',
      icon: <Bell className="w-6 h-6 text-indigo-500" />,
      bg: 'bg-indigo-50 dark:bg-indigo-950/20 text-indigo-400'
    },
    {
      num: '4',
      title: 'Volunteer Match',
      desc: 'A nearby logistics volunteer receives details on their smartphone and accepts the pickup route.',
      icon: <Bike className="w-6 h-6 text-blue-500" />,
      bg: 'bg-blue-50 dark:bg-blue-950/20 text-blue-400'
    },
    {
      num: '5',
      title: 'Food Clean Collection',
      desc: 'The volunteer reaches the donor venue, verifies freshness, packages the food in thermal insulation, and departs.',
      icon: <ClipboardCheck className="w-6 h-6 text-teal-500" />,
      bg: 'bg-teal-50 dark:bg-teal-950/20 text-teal-400'
    },
    {
      num: '6',
      title: 'Reaches Those in Need',
      desc: 'The volunteer delivers the food to the designated NGO pantry or shelter, sharing fresh, warm nutritious meals.',
      icon: <CheckCircle className="w-6 h-6 text-rose-500" />,
      bg: 'bg-rose-50 dark:bg-rose-950/20 text-rose-400'
    },
    {
      num: '7',
      title: 'Donor Receives Thanks',
      desc: 'The donor receives a push notification and high-resolution photo proof with an appreciation badge.',
      icon: <Gift className="w-6 h-6 text-amber-500" />,
      bg: 'bg-amber-50 dark:bg-amber-950/20 text-amber-400'
    },
    {
      num: '8',
      title: 'Impact Stats Update',
      desc: 'Our real-time dashboard updates with food waste prevented and meals distributed stats, locking in achievements.',
      icon: <BarChart className="w-6 h-6 text-violet-500" />,
      bg: 'bg-violet-50 dark:bg-violet-950/20 text-violet-400'
    }
  ];

  return (
    <div className="space-y-12 py-6 text-left animate-in fade-in duration-500">
      
      {/* Title */}
      <section className="text-center max-w-xl mx-auto space-y-3">
        <span className="text-xs uppercase font-mono font-bold tracking-widest text-brand-green bg-brand-green-light dark:bg-neutral-800 px-3 py-1 rounded-full">
          The Rescue Pipeline
        </span>
        <h1 className="text-3xl font-display font-bold text-gray-900 dark:text-white">
          The Journey of a Donated Meal
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          How we bridge the gap between waste and hunger in under 60 minutes.
        </p>
      </section>

      {/* Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step, idx) => {
          const isHovered = hoveredStep === idx;
          return (
            <div
              key={step.num}
              onMouseEnter={() => setHoveredStep(idx)}
              onMouseLeave={() => setHoveredStep(null)}
              className={`p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 shadow-xs transition-all duration-300 relative overflow-hidden ${
                isHovered ? 'scale-[1.03] shadow-md border-brand-green/30' : ''
              }`}
            >
              {/* Connector line effect */}
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 border-t-2 border-dashed border-gray-200 dark:border-neutral-800 z-10" />
              )}
              
              <div className="flex justify-between items-start mb-4">
                <span className="font-mono text-xs font-bold text-gray-400 dark:text-neutral-600">
                  STEP 0{step.num}
                </span>
                <div className={`p-2.5 rounded-xl ${step.bg}`}>
                  {step.icon}
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="font-display font-bold text-sm text-gray-900 dark:text-white group-hover:text-brand-green">
                  {step.title}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          );
        })}
      </section>

      {/* Trust Quote */}
      <section className="p-6 rounded-2xl bg-brand-green/5 border border-brand-green/10 text-center text-sm font-medium text-brand-green dark:text-brand-green-light">
        🔒 Real-time GPS mapping ensures absolute transparency with photo validation on delivery receipt.
      </section>

    </div>
  );
}
