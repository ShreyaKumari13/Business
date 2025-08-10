'use client'

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ProgressIndicator } from "@/components/onboarding/progress-indicator"
import { useAuthStore } from "@/store/auth-store"

// Seller Steps
import { Step1BusinessBasics } from "@/components/onboarding/seller/step-1-business-basics"
import { Step2Financials } from "@/components/onboarding/seller/step-2-financials"
import { Step3SellingDetails } from "@/components/onboarding/seller/step-3-selling-details"
import { Step4Review as SellerStep4Review } from "@/components/onboarding/seller/step-4-review"

// Buyer Steps
import { Step1PersonalInfo } from "@/components/onboarding/buyer/step-1-personal-info"
import { Step2InvestmentCriteria } from "@/components/onboarding/buyer/step-2-investment-criteria"
import { Step3Experience } from "@/components/onboarding/buyer/step-3-experience"
import { Step4Review as BuyerStep4Review } from "@/components/onboarding/buyer/step-4-review"

const sellerSteps = [
  { id: 1, title: "Business", description: "Basic information" },
  { id: 2, title: "Financials", description: "Revenue & pricing" },
  { id: 3, title: "Details", description: "Selling preferences" },
  { id: 4, title: "Review", description: "Confirm & complete" }
]

const buyerSteps = [
  { id: 1, title: "Personal", description: "About you" },
  { id: 2, title: "Criteria", description: "Investment preferences" },
  { id: 3, title: "Experience", description: "Background & goals" },
  { id: 4, title: "Review", description: "Confirm & complete" }
]

export default function OnboardingPage() {
  const router = useRouter()
  const { user } = useAuthStore()
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<Record<string, any>>({})
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const userType = user?.userType
  const steps = userType === 'seller' ? sellerSteps : buyerSteps

  useEffect(() => {
    if (!user) {
      router.push('/auth/login')
    }
  }, [user, router])

  const updateData = (newData: any) => {
    setFormData(prev => ({ ...prev, ...newData }))
    // Clear errors for updated fields
    const updatedFields = Object.keys(newData)
    setErrors(prev => {
      const newErrors = { ...prev }
      updatedFields.forEach(field => delete newErrors[field])
      return newErrors
    })
  }

  const validateStep = (step: number): boolean => {
    const newErrors: any = {}

    if (userType === 'seller') {
      switch (step) {
        case 1:
          if (!formData.businessName) newErrors.businessName = 'Business name is required'
          if (!formData.industry) newErrors.industry = 'Industry is required'
          if (!formData.location) newErrors.location = 'Location is required'
          if (!formData.founded) newErrors.founded = 'Founded year is required'
          if (!formData.employees) newErrors.employees = 'Number of employees is required'
          if (!formData.description) newErrors.description = 'Business description is required'
          break
        case 2:
          if (!formData.annualRevenue) newErrors.annualRevenue = 'Annual revenue is required'
          if (!formData.ebitda) newErrors.ebitda = 'EBITDA is required'
          break
        case 3:
          if (!formData.reasonForSelling) newErrors.reasonForSelling = 'Reason for selling is required'
          if (!formData.timeline) newErrors.timeline = 'Timeline is required'
          break
      }
    } else if (userType === 'buyer') {
      switch (step) {
        case 1:
          if (!formData.firstName) newErrors.firstName = 'First name is required'
          if (!formData.lastName) newErrors.lastName = 'Last name is required'
          if (!formData.title) newErrors.title = 'Professional title is required'
          if (!formData.location) newErrors.location = 'Location is required'
          if (!formData.background) newErrors.background = 'Professional background is required'
          break
        case 2:
          if (!formData.industry) newErrors.industry = 'Preferred industry is required'
          if (!formData.acquisitionType) newErrors.acquisitionType = 'Acquisition type is required'
          if (!formData.timeline) newErrors.timeline = 'Timeline is required'
          break
        case 3:
          if (!formData.experience) newErrors.experience = 'Experience level is required'
          if (!formData.motivation) newErrors.motivation = 'Primary motivation is required'
          if (!formData.valueProposition) newErrors.valueProposition = 'Value proposition is required'
          break
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < steps.length) {
        setCurrentStep(currentStep + 1)
      }
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleStepEdit = (step: number) => {
    setCurrentStep(step)
  }

  const handleSubmit = async () => {
    if (!validateStep(currentStep)) return

    setIsSubmitting(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))

      // Save profile data (in real app, this would be an API call)
      console.log('Profile data:', formData)

      router.push('/dashboard')
    } catch (error) {
      console.error('Failed to save profile:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!user) {
    return null // Loading state while redirecting
  }

  const renderStep = () => {
    if (userType === 'seller') {
      switch (currentStep) {
        case 1:
          return <Step1BusinessBasics data={formData} updateData={updateData} errors={errors} />
        case 2:
          return <Step2Financials data={formData} updateData={updateData} errors={errors} />
        case 3:
          return <Step3SellingDetails data={formData} updateData={updateData} errors={errors} />
        case 4:
          return <SellerStep4Review data={formData} onEdit={handleStepEdit} />
        default:
          return null
      }
    } else if (userType === 'buyer') {
      switch (currentStep) {
        case 1:
          return <Step1PersonalInfo data={formData} updateData={updateData} errors={errors} />
        case 2:
          return <Step2InvestmentCriteria data={formData} updateData={updateData} errors={errors} />
        case 3:
          return <Step3Experience data={formData} updateData={updateData} errors={errors} />
        case 4:
          return <BuyerStep4Review data={formData} onEdit={handleStepEdit} />
        default:
          return null
      }
    }

    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Complete Your {userType === 'seller' ? 'Seller' : 'Buyer'} Profile
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              Help us create the perfect profile to connect you with the right opportunities
            </p>
          </motion.div>

          {/* Progress Indicator */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <ProgressIndicator steps={steps} currentStep={currentStep} />
          </motion.div>

          {/* Form Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="mb-8">
              <CardContent className="p-8">
                <AnimatePresence mode="wait">
                  {renderStep()}
                </AnimatePresence>
              </CardContent>
            </Card>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex justify-between"
          >
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 1}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Previous
            </Button>

            {currentStep < steps.length ? (
              <Button onClick={handleNext}>
                Next
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                loading={isSubmitting}
                disabled={isSubmitting}
              >
                Complete Profile
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
