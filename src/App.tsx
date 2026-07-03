/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ArrowUp, Star, Award, Heart, ShieldCheck, CheckCircle } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';

// Section Views
import HomeSection from './components/HomeSection';
import AboutSection from './components/AboutSection';
import HowItWorksSection from './components/HowItWorksSection';
import DonateSection from './components/DonateSection';
import RequestSection from './components/RequestSection';
import VolunteerSection from './components/VolunteerSection';
import NgosSection from './components/NgosSection';
import DashboardSection from './components/DashboardSection';
import AwarenessSection from './components/AwarenessSection';
import StoriesSection from './components/StoriesSection';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';

import { Donation, FoodRequest, Volunteer, ContactMessage } from './types';
import { INITIAL_NGOS, INITIAL_STORIES, REWARD_BADGES } from './data';

interface Toast {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'info' | 'warning';
}

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);
  const [isFirstLoading, setIsFirstLoading] = useState<boolean>(true);

  // Core Arrays State with LocalStorage syncing
  const [donations, setDonations] = useState<Donation[]>(() => {
    const cached = localStorage.getItem('mb_donations');
    return cached ? JSON.parse(cached) : [];
  });

  const [requests, setRequests] = useState<FoodRequest[]>(() => {
    const cached = localStorage.getItem('mb_requests');
    return cached ? JSON.parse(cached) : [];
  });

  const [volunteers, setVolunteers] = useState<Volunteer[]>(() => {
    const cached = localStorage.getItem('mb_volunteers');
    return cached ? JSON.parse(cached) : [];
  });

  const [messages, setMessages] = useState<ContactMessage[]>(() => {
    const cached = localStorage.getItem('mb_messages');
    return cached ? JSON.parse(cached) : [];
  });

  const [unlockedBadges, setUnlockedBadges] = useState<string[]>(() => {
    const cached = localStorage.getItem('mb_unlocked_badges');
    return cached ? JSON.parse(cached) : ['badge-3']; // Preloaded "Community Champion"
  });

  // Toast notifications state
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Trigger custom toast popups
  const triggerToast = (title: string, message: string, type: 'success' | 'info' | 'warning') => {
    const newToast: Toast = {
      id: Math.random().toString(),
      title,
      message,
      type
    };
    setToasts((prev) => [...prev, newToast]);
    // Auto clear after 4 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== newToast.id));
    }, 4000);
  };

  // Sync to local storage on changes
  useEffect(() => {
    localStorage.setItem('mb_donations', JSON.stringify(donations));
  }, [donations]);

  useEffect(() => {
    localStorage.setItem('mb_requests', JSON.stringify(requests));
  }, [requests]);

  useEffect(() => {
    localStorage.setItem('mb_volunteers', JSON.stringify(volunteers));
  }, [volunteers]);

  useEffect(() => {
    localStorage.setItem('mb_messages', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem('mb_unlocked_badges', JSON.stringify(unlockedBadges));
  }, [unlockedBadges]);

  // Handle first load splash delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsFirstLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  // Monitor scroll height to trigger scroll-to-top button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync Dark/Light Mode with HTML Element class list
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Calculate live cumulative metrics
  const defaultMealsShared = 15240;
  const defaultWastePrevented = 4120;
  const defaultFamiliesHelped = 840;
  const defaultVolunteersCount = 120;

  // Add real values from current user submissions dynamically!
  const addedMeals = donations.reduce((sum, item) => sum + item.mealsCount, 0);
  const addedWaste = donations.reduce((sum, item) => sum + Math.round(item.mealsCount * 0.25), 0);
  const addedFamilies = donations.reduce((sum, item) => sum + Math.max(1, Math.round(item.mealsCount / 3)), 0);
  const addedVolunteers = volunteers.length;

  const currentStats = {
    mealsShared: defaultMealsShared + addedMeals,
    wastePrevented: defaultWastePrevented + addedWaste,
    familiesHelped: defaultFamiliesHelped + addedFamilies,
    activeVolunteers: defaultVolunteersCount + addedVolunteers,
    donationsCount: donations.length
  };

  // Callback to insert donation
  const handleAddDonation = (newDonation: Omit<Donation, 'id' | 'status' | 'createdAt'>) => {
    const donationItem: Donation = {
      ...newDonation,
      id: 'DON-' + Math.floor(1000 + Math.random() * 9000),
      status: 'Pending',
      createdAt: new Date().toLocaleDateString()
    };
    setDonations((prev) => [donationItem, ...prev]);

    // Unlock First Donation badge if not unlocked yet
    if (!unlockedBadges.includes('badge-1')) {
      handleUnlockBadge('badge-1');
    }

    // Unlock Hunger Hero if mealsCount >= 50
    if (newDonation.mealsCount >= 50 && !unlockedBadges.includes('badge-2')) {
      handleUnlockBadge('badge-2');
    }

    // Unlock Food Saver badge
    if (!unlockedBadges.includes('badge-4')) {
      handleUnlockBadge('badge-4');
    }

    triggerToast('Donation Submitted', 'Your surplus meal package has been published successfully.', 'success');
  };

  // Callback to insert NGO request
  const handleAddRequest = (newRequest: Omit<FoodRequest, 'id' | 'status' | 'createdAt'>) => {
    const requestItem: FoodRequest = {
      ...newRequest,
      id: 'REQ-' + Math.floor(1000 + Math.random() * 9000),
      status: 'Open',
      createdAt: new Date().toLocaleDateString()
    };
    setRequests((prev) => [requestItem, ...prev]);
    triggerToast('Support Registered', 'NGO food request published on volunteer pipeline.', 'success');
  };

  // Callback to insert volunteer
  const handleAddVolunteer = (newVolunteer: Omit<Volunteer, 'id' | 'badgeEarned' | 'joinedAt'>) => {
    const volunteerItem: Volunteer = {
      ...newVolunteer,
      id: 'VOL-' + Math.floor(1000 + Math.random() * 9000),
      badgeEarned: 'Community Champion',
      joinedAt: new Date().toLocaleDateString()
    };
    setVolunteers((prev) => [volunteerItem, ...prev]);

    // Unlock Community Champion Badge
    if (!unlockedBadges.includes('badge-3')) {
      handleUnlockBadge('badge-3');
    }
  };

  // Callback to insert message
  const handleAddMessage = (newMessage: Omit<ContactMessage, 'id' | 'createdAt'>) => {
    const msgItem: ContactMessage = {
      ...newMessage,
      id: 'MSG-' + Math.floor(1000 + Math.random() * 9000),
      createdAt: new Date().toLocaleDateString()
    };
    setMessages((prev) => [msgItem, ...prev]);
  };

  // Callback to unlock reward badge
  const handleUnlockBadge = (badgeId: string) => {
    if (!unlockedBadges.includes(badgeId)) {
      setUnlockedBadges((prev) => [...prev, badgeId]);
      const badgeObj = REWARD_BADGES.find((b) => b.id === badgeId);
      if (badgeObj) {
        triggerToast('Badge Unlocked! 🏆', `You earned the "${badgeObj.title}" reward.`, 'success');
      }
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Render the current view
  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomeSection onNavigate={setActiveTab} stats={currentStats} />;
      case 'about':
        return <AboutSection />;
      case 'how-it-works':
        return <HowItWorksSection />;
      case 'donate':
        return (
          <DonateSection
            onAddDonation={handleAddDonation}
            unlockedBadges={unlockedBadges}
            triggerToast={triggerToast}
          />
        );
      case 'request':
        return <RequestSection onAddRequest={handleAddRequest} triggerToast={triggerToast} />;
      case 'volunteers':
        return <VolunteerSection onAddVolunteer={handleAddVolunteer} triggerToast={triggerToast} />;
      case 'ngos':
        return <NgosSection ngos={INITIAL_NGOS} />;
      case 'dashboard':
        return <DashboardSection stats={currentStats} donations={donations} requests={requests} />;
      case 'awareness':
        return <AwarenessSection onUnlockBadge={handleUnlockBadge} triggerToast={triggerToast} />;
      case 'stories':
        return <StoriesSection stories={INITIAL_STORIES} />;
      case 'faq':
        return <FaqSection />;
      case 'contact':
        return <ContactSection onAddMessage={handleAddMessage} triggerToast={triggerToast} />;
      default:
        return <HomeSection onNavigate={setActiveTab} stats={currentStats} />;
    }
  };

  if (isFirstLoading) {
    return (
      <div className="fixed inset-0 bg-white dark:bg-neutral-950 flex flex-col items-center justify-center gap-4 z-50">
        <div className="relative flex items-center justify-center">
          <div className="w-16 h-16 border-4 border-brand-green/20 border-t-brand-green rounded-full animate-spin" />
          <div className="absolute text-brand-green font-bold text-lg animate-pulse">🍲</div>
        </div>
        <div className="text-center">
          <span className="font-display font-bold text-xl text-gray-900 dark:text-white block">MealBridge</span>
          <span className="text-xs text-gray-400 font-medium">Spreading smiles and rescuing surplus food...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F9FA] dark:bg-neutral-950 transition-colors duration-300 flex flex-col">
      {/* Floating Sticky Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        unlockedBadgeCount={unlockedBadges.length}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Dynamic Rewards Banner preview on sub-sections */}
        {activeTab !== 'home' && (
          <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-amber-500/5 to-transparent border border-emerald-500/10 dark:border-emerald-500/5 flex flex-col sm:flex-row justify-between sm:items-center gap-4 text-left">
            <div className="flex gap-3 items-center">
              <span className="text-2xl animate-spin-slow">🏆</span>
              <div>
                <span className="text-sm font-bold text-gray-900 dark:text-white block">MealBridge Community Rewards System</span>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Earn digital badges by donating fresh meals, answering ecological quizzes, or volunteering!
                </p>
              </div>
            </div>

            <div className="flex gap-1.5 flex-wrap">
              {REWARD_BADGES.map((badge) => {
                const isUnlocked = unlockedBadges.includes(badge.id);
                return (
                  <div
                    key={badge.id}
                    className={`px-2 py-1 rounded-md text-[10px] font-bold flex items-center gap-1 border transition-all ${
                      isUnlocked
                        ? `${badge.colorClass} scale-100 opacity-100 border-amber-300/30`
                        : 'bg-gray-100 dark:bg-neutral-800 text-gray-400 border-transparent opacity-40 scale-95'
                    }`}
                    title={badge.title + ': ' + badge.description}
                  >
                    <Award className="w-3 h-3 text-brand-orange" />
                    <span>{badge.title.split(' ')[0]}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Dynamic Content Frame */}
        {renderContent()}
      </main>

      {/* Sticky Bottom Footer */}
      <Footer onNavigate={setActiveTab} triggerToast={triggerToast} />

      {/* Floating Scroll-to-Top Button */}
      {showScrollTop && (
        <button
          onClick={handleScrollToTop}
          className="fixed bottom-6 right-6 z-40 p-3 bg-brand-green hover:bg-brand-green-hover text-white rounded-full shadow-lg hover:scale-110 transition-all cursor-pointer"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Absolute Toast Notifications Center */}
      <div className="fixed bottom-6 left-6 z-50 space-y-3 max-w-sm w-full">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`p-4 rounded-xl shadow-xl border flex gap-3 text-left items-start animate-in slide-in-from-left-4 duration-300 ${
              toast.type === 'success'
                ? 'bg-emerald-50 dark:bg-emerald-950 border-emerald-200 dark:border-emerald-800 text-emerald-850 dark:text-emerald-200'
                : toast.type === 'warning'
                ? 'bg-amber-50 dark:bg-amber-950 border-amber-200 dark:border-amber-800 text-amber-850 dark:text-amber-200'
                : 'bg-blue-50 dark:bg-neutral-900 border-blue-200 dark:border-neutral-800 text-blue-850 dark:text-blue-200'
            }`}
          >
            <div className="text-xl">
              {toast.type === 'success' ? '🟢' : toast.type === 'warning' ? '⚠️' : '🔵'}
            </div>
            <div className="space-y-0.5">
              <span className="text-xs font-mono font-bold uppercase tracking-wider block opacity-75">
                {toast.type} notification
              </span>
              <h5 className="font-display font-extrabold text-sm text-gray-900 dark:text-white">
                {toast.title}
              </h5>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {toast.message}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
