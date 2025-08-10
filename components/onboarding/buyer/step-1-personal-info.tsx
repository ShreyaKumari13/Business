'use client'

import { motion } from "framer-motion"
import { User, MapPin } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Select } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

interface Step1Props {
  data: any
  updateData: (data: any) => void
  errors: any
}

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

const companySizes = [
  { value: "startup", label: "Startup (1-10 employees)" },
  { value: "small", label: "Small Business (11-50 employees)" },
  { value: "medium", label: "Medium Business (51-200 employees)" },
  { value: "large", label: "Large Enterprise (200+ employees)" },
  { value: "individual", label: "Individual Investor" }
]

export function Step1PersonalInfo({ data, updateData, errors }: Step1Props) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <div className="mx-auto w-16 h-16 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-full flex items-center justify-center mb-4">
          <User className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Tell us about yourself
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          Help sellers understand who you are and what you bring to the table
        </p>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="First Name"
            placeholder="John"
            value={data.firstName || ''}
            onChange={(e) => updateData({ firstName: e.target.value })}
            error={errors.firstName}
          />
          <Input
            label="Last Name"
            placeholder="Smith"
            value={data.lastName || ''}
            onChange={(e) => updateData({ lastName: e.target.value })}
            error={errors.lastName}
          />
        </div>

        <Input
          label="Professional Title"
          placeholder="CEO, Investor, Business Owner, etc."
          value={data.title || ''}
          onChange={(e) => updateData({ title: e.target.value })}
          error={errors.title}
          helperText="Your current role or professional background"
        />

        <Select
          label="Location"
          options={locations}
          value={data.location || ''}
          onChange={(e) => updateData({ location: e.target.value })}
          error={errors.location}
        />

        <Select
          label="Current Company Size"
          options={companySizes}
          value={data.companySize || ''}
          onChange={(e) => updateData({ companySize: e.target.value })}
          error={errors.companySize}
          helperText="Size of your current organization or investment firm"
        />

        <Textarea
          label="Professional Background"
          placeholder="Tell us about your professional experience, industry background, and what makes you a qualified buyer..."
          rows={4}
          value={data.background || ''}
          onChange={(e) => updateData({ background: e.target.value })}
          error={errors.background}
          helperText="This helps sellers understand your credibility and experience"
        />

        <div className="bg-primary-50 dark:bg-primary-900/20 p-4 rounded-lg">
          <div className="flex items-start space-x-3">
            <MapPin className="w-5 h-5 text-primary-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-primary-900 dark:text-primary-100 mb-1">
                Location Tip
              </h4>
              <p className="text-sm text-primary-700 dark:text-primary-300">
                Your location helps sellers understand logistics for meetings, due diligence, 
                and potential operational considerations post-acquisition.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
