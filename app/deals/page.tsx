'use client'

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Plus, Filter, Search, TrendingUp, Clock, CheckCircle, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { DealOverviewCard } from "@/components/deals/deal-overview-card"
import { useRouter } from "next/navigation"
import { useDealsStore } from "@/store/deals-store"



export default function DealsPage() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStage, setFilterStage] = useState('all')
  const { deals, isLoading, loadDeals } = useDealsStore()

  useEffect(() => {
    loadDeals()
  }, [loadDeals])

  // Map static data to component format
  const mappedDeals = deals.map(deal => ({
    ...deal,
    currentStage: deal.stage,
    buyerName: 'Potential Buyer', // Static data doesn't have buyer info yet
    buyerAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    matchScore: deal.matchScore || 85,
    // Ensure dates are proper Date objects
    createdAt: new Date(deal.createdAt),
    lastActivity: new Date(deal.lastActivity)
  }))

  const filteredDeals = mappedDeals.filter(deal => {
    const matchesSearch = deal.businessName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStage === 'all' || deal.currentStage === filterStage
    return matchesSearch && matchesFilter
  })

  const handleViewDealRoom = (dealId: string) => {
    router.push(`/deals/${dealId}`)
  }

  // Calculate stats
  const totalDeals = deals.length
  const activeDeals = deals.filter(deal => !['completed', 'cancelled'].includes(deal.stage)).length
  const completedDeals = deals.filter(deal => deal.stage === 'completed').length
  const avgProgress = deals.length > 0 ? Math.round(deals.reduce((sum, deal) => sum + deal.progress, 0) / deals.length) : 0

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Deal Management
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Track and manage your active acquisition deals
          </p>
        </div>
        
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          New Deal
        </Button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Deals</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalDeals}</div>
              <p className="text-xs text-muted-foreground">
                All time deals initiated
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Deals</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeDeals}</div>
              <p className="text-xs text-muted-foreground">
                Currently in progress
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{completedDeals}</div>
              <p className="text-xs text-muted-foreground">
                Successfully closed
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Progress</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{avgProgress}%</div>
              <p className="text-xs text-muted-foreground">
                Across all active deals
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search deals by buyer name or business..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
        
        <div className="flex space-x-2">
          <Button
            variant={filterStage === 'all' ? 'default' : 'outline'}
            onClick={() => setFilterStage('all')}
            size="sm"
          >
            All
          </Button>
          <Button
            variant={filterStage === 'nda' ? 'default' : 'outline'}
            onClick={() => setFilterStage('nda')}
            size="sm"
          >
            NDA
          </Button>
          <Button
            variant={filterStage === 'financials' ? 'default' : 'outline'}
            onClick={() => setFilterStage('financials')}
            size="sm"
          >
            Financials
          </Button>
          <Button
            variant={filterStage === 'loi' ? 'default' : 'outline'}
            onClick={() => setFilterStage('loi')}
            size="sm"
          >
            LOI
          </Button>
          <Button
            variant={filterStage === 'due-diligence' ? 'default' : 'outline'}
            onClick={() => setFilterStage('due-diligence')}
            size="sm"
          >
            Due Diligence
          </Button>
        </div>
      </div>

      {/* Deals Grid */}
      {filteredDeals.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDeals.map((deal, index) => (
            <motion.div
              key={deal.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <DealOverviewCard
                deal={deal}
                onViewDetails={() => handleViewDealRoom(deal.id)}
              />
            </motion.div>
          ))}
        </div>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>No Deals Found</CardTitle>
            <CardDescription>
              {searchTerm || filterStage !== 'all' 
                ? 'Try adjusting your search or filter criteria.'
                : 'You don\'t have any active deals yet. Start by connecting with potential buyers in the Matches section.'
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => router.push('/matches')}>
              Find Potential Buyers
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
