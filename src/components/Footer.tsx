/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Heart, Send, Sparkles } from 'lucide-react';

interface FooterProps {
  onNavigate: (tabId: string) => void;
  triggerToast: (title: string, message: string, type: 'success' | 'info' | 'warning') => void;
}

export default function Footer({ onNavigate, triggerToast }: FooterProps) {
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubscribing(true);
    setTimeout(() => {
      triggerToast('Newsletter Subscribed!', 'You will receive monthly impact summaries and campaign details.', 'success');
      setEmail('');
      setIsSubscribing(false);
    }, 1000);
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-gray-400 pt-16 pb-8 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper content columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-neutral-800">
          
          {/* Brand Col */}
          <div className="md:col-span-4 space-y-4 text-left">
            <div 
              className="flex items-center gap-2 cursor-pointer group"
              onClick={() => onNavigate('home')}
            >
              <div className="bg-brand-green text-white p-2 rounded-xl group-hover:scale-110 transition-transform">
                <Heart className="w-5 h-5 fill-white" />
              </div>
              <span className="font-display font-bold text-lg tracking-tight text-white">
                Meal<span className="text-brand-orange">Bridge</span>
              </span>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
              MealBridge is an award-winning community logistics network connecting restaurants, caterers, and residential kitchens with shelter pantries to completely eliminate neighborhood food waste.
            </p>
            <div className="flex gap-3 pt-2 text-sm text-gray-500">
              <a href="#" className="hover:text-brand-green transition-colors">Facebook</a>
              <span>•</span>
              <a href="#" className="hover:text-brand-orange transition-colors">Twitter</a>
              <span>•</span>
              <a href="#" className="hover:text-brand-green-light transition-colors">Instagram</a>
              <span>•</span>
              <a href="#" className="hover:text-indigo-400 transition-colors">LinkedIn</a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-4 grid grid-cols-2 gap-4 text-left">
            <div className="space-y-3">
              <h5 className="text-xs font-mono font-bold tracking-wider text-gray-300 uppercase">Core Platform</h5>
              <div className="flex flex-col gap-2 text-xs">
                <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors cursor-pointer text-left">Home</button>
                <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors cursor-pointer text-left">About</button>
                <button onClick={() => onNavigate('how-it-works')} className="hover:text-white transition-colors cursor-pointer text-left">How It Works</button>
                <button onClick={() => onNavigate('donate')} className="hover:text-white transition-colors cursor-pointer text-left">Donate Food</button>
                <button onClick={() => onNavigate('request')} className="hover:text-white transition-colors cursor-pointer text-left">Request Food</button>
              </div>
            </div>
            
            <div className="space-y-3">
              <h5 className="text-xs font-mono font-bold tracking-wider text-gray-300 uppercase">Movement</h5>
              <div className="flex flex-col gap-2 text-xs">
                <button onClick={() => onNavigate('volunteers')} className="hover:text-white transition-colors cursor-pointer text-left">Volunteers</button>
                <button onClick={() => onNavigate('ngos')} className="hover:text-white transition-colors cursor-pointer text-left">NGOs & Partners</button>
                <button onClick={() => onNavigate('dashboard')} className="hover:text-white transition-colors cursor-pointer text-left">Impact Dashboard</button>
                <button onClick={() => onNavigate('faq')} className="hover:text-white transition-colors cursor-pointer text-left">FAQ</button>
                <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors cursor-pointer text-left">Contact</button>
              </div>
            </div>
          </div>

          {/* Newsletter Column */}
          <div className="md:col-span-4 space-y-4 text-left">
            <h5 className="text-xs font-mono font-bold tracking-wider text-gray-300 uppercase">Newsletter Subscription</h5>
            <p className="text-xs text-gray-500 leading-relaxed">
              Get monthly updates on carbon emissions reduced, families helped, and local donation metrics delivered straight to your inbox.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-3 py-2 bg-neutral-800 text-white rounded-lg text-xs border border-neutral-700 focus:outline-hidden focus:border-brand-green"
              />
              <button
                type="submit"
                disabled={isSubscribing}
                className="px-4 py-2 bg-brand-green hover:bg-brand-green-hover text-white rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center"
              >
                {isSubscribing ? '...' : <Send className="w-4 h-4" />}
              </button>
            </form>
          </div>

        </div>

        {/* Lower row */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-600">
          <p>© {currentYear} MealBridge Social Welfare Organization. All Rights Reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span>|</span>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <span>|</span>
            <a href="#" className="hover:text-white transition-colors">Security Rules</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
