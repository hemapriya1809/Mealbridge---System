/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Leaf, Award, ArrowUpRight, ShieldCheck, Heart, Users, Trash2, Calendar, TrendingUp } from 'lucide-react';
import { Donation, FoodRequest } from '../types';

interface DashboardProps {
  stats: {
    mealsShared: number;
    wastePrevented: number;
    familiesHelped: number;
    activeVolunteers: number;
    donationsCount: number;
  };
  donations: Donation[];
  requests: FoodRequest[];
}

export default function DashboardSection({ stats, donations, requests }: DashboardProps) {
  const [chartMode, setChartMode] = useState<'meals' | 'emissions'>('meals');
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  // Carbon math parameters
  // Rescuing 1 kg of food saves approx 2.5 kg of CO2 equivalent emissions in landfill gas avoidance
  const carbonOffsetKg = stats.wastePrevented * 2.5;

  // Monthly breakdown mockup data
  const monthlyData = [
    { month: 'Jan', meals: 1800, emissions: 4500 },
    { month: 'Feb', meals: 2400, emissions: 6000 },
    { month: 'Mar', meals: 3200, emissions: 8000 },
    { month: 'Apr', meals: 4100, emissions: 10250 },
    { month: 'May', meals: 4800, emissions: 12000 },
    { month: 'Jun', meals: stats.mealsShared, emissions: carbonOffsetKg }
  ];

  const maxMeals = Math.max(...monthlyData.map((d) => d.meals));
  const maxEmissions = Math.max(...monthlyData.map((d) => d.emissions));

  // Dynamic system logs
  const [liveLogs, setLiveLogs] = useState<string[]>([
    '🏢 Dadar Wedding Hall published surplus of 45 dinner meals in Mumbai.',
    '🚴 Volunteer Ramesh accepted pickup route for 15 plates of Rice & Dal in Chennai.',
    '🍲 Robin Hood Army completed distribution of 50 warm bowls to seniors in Delhi.',
    '🥗 Sangeetha Restaurant donated 20 portions of fresh vegetables in Coimbatore.'
  ]);

  useEffect(() => {
    // Periodically add cute simulated activities to show live community action
    const intervals = [
      '🏢 Hotel Orchid shared surplus lunch for 30 people in Mumbai.',
      '🚴 Volunteer Anita accepted courier dispatch for 10 meal packets in Chennai.',
      '🍲 No Food Waste collected 25 wedding platters in Coimbatore.',
      '🥗 Household Donor Priya registered 12 plates of Biryani in Delhi.'
    ];

    const interval = setInterval(() => {
      setLiveLogs((prev) => {
        const nextItem = intervals[Math.floor(Math.random() * intervals.length)];
        // Keep logs short
        return [nextItem, ...prev.slice(0, 3)];
      });
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-12 py-6 text-left animate-in fade-in duration-500">
      
      {/* Header */}
      <section className="text-center max-w-xl mx-auto space-y-3">
        <span className="text-xs uppercase font-mono font-bold bg-emerald-50 dark:bg-emerald-950/40 text-brand-green px-3 py-1 rounded-full border border-brand-green/10">
          Real-time Statistics
        </span>
        <h1 className="text-3xl font-display font-bold text-gray-900 dark:text-white">
          Community Impact Dashboard
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Our platform audit records all verified meals distributed, garbage landfill avoidance, and community actions dynamically.
        </p>
      </section>

      {/* Numerical Stats Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Stat 1 */}
        <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 shadow-xs flex items-center gap-4">
          <div className="p-3.5 rounded-xl bg-emerald-100 dark:bg-emerald-950/40 text-brand-green font-bold text-2xl">
            🍲
          </div>
          <div className="space-y-0.5">
            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 block">Total Meals Shared</span>
            <span className="text-2xl font-display font-bold text-gray-950 dark:text-white">
              {stats.mealsShared.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Stat 2 */}
        <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 shadow-xs flex items-center gap-4">
          <div className="p-3.5 rounded-xl bg-orange-100 dark:bg-orange-950/40 text-brand-orange font-bold text-2xl">
            🥦
          </div>
          <div className="space-y-0.5">
            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 block">Food Waste Avoided</span>
            <span className="text-2xl font-display font-bold text-gray-950 dark:text-white">
              {stats.wastePrevented.toLocaleString()} kg
            </span>
          </div>
        </div>

        {/* Stat 3 */}
        <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 shadow-xs flex items-center gap-4">
          <div className="p-3.5 rounded-xl bg-blue-100 dark:bg-blue-950/40 text-blue-600 font-bold text-2xl">
            🌍
          </div>
          <div className="space-y-0.5">
            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 block">Carbon Emission Offset</span>
            <span className="text-2xl font-display font-bold text-gray-950 dark:text-white">
              {carbonOffsetKg.toLocaleString()} kg CO2e
            </span>
          </div>
        </div>

        {/* Stat 4 */}
        <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 shadow-xs flex items-center gap-4">
          <div className="p-3.5 rounded-xl bg-indigo-100 dark:bg-indigo-950/40 text-indigo-500 font-bold text-2xl">
            🏘️
          </div>
          <div className="space-y-0.5">
            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 block">SHELTERS & CITIES</span>
            <span className="text-2xl font-display font-bold text-gray-950 dark:text-white">
              {stats.activeVolunteers + 5} Hubs
            </span>
          </div>
        </div>

      </section>

      {/* Main Graph & Carbon Meter Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Interactive SVG Chart Panel */}
        <div className="lg:col-span-8 bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-6 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-gray-100 dark:border-neutral-800 pb-4">
            <div className="space-y-0.5">
              <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-brand-green" />
                <span>Monthly Rescue Trends</span>
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Visualize growth metrics across local neighborhood clusters.
              </p>
            </div>

            {/* Toggle Graph Mode */}
            <div className="flex bg-gray-100 dark:bg-neutral-800 p-1 rounded-xl">
              <button
                onClick={() => setChartMode('meals')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  chartMode === 'meals' ? 'bg-white dark:bg-neutral-700 text-brand-green shadow-xs' : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                MealsRescued
              </button>
              <button
                onClick={() => setChartMode('emissions')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  chartMode === 'emissions' ? 'bg-white dark:bg-neutral-700 text-brand-orange shadow-xs' : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                CarbonOffset
              </button>
            </div>
          </div>

          {/* SVG Bar Chart rendering */}
          <div className="space-y-4">
            <div className="relative h-64 w-full">
              {/* Chart columns container */}
              <div className="absolute inset-0 flex items-end justify-between px-4 sm:px-8 pb-8">
                {monthlyData.map((data, idx) => {
                  const val = chartMode === 'meals' ? data.meals : data.emissions;
                  const maxVal = chartMode === 'meals' ? maxMeals : maxEmissions;
                  // Percent height mapping (leave 15% margin on top)
                  const heightPercent = Math.max(15, (val / maxVal) * 85);
                  const isHovered = hoveredBar === idx;

                  return (
                    <div
                      key={data.month}
                      onMouseEnter={() => setHoveredBar(idx)}
                      onMouseLeave={() => setHoveredBar(null)}
                      className="flex flex-col items-center flex-1 group cursor-pointer"
                    >
                      {/* Tooltip bar indicator */}
                      <div className={`transition-all duration-300 transform -translate-y-2 px-2 py-1 bg-neutral-900 text-white rounded text-[10px] font-bold absolute top-2 ${
                        isHovered ? 'opacity-100 visible' : 'opacity-0 invisible'
                      }`}>
                        {val.toLocaleString()} {chartMode === 'meals' ? 'meals' : 'kg CO2e'}
                      </div>

                      {/* Actual Animated Bar */}
                      <div 
                        style={{ height: `${heightPercent}%` }}
                        className={`w-8 sm:w-12 rounded-t-lg transition-all duration-300 ${
                          chartMode === 'meals'
                            ? isHovered ? 'bg-brand-green scale-105 shadow-md shadow-green-900/10' : 'bg-brand-green/80'
                            : isHovered ? 'bg-brand-orange scale-105 shadow-md shadow-orange-900/10' : 'bg-brand-orange/80'
                        }`}
                      />

                      {/* Bottom label */}
                      <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 mt-2">
                        {data.month}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Grid backdrop lines */}
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-8 border-b border-gray-100 dark:border-neutral-800">
                <div className="w-full border-t border-gray-50 dark:border-neutral-800/40" />
                <div className="w-full border-t border-gray-50 dark:border-neutral-800/40" />
                <div className="w-full border-t border-gray-50 dark:border-neutral-800/40" />
              </div>
            </div>

            <div className="flex gap-4 items-center justify-center text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <span className={`w-3 h-3 rounded-full ${chartMode === 'meals' ? 'bg-brand-green' : 'bg-brand-orange'}`} />
                <span>Monthly {chartMode === 'meals' ? 'Meals Rescued' : 'Carbon Reduction (kg CO2e)'}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Live System Log Ticker */}
        <div className="lg:col-span-4 bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-6 shadow-xs space-y-6">
          <div className="space-y-0.5">
            <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>Live Rescue Feed</span>
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Real-time activity logs matching food donors with riders.
            </p>
          </div>

          <div className="space-y-4">
            {liveLogs.map((log, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800 text-xs text-gray-700 dark:text-gray-300 leading-relaxed border-l-4 border-brand-green animate-in slide-in-from-top-2 duration-300"
              >
                {log}
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-gray-50 dark:border-neutral-800 text-center">
            <span className="text-[11px] font-mono uppercase tracking-wider text-brand-orange font-bold">
              ⚡ Refreshing automatically
            </span>
          </div>
        </div>

      </section>

    </div>
  );
}
