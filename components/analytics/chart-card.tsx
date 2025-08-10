'use client'

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface ChartCardProps {
  title: string
  description?: string
  children: React.ReactNode
  className?: string
}

export function ChartCard({ title, description, children, className }: ChartCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={className}
    >
      <Card className="h-full">
        <CardHeader>
          <CardTitle className="text-lg">{title}</CardTitle>
          {description && (
            <CardDescription>{description}</CardDescription>
          )}
        </CardHeader>
        <CardContent>
          {children}
        </CardContent>
      </Card>
    </motion.div>
  )
}

// Simple Line Chart Component (mock implementation)
interface LineChartProps {
  data: { date: string; value: number }[]
  height?: number
  color?: string
  className?: string
}

export function SimpleLineChart({ data, height = 200, color = '#3B82F6', className }: LineChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className={cn("flex items-center justify-center", className)} style={{ height }}>
        <p className="text-gray-500 dark:text-gray-400">No data available</p>
      </div>
    )
  }

  const maxValue = Math.max(...data.map(d => d.value))
  const minValue = Math.min(...data.map(d => d.value))
  const range = maxValue - minValue || 1

  // Create smooth curve using cubic bezier
  const createSmoothPath = (points: { x: number; y: number }[]) => {
    if (points.length < 2) return ''

    let path = `M ${points[0].x} ${points[0].y}`

    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1]
      const curr = points[i]
      const next = points[i + 1]

      if (i === 1) {
        // First curve
        const cp1x = prev.x + (curr.x - prev.x) * 0.3
        const cp1y = prev.y
        const cp2x = curr.x - (curr.x - prev.x) * 0.3
        const cp2y = curr.y
        path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${curr.x} ${curr.y}`
      } else if (i === points.length - 1) {
        // Last curve
        const cp1x = prev.x + (curr.x - prev.x) * 0.3
        const cp1y = prev.y
        const cp2x = curr.x - (curr.x - prev.x) * 0.3
        const cp2y = curr.y
        path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${curr.x} ${curr.y}`
      } else {
        // Middle curves
        const prevDiff = { x: curr.x - prev.x, y: curr.y - prev.y }
        const nextDiff = { x: next.x - curr.x, y: next.y - curr.y }
        const cp1x = prev.x + prevDiff.x * 0.3
        const cp1y = prev.y + prevDiff.y * 0.3
        const cp2x = curr.x - nextDiff.x * 0.3
        const cp2y = curr.y - nextDiff.y * 0.3
        path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${curr.x} ${curr.y}`
      }
    }

    return path
  }

  const points = data.map((point, index) => ({
    x: (index / (data.length - 1)) * 100,
    y: 100 - ((point.value - minValue) / range) * 100
  }))

  const smoothPath = createSmoothPath(points)

  return (
    <div className={cn("relative", className)} style={{ height }}>
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {/* Enhanced grid with gradient */}
        <defs>
          <linearGradient id={`gradient-${color.replace('#', '')}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="0.3"/>
            <stop offset="100%" stopColor={color} stopOpacity="0.05"/>
          </linearGradient>
          <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#f3f4f6" strokeWidth="0.5" opacity="0.5"/>
          </pattern>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <rect width="100" height="100" fill="url(#grid)" />

        {/* Enhanced area under curve with gradient */}
        <path
          d={`${smoothPath} L 100,100 L 0,100 Z`}
          fill={`url(#gradient-${color.replace('#', '')})`}
        />

        {/* Enhanced line with glow effect */}
        <motion.path
          d={smoothPath}
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#glow)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />

        {/* Enhanced data points with hover effects */}
        {points.map((point, index) => (
          <motion.g key={index}>
            <motion.circle
              cx={point.x}
              cy={point.y}
              r="0"
              fill={color}
              initial={{ r: 0 }}
              animate={{ r: 3 }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
              className="hover:r-5 transition-all duration-200 cursor-pointer"
            />
            <motion.circle
              cx={point.x}
              cy={point.y}
              r="0"
              fill="white"
              stroke={color}
              strokeWidth="2"
              initial={{ r: 0 }}
              animate={{ r: 1.5 }}
              transition={{ delay: index * 0.1 + 0.1, duration: 0.3 }}
              className="hover:r-3 transition-all duration-200 cursor-pointer"
            />
          </motion.g>
        ))}
      </svg>

      {/* Enhanced Y-axis labels */}
      <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-500 dark:text-gray-400 -ml-12">
        <span className="bg-white dark:bg-gray-900 px-1 rounded">{maxValue.toLocaleString()}</span>
        <span className="bg-white dark:bg-gray-900 px-1 rounded">{Math.round((maxValue + minValue) / 2).toLocaleString()}</span>
        <span className="bg-white dark:bg-gray-900 px-1 rounded">{minValue.toLocaleString()}</span>
      </div>

      {/* Enhanced X-axis labels */}
      <div className="absolute bottom-0 left-0 w-full flex justify-between text-xs text-gray-500 dark:text-gray-400 -mb-6">
        <span className="bg-white dark:bg-gray-900 px-1 rounded">
          {new Date(data[0]?.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
        </span>
        <span className="bg-white dark:bg-gray-900 px-1 rounded">
          {new Date(data[data.length - 1]?.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
        </span>
      </div>
    </div>
  )
}

// Simple Bar Chart Component (mock implementation)
interface BarChartProps {
  data: { label: string; value: number; percentage?: number }[]
  height?: number
  color?: string
  className?: string
}

export function SimpleBarChart({ data, height = 200, color = '#3B82F6', className }: BarChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className={cn("flex items-center justify-center", className)} style={{ height }}>
        <p className="text-gray-500 dark:text-gray-400">No data available</p>
      </div>
    )
  }

  const maxValue = Math.max(...data.map(d => d.value))

  // Generate gradient colors for each bar
  const generateGradientColor = (baseColor: string, index: number) => {
    const hue = (parseInt(baseColor.slice(1), 16) + index * 30) % 360
    return `hsl(${hue}, 70%, 60%)`
  }

  return (
    <div className={cn("space-y-4", className)}>
      {data.map((item, index) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="space-y-2 group"
        >
          <div className="flex justify-between text-sm">
            <span className="text-gray-700 dark:text-gray-300 font-medium">{item.label}</span>
            <span className="text-gray-900 dark:text-white font-bold">
              {item.value.toLocaleString()} {item.percentage && `(${item.percentage}%)`}
            </span>
          </div>
          <div className="relative">
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
              <motion.div
                className="h-3 rounded-full relative overflow-hidden"
                style={{
                  background: `linear-gradient(90deg, ${color}, ${generateGradientColor(color, index)})`,
                  boxShadow: `0 2px 4px ${color}40`
                }}
                initial={{ width: 0 }}
                animate={{ width: `${(item.value / maxValue) * 100}%` }}
                transition={{
                  duration: 1.2,
                  delay: index * 0.15,
                  ease: "easeOut"
                }}
                whileHover={{
                  scale: 1.02,
                  transition: { duration: 0.2 }
                }}
              >
                {/* Shimmer effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30"
                  initial={{ x: '-100%' }}
                  animate={{ x: '100%' }}
                  transition={{
                    duration: 1.5,
                    delay: index * 0.15 + 0.5,
                    ease: "easeInOut"
                  }}
                />
              </motion.div>
            </div>
            {/* Hover tooltip */}
            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
              {item.value.toLocaleString()}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

// Simple Donut Chart Component (mock implementation)
interface DonutChartProps {
  data: { label: string; value: number; color: string }[]
  size?: number
  className?: string
}

export function SimpleDonutChart({ data, size = 200, className }: DonutChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className={cn("flex items-center justify-center", className)} style={{ width: size, height: size }}>
        <p className="text-gray-500 dark:text-gray-400">No data available</p>
      </div>
    )
  }

  const total = data.reduce((sum, item) => sum + item.value, 0)
  const radius = 80
  const strokeWidth = 24
  const normalizedRadius = radius - strokeWidth * 2
  const circumference = normalizedRadius * 2 * Math.PI

  let cumulativePercentage = 0

  return (
    <div className={cn("flex items-center space-x-8", className)}>
      <div className="relative group" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90 drop-shadow-lg">
          {/* Background circle with subtle gradient */}
          <defs>
            <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f3f4f6" />
              <stop offset="100%" stopColor="#e5e7eb" />
            </linearGradient>
            {data.map((item, index) => (
              <linearGradient key={`gradient-${index}`} id={`gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={item.color} />
                <stop offset="100%" stopColor={`${item.color}80`} />
              </linearGradient>
            ))}
          </defs>

          <circle
            cx={size / 2}
            cy={size / 2}
            r={normalizedRadius}
            stroke="url(#bgGradient)"
            strokeWidth={strokeWidth}
            fill="transparent"
          />

          {data.map((item, index) => {
            const percentage = (item.value / total) * 100
            const strokeDasharray = `${(percentage / 100) * circumference} ${circumference}`
            const strokeDashoffset = -((cumulativePercentage / 100) * circumference)

            cumulativePercentage += percentage

            return (
              <motion.circle
                key={index}
                cx={size / 2}
                cy={size / 2}
                r={normalizedRadius}
                stroke={`url(#gradient-${index})`}
                strokeWidth={strokeWidth}
                fill="transparent"
                strokeDasharray={strokeDasharray}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                initial={{ strokeDasharray: `0 ${circumference}` }}
                animate={{ strokeDasharray }}
                transition={{
                  duration: 1.5,
                  delay: index * 0.3,
                  ease: "easeOut"
                }}
                whileHover={{
                  strokeWidth: strokeWidth + 4,
                  transition: { duration: 0.2 }
                }}
                style={{
                  filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
                }}
              />
            )
          })}
        </svg>

        {/* Enhanced center text with animation */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="text-center"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, duration: 0.5, type: "spring" }}
          >
            <motion.div
              className="text-3xl font-bold text-gray-900 dark:text-white"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              {total.toLocaleString()}
            </motion.div>
            <motion.div
              className="text-sm text-gray-600 dark:text-gray-400 font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              Total
            </motion.div>
          </motion.div>
        </div>

        {/* Hover effect overlay */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-transparent to-gray-100 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
      </div>

      {/* Enhanced Legend */}
      <div className="space-y-3">
        {data.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.15 + 0.5 }}
            className="flex items-center space-x-3 group cursor-pointer"
            whileHover={{ x: 4 }}
          >
            <motion.div
              className="w-4 h-4 rounded-full shadow-sm"
              style={{ backgroundColor: item.color }}
              whileHover={{ scale: 1.2 }}
              transition={{ duration: 0.2 }}
            />
            <div className="flex-1">
              <div className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {item.label}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                {item.value.toLocaleString()} ({Math.round((item.value / total) * 100)}%)
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
