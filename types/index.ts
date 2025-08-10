export type UserType = 'buyer' | 'seller'

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  userType: UserType
  avatar?: string
  createdAt: Date
  updatedAt: Date
}

export interface BuyerProfile {
  id: string
  userId: string
  budget: {
    min: number
    max: number
  }
  industries: string[]
  location: {
    city: string
    state: string
    country: string
  }
  experience: 'first-time' | 'experienced' | 'serial'
  timeline: string
  acquisitionType: 'strategic' | 'financial' | 'both'
  companySize: 'startup' | 'small' | 'medium' | 'large'
  priorAcquisitions: number
  bio: string
  createdAt: Date
  updatedAt: Date
}

export interface SellerProfile {
  id: string
  userId: string
  businessName: string
  industry: string
  location: {
    city: string
    state: string
    country: string
  }
  revenue: {
    annual: number
    growth: number
  }
  employees: number
  founded: number
  askingPrice: number
  description: string
  highlights: string[]
  financials: {
    ebitda: number
    assets: number
    liabilities: number
  }
  reasonForSelling: string
  timeline: string
  createdAt: Date
  updatedAt: Date
}

export interface Match {
  id: string
  buyerId: string
  sellerId: string
  status: 'pending' | 'accepted' | 'rejected' | 'expired'
  matchScore: number
  createdAt: Date
  updatedAt: Date
}

export interface Deal {
  id: string
  matchId: string
  buyerId: string
  sellerId: string
  status: 'nda' | 'financials' | 'loi' | 'due-diligence' | 'closing' | 'completed' | 'cancelled'
  currentStage: DealStage
  stages: DealStage[]
  documents: Document[]
  messages: Message[]
  createdAt: Date
  updatedAt: Date
}

export interface DealStage {
  id: string
  name: string
  status: 'pending' | 'in-progress' | 'completed' | 'blocked'
  dueDate?: Date
  completedAt?: Date
  requirements: string[]
  order: number
}

export interface Document {
  id: string
  dealId: string
  name: string
  type: 'financial' | 'legal' | 'operational' | 'other'
  url: string
  uploadedBy: string
  uploadedAt: Date
  aiSummary?: string
  status: 'pending' | 'reviewed' | 'approved' | 'rejected'
}

export interface Message {
  id: string
  dealId: string
  senderId: string
  content: string
  type: 'text' | 'file' | 'system'
  createdAt: Date
  readAt?: Date
}

export interface Notification {
  id: string
  userId: string
  type: 'match' | 'message' | 'deal-update' | 'document' | 'system'
  title: string
  message: string
  read: boolean
  actionUrl?: string
  createdAt: Date
}

export interface DocumentAnalysis {
  summary: string
  keyFindings: string[]
  riskFactors: string[]
  recommendations: string[]
  confidence: number
}

export interface AnalyticsData {
  profileViews: number
  profileViewsChange: number
  matchRate: number
  matchRateChange: number
  responseRate: number
  responseRateChange: number
  totalDeals: number
  activeDeals: number
  completedDeals: number
  averageDealTime: number
  dealConversionRate: number
  totalValue: number
  averageDealValue: number
  projectedRevenue: number
  profileViewsOverTime: { date: string; views: number }[]
  dealsOverTime: { date: string; deals: number; value: number }[]
  matchesOverTime: { date: string; matches: number }[]
  buyersByLocation: { location: string; count: number; percentage: number }[]
  buyersByIndustry: { industry: string; count: number; percentage: number }[]
  industryBenchmarks: {
    averageMatchRate: number
    averageResponseRate: number
    averageDealTime: number
    averageDealValue: number
  }
}
