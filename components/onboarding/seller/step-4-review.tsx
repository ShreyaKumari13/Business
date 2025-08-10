'use client'

import { motion } from "framer-motion"
import { CheckCircle, Building2, DollarSign, Target, Edit } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { formatCurrency } from "@/lib/utils"

interface Step4Props {
  data: any
  onEdit: (step: number) => void
}

export function Step4Review({ data, onEdit }: Step4Props) {
  const getIndustryLabel = (value: string) => {
    const industries = {
      "technology": "Technology",
      "healthcare": "Healthcare",
      "finance": "Finance",
      "retail": "Retail",
      "manufacturing": "Manufacturing",
      "real-estate": "Real Estate",
      "food-beverage": "Food & Beverage",
      "education": "Education",
      "consulting": "Consulting",
      "other": "Other"
    }
    return industries[value as keyof typeof industries] || value
  }

  const getLocationLabel = (value: string) => {
    const locations = {
      "us-ca": "California, US",
      "us-ny": "New York, US",
      "us-tx": "Texas, US",
      "us-fl": "Florida, US",
      "us-il": "Illinois, US",
      "us-other": "Other US State",
      "canada": "Canada",
      "uk": "United Kingdom",
      "other": "Other"
    }
    return locations[value as keyof typeof locations] || value
  }

  const getReasonLabel = (value: string) => {
    const reasons = {
      "retirement": "Retirement",
      "new-opportunity": "Pursuing New Opportunity",
      "health": "Health Reasons",
      "relocation": "Relocation",
      "partnership-issues": "Partnership Issues",
      "market-conditions": "Market Conditions",
      "financial-needs": "Financial Needs",
      "other": "Other"
    }
    return reasons[value as keyof typeof reasons] || value
  }

  const getTimelineLabel = (value: string) => {
    const timelines = {
      "immediate": "Immediate (0-3 months)",
      "short": "Short-term (3-6 months)",
      "medium": "Medium-term (6-12 months)",
      "long": "Long-term (12+ months)",
      "flexible": "Flexible"
    }
    return timelines[value as keyof typeof timelines] || value
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <div className="mx-auto w-16 h-16 bg-gradient-to-r from-success-600 to-primary-600 rounded-full flex items-center justify-center mb-4">
          <CheckCircle className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Review Your Profile
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          Please review your information before completing your profile
        </p>
      </div>

      <div className="space-y-6">
        {/* Business Basics */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center space-x-2">
              <Building2 className="w-5 h-5 text-primary-600" />
              <CardTitle className="text-lg">Business Information</CardTitle>
            </div>
            <Button variant="ghost" size="sm" onClick={() => onEdit(1)}>
              <Edit className="w-4 h-4 mr-1" />
              Edit
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Business Name</p>
                <p className="text-gray-900 dark:text-white">{data.businessName || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Industry</p>
                <p className="text-gray-900 dark:text-white">{getIndustryLabel(data.industry) || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Location</p>
                <p className="text-gray-900 dark:text-white">{getLocationLabel(data.location) || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Founded</p>
                <p className="text-gray-900 dark:text-white">{data.founded || 'Not provided'}</p>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Description</p>
              <p className="text-gray-900 dark:text-white">{data.description || 'Not provided'}</p>
            </div>
          </CardContent>
        </Card>

        {/* Financials */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center space-x-2">
              <DollarSign className="w-5 h-5 text-success-600" />
              <CardTitle className="text-lg">Financial Information</CardTitle>
            </div>
            <Button variant="ghost" size="sm" onClick={() => onEdit(2)}>
              <Edit className="w-4 h-4 mr-1" />
              Edit
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Annual Revenue</p>
                <p className="text-gray-900 dark:text-white">
                  {data.annualRevenue ? formatCurrency(Number(data.annualRevenue)) : 'Not provided'}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Revenue Growth</p>
                <p className="text-gray-900 dark:text-white">{data.revenueGrowth || 0}%</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">EBITDA</p>
                <p className="text-gray-900 dark:text-white">
                  {data.ebitda ? formatCurrency(Number(data.ebitda)) : 'Not provided'}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Asking Price</p>
                <p className="text-gray-900 dark:text-white font-semibold text-lg">
                  {formatCurrency(data.askingPrice || 0)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Selling Details */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center space-x-2">
              <Target className="w-5 h-5 text-secondary-600" />
              <CardTitle className="text-lg">Selling Details</CardTitle>
            </div>
            <Button variant="ghost" size="sm" onClick={() => onEdit(3)}>
              <Edit className="w-4 h-4 mr-1" />
              Edit
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Reason for Selling</p>
                <p className="text-gray-900 dark:text-white">{getReasonLabel(data.reasonForSelling) || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Timeline</p>
                <p className="text-gray-900 dark:text-white">{getTimelineLabel(data.timeline) || 'Not provided'}</p>
              </div>
            </div>
            {data.highlights && data.highlights.some((h: string) => h.trim()) && (
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Business Highlights</p>
                <ul className="space-y-1">
                  {data.highlights.filter((h: string) => h.trim()).map((highlight: string, index: number) => (
                    <li key={index} className="text-gray-900 dark:text-white flex items-center">
                      <span className="w-2 h-2 bg-warning-500 rounded-full mr-2"></span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </motion.div>
  )
}
