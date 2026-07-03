/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, MapPin, Phone, ShieldCheck, Heart, AlertCircle, Info } from 'lucide-react';
import { PartnerNgo } from '../types';

interface NgosProps {
  ngos: PartnerNgo[];
}

export default function NgosSection({ ngos }: NgosProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('All');

  // Filter list based on search term & city selection
  const filteredNgos = ngos.filter((ngo) => {
    const matchesSearch =
      ngo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ngo.services.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
      ngo.city.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCity = selectedCity === 'All' || ngo.city === selectedCity;

    return matchesSearch && matchesCity;
  });

  const uniqueCities = ['All', ...Array.from(new Set(ngos.map((n) => n.city)))];

  return (
    <div className="space-y-10 py-6 text-left animate-in fade-in duration-500">
      
      {/* Header */}
      <section className="text-center max-w-xl mx-auto space-y-3">
        <span className="text-xs uppercase font-mono font-bold bg-emerald-50 dark:bg-emerald-950/40 text-brand-green px-3 py-1 rounded-full border border-brand-green/10">
          Our Alliances
        </span>
        <h1 className="text-3xl font-display font-bold text-gray-900 dark:text-white">
          Verified NGOs & Partners
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          MealBridge integrates with registered charity structures, shelter homes, and midnight food drives for immediate distribution.
        </p>
      </section>

      {/* Search and Filters Bar */}
      <section className="flex flex-col sm:flex-row gap-4 items-center bg-slate-50 dark:bg-neutral-900 p-4 rounded-2xl border border-gray-100 dark:border-neutral-800 shadow-xs">
        
        {/* Search Input */}
        <div className="relative w-full sm:flex-1">
          <span className="absolute left-3 top-3.5 text-gray-400"><Search className="w-5 h-5" /></span>
          <input
            type="text"
            placeholder="Search NGOs by name, service (e.g. wedding rescue)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-xl text-sm text-gray-800 dark:text-white focus:outline-hidden focus:border-brand-green"
          />
        </div>

        {/* City Filter */}
        <div className="flex gap-2 items-center w-full sm:w-auto">
          <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 whitespace-nowrap hidden sm:inline">
            Filter City:
          </span>
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="w-full sm:w-44 px-4 py-2.5 bg-white dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-xl text-sm text-gray-800 dark:text-white focus:outline-hidden focus:border-brand-green"
          >
            {uniqueCities.map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>
      </section>

      {/* NGO Cards Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredNgos.length > 0 ? (
          filteredNgos.map((ngo) => (
            <div
              key={ngo.id}
              className="p-6 bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl shadow-xs hover:shadow-md hover:scale-[1.01] transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Upper row */}
                <div className="flex justify-between items-start">
                  <div className="w-12 h-12 bg-emerald-50 dark:bg-neutral-800 rounded-xl flex items-center justify-center text-2xl border border-emerald-100/50">
                    {ngo.logo}
                  </div>
                  {ngo.verified && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-emerald-100 dark:bg-emerald-950/50 text-brand-green dark:text-emerald-300 rounded-md text-[10px] font-mono font-bold tracking-wider uppercase">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Verified NGO</span>
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="space-y-1.5">
                  <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white">
                    {ngo.name}
                  </h3>
                  <div className="flex gap-1.5 items-center text-xs text-gray-500 dark:text-gray-400">
                    <MapPin className="w-4 h-4 text-brand-orange" />
                    <span>{ngo.city}</span>
                    <span className="mx-1">•</span>
                    <span className="text-indigo-600 dark:text-indigo-400 font-semibold">{ngo.availability}</span>
                  </div>
                </div>

                {/* Services badge logs */}
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-gray-400">
                    Core Operations
                  </span>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {ngo.services.map((service, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2 py-1 bg-slate-50 dark:bg-neutral-800/80 border border-gray-100 dark:border-neutral-700/50 text-gray-600 dark:text-gray-300 text-[10px] rounded-md font-medium"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom contact block */}
              <div className="mt-6 pt-4 border-t border-gray-50 dark:border-neutral-800 flex justify-between items-center text-xs">
                <div className="flex items-center gap-1.5 text-gray-600 dark:text-gray-400">
                  <Phone className="w-4 h-4 text-brand-green" />
                  <span className="font-mono">{ngo.contact}</span>
                </div>
                <a
                  href={`mailto:${ngo.email}`}
                  className="text-brand-green hover:text-brand-green-hover dark:text-brand-green-light font-bold"
                >
                  Email
                </a>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-12 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 bg-orange-50 dark:bg-neutral-800 rounded-full flex items-center justify-center text-2xl text-brand-orange">
              🔍
            </div>
            <div className="space-y-1">
              <span className="text-sm font-bold text-gray-800 dark:text-gray-200">No partner NGOs match your filters</span>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Try searching for another city, or search for keywords like 'Wedding' or 'Midnight'.
              </p>
            </div>
          </div>
        )}
      </section>

    </div>
  );
}
