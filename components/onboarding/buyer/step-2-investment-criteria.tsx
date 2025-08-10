'use client'

import { motion } from "framer-motion"
import { Target, TrendingUp, DollarSign } from "lucide-react"
import { Select } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { formatCurrency } from "@/lib/utils"

interface Step2Props {
  data: any
  updateData: (data: any) => void
  errors: any
}

const industries = [
  { value: "technology", label: "Technology" },
  { value: "healthcare", label: "Healthcare" },
  { value: "finance", label: "Finance" },
  { value: "retail", label: "Retail" },
  { value: "manufacturing", label: "Manufacturing" },
  { value: "real-estate", label: "Real Estate" },
  { value: "food-beverage", label: "Food & Beverage" },
  { value: "education", label: "Education" },
  { value: "consulting", label: "Consulting" },
  { value: "any", label: "Open to Any Industry" }
]

const acquisitionTypes = [
  { value: "strategic", label: "Strategic Acquisition" },
  { value: "financial", label: "Financial Investment" },
  { value: "both", label: "Both Strategic & Financial" }
]

const timelines = [
  { value: "immediate", label: "Immediate (0-3 months)" },
  { value: "short", label: "Short-term (3-6 months)" },
  { value: "medium", label: "Medium-term (6-12 months)" },
  { value: "long", label: "Long-term (12+ months)" },
  { value: "flexible", label: "Flexible Timeline" }
]

export function Step2InvestmentCriteria({ data, updateData, errors }: Step2Props) {
  const budgetMin = data.budgetMin || 100000
  const budgetMax = data.budgetMax || 5000000

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <div className="mx-auto w-16 h-16 bg-gradient-to-r from-success-600 to-primary-600 rounded-full flex items-center justify-center mb-4">
          <Target className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Investment Criteria
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          Define what you're looking for in your next acquisition
        </p>
      </div>

      <div className="space-y-6">
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">Budget Range</h3>
          
          <Slider
            label="Minimum Budget"
            value={budgetMin}
            onChange={(value) => updateData({ budgetMin: value })}
            min={50000}
            max={10000000}
            step={50000}
            formatValue={(value) => formatCurrency(value)}
            helperText="The minimum amount you're willing to invest"
          />

          <Slider
            label="Maximum Budget"
            value={budgetMax}
            onChange={(value) => updateData({ budgetMax: value })}
            min={budgetMin}
            max={50000000}
            step={100000}
            formatValue={(value) => formatCurrency(value)}
            helperText="The maximum amount you're willing to invest"
          />

          <div className="bg-success-50 dark:bg-success-900/20 p-3 rounded-lg">
            <p className="text-sm text-success-700 dark:text-success-300">
              <strong>Budget Range:</strong> {formatCurrency(budgetMin)} - {formatCurrency(budgetMax)}
            </p>
          </div>
        </div>

        <Select
          label="Preferred Industry"
          options={industries}
          value={data.industry || ''}
          onChange={(e) => updateData({ industry: e.target.value })}
          error={errors.industry}
          helperText="Select your preferred industry or 'Open to Any' for flexibility"
        />

        <Select
          label="Acquisition Type"
          options={acquisitionTypes}
          value={data.acquisitionType || ''}
          onChange={(e) => updateData({ acquisitionType: e.target.value })}
          error={errors.acquisitionType}
        />

        <Select
          label="Preferred Timeline"
          options={timelines}
          value={data.timeline || ''}
          onChange={(e) => updateData({ timeline: e.target.value })}
          error={errors.timeline}
        />

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
              Minimum Annual Revenue
            </label>
            <Slider
              value={data.minRevenue || 500000}
              onChange={(value) => updateData({ minRevenue: value })}
              min={100000}
              max={10000000}
              step={100000}
              formatValue={(value) => formatCurrency(value)}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
              Maximum Employees
            </label>
            <Slider
              value={data.maxEmployees || 100}
              onChange={(value) => updateData({ maxEmployees: value })}
              min={1}
              max={500}
              step={5}
              formatValue={(value) => `${value} employees`}
            />
          </div>
        </div>

        <div className="bg-secondary-50 dark:bg-secondary-900/20 p-4 rounded-lg">
          <div className="flex items-start space-x-3">
            <TrendingUp className="w-5 h-5 text-secondary-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-secondary-900 dark:text-secondary-100 mb-1">
                Investment Strategy Tip
              </h4>
              <p className="text-sm text-secondary-700 dark:text-secondary-300">
                Being specific about your criteria helps sellers understand if their business 
                is a good fit, leading to more qualified matches and better conversations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
