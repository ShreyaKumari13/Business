'use client'

import { motion } from "framer-motion"
import { Target, Clock, Star } from "lucide-react"
import { Select } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"

interface Step3Props {
  data: any
  updateData: (data: any) => void
  errors: any
}

const sellingReasons = [
  { value: "retirement", label: "Retirement" },
  { value: "new-opportunity", label: "Pursuing New Opportunity" },
  { value: "health", label: "Health Reasons" },
  { value: "relocation", label: "Relocation" },
  { value: "partnership-issues", label: "Partnership Issues" },
  { value: "market-conditions", label: "Market Conditions" },
  { value: "financial-needs", label: "Financial Needs" },
  { value: "other", label: "Other" }
]

const timelines = [
  { value: "immediate", label: "Immediate (0-3 months)" },
  { value: "short", label: "Short-term (3-6 months)" },
  { value: "medium", label: "Medium-term (6-12 months)" },
  { value: "long", label: "Long-term (12+ months)" },
  { value: "flexible", label: "Flexible" }
]

export function Step3SellingDetails({ data, updateData, errors }: Step3Props) {
  const highlights = data.highlights || ['', '', '']
  
  const updateHighlight = (index: number, value: string) => {
    const newHighlights = [...highlights]
    newHighlights[index] = value
    updateData({ highlights: newHighlights })
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <div className="mx-auto w-16 h-16 bg-gradient-to-r from-secondary-600 to-primary-600 rounded-full flex items-center justify-center mb-4">
          <Target className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Selling Details
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          Help buyers understand your motivations and timeline
        </p>
      </div>

      <div className="space-y-6">
        <Select
          label="Primary Reason for Selling"
          options={sellingReasons}
          value={data.reasonForSelling || ''}
          onChange={(e) => updateData({ reasonForSelling: e.target.value })}
          error={errors.reasonForSelling}
        />

        <Select
          label="Preferred Timeline"
          options={timelines}
          value={data.timeline || ''}
          onChange={(e) => updateData({ timeline: e.target.value })}
          error={errors.timeline}
        />

        <div className="space-y-4">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Business Highlights
          </label>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            List your top 3 business strengths or achievements
          </p>
          
          {highlights.map((highlight: string, index: number) => (
            <div key={index} className="flex items-center space-x-3">
              <Star className="w-5 h-5 text-warning-500 flex-shrink-0" />
              <Input
                placeholder={`Highlight ${index + 1}`}
                value={highlight}
                onChange={(e) => updateHighlight(index, e.target.value)}
              />
            </div>
          ))}
        </div>

        <Textarea
          label="Additional Information"
          placeholder="Any additional details you'd like potential buyers to know about your business, the sale process, or special considerations..."
          rows={4}
          value={data.additionalInfo || ''}
          onChange={(e) => updateData({ additionalInfo: e.target.value })}
          error={errors.additionalInfo}
          helperText="Optional: Include any other relevant information"
        />

        <div className="bg-secondary-50 dark:bg-secondary-900/20 p-4 rounded-lg">
          <div className="flex items-start space-x-3">
            <Clock className="w-5 h-5 text-secondary-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-secondary-900 dark:text-secondary-100 mb-1">
                Timeline Tip
              </h4>
              <p className="text-sm text-secondary-700 dark:text-secondary-300">
                Being flexible with your timeline can attract more buyers and potentially 
                lead to better offers. Consider what factors are most important to you.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
