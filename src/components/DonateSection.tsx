/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { Sparkles, CheckCircle, Heart, Utensils, Award, ShieldAlert, Image as ImageIcon, MapPin } from 'lucide-react';
import { Donation } from '../types';

interface DonateProps {
  onAddDonation: (donation: Omit<Donation, 'id' | 'status' | 'createdAt'>) => void;
  unlockedBadges: string[];
  triggerToast: (title: string, message: string, type: 'success' | 'info' | 'warning') => void;
}

export default function DonateSection({ onAddDonation, unlockedBadges, triggerToast }: DonateProps) {
  const [formData, setFormData] = useState({
    donorName: '',
    mobile: '',
    email: '',
    foodType: '',
    isVegetarian: true,
    quantity: '',
    mealsCount: 15,
    preparationTime: '',
    expiryTime: '4 hours',
    pickupAddress: '',
    city: 'Mumbai',
    instructions: '',
    safetyChecked: false
  });

  const [simulatedImageUrl, setSimulatedImageUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [earnedBadgeThisTime, setEarnedBadgeThisTime] = useState<string | null>(null);

  // Preset food images to make the demo incredibly visual and elegant
  const presetFoodImages = [
    { name: 'Rice & Curry', url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3' },
    { name: 'Assorted Rotis / Bread', url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3' },
    { name: 'Stir Fry Vegetables', url: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3' },
    { name: 'Biryani Platter', url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3' }
  ];

  const handlePresetSelect = (url: string) => {
    setSimulatedImageUrl(url);
    triggerToast('Image Selected', 'Simulated food image attached successfully.', 'success');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.safetyChecked) {
      triggerToast('Safety Verification Required', 'Please read and agree to the food safety guidelines before submitting.', 'warning');
      return;
    }

    if (!formData.donorName || !formData.mobile || !formData.foodType || !formData.pickupAddress) {
      triggerToast('Missing Fields', 'Please fill in all mandatory form fields.', 'warning');
      return;
    }

    setIsSubmitting(true);

    // Simulate database insertion and badge calculation
    setTimeout(() => {
      onAddDonation({
        donorName: formData.donorName,
        mobile: formData.mobile,
        email: formData.email || `${formData.donorName.toLowerCase().replace(/\s+/g, '')}@example.com`,
        foodType: formData.foodType,
        isVegetarian: formData.isVegetarian,
        quantity: formData.quantity || `${formData.mealsCount} plates`,
        mealsCount: Number(formData.mealsCount),
        preparationTime: formData.preparationTime || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        expiryTime: formData.expiryTime,
        pickupAddress: formData.pickupAddress,
        city: formData.city,
        imageUrl: simulatedImageUrl || presetFoodImages[0].url,
        instructions: formData.instructions
      });

      // Calculate newly earned badges
      let earnedBadge: string | null = null;
      if (!unlockedBadges.includes('badge-1')) {
        earnedBadge = 'First Donation Badge';
      } else if (Number(formData.mealsCount) >= 50 && !unlockedBadges.includes('badge-2')) {
        earnedBadge = 'Hunger Hero';
      } else if (!unlockedBadges.includes('badge-4')) {
        earnedBadge = 'Food Saver';
      }

      setEarnedBadgeThisTime(earnedBadge);
      setIsSubmitting(false);
      setShowSuccessModal(true);

      // Reset form (except credentials)
      setFormData((prev) => ({
        ...prev,
        foodType: '',
        quantity: '',
        mealsCount: 15,
        preparationTime: '',
        instructions: '',
        safetyChecked: false
      }));
      setSimulatedImageUrl('');
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto py-6 space-y-12 animate-in fade-in duration-500 text-left">
      
      {/* Page Header */}
      <section className="text-center space-y-3">
        <span className="text-xs uppercase font-mono font-bold bg-emerald-50 dark:bg-emerald-950/40 text-brand-green px-3 py-1 rounded-full border border-brand-green/10">
          Share Your Surplus
        </span>
        <h1 className="text-3xl font-display font-bold text-gray-900 dark:text-white">
          Surplus Food Donation Form
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-lg mx-auto">
          Please fill in the details below. We verify compliance with safe handling standards before alerting nearest shelters.
        </p>
      </section>

      {/* Main Content Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Form Panel */}
        <div className="lg:col-span-8 bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl shadow-sm p-6 sm:p-8">
          <form onSubmit={handleFormSubmit} className="space-y-6">
            
            <h3 className="text-lg font-display font-bold text-gray-900 dark:text-white pb-3 border-b border-gray-100 dark:border-neutral-800">
              1. Contact Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Donor Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. John Doe / Sangeetha Hotel"
                  value={formData.donorName}
                  onChange={(e) => setFormData({ ...formData, donorName: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800 text-sm text-gray-800 dark:text-white focus:outline-hidden focus:border-brand-green"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Mobile Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 9876543210"
                  value={formData.mobile}
                  onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800 text-sm text-gray-800 dark:text-white focus:outline-hidden focus:border-brand-green"
                />
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="e.g. donor@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800 text-sm text-gray-800 dark:text-white focus:outline-hidden focus:border-brand-green"
                />
              </div>
            </div>

            <h3 className="text-lg font-display font-bold text-gray-900 dark:text-white pt-4 pb-3 border-b border-gray-100 dark:border-neutral-800">
              2. Food Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  What dishes are you donating? <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Paneer Pulao, Dal Fry, Roti & Butter"
                  value={formData.foodType}
                  onChange={(e) => setFormData({ ...formData, foodType: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800 text-sm text-gray-800 dark:text-white focus:outline-hidden focus:border-brand-green"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 block">
                  Food Category
                </label>
                <div className="flex gap-4 pt-1.5">
                  <label className="flex items-center gap-2 text-sm text-gray-800 dark:text-gray-300 cursor-pointer">
                    <input
                      type="radio"
                      checked={formData.isVegetarian}
                      onChange={() => setFormData({ ...formData, isVegetarian: true })}
                      className="text-brand-green focus:ring-brand-green"
                    />
                    <span>Vegetarian 🟢</span>
                  </label>
                  <label className="flex items-center gap-2 text-sm text-gray-800 dark:text-gray-300 cursor-pointer">
                    <input
                      type="radio"
                      checked={!formData.isVegetarian}
                      onChange={() => setFormData({ ...formData, isVegetarian: false })}
                      className="text-brand-orange focus:ring-brand-orange"
                    />
                    <span>Non-Vegetarian 🔴</span>
                  </label>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Approximate Quantity / Pots
                </label>
                <input
                  type="text"
                  placeholder="e.g. 2 big vessels / 15kg"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800 text-sm text-gray-800 dark:text-white focus:outline-hidden focus:border-brand-green"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Est. Number of Meals <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  required
                  min={1}
                  value={formData.mealsCount}
                  onChange={(e) => setFormData({ ...formData, mealsCount: Number(e.target.value) })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800 text-sm text-gray-800 dark:text-white focus:outline-hidden focus:border-brand-green"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Preparation Time / Cooked Time
                </label>
                <input
                  type="text"
                  placeholder="e.g. Today 2:00 PM"
                  value={formData.preparationTime}
                  onChange={(e) => setFormData({ ...formData, preparationTime: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800 text-sm text-gray-800 dark:text-white focus:outline-hidden focus:border-brand-green"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Safe Consumption Limit
                </label>
                <select
                  value={formData.expiryTime}
                  onChange={(e) => setFormData({ ...formData, expiryTime: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800 text-sm text-gray-800 dark:text-white focus:outline-hidden focus:border-brand-green"
                >
                  <option value="2 hours">Consume within 2 hours</option>
                  <option value="4 hours">Consume within 4 hours</option>
                  <option value="6 hours">Consume within 6 hours</option>
                  <option value="8 hours">Consume within 8 hours</option>
                </select>
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Simulate Food Photo Upload (Select an Illustration below)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1.5">
                  {presetFoodImages.map((img) => (
                    <div
                      key={img.name}
                      onClick={() => handlePresetSelect(img.url)}
                      className={`relative rounded-lg overflow-hidden h-16 border cursor-pointer transition-all ${
                        simulatedImageUrl === img.url
                          ? 'border-brand-green ring-2 ring-brand-green/30 scale-95'
                          : 'border-gray-200 hover:opacity-80'
                      }`}
                    >
                      <img src={img.url} alt={img.name} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/45 flex items-center justify-center p-1">
                        <span className="text-[10px] font-bold text-white text-center leading-tight">{img.name}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <h3 className="text-lg font-display font-bold text-gray-900 dark:text-white pt-4 pb-3 border-b border-gray-100 dark:border-neutral-800">
              3. Pickup Location
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Pickup Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Block 4B, Grand Residency, Linking Road"
                  value={formData.pickupAddress}
                  onChange={(e) => setFormData({ ...formData, pickupAddress: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800 text-sm text-gray-800 dark:text-white focus:outline-hidden focus:border-brand-green"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  City <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800 text-sm text-gray-800 dark:text-white focus:outline-hidden focus:border-brand-green"
                >
                  <option value="Mumbai">Mumbai</option>
                  <option value="Delhi">Delhi</option>
                  <option value="Bangalore">Bangalore</option>
                  <option value="Chennai">Chennai</option>
                  <option value="Coimbatore">Coimbatore</option>
                </select>
              </div>

              <div className="space-y-1 sm:col-span-3">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Special Instructions / Allergens / Delivery Landmarks
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Please bring small bags. Food has milk products. Ring bell at reception."
                  value={formData.instructions}
                  onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800 text-sm text-gray-800 dark:text-white focus:outline-hidden focus:border-brand-green resize-none"
                />
              </div>
            </div>

            {/* Safety Commitment Accordion */}
            <div className="p-4 rounded-xl bg-orange-50/50 dark:bg-neutral-800/50 border border-brand-orange/15 space-y-3">
              <div className="flex gap-2 items-start text-brand-orange">
                <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="text-sm font-bold block">Safe Consumption Compliance Statement</span>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    I verify that the food being donated was cooked in a hygienic environment, stored at appropriate holding temperatures, is not leftover scraps, and is fully safe for human consumption.
                  </p>
                </div>
              </div>

              <label className="flex items-center gap-2.5 text-xs text-gray-700 dark:text-gray-300 font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={formData.safetyChecked}
                  onChange={(e) => setFormData({ ...formData, safetyChecked: e.target.checked })}
                  className="rounded-sm border-gray-300 text-brand-green focus:ring-brand-green cursor-pointer"
                />
                <span>I explicitly confirm the food is safe and fresh.</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-brand-green hover:bg-brand-green-hover disabled:bg-gray-300 text-white font-bold rounded-xl shadow-md transition-colors text-center cursor-pointer flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <span>Publishing Donation Proposal...</span>
              ) : (
                <>
                  <Utensils className="w-5 h-5" />
                  <span>Submit Donation Request</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Info Box */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 shadow-xs space-y-4">
            <h4 className="text-sm font-mono font-bold uppercase text-brand-orange tracking-wider">
              Safety Regulations
            </h4>
            <div className="space-y-3 text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
              <p>
                <strong>⏱️ Timeliness:</strong> All warm foods must be collected within 2 hours of preparation to prevent bacterial growth.
              </p>
              <p>
                <strong>🍲 Packaging:</strong> Pack meals inside clean, dry containers. Avoid placing liquid soups inside unstable bags.
              </p>
              <p>
                <strong>❌ Restricted Foods:</strong> Raw shellfish, semi-thawed items, or half-eaten plates are strictly prohibited.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-emerald-50/50 dark:bg-neutral-800/50 border border-brand-green/10 space-y-4 text-center">
            <div className="w-12 h-12 rounded-xl bg-brand-green text-white flex items-center justify-center mx-auto text-xl font-bold shadow-md shadow-green-950/10">
              🏆
            </div>
            <div className="space-y-1">
              <span className="text-sm font-bold block text-gray-900 dark:text-white">Earn Badges on Submit</span>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Rescuing food earns community recognition. Your first donation unlocks the **First Donation Badge** instantly!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-300">
          <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-6 max-w-md w-full text-center space-y-6 shadow-2xl relative">
            
            <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950/40 text-brand-green rounded-full flex items-center justify-center mx-auto text-3xl font-bold animate-bounce">
              🎉
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white">
                Donation Proposal Published!
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Thank you! Your surplus donation is published to local volunteers and partner shelter homes. A volunteer will contact you shortly for coordination.
              </p>
            </div>

            {earnedBadgeThisTime && (
              <div className="p-4 rounded-xl bg-amber-50 dark:bg-neutral-800 border border-amber-200 text-amber-800 dark:text-amber-200 space-y-2">
                <div className="flex gap-1.5 items-center justify-center">
                  <Award className="w-5 h-5 text-brand-orange animate-spin-slow" />
                  <span className="text-xs font-extrabold uppercase tracking-widest">New Badge Unlocked!</span>
                </div>
                <span className="text-base font-bold block">{earnedBadgeThisTime}</span>
                <p className="text-[11px] text-amber-900/75 dark:text-amber-200/75">
                  Congratulations! This badge is added to your digital impact profile.
                </p>
              </div>
            )}

            <button
              onClick={() => setShowSuccessModal(false)}
              className="w-full py-2.5 bg-brand-green hover:bg-brand-green-hover text-white rounded-lg font-bold text-sm shadow-md transition-colors cursor-pointer"
            >
              Continue back to Dashboard
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
