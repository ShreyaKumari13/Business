'use client'

import { motion } from "framer-motion"
import { 
  Building2, 
  DollarSign, 
  Calendar, 
  TrendingUp, 
  Users, 
  MapPin,
  ArrowRight,
  Clock
} from "lucide-react"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar } from "@/components/ui/avatar"
import { formatCurrency } from "@/lib/utils"

interface DealOverviewCardProps {
  deal: {
    id: string
    businessName: string
    buyerName: string
    buyerAvatar?: string
    askingPrice: number
    currentStage: string
    progress: number
    location: string
    industry: string
    employees: number
    revenue: number
    matchScore: number
    createdAt: Date
    lastActivity: Date
  }
  onViewDetails: () => void
  className?: string
}

export function DealOverviewCard({ deal, onViewDetails, className }: DealOverviewCardProps) {
  const getStageLabel = (stage: string) => {
    const labels = {
      'nda': 'NDA Signing',
      'financials': 'Financial Review',
      'loi': 'Letter of Intent',
      'due-diligence': 'Due Diligence',
      'closing': 'Closing',
      'completed': 'Completed'
    }
    return labels[stage as keyof typeof labels] || stage
  }

  const getStageColor = (stage: string) => {
    const colors = {
      'nda': 'text-blue-600 bg-blue-100 dark:text-blue-400 dark:bg-blue-900/30',
      'financials': 'text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900/30',
      'loi': 'text-purple-600 bg-purple-100 dark:text-purple-400 dark:bg-purple-900/30',
      'due-diligence': 'text-orange-600 bg-orange-100 dark:text-orange-400 dark:bg-orange-900/30',
      'closing': 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/30',
      'completed': 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/30'
    }
    return colors[stage as keyof typeof colors] || 'text-gray-600 bg-gray-100'
  }

  const daysSinceActivity = Math.floor(
    (new Date().getTime() - new Date(deal.lastActivity).getTime()) / (1000 * 60 * 60 * 24)
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      className={className}
    >
      <Card className="h-full hover:shadow-lg transition-all duration-300 border hover:border-primary-200 dark:hover:border-primary-800">
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                {deal.businessName}
              </CardTitle>
              <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300">
                <Building2 className="w-4 h-4" />
                <span>{deal.industry}</span>
                <span>•</span>
                <MapPin className="w-4 h-4" />
                <span>{deal.location}</span>
              </div>
            </div>
            
            <div className={`px-3 py-1 rounded-full text-xs font-medium ${getStageColor(deal.currentStage)}`}>
              {getStageLabel(deal.currentStage)}
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Buyer Info */}
          <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <Avatar
              src={deal.buyerAvatar}
              alt={deal.buyerName}
              size={40}
            />
            <div className="flex-1">
              <p className="font-medium text-gray-900 dark:text-white">{deal.buyerName}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Potential Buyer</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-green-600">{deal.matchScore}% Match</p>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <div className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400">
                <DollarSign className="w-3 h-3" />
                <span>Asking Price</span>
              </div>
              <p className="font-bold text-lg text-gray-900 dark:text-white">
                {formatCurrency(deal.askingPrice)}
              </p>
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400">
                <TrendingUp className="w-3 h-3" />
                <span>Annual Revenue</span>
              </div>
              <p className="font-bold text-lg text-gray-900 dark:text-white">
                {formatCurrency(deal.revenue)}
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Deal Progress</span>
              <span className="font-medium text-gray-900 dark:text-white">{deal.progress}%</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <motion.div
                className="bg-gradient-to-r from-primary-600 to-secondary-600 h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${deal.progress}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </div>
          </div>

          {/* Activity Info */}
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-1 text-gray-500 dark:text-gray-400">
              <Clock className="w-4 h-4" />
              <span>
                {daysSinceActivity === 0 
                  ? 'Active today' 
                  : `${daysSinceActivity} day${daysSinceActivity > 1 ? 's' : ''} ago`
                }
              </span>
            </div>
            
            <div className="flex items-center space-x-1 text-gray-500 dark:text-gray-400">
              <Users className="w-4 h-4" />
              <span>{deal.employees} employees</span>
            </div>
          </div>

          {/* Action Button */}
          <Button 
            onClick={onViewDetails}
            className="w-full mt-4"
            variant="outline"
          >
            View Deal Room
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  )
}
