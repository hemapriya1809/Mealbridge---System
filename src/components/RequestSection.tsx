/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Send, CheckCircle, HelpCircle, Phone, Info, MapPin, AlertTriangle } from 'lucide-react';
import { FoodRequest } from '../types';

interface RequestProps {
  onAddRequest: (request: Omit<FoodRequest, 'id' | 'status' | 'createdAt'>) => void;
  triggerToast: (title: string, message: string, type: 'success' | 'info' | 'warning') => void;
}

export default function RequestSection({ onAddRequest, triggerToast }: RequestProps) {
  const [formData, setFormData] = useState({
    orgName: '',
    contactPerson: '',
    peopleCount: 30,
    foodRequired: '',
    address: '',
    city: 'Mumbai',
    urgency: 'Medium' as 'Low' | 'Medium' | 'High' | 'Critical',
    contactNumber: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.orgName || !formData.contactPerson || !formData.foodRequired || !formData.address || !formData.contactNumber) {
      triggerToast('Mandatory Fields Missing', 'Please fill in all required organizational fields.', 'warning');
      return;
    }

    setIsSubmitting(true);

    // Simulate save
    setTimeout(() => {
      onAddRequest({
        orgName: formData.orgName,
        contactPerson: formData.contactPerson,
        peopleCount: Number(formData.peopleCount),
        foodRequired: formData.foodRequired,
        address: formData.address,
        city: formData.city,
        urgency: formData.urgency,
        contactNumber: formData.contactNumber
      });

      setIsSubmitting(false);
      setShowSuccess(true);

      // Reset form
      setFormData((prev) => ({
        ...prev,
        orgName: '',
        contactPerson: '',
        peopleCount: 30,
        foodRequired: '',
        address: '',
        contactNumber: ''
      }));
    }, 1200);
  };

  return (
    <div className="max-w-4xl mx-auto py-6 space-y-12 animate-in fade-in duration-500 text-left">
      
      {/* Header */}
      <section className="text-center space-y-3">
        <span className="text-xs uppercase font-mono font-bold bg-orange-50 dark:bg-orange-950/40 text-brand-orange px-3 py-1 rounded-full border border-brand-orange/10">
          Request Support
        </span>
        <h1 className="text-3xl font-display font-bold text-gray-900 dark:text-white">
          NGO Food Request Portal
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-lg mx-auto">
          Registered shelters, community kitchens, and relief agencies can request meal packages here. Our volunteers coordinate with active donors nearby.
        </p>
      </section>

      {/* Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Form */}
        <div className="lg:col-span-8 bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl shadow-sm p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <h3 className="text-lg font-display font-bold text-gray-900 dark:text-white pb-2 border-b border-gray-100 dark:border-neutral-800">
              Organization Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Organization / Shelter Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Hope Orphanage"
                  value={formData.orgName}
                  onChange={(e) => setFormData({ ...formData, orgName: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800 text-sm text-gray-800 dark:text-white focus:outline-hidden focus:border-brand-green"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Contact Person <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sister Maria"
                  value={formData.contactPerson}
                  onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800 text-sm text-gray-800 dark:text-white focus:outline-hidden focus:border-brand-green"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Number of People to Feed <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  required
                  min={1}
                  value={formData.peopleCount}
                  onChange={(e) => setFormData({ ...formData, peopleCount: Number(e.target.value) })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800 text-sm text-gray-800 dark:text-white focus:outline-hidden focus:border-brand-green"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Contact Mobile Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 9811223344"
                  value={formData.contactNumber}
                  onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800 text-sm text-gray-800 dark:text-white focus:outline-hidden focus:border-brand-green"
                />
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Food Requirements Detail <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="e.g. Vegetarian dinner meals (Rice, Sabzi, and Chapati) needed for 40 children and 10 seniors."
                  value={formData.foodRequired}
                  onChange={(e) => setFormData({ ...formData, foodRequired: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800 text-sm text-gray-800 dark:text-white focus:outline-hidden focus:border-brand-green resize-none"
                />
              </div>
            </div>

            <h3 className="text-lg font-display font-bold text-gray-900 dark:text-white pt-4 pb-2 border-b border-gray-100 dark:border-neutral-800">
              Delivery Logistics
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Shelter / Hub Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Plot 15, Near Municipal Garden, Dadar West"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800 text-sm text-gray-800 dark:text-white focus:outline-hidden focus:border-brand-green"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  City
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
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 block">
                  Urgency Level
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1.5">
                  {(['Low', 'Medium', 'High', 'Critical'] as const).map((level) => {
                    const colorMap = {
                      Low: 'hover:border-blue-300 border-gray-100',
                      Medium: 'hover:border-green-300 border-gray-100',
                      High: 'hover:border-orange-300 border-gray-100',
                      Critical: 'hover:border-red-300 border-gray-100'
                    };
                    const selectedColors = {
                      Low: 'border-blue-500 bg-blue-50 text-blue-800 dark:bg-neutral-800 dark:text-blue-300',
                      Medium: 'border-brand-green bg-emerald-50 text-brand-green dark:bg-neutral-800 dark:text-brand-green-light',
                      High: 'border-brand-orange bg-orange-50 text-brand-orange dark:bg-neutral-800 dark:text-brand-orange',
                      Critical: 'border-red-500 bg-red-50 text-red-700 dark:bg-neutral-800 dark:text-red-300'
                    };
                    const isSelected = formData.urgency === level;

                    return (
                      <div
                        key={level}
                        onClick={() => setFormData({ ...formData, urgency: level })}
                        className={`p-3 rounded-xl border text-center font-bold text-xs cursor-pointer transition-all ${
                          isSelected ? selectedColors[level] : `bg-gray-50 dark:bg-neutral-800 text-gray-600 dark:text-gray-400 ${colorMap[level]}`
                        }`}
                      >
                        {level === 'Critical' ? '🚨 ' : ''}
                        {level} Urgency
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-brand-orange hover:bg-brand-orange-hover text-white font-bold rounded-xl shadow-md transition-colors text-center cursor-pointer flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <span>Registering Food Request...</span>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>Submit Support Request</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Info sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 shadow-xs space-y-4">
            <h4 className="text-sm font-mono font-bold uppercase text-brand-green tracking-wider">
              Verification Standards
            </h4>
            <div className="space-y-3 text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
              <p>
                <strong>📝 NGO Verification:</strong> MealBridge handles compliance audits. Only certified partner shelter associations can request hot cooked meals directly.
              </p>
              <p>
                <strong>🍲 Recipient Count:</strong> Please specify counts honestly. It helps our volunteers group and merge multiple small household donations efficiently.
              </p>
              <p>
                <strong>🚨 Critical Urgencies:</strong> Marked requests instantly trigger high-priority push logs to our dispatch channels, routing nearby van pools.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-orange-50/50 dark:bg-neutral-800/50 border border-brand-orange/15 flex gap-3 items-start">
            <AlertTriangle className="w-6 h-6 text-brand-orange shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="text-xs font-bold text-gray-900 dark:text-white block">Note on Emergency</span>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed">
                If children or high-risk citizens are facing active starvation, please reach our hotlines directly at <strong>+91 90877 90877</strong> for instant manual food delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-300">
          <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-6 max-w-md w-full text-center space-y-6 shadow-2xl relative">
            
            <div className="w-16 h-16 bg-orange-100 dark:bg-orange-950/40 text-brand-orange rounded-full flex items-center justify-center mx-auto text-3xl font-bold animate-bounce">
              👍
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white">
                Support Request Registered!
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Your food support request is now visible to nearby restaurants, private donors, and community logistics volunteers. We will notify you as soon as a delivery is dispatched.
              </p>
            </div>

            <button
              onClick={() => setShowSuccess(false)}
              className="w-full py-2.5 bg-brand-orange hover:bg-brand-orange-hover text-white rounded-lg font-bold text-sm shadow-md transition-colors cursor-pointer"
            >
              Back to Support Queue
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
