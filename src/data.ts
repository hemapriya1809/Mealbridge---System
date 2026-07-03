/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PartnerNgo, SuccessStory, QuizQuestion, RewardBadge } from './types';

export const INITIAL_NGOS: PartnerNgo[] = [
  {
    id: 'ngo-1',
    name: 'Robin Hood Army',
    city: 'Mumbai',
    contact: '+91 98765 43210',
    email: 'mumbai@robinhoodarmy.org',
    services: ['Surplus Food Distribution', 'Slum Education', 'Midnight Runs'],
    availability: '24/7 Available',
    verified: true,
    logo: '🤝'
  },
  {
    id: 'ngo-2',
    name: 'Feeding India',
    city: 'Delhi',
    contact: '+91 88822 11100',
    email: 'contact@feedingindia.org',
    services: ['Daily Hot Meals', 'School Feeding', 'Disaster Relief'],
    availability: '8 AM - 10 PM',
    verified: true,
    logo: '🍲'
  },
  {
    id: 'ngo-3',
    name: 'No Food Waste',
    city: 'Coimbatore',
    contact: '+91 90877 90877',
    email: 'info@nofoodwaste.org',
    services: ['Wedding Food Rescue', 'Community Fridges', 'Waste Audits'],
    availability: '9 AM - 11 PM',
    verified: true,
    logo: '🍎'
  },
  {
    id: 'ngo-4',
    name: 'Roti Bank Association',
    city: 'Mumbai',
    contact: '+91 86555 80001',
    email: 'rotibank@mumbairotibank.org',
    services: ['Roti Pickups', 'Mobile Food Vans', 'Slum Distribution'],
    availability: '10 AM - 9 PM',
    verified: true,
    logo: '🫓'
  },
  {
    id: 'ngo-5',
    name: 'Asha Kiran Foundation',
    city: 'Bangalore',
    contact: '+91 94480 12345',
    email: 'contact@ashakiran.org',
    services: ['Orphanage Support', 'Old-Age Home Meals', 'Rural Nutrition'],
    availability: '9 AM - 6 PM',
    verified: true,
    logo: '☀️'
  },
  {
    id: 'ngo-6',
    name: 'Care and Share Shelter',
    city: 'Chennai',
    contact: '+91 44 2433 9988',
    email: 'info@careshare.org',
    services: ['Homeless Shelter Feeding', 'Medical Aid', 'Night Patrol Rescue'],
    availability: '24/7 Available',
    verified: true,
    logo: '🏠'
  }
];

export const INITIAL_STORIES: SuccessStory[] = [
  {
    id: 'story-1',
    name: 'Anjali Sharma',
    role: 'Donor',
    quote: 'We had food remaining for 50 guests at my daughter\'s wedding. Through MealBridge, a volunteer came within 40 minutes and delivered warm, nutritious meals to a local night shelter. The satisfaction was incomparable.',
    impactText: 'Saved 60 kg of fresh food, feeding 50 children.',
    rating: 5,
    avatarUrl: '👩'
  },
  {
    id: 'story-2',
    name: 'Vikram Malhotra',
    role: 'Volunteer',
    quote: 'Being a MealBridge volunteer lets me utilize my weekend bike rides for social good. Picking up food from restaurants and delivering to families under the flyovers has changed my outlook on food waste completely.',
    impactText: 'Completed 45 food pickups, feeding 400+ individuals.',
    rating: 5,
    avatarUrl: '👨'
  },
  {
    id: 'story-3',
    name: 'Kavitha Ramachandran',
    role: 'NGO',
    quote: 'MealBridge acts as a lifeline for our shelter homes. Earlier we struggled to arrange dinner for 120 residents on low-budget days. Now, we receive fresh, untouched surplus party food regularly.',
    impactText: 'Secured meal support for 120+ shelter seniors.',
    rating: 5,
    avatarUrl: '👵'
  }
];

export const REWARD_BADGES: RewardBadge[] = [
  {
    id: 'badge-1',
    title: 'First Donation Badge',
    description: 'Granted upon completing your first food donation.',
    iconName: 'Sparkles',
    colorClass: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200'
  },
  {
    id: 'badge-2',
    title: 'Hunger Hero',
    description: 'Granted for sharing meals that feed more than 50 people.',
    iconName: 'Shield',
    colorClass: 'bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-200'
  },
  {
    id: 'badge-3',
    title: 'Community Champion',
    description: 'Granted for registering as a volunteer or helper.',
    iconName: 'Award',
    colorClass: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200'
  },
  {
    id: 'badge-4',
    title: 'Food Saver',
    description: 'Granted for successfully registering custom surplus food items.',
    iconName: 'Leaf',
    colorClass: 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-200'
  },
  {
    id: 'badge-5',
    title: 'Golden Donor',
    description: 'Granted for continuous support and active contributions.',
    iconName: 'Crown',
    colorClass: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200'
  },
  {
    id: 'badge-6',
    title: 'Volunteer Star',
    description: 'Granted for picking up and completing deliveries safely.',
    iconName: 'Star',
    colorClass: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200'
  }
];

export const AWARENESS_FACTS = {
  foodWaste: [
    { stat: '1/3', desc: 'of all food produced globally for human consumption is wasted every year.' },
    { stat: '1.3 Billion Tons', desc: 'of edible food is discarded annually while millions go to bed hungry.' },
    { stat: '40%', desc: 'of food produced in India is wasted before it reaches the consumer due to supply chain gaps.' },
    { stat: '8-10%', desc: 'of global greenhouse gas emissions are caused by food waste rotting in landfills.' }
  ],
  hungerStats: [
    { stat: '828 Million', desc: 'people globally suffer from chronic hunger or undernourishment.' },
    { stat: '189.2 Million', desc: 'people are undernourished in India, representing the largest hungry population.' },
    { stat: '1 in 3', desc: 'child malnutrition deaths are directly linked to food insecurity and starvation.' }
  ],
  storageTips: [
    { title: 'The FIFO Method', desc: 'First In, First Out. Arrange your pantry so older items are used first before they expire.' },
    { title: 'Optimal Fridge Temperatures', desc: 'Keep your refrigerator at or below 4°C (40°F) and freezer at -18°C (0°F) to slow down food spoilage.' },
    { title: 'Separate Fruit & Veggies', desc: 'Produce like bananas, apples, and tomatoes emit ethylene gas which accelerates ripening of surrounding items. Store separately.' },
    { title: 'Smart Labeling', desc: 'Always write preparation dates on leftover boxes to ensure safe, timely consumption.' }
  ],
  safeGuidelines: [
    { title: 'Temperature Control', desc: 'Keep hot food hot (above 60°C) and cold food cold (below 4°C) to prevent rapid bacterial growth.' },
    { title: 'The 2-Hour Rule', desc: 'Perishable foods should never sit at room temperature for more than two hours. Refrigerate quickly.' },
    { title: 'Clean Handling', desc: 'Always wash hands, utensils, and surfaces thoroughly with warm soapy water before packing donation meals.' },
    { title: 'Zero Contamination', desc: 'Never mix raw foods (like uncooked meats) with prepared cooked items in the same storage containers.' }
  ]
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Approximately what percentage of the world\'s food is wasted or lost every year?',
    options: ['Around 10%', 'Around 20%', 'Around 33%', 'Around 50%'],
    correctAnswerIndex: 2,
    explanation: 'About one-third (33%) of all food produced globally (1.3 billion tons) is wasted or lost each year, causing severe environmental and economic problems.'
  },
  {
    id: 2,
    question: 'Which gas is heavily emitted by decomposing food waste in landfills?',
    options: ['Carbon Monoxide', 'Methane', 'Oxygen', 'Nitrogen'],
    correctAnswerIndex: 1,
    explanation: 'Decomposing food waste in landfills generates Methane, a potent greenhouse gas that is over 25 times more effective at trapping heat than carbon dioxide.'
  },
  {
    id: 3,
    question: 'What is the maximum time cooked food should sit at room temperature before needing refrigeration?',
    options: ['2 hours', '4 hours', '6 hours', '12 hours'],
    correctAnswerIndex: 0,
    explanation: 'According to food safety guidelines, cooked perishable food should not be left at room temperature for more than 2 hours as harmful bacteria multiply rapidly.'
  },
  {
    id: 4,
    question: 'What does "FIFO" stand for in food inventory management?',
    options: ['Food In, Fresh Out', 'First In, First Out', 'Fast Integration of Food Operations', 'Find Ingredients and Feast Often'],
    correctAnswerIndex: 1,
    explanation: '"First In, First Out" (FIFO) is a smart practice where older items are stored at the front so they are consumed first before newer purchases, reducing waste.'
  },
  {
    id: 5,
    question: 'What is the most effective way to help end local hunger and food waste simultaneously?',
    options: ['Buying more groceries than needed', 'Throwing leftovers in regular dustbins', 'Connecting surplus edible food with volunteers & NGOs', 'Ignoring expiry dates entirely'],
    correctAnswerIndex: 2,
    explanation: 'By sharing untouched surplus meals with NGOs and shelters via platforms like MealBridge, we immediately fight hunger and prevent fresh food from rotting in landfills.'
  }
];

export const FAQS = [
  {
    q: 'Is the donated food safe to consume?',
    a: 'Yes, we take safety very seriously. We require all donors to confirm that the food has been stored properly, is clean, and is within safe consumption limits (ideally prepared within the last 4-6 hours). NGOs also visually inspect the food before distribution.'
  },
  {
    q: 'Who is eligible to donate food on MealBridge?',
    a: 'Anyone! Individual households with party leftovers, wedding organizers, corporate canteens, hotels, restaurants, and local bakeries are all welcome to donate fresh surplus food.'
  },
  {
    q: 'How are volunteers assigned to pickup donations?',
    a: 'When a donor submits a donation, our local dashboard alerts nearby volunteers. Any registered volunteer with a matching vehicle availability can claim the pickup and deliver it directly to the designated NGO or shelter.'
  },
  {
    q: 'Can individuals or shelters request food directly?',
    a: 'Registered NGOs, orphanages, old-age shelters, and community kitchens can submit food request forms. Individual requests can also be processed if vetted by our community volunteers.'
  },
  {
    q: 'What types of foods are NOT accepted for donation?',
    a: 'We strictly DO NOT accept raw seafood, half-eaten food plates, foods exceeding safe consumption times, or stale/foul-smelling dishes. Our focus is entirely on fresh, clean, hygienic, and untouched surplus food.'
  }
];
