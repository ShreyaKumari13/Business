'use client'

import { useState } from "react"
import { motion } from "framer-motion"
import { Calendar, Clock, Video, MapPin, Users, Plus, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select } from "@/components/ui/select"
import { Modal } from "@/components/ui/modal"

interface Meeting {
  id: string
  title: string
  description: string
  date: Date
  duration: number
  type: 'video' | 'phone' | 'in-person'
  location?: string
  attendees: string[]
  dealId: string
}

interface MeetingSchedulerProps {
  isOpen: boolean
  onClose: () => void
  dealId: string
  buyerName: string
  onScheduleMeeting: (meeting: Omit<Meeting, 'id'>) => void
}

const meetingTypes = [
  { value: 'video', label: 'Video Call' },
  { value: 'phone', label: 'Phone Call' },
  { value: 'in-person', label: 'In-Person Meeting' }
]

const durations = [
  { value: '30', label: '30 minutes' },
  { value: '60', label: '1 hour' },
  { value: '90', label: '1.5 hours' },
  { value: '120', label: '2 hours' }
]

const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'
]

export function MeetingScheduler({ 
  isOpen, 
  onClose, 
  dealId, 
  buyerName, 
  onScheduleMeeting 
}: MeetingSchedulerProps) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    duration: '60',
    type: 'video' as 'video' | 'phone' | 'in-person',
    location: ''
  })

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1)
    }
  }

  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  const handleSubmit = () => {
    const meetingDate = new Date(`${formData.date}T${formData.time}`)
    
    const meeting: Omit<Meeting, 'id'> = {
      title: formData.title,
      description: formData.description,
      date: meetingDate,
      duration: parseInt(formData.duration),
      type: formData.type,
      location: formData.location,
      attendees: [buyerName],
      dealId
    }

    onScheduleMeeting(meeting)
    onClose()
    
    // Reset form
    setStep(1)
    setFormData({
      title: '',
      description: '',
      date: '',
      time: '',
      duration: '60',
      type: 'video',
      location: ''
    })
  }

  const updateFormData = (updates: Partial<typeof formData>) => {
    setFormData(prev => ({ ...prev, ...updates }))
  }

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Meeting Details
              </h3>
              
              <div className="space-y-4">
                <Input
                  label="Meeting Title"
                  placeholder="e.g., Initial Discussion, Due Diligence Review"
                  value={formData.title}
                  onChange={(e) => updateFormData({ title: e.target.value })}
                />
                
                <Textarea
                  label="Description (Optional)"
                  placeholder="Add agenda items or meeting objectives..."
                  rows={3}
                  value={formData.description}
                  onChange={(e) => updateFormData({ description: e.target.value })}
                />
                
                <Select
                  label="Meeting Type"
                  options={meetingTypes}
                  value={formData.type}
                  onChange={(e) => updateFormData({ type: e.target.value as any })}
                />
                
                {formData.type === 'in-person' && (
                  <Input
                    label="Location"
                    placeholder="Enter meeting location"
                    value={formData.location}
                    onChange={(e) => updateFormData({ location: e.target.value })}
                  />
                )}
                
                <Select
                  label="Duration"
                  options={durations}
                  value={formData.duration}
                  onChange={(e) => updateFormData({ duration: e.target.value })}
                />
              </div>
            </div>
          </motion.div>
        )

      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Select Date & Time
              </h3>
              
              <div className="space-y-4">
                <Input
                  label="Date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => updateFormData({ date: e.target.value })}
                  min={new Date().toISOString().split('T')[0]}
                />
                
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                    Time
                  </label>
                  <div className="grid grid-cols-3 gap-2 max-h-48 overflow-y-auto">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        onClick={() => updateFormData({ time })}
                        className={`p-2 text-sm rounded-lg border transition-colors ${
                          formData.time === time
                            ? 'bg-primary-600 text-white border-primary-600'
                            : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )

      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Review & Confirm
              </h3>
              
              <Card>
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-gray-500" />
                    <span className="font-medium">{formData.title}</span>
                  </div>
                  
                  {formData.description && (
                    <p className="text-sm text-gray-600 dark:text-gray-400 ml-6">
                      {formData.description}
                    </p>
                  )}
                  
                  <div className="flex items-center space-x-2 ml-6">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <span className="text-sm">
                      {new Date(`${formData.date}T${formData.time}`).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })} at {formData.time} ({formData.duration} minutes)
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-2 ml-6">
                    {formData.type === 'video' && <Video className="w-4 h-4 text-gray-500" />}
                    {formData.type === 'phone' && <Clock className="w-4 h-4 text-gray-500" />}
                    {formData.type === 'in-person' && <MapPin className="w-4 h-4 text-gray-500" />}
                    <span className="text-sm capitalize">
                      {formData.type.replace('-', ' ')}
                      {formData.type === 'in-person' && formData.location && ` - ${formData.location}`}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-2 ml-6">
                    <Users className="w-4 h-4 text-gray-500" />
                    <span className="text-sm">You and {buyerName}</span>
                  </div>
                </CardContent>
              </Card>
              
              <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  📧 An invitation will be sent to {buyerName} with meeting details and calendar invite.
                </p>
              </div>
            </div>
          </motion.div>
        )

      default:
        return null
    }
  }

  const canProceed = () => {
    switch (step) {
      case 1:
        return formData.title.trim() && formData.type
      case 2:
        return formData.date && formData.time
      case 3:
        return true
      default:
        return false
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Schedule Meeting"
      description={`Schedule a meeting with ${buyerName}`}
      size="lg"
    >
      <div className="space-y-6">
        {/* Progress Indicator */}
        <div className="flex items-center justify-center space-x-4">
          {[1, 2, 3].map((stepNumber) => (
            <div key={stepNumber} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step >= stepNumber
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
              }`}>
                {stepNumber}
              </div>
              {stepNumber < 3 && (
                <div className={`w-12 h-0.5 mx-2 ${
                  step > stepNumber ? 'bg-primary-600' : 'bg-gray-200 dark:bg-gray-700'
                }`} />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="min-h-[300px]">
          {renderStep()}
        </div>

        {/* Navigation */}
        <div className="flex justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
          <Button
            variant="outline"
            onClick={step === 1 ? onClose : handlePrevious}
          >
            {step === 1 ? 'Cancel' : 'Previous'}
          </Button>
          
          <Button
            onClick={step === 3 ? handleSubmit : handleNext}
            disabled={!canProceed()}
          >
            {step === 3 ? 'Schedule Meeting' : 'Next'}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
