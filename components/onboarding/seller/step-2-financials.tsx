'use client'

import { motion } from "framer-motion"
import { DollarSign, TrendingUp } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { formatCurrency } from "@/lib/utils"

interface Step2Props {
  data: any
  updateData: (data: any) => void
  errors: any
}

export function Step2Financials({ data, updateData, errors }: Step2Props) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <div className="mx-auto w-16 h-16 bg-gradient-to-r from-success-600 to-primary-600 rounded-full flex items-center justify-center mb-4">
          <DollarSign className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Financial Overview
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          Help buyers understand your business performance and value
        </p>
      </div>

      <div className="space-y-6">
        <Input
          label="Annual Revenue"
          type="number"
          placeholder="1000000"
          value={data.annualRevenue || ''}
          onChange={(e) => updateData({ annualRevenue: e.target.value })}
          error={errors.annualRevenue}
          helperText="Enter your most recent full year revenue"
        />

        <Slider
          label="Revenue Growth Rate"
          value={data.revenueGrowth || 10}
          onChange={(value) => updateData({ revenueGrowth: value })}
          min={-50}
          max={200}
          step={5}
          formatValue={(value) => `${value}%`}
          helperText="Year-over-year revenue growth percentage"
        />

        <Input
          label="EBITDA (Annual)"
          type="number"
          placeholder="250000"
          value={data.ebitda || ''}
          onChange={(e) => updateData({ ebitda: e.target.value })}
          error={errors.ebitda}
          helperText="Earnings before interest, taxes, depreciation, and amortization"
        />

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Total Assets"
            type="number"
            placeholder="500000"
            value={data.assets || ''}
            onChange={(e) => updateData({ assets: e.target.value })}
            error={errors.assets}
          />

          <Input
            label="Total Liabilities"
            type="number"
            placeholder="100000"
            value={data.liabilities || ''}
            onChange={(e) => updateData({ liabilities: e.target.value })}
            error={errors.liabilities}
          />
        </div>

        <Slider
          label="Asking Price"
          value={data.askingPrice || 1000000}
          onChange={(value) => updateData({ askingPrice: value })}
          min={100000}
          max={50000000}
          step={50000}
          formatValue={(value) => formatCurrency(value)}
          helperText="Your desired selling price for the business"
        />

        <div className="bg-primary-50 dark:bg-primary-900/20 p-4 rounded-lg">
          <div className="flex items-start space-x-3">
            <TrendingUp className="w-5 h-5 text-primary-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-primary-900 dark:text-primary-100 mb-1">
                Financial Tip
              </h4>
              <p className="text-sm text-primary-700 dark:text-primary-300">
                Accurate financial information builds trust with potential buyers. 
                Consider having recent financial statements ready for the due diligence process.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
