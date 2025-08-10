'use client'

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import {
  BarChart3,
  TrendingUp,
  Users,
  DollarSign,
  Eye,
  MessageSquare,
  Calendar,
  Download,
  Filter
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MetricsCard } from "@/components/analytics/metrics-card"
import { ChartCard, SimpleLineChart, SimpleBarChart, SimpleDonutChart } from "@/components/analytics/chart-card"
import { useAnalyticsStore } from "@/store/analytics-store"

export default function AnalyticsPage() {
  const { data, isLoading, dateRange, loadAnalytics, setDateRange } = useAnalyticsStore()

  useEffect(() => {
    loadAnalytics()
  }, [loadAnalytics])

  const handleExport = () => {
    if (!data) return

    // Create CSV content
    const csvContent = [
      ['Metric', 'Value', 'Change'],
      ['Profile Views', data.profileViews.toString(), `${data.profileViewsChange}%`],
      ['Match Rate', `${data.matchRate}%`, `${data.matchRateChange}%`],
      ['Response Rate', `${data.responseRate}%`, `${data.responseRateChange}%`],
      ['Total Deal Value', `$${data.totalValue.toLocaleString()}`, ''],
      ['Active Deals', data.activeDeals.toString(), ''],
      ['Average Deal Time', `${data.averageDealTime} days`, ''],
      ['Deal Conversion Rate', `${data.dealConversionRate}%`, ''],
      [''],
      ['Profile Views Over Time'],
      ['Date', 'Views'],
      ...data.profileViewsOverTime.map(item => [item.date, item.views.toString()]),
      [''],
      ['Matches Over Time'],
      ['Date', 'Matches'],
      ...data.matchesOverTime.map(item => [item.date, item.matches.toString()]),
      [''],
      ['Buyers by Location'],
      ['Location', 'Count', 'Percentage'],
      ...data.buyersByLocation.map(item => [item.location, item.count.toString(), `${item.percentage}%`]),
      [''],
      ['Buyers by Industry'],
      ['Industry', 'Count', 'Percentage'],
      ...data.buyersByIndustry.map(item => [item.industry, item.count.toString(), `${item.percentage}%`])
    ].map(row => row.join(',')).join('\n')

    // Create and download file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `analytics-report-${dateRange}-${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const dateRangeOptions = [
    { value: '7d', label: 'Last 7 days' },
    { value: '30d', label: 'Last 30 days' },
    { value: '90d', label: 'Last 90 days' },
    { value: '1y', label: 'Last year' }
  ]

  if (isLoading || !data) {
    return (
      <div className="space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Loading Analytics
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Analyzing your performance data...
          </p>
        </div>
        
        <div className="flex justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Analytics Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Track your performance and optimize your M&A strategy
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="flex space-x-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
            {dateRangeOptions.map((option) => (
              <Button
                key={option.value}
                variant={dateRange === option.value ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setDateRange(option.value as any)}
                className="text-xs"
              >
                {option.label}
              </Button>
            ))}
          </div>
          
          <Button variant="outline" onClick={handleExport} disabled={!data}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricsCard
          title="Profile Views"
          value={data.profileViews}
          change={data.profileViewsChange}
          changeLabel="vs last period"
          icon={Eye}
          format="number"
        />
        
        <MetricsCard
          title="Match Rate"
          value={data.matchRate}
          change={data.matchRateChange}
          changeLabel="vs last period"
          icon={Users}
          format="percentage"
        />
        
        <MetricsCard
          title="Response Rate"
          value={data.responseRate}
          change={data.responseRateChange}
          changeLabel="vs last period"
          icon={MessageSquare}
          format="percentage"
        />
        
        <MetricsCard
          title="Total Deal Value"
          value={data.totalValue}
          icon={DollarSign}
          format="currency"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard
          title="Profile Views Over Time"
          description="Track how your profile visibility changes over time"
        >
          <SimpleLineChart
            data={data.profileViewsOverTime.map(item => ({
              date: item.date,
              value: item.views
            }))}
            color="#3B82F6"
            height={250}
          />
        </ChartCard>
        
        <ChartCard
          title="Matches Over Time"
          description="Monitor your matching success rate"
        >
          <SimpleLineChart
            data={data.matchesOverTime.map(item => ({
              date: item.date,
              value: item.matches
            }))}
            color="#10B981"
            height={250}
          />
        </ChartCard>
      </div>

      {/* Deal Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricsCard
          title="Active Deals"
          value={data.activeDeals}
          icon={Users}
          format="number"
        />
        
        <MetricsCard
          title="Average Deal Time"
          value={`${data.averageDealTime} days`}
          icon={Calendar}
          format="number"
        />
        
        <MetricsCard
          title="Deal Conversion Rate"
          value={data.dealConversionRate}
          icon={TrendingUp}
          format="percentage"
        />
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard
          title="Buyers by Location"
          description="Geographic distribution of interested buyers"
        >
          <SimpleBarChart
            data={data.buyersByLocation.map(item => ({
              label: item.location,
              value: item.count,
              percentage: item.percentage
            }))}
            color="#8B5CF6"
            height={300}
          />
        </ChartCard>
        
        <ChartCard
          title="Buyers by Industry"
          description="Industry breakdown of potential buyers"
        >
          <SimpleDonutChart
            data={data.buyersByIndustry.map((item, index) => ({
              label: item.industry,
              value: item.count,
              color: [
                '#3B82F6', '#10B981', '#F59E0B', '#EF4444', 
                '#8B5CF6', '#6B7280'
              ][index % 6]
            }))}
            size={250}
          />
        </ChartCard>
      </div>

      {/* Performance Benchmarks */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BarChart3 className="w-5 h-5 text-primary-600" />
            <span>Industry Benchmarks</span>
          </CardTitle>
          <CardDescription>
            See how you compare to industry averages
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">Match Rate</span>
                <span className="font-medium">You: {data.matchRate}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div className="bg-primary-600 h-2 rounded-full relative" style={{ width: `${(data.matchRate / 15) * 100}%` }}>
                  <div className="absolute right-0 top-0 h-2 w-0.5 bg-gray-400" style={{ left: `${(data.industryBenchmarks.averageMatchRate / 15) * 100}%` }} />
                </div>
              </div>
              <p className="text-xs text-gray-500">Industry avg: {data.industryBenchmarks.averageMatchRate}%</p>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">Response Rate</span>
                <span className="font-medium">You: {data.responseRate}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full relative" style={{ width: `${data.responseRate}%` }}>
                  <div className="absolute right-0 top-0 h-2 w-0.5 bg-gray-400" style={{ left: `${data.industryBenchmarks.averageResponseRate}%` }} />
                </div>
              </div>
              <p className="text-xs text-gray-500">Industry avg: {data.industryBenchmarks.averageResponseRate}%</p>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">Deal Time</span>
                <span className="font-medium">You: {data.averageDealTime}d</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div className="bg-yellow-600 h-2 rounded-full relative" style={{ width: `${(data.averageDealTime / 150) * 100}%` }}>
                  <div className="absolute right-0 top-0 h-2 w-0.5 bg-gray-400" style={{ left: `${(data.industryBenchmarks.averageDealTime / 150) * 100}%` }} />
                </div>
              </div>
              <p className="text-xs text-gray-500">Industry avg: {data.industryBenchmarks.averageDealTime}d</p>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">Deal Value</span>
                <span className="font-medium">You: ${(data.averageDealValue / 1000000).toFixed(1)}M</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div className="bg-purple-600 h-2 rounded-full relative" style={{ width: `${(data.averageDealValue / 10000000) * 100}%` }}>
                  <div className="absolute right-0 top-0 h-2 w-0.5 bg-gray-400" style={{ left: `${(data.industryBenchmarks.averageDealValue / 10000000) * 100}%` }} />
                </div>
              </div>
              <p className="text-xs text-gray-500">Industry avg: ${(data.industryBenchmarks.averageDealValue / 1000000).toFixed(1)}M</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Insights & Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle>AI-Powered Insights</CardTitle>
          <CardDescription>
            Personalized recommendations to improve your performance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start space-x-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <TrendingUp className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-blue-900 dark:text-blue-100">Strong Performance</h4>
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  Your match rate is {((data.matchRate - data.industryBenchmarks.averageMatchRate) / data.industryBenchmarks.averageMatchRate * 100).toFixed(1)}% above industry average. 
                  Keep highlighting your unique value propositions.
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
              <MessageSquare className="w-5 h-5 text-yellow-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-yellow-900 dark:text-yellow-100">Opportunity</h4>
                <p className="text-sm text-yellow-700 dark:text-yellow-300">
                  Consider improving response time to boost your response rate. Quick responses show serious intent to buyers.
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <Users className="w-5 h-5 text-green-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-green-900 dark:text-green-100">Growth Trend</h4>
                <p className="text-sm text-green-700 dark:text-green-300">
                  Your profile views have increased by {data.profileViewsChange}% recently. 
                  This suggests your business is gaining more attention in the market.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
