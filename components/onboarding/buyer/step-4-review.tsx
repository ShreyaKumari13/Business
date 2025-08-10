'use client'

import { motion } from "framer-motion"
import { CheckCircle, User, Target, Award, Edit } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { formatCurrency } from "@/lib/utils"

interface Step4Props {
  data: any
  onEdit: (step: number) => void
}

export function Step4Review({ data, onEdit }: Step4Props) {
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
      "any": "Open to Any Industry"
    }
    return industries[value as keyof typeof industries] || value
  }

  const getExperienceLabel = (value: string) => {
    const levels = {
      "first-time": "First-time Buyer",
      "experienced": "Experienced (1-3 acquisitions)",
      "serial": "Serial Acquirer (4+ acquisitions)"
    }
    return levels[value as keyof typeof levels] || value
  }

  const getMotivationLabel = (value: string) => {
    const motivations = {
      "growth": "Business Growth & Expansion",
      "diversification": "Portfolio Diversification",
      "strategic": "Strategic Market Entry",
      "investment": "Investment Returns",
      "operational": "Operational Synergies",
      "other": "Other"
    }
    return motivations[value as keyof typeof motivations] || value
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
        {/* Personal Information */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center space-x-2">
              <User className="w-5 h-5 text-primary-600" />
              <CardTitle className="text-lg">Personal Information</CardTitle>
            </div>
            <Button variant="ghost" size="sm" onClick={() => onEdit(1)}>
              <Edit className="w-4 h-4 mr-1" />
              Edit
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Name</p>
                <p className="text-gray-900 dark:text-white">
                  {data.firstName && data.lastName ? `${data.firstName} ${data.lastName}` : 'Not provided'}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Title</p>
                <p className="text-gray-900 dark:text-white">{data.title || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Location</p>
                <p className="text-gray-900 dark:text-white">{getLocationLabel(data.location) || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Company Size</p>
                <p className="text-gray-900 dark:text-white">{data.companySize || 'Not provided'}</p>
              </div>
            </div>
            {data.background && (
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Background</p>
                <p className="text-gray-900 dark:text-white">{data.background}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Investment Criteria */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center space-x-2">
              <Target className="w-5 h-5 text-success-600" />
              <CardTitle className="text-lg">Investment Criteria</CardTitle>
            </div>
            <Button variant="ghost" size="sm" onClick={() => onEdit(2)}>
              <Edit className="w-4 h-4 mr-1" />
              Edit
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Budget Range</p>
                <p className="text-gray-900 dark:text-white font-semibold">
                  {formatCurrency(data.budgetMin || 0)} - {formatCurrency(data.budgetMax || 0)}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Preferred Industry</p>
                <p className="text-gray-900 dark:text-white">{getIndustryLabel(data.industry) || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Acquisition Type</p>
                <p className="text-gray-900 dark:text-white">{data.acquisitionType || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Timeline</p>
                <p className="text-gray-900 dark:text-white">{data.timeline || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Min Revenue</p>
                <p className="text-gray-900 dark:text-white">{formatCurrency(data.minRevenue || 0)}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Max Employees</p>
                <p className="text-gray-900 dark:text-white">{data.maxEmployees || 0} employees</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Experience & Goals */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center space-x-2">
              <Award className="w-5 h-5 text-warning-600" />
              <CardTitle className="text-lg">Experience & Goals</CardTitle>
            </div>
            <Button variant="ghost" size="sm" onClick={() => onEdit(3)}>
              <Edit className="w-4 h-4 mr-1" />
              Edit
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Experience Level</p>
                <p className="text-gray-900 dark:text-white">{getExperienceLabel(data.experience) || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Prior Acquisitions</p>
                <p className="text-gray-900 dark:text-white">{data.priorAcquisitions || 0}</p>
              </div>
              <div className="col-span-2">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Primary Motivation</p>
                <p className="text-gray-900 dark:text-white">{getMotivationLabel(data.motivation) || 'Not provided'}</p>
              </div>
            </div>
            {data.philosophy && (
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Investment Philosophy</p>
                <p className="text-gray-900 dark:text-white">{data.philosophy}</p>
              </div>
            )}
            {data.valueProposition && (
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Value Proposition</p>
                <p className="text-gray-900 dark:text-white">{data.valueProposition}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </motion.div>
  )
}
