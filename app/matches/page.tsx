'use client'

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Users, Filter, RefreshCw, Heart, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BuyerCard } from "@/components/matching/buyer-card"
import { BuyerProfileModal } from "@/components/matching/buyer-profile-modal"
import { AdvancedSearch } from "@/components/search/advanced-search"
import { mockBuyerProfiles, mockSellerProfile, calculateMatchScore } from "@/lib/mock-data"
import { useDealsStore } from "@/store/deals-store"
import { STATIC_USERS, STATIC_MATCHES } from "@/lib/static-data"
import type { BuyerProfile } from "@/types"

export default function MatchesPage() {
  const [buyers, setBuyers] = useState<BuyerProfile[]>([])
  const [filteredBuyers, setFilteredBuyers] = useState<BuyerProfile[]>([])
  const [currentBuyerIndex, setCurrentBuyerIndex] = useState(0)
  const [selectedBuyer, setSelectedBuyer] = useState<BuyerProfile | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [matchedBuyers, setMatchedBuyers] = useState<string[]>([])
  const [rejectedBuyers, setRejectedBuyers] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [searchFilters, setSearchFilters] = useState({
    query: '',
    industries: [] as string[],
    locations: [] as string[],
    budgetMin: 100000,
    budgetMax: 50000000,
    experience: [] as string[],
    timeline: [] as string[],
    acquisitionType: [] as string[],
    sortBy: 'match-score',
    sortOrder: 'desc' as 'asc' | 'desc'
  })

  useEffect(() => {
    // Simulate loading buyers
    setIsLoading(true)
    setTimeout(() => {
      setBuyers(mockBuyerProfiles)
      setFilteredBuyers(mockBuyerProfiles)
      setIsLoading(false)
    }, 1000)
  }, [])

  // Filter and sort buyers based on search criteria
  useEffect(() => {
    let filtered = [...buyers]

    // Apply filters
    if (searchFilters.query) {
      filtered = filtered.filter(buyer =>
        buyer.bio.toLowerCase().includes(searchFilters.query.toLowerCase())
      )
    }

    if (searchFilters.industries.length > 0) {
      filtered = filtered.filter(buyer =>
        buyer.industries.some(industry => searchFilters.industries.includes(industry))
      )
    }

    if (searchFilters.locations.length > 0) {
      filtered = filtered.filter(buyer =>
        searchFilters.locations.includes(`${buyer.location.country.toLowerCase()}-${buyer.location.state?.toLowerCase()}`)
      )
    }

    filtered = filtered.filter(buyer =>
      buyer.budget.min <= searchFilters.budgetMax &&
      buyer.budget.max >= searchFilters.budgetMin
    )

    if (searchFilters.experience.length > 0) {
      filtered = filtered.filter(buyer =>
        searchFilters.experience.includes(buyer.experience)
      )
    }

    if (searchFilters.timeline.length > 0) {
      filtered = filtered.filter(buyer =>
        searchFilters.timeline.includes(buyer.timeline)
      )
    }

    if (searchFilters.acquisitionType.length > 0) {
      filtered = filtered.filter(buyer =>
        searchFilters.acquisitionType.includes(buyer.acquisitionType)
      )
    }

    // Sort buyers
    filtered.sort((a, b) => {
      let aValue, bValue

      switch (searchFilters.sortBy) {
        case 'match-score':
          aValue = calculateMatchScore(a, mockSellerProfile)
          bValue = calculateMatchScore(b, mockSellerProfile)
          break
        case 'budget':
          aValue = a.budget.max
          bValue = b.budget.max
          break
        case 'experience':
          const expOrder = { 'first-time': 1, 'experienced': 2, 'serial': 3 }
          aValue = expOrder[a.experience as keyof typeof expOrder]
          bValue = expOrder[b.experience as keyof typeof expOrder]
          break
        case 'recent':
          aValue = a.createdAt.getTime()
          bValue = b.createdAt.getTime()
          break
        default:
          aValue = 0
          bValue = 0
      }

      return searchFilters.sortOrder === 'desc' ? bValue - aValue : aValue - bValue
    })

    setFilteredBuyers(filtered)
    setCurrentBuyerIndex(0)
  }, [buyers, searchFilters])

  const currentBuyer = filteredBuyers[currentBuyerIndex]
  const matchScore = currentBuyer ? calculateMatchScore(currentBuyer, mockSellerProfile) : 0

  const handleSearch = () => {
    // Search is handled by useEffect when filters change
  }

  const handleAccept = (buyerId?: string) => {
    const id = buyerId || currentBuyer?.id
    if (!id) return

    setMatchedBuyers(prev => [...prev, id])
    
    if (!buyerId) {
      // Move to next buyer if this was called from the card
      setCurrentBuyerIndex(prev => prev + 1)
    }
    
    setIsModalOpen(false)
  }

  const handleReject = (buyerId?: string) => {
    const id = buyerId || currentBuyer?.id
    if (!id) return

    setRejectedBuyers(prev => [...prev, id])
    
    if (!buyerId) {
      // Move to next buyer if this was called from the card
      setCurrentBuyerIndex(prev => prev + 1)
    }
    
    setIsModalOpen(false)
  }

  const handleViewProfile = (buyer?: BuyerProfile) => {
    setSelectedBuyer(buyer || currentBuyer)
    setIsModalOpen(true)
  }

  const handleRefresh = () => {
    setIsLoading(true)
    setCurrentBuyerIndex(0)
    setMatchedBuyers([])
    setRejectedBuyers([])
    
    setTimeout(() => {
      setBuyers([...mockBuyerProfiles].sort(() => Math.random() - 0.5))
      setIsLoading(false)
    }, 1000)
  }

  const availableBuyers = filteredBuyers.filter(buyer =>
    !matchedBuyers.includes(buyer.id) && !rejectedBuyers.includes(buyer.id)
  )

  const hasMoreBuyers = currentBuyerIndex < availableBuyers.length

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Finding Your Perfect Buyers
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            We're analyzing potential matches for your business...
          </p>
        </div>
        
        <div className="flex justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Potential Buyers
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Discover qualified buyers interested in businesses like yours
          </p>
        </div>

        <div className="flex space-x-3">
          <Button variant="outline" onClick={handleRefresh}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Advanced Search */}
      <AdvancedSearch
        filters={searchFilters}
        onFiltersChange={setSearchFilters}
        onSearch={handleSearch}
      />

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Matches</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{matchedBuyers.length}</div>
            <p className="text-xs text-muted-foreground">
              Buyers you've connected with
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Reviews</CardTitle>
            <Heart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{filteredBuyers.length}</div>
            <p className="text-xs text-muted-foreground">
              Matching buyers found
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Passed</CardTitle>
            <X className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{rejectedBuyers.length}</div>
            <p className="text-xs text-muted-foreground">
              Buyers you've passed on
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      {hasMoreBuyers && currentBuyer ? (
        <div className="max-w-2xl mx-auto">
          <AnimatePresence mode="wait">
            <BuyerCard
              key={currentBuyer.id}
              buyer={currentBuyer}
              matchScore={matchScore}
              onAccept={() => handleAccept()}
              onReject={() => handleReject()}
              onViewProfile={() => handleViewProfile()}
            />
          </AnimatePresence>
          
          {/* Quick Actions */}
          <div className="flex justify-center space-x-6 mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => handleReject()}
              className="w-16 h-16 bg-gray-100 hover:bg-red-100 dark:bg-gray-800 dark:hover:bg-red-900/20 rounded-full flex items-center justify-center transition-colors"
            >
              <X className="w-8 h-8 text-gray-600 hover:text-red-600" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => handleAccept()}
              className="w-16 h-16 bg-green-100 hover:bg-green-200 dark:bg-green-900/20 dark:hover:bg-green-900/40 rounded-full flex items-center justify-center transition-colors"
            >
              <Heart className="w-8 h-8 text-green-600" />
            </motion.button>
          </div>
        </div>
      ) : (
        <Card className="max-w-2xl mx-auto">
          <CardHeader className="text-center">
            <CardTitle>No More Buyers to Review</CardTitle>
            <CardDescription>
              You've reviewed all available buyers. Check back later for new matches or refresh to see the list again.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Button onClick={handleRefresh} size="lg">
              <RefreshCw className="w-4 h-4 mr-2" />
              Find More Buyers
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Matched Buyers Summary */}
      {matchedBuyers.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Your Matches ({matchedBuyers.length})</CardTitle>
            <CardDescription>
              Buyers you've connected with - they'll be notified of your interest
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {matchedBuyers.map(buyerId => {
                const buyer = buyers.find(b => b.id === buyerId)
                if (!buyer) return null
                
                return (
                  <div key={buyerId} className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
                       onClick={() => handleViewProfile(buyer)}>
                    <p className="font-medium">{buyer.budget.min} - {buyer.budget.max}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{buyer.experience}</p>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Profile Modal */}
      <BuyerProfileModal
        buyer={selectedBuyer}
        matchScore={selectedBuyer ? calculateMatchScore(selectedBuyer, mockSellerProfile) : 0}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAccept={() => handleAccept(selectedBuyer?.id)}
        onReject={() => handleReject(selectedBuyer?.id)}
      />
    </div>
  )
}
