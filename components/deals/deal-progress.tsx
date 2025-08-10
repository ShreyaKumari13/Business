'use client'

import { motion } from "framer-motion"
import { Check, Clock, AlertCircle, FileText, DollarSign, Users, Building } from "lucide-react"
import { cn } from "@/lib/utils"

interface DealStage {
  id: string
  name: string
  status: 'completed' | 'in-progress' | 'pending' | 'blocked'
  dueDate?: Date
  completedAt?: Date
  description: string
  icon: any
}

interface DealProgressProps {
  currentStage: string
  stages?: DealStage[]
  className?: string
}

const defaultStages: DealStage[] = [
  {
    id: 'nda',
    name: 'NDA Signing',
    status: 'completed',
    description: 'Non-disclosure agreement executed',
    icon: FileText,
    completedAt: new Date('2024-02-01')
  },
  {
    id: 'financials',
    name: 'Financial Review',
    status: 'in-progress',
    description: 'Review of financial statements and records',
    icon: DollarSign,
    dueDate: new Date('2024-02-15')
  },
  {
    id: 'loi',
    name: 'Letter of Intent',
    status: 'pending',
    description: 'Preliminary agreement on key terms',
    icon: Users
  },
  {
    id: 'due-diligence',
    name: 'Due Diligence',
    status: 'pending',
    description: 'Comprehensive business review',
    icon: AlertCircle
  },
  {
    id: 'closing',
    name: 'Closing',
    status: 'pending',
    description: 'Final agreements and transaction completion',
    icon: Building
  }
]

export function DealProgress({ currentStage, stages = defaultStages, className }: DealProgressProps) {
  const getStageIndex = (stageId: string) => stages.findIndex(stage => stage.id === stageId)
  const currentIndex = getStageIndex(currentStage)

  // Update stages based on current stage
  const updatedStages = stages.map((stage, index) => {
    if (index < currentIndex) {
      return { ...stage, status: 'completed' as const }
    } else if (index === currentIndex) {
      return { ...stage, status: 'in-progress' as const }
    } else {
      return { ...stage, status: 'pending' as const }
    }
  })

  const getStageColor = (stage: DealStage, index: number) => {
    switch (stage.status) {
      case 'completed':
        return 'bg-green-600 border-green-600 text-white'
      case 'in-progress':
        return 'bg-primary-600 border-primary-600 text-white'
      case 'blocked':
        return 'bg-red-600 border-red-600 text-white'
      default:
        return index <= currentIndex 
          ? 'bg-gray-300 border-gray-300 text-gray-600 dark:bg-gray-600 dark:border-gray-600 dark:text-gray-300'
          : 'bg-white border-gray-300 text-gray-400 dark:bg-gray-800 dark:border-gray-600'
    }
  }

  const getConnectorColor = (index: number) => {
    const stage = stages[index]
    const nextStage = stages[index + 1]
    
    if (stage.status === 'completed') {
      return 'bg-green-600'
    } else if (stage.status === 'in-progress') {
      return 'bg-gradient-to-r from-green-600 to-primary-600'
    }
    
    return 'bg-gray-300 dark:bg-gray-600'
  }

  const getStatusIcon = (stage: DealStage) => {
    switch (stage.status) {
      case 'completed':
        return <Check className="w-4 h-4" />
      case 'in-progress':
        return <Clock className="w-4 h-4" />
      case 'blocked':
        return <AlertCircle className="w-4 h-4" />
      default:
        return <stage.icon className="w-4 h-4" />
    }
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    })
  }

  return (
    <div className={cn("w-full", className)}>
      <div className="relative">
        {/* Progress Line */}
        <div className="absolute top-8 left-8 right-8 h-0.5 bg-gray-300 dark:bg-gray-600"></div>
        
        {/* Animated Progress */}
        <motion.div
          className="absolute top-8 left-8 h-0.5 bg-gradient-to-r from-green-600 to-primary-600"
          initial={{ width: 0 }}
          animate={{
            width: `${Math.max(0, (currentIndex / (updatedStages.length - 1)) * 100)}%`
          }}
          transition={{ duration: 1, ease: "easeInOut" }}
        />

        {/* Stages */}
        <div className="relative flex justify-between">
          {updatedStages.map((stage, index) => (
            <div key={stage.id} className="flex flex-col items-center">
              {/* Stage Circle */}
              <motion.div
                className={cn(
                  "w-16 h-16 rounded-full border-2 flex items-center justify-center relative z-10 transition-all duration-300",
                  getStageColor(stage, index)
                )}
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.1 }}
              >
                {getStatusIcon(stage)}
              </motion.div>

              {/* Stage Info */}
              <div className="mt-4 text-center max-w-32">
                <h3 className={cn(
                  "text-sm font-medium mb-1",
                  stage.status === 'completed' || stage.status === 'in-progress'
                    ? "text-gray-900 dark:text-white"
                    : "text-gray-500 dark:text-gray-400"
                )}>
                  {stage.name}
                </h3>
                
                <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                  {stage.description}
                </p>

                {/* Status Badge */}
                <div className={cn(
                  "inline-flex items-center px-2 py-1 rounded-full text-xs font-medium",
                  stage.status === 'completed' && "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
                  stage.status === 'in-progress' && "bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300",
                  stage.status === 'pending' && "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                )}>
                  {stage.status === 'completed' && 'Completed'}
                  {stage.status === 'in-progress' && 'In Progress'}
                  {stage.status === 'pending' && 'Pending'}
                </div>

                {/* Dates */}
                {stage.completedAt && (
                  <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                    Completed {formatDate(stage.completedAt)}
                  </p>
                )}
                
                {stage.dueDate && stage.status !== 'completed' && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Due {formatDate(stage.dueDate)}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
