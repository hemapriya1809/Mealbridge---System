/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Donation {
  id: string;
  donorName: string;
  mobile: string;
  email: string;
  foodType: string;
  isVegetarian: boolean;
  quantity: string;
  mealsCount: number;
  preparationTime: string;
  expiryTime: string;
  pickupAddress: string;
  city: string;
  imageUrl: string;
  instructions?: string;
  status: 'Pending' | 'Accepted' | 'Collected' | 'Delivered';
  createdAt: string;
}

export interface FoodRequest {
  id: string;
  orgName: string;
  contactPerson: string;
  peopleCount: number;
  foodRequired: string;
  address: string;
  city: string;
  urgency: 'Low' | 'Medium' | 'High' | 'Critical';
  contactNumber: string;
  status: 'Open' | 'Fulfilled' | 'In Progress';
  createdAt: string;
}

export interface Volunteer {
  id: string;
  name: string;
  age: number;
  mobile: string;
  email: string;
  city: string;
  hasVehicle: boolean;
  vehicleType: string;
  availableTime: string;
  experience: string;
  badgeEarned: string;
  joinedAt: string;
}

export interface PartnerNgo {
  id: string;
  name: string;
  city: string;
  contact: string;
  email: string;
  services: string[];
  availability: string;
  verified: boolean;
  logo: string;
}

export interface SuccessStory {
  id: string;
  name: string;
  role: 'Donor' | 'Volunteer' | 'Beneficiary' | 'NGO';
  quote: string;
  impactText: string;
  rating: number;
  avatarUrl: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface RewardBadge {
  id: string;
  title: string;
  description: string;
  iconName: string;
  colorClass: string;
  unlockedAt?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  type: 'General' | 'Feedback' | 'Partnership';
  createdAt: string;
}
