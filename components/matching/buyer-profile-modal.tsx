'use client'

import { motion } from "framer-motion"
import { 
  MapPin, 
  DollarSign, 
  TrendingUp, 
  Clock, 
  Award, 
  Building2, 
  Target,
  User,
  Briefcase,
  Star
} from "lucide-react"
import Image from "next/image"
import { Modal } from "@/components/ui/modal"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar } from "@/components/ui/avatar"
import { formatCurrency } from "@/lib/utils"
import type { BuyerProfile } from "@/types"
import { getBuyerUser } from "@/lib/mock-data"

interface BuyerProfileModalProps {
  buyer: BuyerProfile | null
  matchScore: number
  isOpen: boolean
  onClose: () => void
  onAccept: () => void
  onReject: () => void
}

export function BuyerProfileModal({ 
  buyer, 
  matchScore, 
  isOpen, 
  onClose, 
  onAccept, 
  onReject 
}: BuyerProfileModalProps) {
  if (!buyer) return null

  const user = getBuyerUser(buyer.userId)
  
  const getExperienceLabel = (experience: string) => {
    const labels = {
      'first-time': 'First-time Buyer',
      'experienced': 'Experienced Buyer',
      'serial': 'Serial Acquirer'
    }
    return labels[experience as keyof typeof labels] || experience
  }

  const getAcquisitionTypeLabel = (type: string) => {
    const labels = {
      'strategic': 'Strategic Acquisition',
      'financial': 'Financial Investment',
      'both': 'Strategic & Financial'
    }
    return labels[type as keyof typeof labels] || type
  }

  const getTimelineLabel = (timeline: string) => {
    const labels = {
      'immediate': 'Immediate (0-3 months)',
      'short': 'Short-term (3-6 months)',
      'medium': 'Medium-term (6-12 months)',
      'long': 'Long-term (12+ months)',
      'flexible': 'Flexible Timeline'
    }
    return labels[timeline as keyof typeof labels] || timeline
  }

  const getMatchScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/30'
    if (score >= 75) return 'text-blue-600 bg-blue-100 dark:text-blue-400 dark:bg-blue-900/30'
    if (score >= 60) return 'text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900/30'
    return 'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/30'
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="xl"
      className="max-h-[90vh] overflow-y-auto"
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="relative p-6 bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900/20 rounded-lg">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-6">
              <div className="relative">
                <Avatar
                  src={user?.avatar}
                  alt={`${user?.firstName} ${user?.lastName}`}
                  size={80}
                  className="border-4 border-white shadow-lg"
                />
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-3 border-white flex items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {user?.firstName} {user?.lastName}
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-2">{user?.title}</p>
                <div className="flex items-center text-gray-500 dark:text-gray-400">
                  <MapPin className="w-4 h-4 mr-1" />
                  {buyer.location.city}, {buyer.location.state}, {buyer.location.country}
                </div>
              </div>
            </div>
            
            <div className={`px-4 py-2 rounded-full text-lg font-bold ${getMatchScoreColor(matchScore)}`}>
              {matchScore}% Match
            </div>
          </div>
        </div>

        {/* Investment Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <DollarSign className="w-5 h-5 text-green-600" />
              <span>Investment Overview</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Budget Range</p>
                  <p className="text-xl font-bold text-green-600">
                    {formatCurrency(buyer.budget.min)} - {formatCurrency(buyer.budget.max)}
                  </p>
                </div>
                
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Acquisition Type</p>
                  <p className="text-lg font-medium text-gray-900 dark:text-white">
                    {getAcquisitionTypeLabel(buyer.acquisitionType)}
                  </p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Timeline</p>
                  <p className="text-lg font-medium text-gray-900 dark:text-white">
                    {getTimelineLabel(buyer.timeline)}
                  </p>
                </div>
                
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Company Size</p>
                  <p className="text-lg font-medium text-gray-900 dark:text-white capitalize">
                    {buyer.companySize.replace('-', ' ')}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Experience & Background */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Award className="w-5 h-5 text-purple-600" />
              <span>Experience & Background</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Experience Level</p>
                <p className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                  {getExperienceLabel(buyer.experience)}
                </p>
                
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Prior Acquisitions</p>
                <p className="text-lg font-medium text-gray-900 dark:text-white">
                  {buyer.priorAcquisitions} {buyer.priorAcquisitions === 1 ? 'deal' : 'deals'}
                </p>
              </div>
              
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Preferred Industries</p>
                <div className="flex flex-wrap gap-2">
                  {buyer.industries.map((industry, index) => (
                    <span 
                      key={index} 
                      className="px-3 py-1 bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300 rounded-full text-sm font-medium"
                    >
                      {industry.charAt(0).toUpperCase() + industry.slice(1).replace('-', ' ')}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Professional Background */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5 text-blue-600" />
              <span>Professional Background</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              {buyer.bio}
            </p>
          </CardContent>
        </Card>

        {/* Why This Match */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Star className="w-5 h-5 text-yellow-600" />
              <span>Why This is a Great Match</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {matchScore >= 90 && (
                <div className="flex items-start space-x-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <p className="text-sm text-green-700 dark:text-green-300">
                    Excellent budget alignment with your asking price
                  </p>
                </div>
              )}
              
              {buyer.industries.includes('technology') && (
                <div className="flex items-start space-x-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <p className="text-sm text-blue-700 dark:text-blue-300">
                    Strong industry expertise in your sector
                  </p>
                </div>
              )}
              
              {buyer.experience === 'experienced' || buyer.experience === 'serial' ? (
                <div className="flex items-start space-x-3 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                  <p className="text-sm text-purple-700 dark:text-purple-300">
                    Proven track record with {buyer.priorAcquisitions} successful acquisitions
                  </p>
                </div>
              ) : (
                <div className="flex items-start space-x-3 p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                  <p className="text-sm text-orange-700 dark:text-orange-300">
                    First-time buyer with strong professional background and clear vision
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex space-x-4 pt-4">
          <Button 
            onClick={onReject}
            variant="outline"
            size="lg"
            className="flex-1 text-gray-600 hover:text-red-600 hover:border-red-300"
          >
            Pass on This Buyer
          </Button>
          <Button 
            onClick={onAccept}
            size="lg"
            className="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
          >
            Connect with {user?.firstName}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
