'use client'

import { motion } from "framer-motion"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface MetricsCardProps {
  title: string
  value: string | number
  change?: number
  changeLabel?: string
  icon?: React.ComponentType<{ className?: string }>
  trend?: 'up' | 'down' | 'neutral'
  format?: 'number' | 'currency' | 'percentage'
  className?: string
}

export function MetricsCard({
  title,
  value,
  change,
  changeLabel,
  icon: Icon,
  trend,
  format = 'number',
  className
}: MetricsCardProps) {
  const formatValue = (val: string | number) => {
    if (typeof val === 'string') return val
    
    switch (format) {
      case 'currency':
        return new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
        }).format(val)
      case 'percentage':
        return `${val}%`
      default:
        return new Intl.NumberFormat('en-US').format(val)
    }
  }

  const getTrendIcon = () => {
    if (!change) return null
    
    if (trend === 'up' || (trend === undefined && change > 0)) {
      return <TrendingUp className="w-4 h-4 text-green-600" />
    } else if (trend === 'down' || (trend === undefined && change < 0)) {
      return <TrendingDown className="w-4 h-4 text-red-600" />
    } else {
      return <Minus className="w-4 h-4 text-gray-400" />
    }
  }

  const getTrendColor = () => {
    if (!change) return 'text-gray-600 dark:text-gray-400'
    
    if (trend === 'up' || (trend === undefined && change > 0)) {
      return 'text-green-600 dark:text-green-400'
    } else if (trend === 'down' || (trend === undefined && change < 0)) {
      return 'text-red-600 dark:text-red-400'
    } else {
      return 'text-gray-600 dark:text-gray-400'
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      className={className}
    >
      <Card className="hover:shadow-lg transition-all duration-300">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
            {title}
          </CardTitle>
          {Icon && (
            <Icon className="h-4 w-4 text-gray-400" />
          )}
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {formatValue(value)}
            </div>
            
            {change !== undefined && (
              <div className="flex items-center space-x-2">
                {getTrendIcon()}
                <span className={cn("text-sm font-medium", getTrendColor())}>
                  {change > 0 ? '+' : ''}{change}%
                </span>
                {changeLabel && (
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {changeLabel}
                  </span>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
