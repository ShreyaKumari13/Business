'use client'

import { motion } from "framer-motion"
import { MapPin, DollarSign, TrendingUp, Clock, Award, Building2, Eye } from "lucide-react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar } from "@/components/ui/avatar"
import { formatCurrency } from "@/lib/utils"
import type { BuyerProfile } from "@/types"
import { getBuyerUser } from "@/lib/mock-data"

interface BuyerCardProps {
  buyer: BuyerProfile
  matchScore: number
  onAccept: () => void
  onReject: () => void
  onViewProfile: () => void
  className?: string
}

export function BuyerCard({ 
  buyer, 
  matchScore, 
  onAccept, 
  onReject, 
  onViewProfile,
  className 
}: BuyerCardProps) {
  const user = getBuyerUser(buyer.userId)
  
  const getExperienceLabel = (experience: string) => {
    const labels = {
      'first-time': 'First-time Buyer',
      'experienced': 'Experienced',
      'serial': 'Serial Acquirer'
    }
    return labels[experience as keyof typeof labels] || experience
  }

  const getExperienceColor = (experience: string) => {
    const colors = {
      'first-time': 'text-blue-600 bg-blue-100 dark:text-blue-400 dark:bg-blue-900/30',
      'experienced': 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/30',
      'serial': 'text-purple-600 bg-purple-100 dark:text-purple-400 dark:bg-purple-900/30'
    }
    return colors[experience as keyof typeof colors] || 'text-gray-600 bg-gray-100'
  }

  const getMatchScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/30'
    if (score >= 75) return 'text-blue-600 bg-blue-100 dark:text-blue-400 dark:bg-blue-900/30'
    if (score >= 60) return 'text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900/30'
    return 'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/30'
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -4 }}
      className={className}
    >
      <Card className="h-full overflow-hidden hover:shadow-xl transition-all duration-300 border-2 hover:border-primary-200 dark:hover:border-primary-800">
        <CardContent className="p-0">
          {/* Header with Avatar and Match Score */}
          <div className="relative p-6 bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900/20">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Avatar
                    src={user?.avatar}
                    alt={`${user?.firstName} ${user?.lastName}`}
                    size={60}
                    className="border-3 border-white shadow-lg"
                  />
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white"></div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {user?.firstName} {user?.lastName}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{user?.title}</p>
                  <div className="flex items-center mt-1 text-sm text-gray-500 dark:text-gray-400">
                    <MapPin className="w-4 h-4 mr-1" />
                    {buyer.location.city}, {buyer.location.state}
                  </div>
                </div>
              </div>
              
              <div className={`px-3 py-1 rounded-full text-sm font-medium ${getMatchScoreColor(matchScore)}`}>
                {matchScore}% Match
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 space-y-4">
            {/* Budget */}
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="flex items-center space-x-2">
                <DollarSign className="w-5 h-5 text-green-600" />
                <span className="font-medium text-gray-900 dark:text-white">Budget</span>
              </div>
              <span className="font-bold text-green-600">
                {formatCurrency(buyer.budget.min)} - {formatCurrency(buyer.budget.max)}
              </span>
            </div>

            {/* Experience & Industries */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <Award className="w-4 h-4 text-gray-500" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Experience</span>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getExperienceColor(buyer.experience)}`}>
                  {getExperienceLabel(buyer.experience)}
                </span>
              </div>
              
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <Building2 className="w-4 h-4 text-gray-500" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Industries</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {buyer.industries.slice(0, 2).map((industry, index) => (
                    <span key={index} className="px-2 py-1 bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300 rounded text-xs">
                      {industry}
                    </span>
                  ))}
                  {buyer.industries.length > 2 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400 rounded text-xs">
                      +{buyer.industries.length - 2}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Timeline & Prior Acquisitions */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-blue-600" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Timeline</p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white capitalize">{buyer.timeline}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-4 h-4 text-purple-600" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Prior Deals</p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{buyer.priorAcquisitions}</p>
                </div>
              </div>
            </div>

            {/* Bio Preview */}
            <div className="pt-2">
              <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3">
                {buyer.bio}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="p-6 pt-0 space-y-3">
            <Button 
              onClick={onViewProfile}
              variant="outline" 
              className="w-full"
            >
              <Eye className="w-4 h-4 mr-2" />
              View Full Profile
            </Button>
            
            <div className="grid grid-cols-2 gap-3">
              <Button 
                onClick={onReject}
                variant="outline"
                className="text-gray-600 hover:text-red-600 hover:border-red-300"
              >
                Pass
              </Button>
              <Button 
                onClick={onAccept}
                className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
              >
                Connect
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
