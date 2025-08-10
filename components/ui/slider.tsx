'use client'

import * as React from "react"
import { cn } from "@/lib/utils"

export interface SliderProps {
  label?: string
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  step?: number
  formatValue?: (value: number) => string
  className?: string
  error?: string
  helperText?: string
}

const Slider = React.forwardRef<HTMLInputElement, SliderProps>(
  ({ 
    className, 
    label, 
    value, 
    onChange, 
    min = 0, 
    max = 100, 
    step = 1, 
    formatValue,
    error,
    helperText,
    ...props 
  }, ref) => {
    const percentage = ((value - min) / (max - min)) * 100

    return (
      <div className={cn("space-y-3", className)}>
        {label && (
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {label}
            </label>
            <span className="text-sm font-medium text-primary-600 dark:text-primary-400">
              {formatValue ? formatValue(value) : value}
            </span>
          </div>
        )}
        
        <div className="relative">
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => onChange(Number(e.target.value))}
            className="sr-only"
            ref={ref}
            {...props}
          />
          
          {/* Track */}
          <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
            <div 
              className="h-2 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-full transition-all duration-200"
              style={{ width: `${percentage}%` }}
            />
          </div>
          
          {/* Thumb */}
          <div 
            className="absolute top-1/2 w-5 h-5 bg-white border-2 border-primary-600 rounded-full shadow-lg transform -translate-y-1/2 -translate-x-1/2 cursor-pointer hover:scale-110 transition-transform"
            style={{ left: `${percentage}%` }}
            onMouseDown={(e) => {
              const slider = e.currentTarget.parentElement
              const rect = slider!.getBoundingClientRect()
              
              const handleMouseMove = (e: MouseEvent) => {
                const x = e.clientX - rect.left
                const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100))
                const newValue = min + (percentage / 100) * (max - min)
                const steppedValue = Math.round(newValue / step) * step
                onChange(Math.max(min, Math.min(max, steppedValue)))
              }
              
              const handleMouseUp = () => {
                document.removeEventListener('mousemove', handleMouseMove)
                document.removeEventListener('mouseup', handleMouseUp)
              }
              
              document.addEventListener('mousemove', handleMouseMove)
              document.addEventListener('mouseup', handleMouseUp)
            }}
          />
        </div>
        
        {/* Min/Max Labels */}
        <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
          <span>{formatValue ? formatValue(min) : min}</span>
          <span>{formatValue ? formatValue(max) : max}</span>
        </div>
        
        {error && (
          <p className="text-sm text-error-600 dark:text-error-400">{error}</p>
        )}
        {helperText && !error && (
          <p className="text-sm text-gray-600 dark:text-gray-400">{helperText}</p>
        )}
      </div>
    )
  }
)
Slider.displayName = "Slider"

export { Slider }
