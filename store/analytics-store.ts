import { create } from 'zustand'

interface AnalyticsData {
  // Profile metrics
  profileViews: number
  profileViewsChange: number
  matchRate: number
  matchRateChange: number
  responseRate: number
  responseRateChange: number
  
  // Deal metrics
  totalDeals: number
  activeDeals: number
  completedDeals: number
  averageDealTime: number // in days
  dealConversionRate: number
  
  // Financial metrics
  totalValue: number
  averageDealValue: number
  projectedRevenue: number
  
  // Time series data
  profileViewsOverTime: { date: string; views: number }[]
  dealsOverTime: { date: string; deals: number; value: number }[]
  matchesOverTime: { date: string; matches: number }[]
  
  // Geographic data
  buyersByLocation: { location: string; count: number; percentage: number }[]
  
  // Industry data
  buyersByIndustry: { industry: string; count: number; percentage: number }[]
  
  // Performance benchmarks
  industryBenchmarks: {
    averageMatchRate: number
    averageResponseRate: number
    averageDealTime: number
    averageDealValue: number
  }
}

interface AnalyticsState {
  data: AnalyticsData | null
  isLoading: boolean
  dateRange: '7d' | '30d' | '90d' | '1y'
  
  // Actions
  loadAnalytics: (dateRange?: '7d' | '30d' | '90d' | '1y') => Promise<void>
  setDateRange: (range: '7d' | '30d' | '90d' | '1y') => void
}

// Mock analytics data
const mockAnalyticsData: AnalyticsData = {
  profileViews: 1247,
  profileViewsChange: 12.5,
  matchRate: 8.3,
  matchRateChange: 2.1,
  responseRate: 76.4,
  responseRateChange: -3.2,
  
  totalDeals: 15,
  activeDeals: 3,
  completedDeals: 2,
  averageDealTime: 89,
  dealConversionRate: 13.3,
  
  totalValue: 12500000,
  averageDealValue: 4166667,
  projectedRevenue: 8750000,
  
  profileViewsOverTime: [
    { date: '2024-01-01', views: 45 },
    { date: '2024-01-08', views: 52 },
    { date: '2024-01-15', views: 48 },
    { date: '2024-01-22', views: 61 },
    { date: '2024-01-29', views: 58 },
    { date: '2024-02-05', views: 73 },
    { date: '2024-02-12', views: 69 },
  ],
  
  dealsOverTime: [
    { date: '2024-01-01', deals: 1, value: 2500000 },
    { date: '2024-01-08', deals: 0, value: 0 },
    { date: '2024-01-15', deals: 2, value: 7500000 },
    { date: '2024-01-22', deals: 1, value: 1800000 },
    { date: '2024-01-29', deals: 0, value: 0 },
    { date: '2024-02-05', deals: 1, value: 700000 },
    { date: '2024-02-12', deals: 0, value: 0 },
  ],
  
  matchesOverTime: [
    { date: '2024-01-01', matches: 3 },
    { date: '2024-01-08', matches: 5 },
    { date: '2024-01-15', matches: 4 },
    { date: '2024-01-22', matches: 7 },
    { date: '2024-01-29', matches: 6 },
    { date: '2024-02-05', matches: 8 },
    { date: '2024-02-12', matches: 5 },
  ],
  
  buyersByLocation: [
    { location: 'California', count: 45, percentage: 36.3 },
    { location: 'New York', count: 28, percentage: 22.6 },
    { location: 'Texas', count: 18, percentage: 14.5 },
    { location: 'Florida', count: 12, percentage: 9.7 },
    { location: 'Illinois', count: 10, percentage: 8.1 },
    { location: 'Other', count: 11, percentage: 8.8 },
  ],
  
  buyersByIndustry: [
    { industry: 'Technology', count: 52, percentage: 41.9 },
    { industry: 'Healthcare', count: 23, percentage: 18.5 },
    { industry: 'Finance', count: 19, percentage: 15.3 },
    { industry: 'Manufacturing', count: 15, percentage: 12.1 },
    { industry: 'Real Estate', count: 8, percentage: 6.5 },
    { industry: 'Other', count: 7, percentage: 5.6 },
  ],
  
  industryBenchmarks: {
    averageMatchRate: 6.8,
    averageResponseRate: 72.1,
    averageDealTime: 95,
    averageDealValue: 3200000,
  }
}

export const useAnalyticsStore = create<AnalyticsState>((set, get) => ({
  data: null,
  isLoading: false,
  dateRange: '30d',

  loadAnalytics: async (dateRange = '30d') => {
    set({ isLoading: true, dateRange })
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // In a real app, this would filter data based on dateRange
    set({
      data: mockAnalyticsData,
      isLoading: false
    })
  },

  setDateRange: (range) => {
    set({ dateRange: range })
    get().loadAnalytics(range)
  },
}))
