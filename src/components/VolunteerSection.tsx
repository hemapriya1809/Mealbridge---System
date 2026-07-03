/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Bike, ShieldCheck, Heart, Mail, Phone, Calendar, User, Award, ArrowUpRight } from 'lucide-react';
import { Volunteer } from '../types';

interface VolunteerProps {
  onAddVolunteer: (volunteer: Omit<Volunteer, 'id' | 'badgeEarned' | 'joinedAt'>) => void;
  triggerToast: (title: string, message: string, type: 'success' | 'info' | 'warning') => void;
}

export default function VolunteerSection({ onAddVolunteer, triggerToast }: VolunteerProps) {
  const [formData, setFormData] = useState({
    name: '',
    age: 22,
    mobile: '',
    email: '',
    city: 'Mumbai',
    hasVehicle: true,
    vehicleType: 'Two Wheeler (Motorcycle/Scooter)',
    availableTime: 'Weekends & Evenings',
    experience: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showBadge, setShowBadge] = useState(false);
  const [registeredName, setRegisteredName] = useState('');
  const [volunteerId, setVolunteerId] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.mobile || !formData.email) {
      triggerToast('Mandatory Fields', 'Please provide your name, mobile, and email to sign up.', 'warning');
      return;
    }

    if (formData.age < 18) {
      triggerToast('Age Limit', 'Volunteers must be at least 18 years old to handle food logistics.', 'warning');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      onAddVolunteer({
        name: formData.name,
        age: Number(formData.age),
        mobile: formData.mobile,
        email: formData.email,
        city: formData.city,
        hasVehicle: formData.hasVehicle,
        vehicleType: formData.vehicleType,
        availableTime: formData.availableTime,
        experience: formData.experience
      });

      // Generate random volunteer ID
      const randomId = 'MB-VOL-' + Math.floor(1000 + Math.random() * 9000);
      setVolunteerId(randomId);
      setRegisteredName(formData.name);
      
      setIsSubmitting(false);
      setShowBadge(true);
      triggerToast('Registration Successful!', 'You have earned the Community Champion digital badge.', 'success');

      // Clear form inputs
      setFormData({
        name: '',
        age: 22,
        mobile: '',
        email: '',
        city: 'Mumbai',
        hasVehicle: true,
        vehicleType: 'Two Wheeler (Motorcycle/Scooter)',
        availableTime: 'Weekends & Evenings',
        experience: ''
      });
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto py-6 space-y-12 animate-in fade-in duration-500 text-left">
      
      {/* Header */}
      <section className="text-center space-y-3">
        <span className="text-xs uppercase font-mono font-bold bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 px-3 py-1 rounded-full border border-indigo-200/20">
          Join the Movement
        </span>
        <h1 className="text-3xl font-display font-bold text-gray-900 dark:text-white">
          Volunteer Registration Portal
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-lg mx-auto">
          Become a MealBridge hero. Help transport untouched food from party venues, wedding halls, and restaurants to community shelfs.
        </p>
      </section>

      {/* Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Form */}
        <div className="lg:col-span-7 bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-6 sm:p-8 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            <h3 className="text-lg font-display font-bold text-gray-900 dark:text-white pb-2 border-b border-gray-100 dark:border-neutral-800">
              Personal Credentials
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-gray-400"><User className="w-4 h-4" /></span>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Kumar"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full pl-9 pr-4 py-2 bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-xl text-sm text-gray-800 dark:text-white focus:outline-hidden focus:border-brand-green"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Age <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  required
                  min={18}
                  max={100}
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-xl text-sm text-gray-800 dark:text-white focus:outline-hidden focus:border-brand-green"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Mobile Number <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-gray-400"><Phone className="w-4 h-4" /></span>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 9822110044"
                    value={formData.mobile}
                    onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                    className="w-full pl-9 pr-4 py-2 bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-xl text-sm text-gray-800 dark:text-white focus:outline-hidden focus:border-brand-green"
                  />
                </div>
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-gray-400"><Mail className="w-4 h-4" /></span>
                  <input
                    type="email"
                    required
                    placeholder="e.g. ramesh@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-9 pr-4 py-2 bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-xl text-sm text-gray-800 dark:text-white focus:outline-hidden focus:border-brand-green"
                  />
                </div>
              </div>
            </div>

            <h3 className="text-lg font-display font-bold text-gray-900 dark:text-white pt-4 pb-2 border-b border-gray-100 dark:border-neutral-800">
              Logistics Availability
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Select Operating City
                </label>
                <select
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-xl text-sm text-gray-800 dark:text-white focus:outline-hidden focus:border-brand-green"
                >
                  <option value="Mumbai">Mumbai</option>
                  <option value="Delhi">Delhi</option>
                  <option value="Bangalore">Bangalore</option>
                  <option value="Chennai">Chennai</option>
                  <option value="Coimbatore">Coimbatore</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Time Slot Availability
                </label>
                <select
                  value={formData.availableTime}
                  onChange={(e) => setFormData({ ...formData, availableTime: e.target.value })}
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-xl text-sm text-gray-800 dark:text-white focus:outline-hidden focus:border-brand-green"
                >
                  <option value="Weekends & Evenings">Weekends & Evenings</option>
                  <option value="Only Weekdays">Only Weekdays (Mon-Fri)</option>
                  <option value="Full Time Daily">Full Time Daily</option>
                  <option value="On-Call Emergency Runs">On-Call Emergency Runs</option>
                </select>
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="flex items-center gap-2.5 text-xs font-semibold text-gray-700 dark:text-gray-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.hasVehicle}
                    onChange={(e) => setFormData({ ...formData, hasVehicle: e.target.checked })}
                    className="rounded-sm border-gray-300 text-brand-green focus:ring-brand-green"
                  />
                  <span>I have a personal vehicle available for deliveries.</span>
                </label>
              </div>

              {formData.hasVehicle && (
                <div className="space-y-1 sm:col-span-2">
                  <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                    What type of vehicle do you operate?
                  </label>
                  <select
                    value={formData.vehicleType}
                    onChange={(e) => setFormData({ ...formData, vehicleType: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-xl text-sm text-gray-800 dark:text-white focus:outline-hidden focus:border-brand-green"
                  >
                    <option value="Two Wheeler (Motorcycle/Scooter)">Two Wheeler (Motorcycle/Scooter)</option>
                    <option value="Four Wheeler (Car/SUV)">Four Wheeler (Car/SUV)</option>
                    <option value="Cargo Auto Rickshaw">Cargo Auto Rickshaw</option>
                    <option value="Bicycle (Short range)">Bicycle (Short range)</option>
                  </select>
                </div>
              )}

              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Briefly share past volunteer experiences (if any)
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Participated in community kitchen drives or food donation camps."
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-xl text-sm text-gray-800 dark:text-white focus:outline-hidden focus:border-brand-green resize-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-brand-green hover:bg-brand-green-hover text-white font-bold rounded-xl shadow-md transition-colors text-center cursor-pointer flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <span>Registering as Volunteer...</span>
              ) : (
                <>
                  <Award className="w-5 h-5" />
                  <span>Join as Volunteer Response Hero</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Section: Badge Generator/Viewer */}
        <div className="lg:col-span-5 space-y-6">
          {!showBadge ? (
            <div className="p-8 rounded-2xl bg-slate-50 dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 shadow-xs flex flex-col items-center justify-center text-center space-y-4 min-h-[350px]">
              <div className="w-20 h-20 bg-indigo-50 dark:bg-neutral-800 border-2 border-dashed border-indigo-200 rounded-full flex items-center justify-center text-3xl">
                🎖️
              </div>
              <div className="space-y-2">
                <span className="text-sm font-bold text-gray-800 dark:text-gray-200">Your Volunteer ID Badge</span>
                <p className="text-xs text-gray-500 dark:text-gray-400 max-w-xs">
                  Fill in the registration form to unlock and generate your official **MealBridge Community Hero Digital ID Card** instantly!
                </p>
              </div>
            </div>
          ) : (
            <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 border border-indigo-500/20 shadow-2xl text-white space-y-6 relative overflow-hidden animate-in zoom-in-95 duration-500">
              {/* Card decorations */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full filter blur-2xl" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-500/10 rounded-full filter blur-2xl" />

              <div className="flex justify-between items-start border-b border-white/10 pb-4">
                <div className="space-y-0.5 text-left">
                  <span className="text-[10px] font-mono tracking-widest uppercase text-emerald-400 font-extrabold">
                    MealBridge Official ID
                  </span>
                  <h4 className="font-display font-bold text-lg text-white">Community Champion</h4>
                </div>
                <span className="text-2xl animate-spin-slow">🌟</span>
              </div>

              {/* Badge Inner Card */}
              <div className="flex gap-4 items-center py-4">
                <div className="w-16 h-16 bg-radial from-emerald-400 to-indigo-600 rounded-2xl flex items-center justify-center text-3xl shadow-lg border border-white/20">
                  🚴
                </div>
                <div className="space-y-1 text-left">
                  <span className="text-xs text-gray-400">HERO VOLUNTEER</span>
                  <h5 className="font-display font-bold text-base text-emerald-300">{registeredName}</h5>
                  <span className="inline-block px-2 py-0.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider">
                    {volunteerId}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs border-t border-white/10 pt-4 text-left text-gray-400">
                <div>
                  <span className="block text-[10px] text-gray-500 font-semibold uppercase">Operating City</span>
                  <span className="font-bold text-white text-sm">{formData.city || 'Mumbai'}</span>
                </div>
                <div>
                  <span className="block text-[10px] text-gray-500 font-semibold uppercase">Joined Date</span>
                  <span className="font-bold text-white text-sm">July 2026</span>
                </div>
                <div className="col-span-2">
                  <span className="block text-[10px] text-gray-500 font-semibold uppercase">Vehicle Class</span>
                  <span className="font-bold text-emerald-400 text-xs">
                    {formData.hasVehicle ? formData.vehicleType : 'Pedestrian Assist'}
                  </span>
                </div>
              </div>

              <div className="p-3 bg-white/5 rounded-xl border border-white/5 text-center text-[11px] text-emerald-300/90 font-medium">
                ✅ Verified Food Security Handler credentials unlocked!
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    triggerToast('Badge Downloaded', 'ID badge exported as mock PDF successfully.', 'success');
                  }}
                  className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1 cursor-pointer"
                >
                  <span>Download Badge PDF</span>
                  <ArrowUpRight className="w-4.5 h-4.5" />
                </button>
                <button
                  onClick={() => setShowBadge(false)}
                  className="px-4 py-2 bg-white/10 hover:bg-white/15 text-white rounded-lg font-bold text-xs transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

    </div>
  );
}
