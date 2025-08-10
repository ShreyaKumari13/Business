'use client'

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, Filter, X, ChevronDown, SlidersHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatCurrency } from "@/lib/utils"
import { cn } from "@/lib/utils"

interface SearchFilters {
  query: string
  industries: string[]
  locations: string[]
  budgetMin: number
  budgetMax: number
  experience: string[]
  timeline: string[]
  acquisitionType: string[]
  sortBy: string
  sortOrder: 'asc' | 'desc'
}

interface AdvancedSearchProps {
  filters: SearchFilters
  onFiltersChange: (filters: SearchFilters) => void
  onSearch: () => void
  className?: string
}

const industryOptions = [
  { value: 'technology', label: 'Technology' },
  { value: 'healthcare', label: 'Healthcare' },
  { value: 'finance', label: 'Finance' },
  { value: 'retail', label: 'Retail' },
  { value: 'manufacturing', label: 'Manufacturing' },
  { value: 'real-estate', label: 'Real Estate' },
  { value: 'food-beverage', label: 'Food & Beverage' },
  { value: 'education', label: 'Education' },
  { value: 'consulting', label: 'Consulting' }
]

const locationOptions = [
  { value: 'us-ca', label: 'California, US' },
  { value: 'us-ny', label: 'New York, US' },
  { value: 'us-tx', label: 'Texas, US' },
  { value: 'us-fl', label: 'Florida, US' },
  { value: 'us-il', label: 'Illinois, US' },
  { value: 'canada', label: 'Canada' },
  { value: 'uk', label: 'United Kingdom' }
]

const experienceOptions = [
  { value: 'first-time', label: 'First-time Buyer' },
  { value: 'experienced', label: 'Experienced' },
  { value: 'serial', label: 'Serial Acquirer' }
]

const timelineOptions = [
  { value: 'immediate', label: 'Immediate (0-3 months)' },
  { value: 'short', label: 'Short-term (3-6 months)' },
  { value: 'medium', label: 'Medium-term (6-12 months)' },
  { value: 'long', label: 'Long-term (12+ months)' },
  { value: 'flexible', label: 'Flexible' }
]

const acquisitionTypeOptions = [
  { value: 'strategic', label: 'Strategic Acquisition' },
  { value: 'financial', label: 'Financial Investment' },
  { value: 'both', label: 'Both Strategic & Financial' }
]

const sortOptions = [
  { value: 'match-score', label: 'Match Score' },
  { value: 'budget', label: 'Budget' },
  { value: 'experience', label: 'Experience' },
  { value: 'recent', label: 'Recently Active' }
]

export function AdvancedSearch({ filters, onFiltersChange, onSearch, className }: AdvancedSearchProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [activeFilters, setActiveFilters] = useState<string[]>([])

  const updateFilters = (updates: Partial<SearchFilters>) => {
    onFiltersChange({ ...filters, ...updates })
  }

  const toggleArrayFilter = (key: keyof SearchFilters, value: string) => {
    const currentArray = filters[key] as string[]
    const newArray = currentArray.includes(value)
      ? currentArray.filter(item => item !== value)
      : [...currentArray, value]
    updateFilters({ [key]: newArray })
  }

  const clearAllFilters = () => {
    onFiltersChange({
      query: '',
      industries: [],
      locations: [],
      budgetMin: 100000,
      budgetMax: 50000000,
      experience: [],
      timeline: [],
      acquisitionType: [],
      sortBy: 'match-score',
      sortOrder: 'desc'
    })
  }

  const getActiveFilterCount = () => {
    let count = 0
    if (filters.query) count++
    if (filters.industries.length > 0) count++
    if (filters.locations.length > 0) count++
    if (filters.budgetMin > 100000 || filters.budgetMax < 50000000) count++
    if (filters.experience.length > 0) count++
    if (filters.timeline.length > 0) count++
    if (filters.acquisitionType.length > 0) count++
    return count
  }

  const activeFilterCount = getActiveFilterCount()

  return (
    <div className={cn("space-y-4", className)}>
      {/* Search Bar */}
      <div className="flex space-x-2">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search buyers by name, company, or keywords..."
            value={filters.query}
            onChange={(e) => updateFilters({ query: e.target.value })}
            className="pl-10 pr-4"
            onKeyPress={(e) => e.key === 'Enter' && onSearch()}
          />
        </div>
        
        <Button
          variant="outline"
          onClick={() => setIsExpanded(!isExpanded)}
          className="relative"
        >
          <SlidersHorizontal className="w-4 h-4 mr-2" />
          Filters
          {activeFilterCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-primary-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
          <ChevronDown className={cn("w-4 h-4 ml-2 transition-transform", isExpanded && "rotate-180")} />
        </Button>
        
        <Button onClick={onSearch}>
          Search
        </Button>
      </div>

      {/* Advanced Filters */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg">Advanced Filters</CardTitle>
                <div className="flex space-x-2">
                  {activeFilterCount > 0 && (
                    <Button variant="ghost" size="sm" onClick={clearAllFilters}>
                      Clear All
                    </Button>
                  )}
                  <Button variant="ghost" size="sm" onClick={() => setIsExpanded(false)}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-6">
                {/* Budget Range */}
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900 dark:text-white">Budget Range</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <Slider
                      label="Minimum Budget"
                      value={filters.budgetMin}
                      onChange={(value) => updateFilters({ budgetMin: value })}
                      min={50000}
                      max={10000000}
                      step={50000}
                      formatValue={(value) => formatCurrency(value)}
                    />
                    <Slider
                      label="Maximum Budget"
                      value={filters.budgetMax}
                      onChange={(value) => updateFilters({ budgetMax: value })}
                      min={filters.budgetMin}
                      max={50000000}
                      step={100000}
                      formatValue={(value) => formatCurrency(value)}
                    />
                  </div>
                </div>

                {/* Multi-select Filters */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Industries */}
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white mb-3">Industries</h4>
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                      {industryOptions.map((option) => (
                        <label key={option.value} className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={filters.industries.includes(option.value)}
                            onChange={() => toggleArrayFilter('industries', option.value)}
                            className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                          />
                          <span className="text-sm text-gray-700 dark:text-gray-300">{option.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Locations */}
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white mb-3">Locations</h4>
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                      {locationOptions.map((option) => (
                        <label key={option.value} className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={filters.locations.includes(option.value)}
                            onChange={() => toggleArrayFilter('locations', option.value)}
                            className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                          />
                          <span className="text-sm text-gray-700 dark:text-gray-300">{option.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Experience */}
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white mb-3">Experience Level</h4>
                    <div className="space-y-2">
                      {experienceOptions.map((option) => (
                        <label key={option.value} className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={filters.experience.includes(option.value)}
                            onChange={() => toggleArrayFilter('experience', option.value)}
                            className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                          />
                          <span className="text-sm text-gray-700 dark:text-gray-300">{option.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Timeline and Acquisition Type */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white mb-3">Timeline</h4>
                    <div className="space-y-2">
                      {timelineOptions.map((option) => (
                        <label key={option.value} className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={filters.timeline.includes(option.value)}
                            onChange={() => toggleArrayFilter('timeline', option.value)}
                            className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                          />
                          <span className="text-sm text-gray-700 dark:text-gray-300">{option.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white mb-3">Acquisition Type</h4>
                    <div className="space-y-2">
                      {acquisitionTypeOptions.map((option) => (
                        <label key={option.value} className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={filters.acquisitionType.includes(option.value)}
                            onChange={() => toggleArrayFilter('acquisitionType', option.value)}
                            className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                          />
                          <span className="text-sm text-gray-700 dark:text-gray-300">{option.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Sort Options */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Select
                    label="Sort By"
                    options={sortOptions}
                    value={filters.sortBy}
                    onChange={(e) => updateFilters({ sortBy: e.target.value })}
                  />
                  
                  <Select
                    label="Sort Order"
                    options={[
                      { value: 'desc', label: 'Highest to Lowest' },
                      { value: 'asc', label: 'Lowest to Highest' }
                    ]}
                    value={filters.sortOrder}
                    onChange={(e) => updateFilters({ sortOrder: e.target.value as 'asc' | 'desc' })}
                  />
                </div>

                {/* Apply Filters Button */}
                <div className="flex justify-end space-x-2 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <Button variant="outline" onClick={() => setIsExpanded(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => { onSearch(); setIsExpanded(false); }}>
                    Apply Filters
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active Filters Display */}
      {activeFilterCount > 0 && (
        <div className="flex flex-wrap gap-2">
          {filters.query && (
            <div className="flex items-center space-x-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 px-3 py-1 rounded-full text-sm">
              <span>Search: "{filters.query}"</span>
              <button onClick={() => updateFilters({ query: '' })}>
                <X className="w-3 h-3" />
              </button>
            </div>
          )}
          
          {filters.industries.length > 0 && (
            <div className="flex items-center space-x-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-sm">
              <span>Industries: {filters.industries.length}</span>
              <button onClick={() => updateFilters({ industries: [] })}>
                <X className="w-3 h-3" />
              </button>
            </div>
          )}
          
          {(filters.budgetMin > 100000 || filters.budgetMax < 50000000) && (
            <div className="flex items-center space-x-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 px-3 py-1 rounded-full text-sm">
              <span>Budget: {formatCurrency(filters.budgetMin)} - {formatCurrency(filters.budgetMax)}</span>
              <button onClick={() => updateFilters({ budgetMin: 100000, budgetMax: 50000000 })}>
                <X className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
