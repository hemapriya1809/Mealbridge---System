/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, ThumbsUp, Star } from 'lucide-react';
import { ContactMessage } from '../types';

interface ContactProps {
  onAddMessage: (message: Omit<ContactMessage, 'id' | 'createdAt'>) => void;
  triggerToast: (title: string, message: string, type: 'success' | 'info' | 'warning') => void;
}

export default function ContactSection({ onAddMessage, triggerToast }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    type: 'General' as 'General' | 'Feedback' | 'Partnership'
  });

  const [rating, setRating] = useState(5);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      triggerToast('Mandatory Fields', 'Please fill in your name, email, and message body.', 'warning');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      onAddMessage({
        name: formData.name,
        email: formData.email,
        subject: formData.subject || `${formData.type} query from MealBridge`,
        message: formData.message,
        type: formData.type
      });

      setIsSubmitting(false);
      setShowConfirmation(true);
      triggerToast('Message Sent!', 'Our community directors will review your query shortly.', 'success');

      // Clear form inputs
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        type: 'General'
      });
    }, 1200);
  };

  return (
    <div className="max-w-5xl mx-auto py-6 space-y-12 animate-in fade-in duration-500 text-left">
      
      {/* Header */}
      <section className="text-center max-w-xl mx-auto space-y-3">
        <span className="text-xs uppercase font-mono font-bold bg-emerald-50 dark:bg-emerald-950/40 text-brand-green px-3 py-1 rounded-full border border-brand-green/10">
          Reach Out
        </span>
        <h1 className="text-3xl font-display font-bold text-gray-900 dark:text-white">
          Get in Touch with Us
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Connect with our central support, propose a restaurant partnership, or leave feedback on our operations.
        </p>
      </section>

      {/* Grid of details + Form */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left column: Contact Info card & Map mock */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl shadow-xs space-y-6">
            <h3 className="font-display font-bold text-lg text-gray-950 dark:text-white">
              Contact Information
            </h3>

            <div className="space-y-4">
              <div className="flex gap-4 items-start">
                <div className="p-2.5 bg-emerald-50 dark:bg-neutral-800 text-brand-green rounded-xl">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <span className="block text-[10px] text-gray-400 uppercase font-mono font-bold">Support Email</span>
                  <a href="mailto:support@mealbridge.org" className="text-sm font-bold text-gray-800 dark:text-gray-200 hover:text-brand-green transition-colors">
                    support@mealbridge.org
                  </a>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-2.5 bg-orange-50 dark:bg-neutral-800 text-brand-orange rounded-xl">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <span className="block text-[10px] text-gray-400 uppercase font-mono font-bold">Hotline (9am-9pm)</span>
                  <a href="tel:+919087790877" className="text-sm font-bold text-gray-800 dark:text-gray-200 hover:text-brand-orange transition-colors">
                    +91 90877 90877
                  </a>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-2.5 bg-indigo-50 dark:bg-neutral-800 text-indigo-500 rounded-xl">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <span className="block text-[10px] text-gray-400 uppercase font-mono font-bold">Central Headquarters</span>
                  <span className="text-sm font-bold text-gray-800 dark:text-gray-200 leading-relaxed">
                    Dadar West, Linking Road Cluster, Mumbai, MH, India
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Styled Google Map Placeholder */}
          <div className="p-4 bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl shadow-xs space-y-3 relative overflow-hidden">
            <span className="text-xs uppercase font-mono font-bold text-gray-400 tracking-wider">
              Operating Hub Coordinates
            </span>
            {/* Mock Map graphics */}
            <div className="h-44 bg-slate-100 dark:bg-neutral-800 rounded-xl relative flex items-center justify-center border border-gray-100 dark:border-neutral-700">
              <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] dark:bg-[radial-gradient(#475569_1px,transparent_1px)] [background-size:16px_16px]" />
              <div className="z-10 flex flex-col items-center gap-1">
                <span className="w-10 h-10 bg-brand-green text-white rounded-full flex items-center justify-center text-lg shadow-md animate-bounce">
                  📍
                </span>
                <span className="text-xs font-bold text-gray-700 dark:text-gray-300">Linking Road Hub, Mumbai</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Form */}
        <div className="lg:col-span-7 bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-6 sm:p-8 shadow-xs">
          <form onSubmit={handleSubmit} className="space-y-5">
            <h3 className="text-lg font-display font-bold text-gray-900 dark:text-white pb-2 border-b border-gray-100 dark:border-neutral-800">
              Submit Inquiry or Feedback
            </h3>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                Inquiry Segment
              </label>
              <div className="grid grid-cols-3 gap-2 pt-1">
                {(['General', 'Partnership', 'Feedback'] as const).map((type) => {
                  const isSelected = formData.type === type;
                  return (
                    <div
                      key={type}
                      onClick={() => setFormData({ ...formData, type })}
                      className={`p-2.5 rounded-xl border text-center font-bold text-xs cursor-pointer transition-all ${
                        isSelected
                          ? 'border-brand-green bg-emerald-50 text-brand-green dark:bg-neutral-800 dark:text-brand-green-light'
                          : 'bg-gray-50 dark:bg-neutral-800 border-gray-100 text-gray-500 dark:text-gray-400'
                      }`}
                    >
                      {type}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Your Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Anand Sen"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-xl text-sm text-gray-800 dark:text-white focus:outline-hidden focus:border-brand-green"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. anand@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-xl text-sm text-gray-800 dark:text-white focus:outline-hidden focus:border-brand-green"
                />
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Subject Line
                </label>
                <input
                  type="text"
                  placeholder="e.g. Restaurant partnership inquiry"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-xl text-sm text-gray-800 dark:text-white focus:outline-hidden focus:border-brand-green"
                />
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Message Body / Feedback Details <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell us what you need or give us helpful feedback to enhance local operations..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-xl text-sm text-gray-800 dark:text-white focus:outline-hidden focus:border-brand-green resize-none"
                />
              </div>
            </div>

            {formData.type === 'Feedback' && (
              <div className="p-3 bg-slate-50 dark:bg-neutral-800/80 rounded-xl border border-gray-150 flex items-center justify-between">
                <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">Rate our Platform Experience:</span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      onClick={() => setRating(star)}
                      className={`w-5 h-5 cursor-pointer transition-all ${
                        rating >= star ? 'text-brand-orange fill-brand-orange scale-105' : 'text-gray-300 dark:text-neutral-600'
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-brand-green hover:bg-brand-green-hover text-white font-bold rounded-xl shadow-md transition-colors text-center cursor-pointer flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <span>Dispatching message...</span>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>Send Secure Message</span>
                </>
              )}
            </button>
          </form>
        </div>
      </section>

      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-300">
          <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-6 max-w-md w-full text-center space-y-6 shadow-2xl relative">
            
            <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950/40 text-brand-green rounded-full flex items-center justify-center mx-auto text-3xl font-bold animate-bounce">
              ✉️
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white">
                Message Dispatched!
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Your communication has been processed safely. One of our community directors or regional logistics coordinators will email you back within 24 hours.
              </p>
            </div>

            <button
              onClick={() => setShowConfirmation(false)}
              className="w-full py-2.5 bg-brand-green hover:bg-brand-green-hover text-white rounded-lg font-bold text-sm shadow-md transition-colors cursor-pointer"
            >
              Close Confirmation
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
