import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { STATIC_DEALS, STATIC_MATCHES, getAllDeals, getDealById, getMatchesForDeal, getUserById } from '@/lib/static-data'
import type { Deal, Match } from '@/lib/static-data'

interface DealsState {
  deals: Deal[]
  matches: Match[]
  isLoading: boolean
  selectedDeal: Deal | null
  
  // Actions
  loadDeals: () => Promise<void>
  loadDeal: (dealId: string) => Promise<void>
  loadMatches: (dealId?: string) => Promise<void>
  createDeal: (dealData: Partial<Deal>) => Promise<void>
  updateDeal: (dealId: string, updates: Partial<Deal>) => Promise<void>
  deleteDeal: (dealId: string) => Promise<void>
  acceptMatch: (matchId: string) => Promise<void>
  rejectMatch: (matchId: string) => Promise<void>
}

export const useDealsStore = create<DealsState>()(
  persist(
    (set, get) => ({
      deals: [],
      matches: [],
      isLoading: false,
      selectedDeal: null,

      loadDeals: async () => {
        set({ isLoading: true })

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500))

        // Ensure dates are properly converted
        const deals = getAllDeals().map(deal => ({
          ...deal,
          createdAt: new Date(deal.createdAt),
          lastActivity: new Date(deal.lastActivity)
        }))

        set({
          deals,
          isLoading: false
        })
      },

      loadDeal: async (dealId) => {
        set({ isLoading: true })

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 300))

        const deal = getDealById(dealId)

        set({
          selectedDeal: deal ? {
            ...deal,
            createdAt: new Date(deal.createdAt),
            lastActivity: new Date(deal.lastActivity)
          } : null,
          isLoading: false
        })
      },

      loadMatches: async (dealId) => {
        set({ isLoading: true })
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 400))
        
        const matches = dealId ? getMatchesForDeal(dealId) : STATIC_MATCHES
        
        set({
          matches,
          isLoading: false
        })
      },

      createDeal: async (dealData) => {
        set({ isLoading: true })
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        const newDeal: Deal = {
          id: `deal-${Date.now()}`,
          sellerId: 'user-3', // Current user
          businessName: dealData.businessName || 'New Business',
          industry: dealData.industry || 'Technology',
          location: dealData.location || 'Unknown',
          askingPrice: dealData.askingPrice || 0,
          revenue: dealData.revenue || 0,
          employees: dealData.employees || 0,
          description: dealData.description || '',
          stage: 'initial',
          progress: 0,
          createdAt: new Date(),
          lastActivity: new Date(),
          highlights: dealData.highlights || []
        }
        
        set(state => ({
          deals: [...state.deals, newDeal],
          isLoading: false
        }))
      },

      updateDeal: async (dealId, updates) => {
        set({ isLoading: true })
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500))
        
        set(state => ({
          deals: state.deals.map(deal =>
            deal.id === dealId 
              ? { ...deal, ...updates, lastActivity: new Date() }
              : deal
          ),
          selectedDeal: state.selectedDeal?.id === dealId 
            ? { ...state.selectedDeal, ...updates, lastActivity: new Date() }
            : state.selectedDeal,
          isLoading: false
        }))
      },

      deleteDeal: async (dealId) => {
        set({ isLoading: true })
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500))
        
        set(state => ({
          deals: state.deals.filter(deal => deal.id !== dealId),
          selectedDeal: state.selectedDeal?.id === dealId ? null : state.selectedDeal,
          isLoading: false
        }))
      },

      acceptMatch: async (matchId) => {
        set({ isLoading: true })
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500))
        
        set(state => ({
          matches: state.matches.map(match =>
            match.id === matchId 
              ? { ...match, status: 'accepted' as const }
              : match
          ),
          isLoading: false
        }))
      },

      rejectMatch: async (matchId) => {
        set({ isLoading: true })
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500))
        
        set(state => ({
          matches: state.matches.map(match =>
            match.id === matchId 
              ? { ...match, status: 'rejected' as const }
              : match
          ),
          isLoading: false
        }))
      },
    }),
    {
      name: 'caprae-deals',
      partialize: (state) => ({ 
        deals: state.deals,
        matches: state.matches
      }),
    }
  )
)
