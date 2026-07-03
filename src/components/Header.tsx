/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Menu, X, Sun, Moon, Heart, Award } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isDarkMode: boolean;
  setIsDarkMode: (dark: boolean) => void;
  unlockedBadgeCount: number;
}

export default function Header({
  activeTab,
  setActiveTab,
  isDarkMode,
  setIsDarkMode,
  unlockedBadgeCount
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'how-it-works', label: 'How It Works' },
    { id: 'donate', label: 'Donate Food' },
    { id: 'request', label: 'Request Food' },
    { id: 'volunteers', label: 'Volunteers' },
    { id: 'ngos', label: 'NGOs & Partners' },
    { id: 'dashboard', label: 'Impact Dashboard' },
    { id: 'awareness', label: 'Awareness & Quizzes' },
    { id: 'stories', label: 'Success Stories' },
    { id: 'faq', label: 'FAQ' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setIsMobileMenuOpen(false);
    // Smooth scroll to top of page on navigation
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300 glassmorphism dark:glassmorphism-dark shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => handleNavClick('home')}
          >
            <div className="bg-brand-green text-white p-2 rounded-xl group-hover:scale-110 transition-transform shadow-md shadow-green-900/10">
              <Heart className="w-6 h-6 fill-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl tracking-tight text-gray-900 dark:text-white">
                Meal<span className="text-brand-orange">Bridge</span>
              </span>
              <span className="text-[9px] font-mono tracking-wider uppercase text-brand-green dark:text-brand-green-light font-semibold -mt-1">
                Food Sharing Platform
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  activeTab === item.id
                    ? 'bg-brand-green/10 text-brand-green dark:bg-brand-green-light/10 dark:text-brand-green-light font-semibold'
                    : 'text-gray-600 hover:text-brand-green hover:bg-gray-50 dark:text-gray-300 dark:hover:text-white dark:hover:bg-neutral-800'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Header Actions */}
          <div className="flex items-center gap-3">
            {/* Rewards Badge Counter */}
            <button 
              onClick={() => handleNavClick('donate')}
              className="relative flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 dark:bg-amber-950/40 border border-amber-200/50 dark:border-amber-800/50 text-amber-800 dark:text-amber-200 rounded-xl text-xs font-semibold cursor-pointer transition-all hover:scale-105"
              title="Rewards & Badges"
            >
              <Award className="w-4 h-4 text-brand-orange fill-brand-orange/10 animate-bounce" />
              <span>Badges: {unlockedBadgeCount}/6</span>
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 text-gray-500 hover:text-brand-green dark:text-gray-300 dark:hover:text-brand-orange rounded-xl bg-gray-100 dark:bg-neutral-800 cursor-pointer transition-colors"
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 lg:hidden text-gray-500 dark:text-gray-300 rounded-xl bg-gray-100 dark:bg-neutral-800 cursor-pointer"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isMobileMenuOpen && (
        <div className="lg:hidden animate-in fade-in slide-in-from-top-4 duration-200 border-t border-gray-100 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xl max-h-[80vh] overflow-y-auto">
          <div className="px-2 pt-2 pb-4 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-base font-medium transition-colors block cursor-pointer ${
                  activeTab === item.id
                    ? 'bg-brand-green/10 text-brand-green dark:bg-brand-green-light/10 dark:text-brand-green-light font-bold'
                    : 'text-gray-700 hover:text-brand-green hover:bg-gray-50 dark:text-gray-300 dark:hover:text-white dark:hover:bg-neutral-800'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
