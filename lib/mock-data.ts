import type { BuyerProfile, SellerProfile, Match, Deal } from '@/types'

export const mockBuyerProfiles: BuyerProfile[] = [
  {
    id: '1',
    userId: 'buyer-1',
    budget: { min: 1000000, max: 5000000 },
    industries: ['technology', 'healthcare'],
    location: { city: 'San Francisco', state: 'CA', country: 'US' },
    experience: 'experienced',
    timeline: 'medium',
    acquisitionType: 'strategic',
    companySize: 'medium',
    priorAcquisitions: 3,
    bio: 'Serial entrepreneur with 15+ years in tech. Successfully scaled and exited two SaaS companies. Looking for profitable tech businesses with strong recurring revenue models.',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    userId: 'buyer-2',
    budget: { min: 500000, max: 2000000 },
    industries: ['retail', 'food-beverage'],
    location: { city: 'Austin', state: 'TX', country: 'US' },
    experience: 'first-time',
    timeline: 'short',
    acquisitionType: 'financial',
    companySize: 'small',
    priorAcquisitions: 0,
    bio: 'Former McKinsey consultant with deep retail expertise. Raised $2M fund focused on acquiring and scaling traditional retail businesses through digital transformation.',
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-01-20'),
  },
  {
    id: '3',
    userId: 'buyer-3',
    budget: { min: 2000000, max: 10000000 },
    industries: ['manufacturing', 'real-estate'],
    location: { city: 'Chicago', state: 'IL', country: 'US' },
    experience: 'serial',
    timeline: 'flexible',
    acquisitionType: 'both',
    companySize: 'large',
    priorAcquisitions: 8,
    bio: 'Private equity professional with $50M AUM. Focus on manufacturing and industrial businesses with EBITDA $500K+. Hands-on operational improvement approach.',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
  },
  {
    id: '4',
    userId: 'buyer-4',
    budget: { min: 750000, max: 3000000 },
    industries: ['healthcare', 'education'],
    location: { city: 'Boston', state: 'MA', country: 'US' },
    experience: 'experienced',
    timeline: 'long',
    acquisitionType: 'strategic',
    companySize: 'medium',
    priorAcquisitions: 2,
    bio: 'Healthcare executive with 20 years at major health systems. Looking to acquire healthcare services businesses to build a regional platform.',
    createdAt: new Date('2024-01-25'),
    updatedAt: new Date('2024-01-25'),
  },
  {
    id: '5',
    userId: 'buyer-5',
    budget: { min: 300000, max: 1500000 },
    industries: ['consulting', 'technology'],
    location: { city: 'Seattle', state: 'WA', country: 'US' },
    experience: 'first-time',
    timeline: 'immediate',
    acquisitionType: 'financial',
    companySize: 'startup',
    priorAcquisitions: 0,
    bio: 'Former Amazon PM with expertise in marketplace businesses. Seeking profitable online businesses with strong customer acquisition and retention metrics.',
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-02-01'),
  }
]

export const mockSellerProfile: SellerProfile = {
  id: '1',
  userId: 'seller-1',
  businessName: 'TechFlow Solutions',
  industry: 'technology',
  location: { city: 'San Francisco', state: 'CA', country: 'US' },
  revenue: { annual: 2500000, growth: 25 },
  employees: 18,
  founded: 2019,
  askingPrice: 4000000,
  description: 'B2B SaaS platform for workflow automation with 200+ enterprise clients',
  highlights: [
    '95% customer retention rate',
    'Recurring revenue model (ARR $2.1M)',
    'Strong technical team and IP portfolio'
  ],
  financials: {
    ebitda: 650000,
    assets: 1200000,
    liabilities: 300000
  },
  reasonForSelling: 'new-opportunity',
  timeline: 'medium',
  createdAt: new Date('2024-01-01'),
  updatedAt: new Date('2024-01-01'),
}

export const mockMatches: Match[] = [
  {
    id: '1',
    buyerId: '1',
    sellerId: '1',
    status: 'accepted',
    matchScore: 92,
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-02-01'),
  },
  {
    id: '2',
    buyerId: '3',
    sellerId: '1',
    status: 'pending',
    matchScore: 87,
    createdAt: new Date('2024-02-02'),
    updatedAt: new Date('2024-02-02'),
  }
]

// Mock user data for buyer profiles
export const mockBuyerUsers = [
  {
    id: 'buyer-1',
    firstName: 'Sarah',
    lastName: 'Chen',
    title: 'Serial Entrepreneur',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face&auto=format'
  },
  {
    id: 'buyer-2',
    firstName: 'Marcus',
    lastName: 'Rodriguez',
    title: 'Investment Manager',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face&auto=format'
  },
  {
    id: 'buyer-3',
    firstName: 'Jennifer',
    lastName: 'Walsh',
    title: 'Private Equity Partner',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face&auto=format'
  },
  {
    id: 'buyer-4',
    firstName: 'David',
    lastName: 'Kim',
    title: 'Healthcare Executive',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face&auto=format'
  },
  {
    id: 'buyer-5',
    firstName: 'Emily',
    lastName: 'Johnson',
    title: 'Former Amazon PM',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=face&auto=format'
  }
]

export function getBuyerUser(userId: string) {
  return mockBuyerUsers.find(user => user.id === userId)
}

export function calculateMatchScore(buyer: BuyerProfile, seller: SellerProfile): number {
  let score = 0
  
  // Budget compatibility (30%)
  if (seller.askingPrice >= buyer.budget.min && seller.askingPrice <= buyer.budget.max) {
    score += 30
  } else if (seller.askingPrice < buyer.budget.max * 1.2) {
    score += 20
  }
  
  // Industry match (25%)
  if (buyer.industries.includes(seller.industry) || buyer.industries.includes('any')) {
    score += 25
  }
  
  // Location proximity (15%)
  if (buyer.location.state === seller.location.state) {
    score += 15
  } else if (buyer.location.country === seller.location.country) {
    score += 10
  }
  
  // Timeline compatibility (15%)
  const timelineScores: Record<string, Record<string, number>> = {
    'immediate': { 'immediate': 15, 'short': 12, 'medium': 8, 'long': 5, 'flexible': 10 },
    'short': { 'immediate': 12, 'short': 15, 'medium': 12, 'long': 8, 'flexible': 12 },
    'medium': { 'immediate': 8, 'short': 12, 'medium': 15, 'long': 12, 'flexible': 15 },
    'long': { 'immediate': 5, 'short': 8, 'medium': 12, 'long': 15, 'flexible': 15 },
    'flexible': { 'immediate': 10, 'short': 12, 'medium': 15, 'long': 15, 'flexible': 15 }
  }
  score += (timelineScores[buyer.timeline] && timelineScores[buyer.timeline][seller.timeline]) ? timelineScores[buyer.timeline][seller.timeline] : 0

  // Experience level (15%)
  if (buyer.experience === 'serial' || buyer.experience === 'experienced') {
    score += 15
  } else if (buyer.experience === 'first-time') {
    score += 10
  }
  
  return Math.min(100, Math.max(0, score))
}
