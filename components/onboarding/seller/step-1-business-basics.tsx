'use client'

import { motion } from "framer-motion"
import { Building2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Select } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

interface Step1Props {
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
  { value: "other", label: "Other" }
]

const locations = [
  { value: "us-ca", label: "California, US" },
  { value: "us-ny", label: "New York, US" },
  { value: "us-tx", label: "Texas, US" },
  { value: "us-fl", label: "Florida, US" },
  { value: "us-il", label: "Illinois, US" },
  { value: "us-other", label: "Other US State" },
  { value: "canada", label: "Canada" },
  { value: "uk", label: "United Kingdom" },
  { value: "other", label: "Other" }
]

export function Step1BusinessBasics({ data, updateData, errors }: Step1Props) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <div className="mx-auto w-16 h-16 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-full flex items-center justify-center mb-4">
          <Building2 className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Tell us about your business
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          Let's start with the basics to help potential buyers understand your company
        </p>
      </div>

      <div className="space-y-6">
        <Input
          label="Business Name"
          placeholder="Enter your business name"
          value={data.businessName || ''}
          onChange={(e) => updateData({ businessName: e.target.value })}
          error={errors.businessName}
        />

        <Select
          label="Industry"
          options={industries}
          value={data.industry || ''}
          onChange={(e) => updateData({ industry: e.target.value })}
          error={errors.industry}
        />

        <Select
          label="Location"
          options={locations}
          value={data.location || ''}
          onChange={(e) => updateData({ location: e.target.value })}
          error={errors.location}
        />

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Founded Year"
            type="number"
            placeholder="2020"
            min="1900"
            max={new Date().getFullYear()}
            value={data.founded || ''}
            onChange={(e) => updateData({ founded: e.target.value })}
            error={errors.founded}
          />

          <Input
            label="Number of Employees"
            type="number"
            placeholder="25"
            min="1"
            value={data.employees || ''}
            onChange={(e) => updateData({ employees: e.target.value })}
            error={errors.employees}
          />
        </div>

        <Textarea
          label="Business Description"
          placeholder="Provide a brief description of your business, what you do, and what makes you unique..."
          rows={4}
          value={data.description || ''}
          onChange={(e) => updateData({ description: e.target.value })}
          error={errors.description}
          helperText="This will be one of the first things potential buyers see"
        />
      </div>
    </motion.div>
  )
}
