'use client'

import { motion } from "framer-motion"
import { Award, Lightbulb, Users } from "lucide-react"
import { Select } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"

interface Step3Props {
  data: any
  updateData: (data: any) => void
  errors: any
}

const experienceLevels = [
  { value: "first-time", label: "First-time Buyer" },
  { value: "experienced", label: "Experienced (1-3 acquisitions)" },
  { value: "serial", label: "Serial Acquirer (4+ acquisitions)" }
]

const motivations = [
  { value: "growth", label: "Business Growth & Expansion" },
  { value: "diversification", label: "Portfolio Diversification" },
  { value: "strategic", label: "Strategic Market Entry" },
  { value: "investment", label: "Investment Returns" },
  { value: "operational", label: "Operational Synergies" },
  { value: "other", label: "Other" }
]

export function Step3Experience({ data, updateData, errors }: Step3Props) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <div className="mx-auto w-16 h-16 bg-gradient-to-r from-warning-600 to-primary-600 rounded-full flex items-center justify-center mb-4">
          <Award className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Experience & Goals
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          Share your acquisition experience and what you hope to achieve
        </p>
      </div>

      <div className="space-y-6">
        <Select
          label="Acquisition Experience"
          options={experienceLevels}
          value={data.experience || ''}
          onChange={(e) => updateData({ experience: e.target.value })}
          error={errors.experience}
        />

        <Input
          label="Number of Prior Acquisitions"
          type="number"
          placeholder="0"
          min="0"
          value={data.priorAcquisitions || ''}
          onChange={(e) => updateData({ priorAcquisitions: e.target.value })}
          error={errors.priorAcquisitions}
          helperText="Include both successful and unsuccessful attempts"
        />

        <Select
          label="Primary Motivation"
          options={motivations}
          value={data.motivation || ''}
          onChange={(e) => updateData({ motivation: e.target.value })}
          error={errors.motivation}
          helperText="What's driving your interest in acquiring a business?"
        />

        <Textarea
          label="Investment Philosophy"
          placeholder="Describe your approach to business acquisitions, what you look for in a target company, and how you typically structure deals..."
          rows={4}
          value={data.philosophy || ''}
          onChange={(e) => updateData({ philosophy: e.target.value })}
          error={errors.philosophy}
          helperText="Help sellers understand your investment approach"
        />

        <Textarea
          label="Value Proposition"
          placeholder="What unique value do you bring to sellers? This could include industry expertise, operational experience, financial resources, network connections, etc..."
          rows={4}
          value={data.valueProposition || ''}
          onChange={(e) => updateData({ valueProposition: e.target.value })}
          error={errors.valueProposition}
          helperText="Explain why sellers should choose you over other buyers"
        />

        <Textarea
          label="Post-Acquisition Plans"
          placeholder="What are your typical plans for businesses after acquisition? Growth strategies, operational changes, management structure, etc..."
          rows={3}
          value={data.postAcquisitionPlans || ''}
          onChange={(e) => updateData({ postAcquisitionPlans: e.target.value })}
          error={errors.postAcquisitionPlans}
          helperText="Optional: Share your general approach to business integration"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-warning-50 dark:bg-warning-900/20 p-4 rounded-lg">
            <div className="flex items-start space-x-3">
              <Lightbulb className="w-5 h-5 text-warning-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-warning-900 dark:text-warning-100 mb-1">
                  First-time Buyer?
                </h4>
                <p className="text-sm text-warning-700 dark:text-warning-300">
                  Don't worry! Many successful acquisitions are made by first-time buyers. 
                  Focus on your strengths and be honest about your experience level.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-primary-50 dark:bg-primary-900/20 p-4 rounded-lg">
            <div className="flex items-start space-x-3">
              <Users className="w-5 h-5 text-primary-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-primary-900 dark:text-primary-100 mb-1">
                  Build Trust
                </h4>
                <p className="text-sm text-primary-700 dark:text-primary-300">
                  Sellers want to know their business will be in good hands. 
                  Be specific about your plans and demonstrate your commitment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
