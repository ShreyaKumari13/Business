'use client'

import { motion } from "framer-motion"
import { TrendingUp, Users, Briefcase, MessageSquare, UserPlus, ArrowRight, Star } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function DashboardPage() {
  const router = useRouter()

  const stats = [
    {
      title: "Active Matches",
      value: "12",
      change: "+2 this week",
      icon: Users,
      color: "text-primary-600"
    },
    {
      title: "Deals in Progress",
      value: "3",
      change: "+1 this month",
      icon: Briefcase,
      color: "text-success-600"
    },
    {
      title: "Messages",
      value: "24",
      change: "+8 today",
      icon: MessageSquare,
      color: "text-secondary-600"
    },
    {
      title: "Profile Views",
      value: "156",
      change: "+12% this week",
      icon: TrendingUp,
      color: "text-warning-600"
    }
  ]

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          Welcome back! Here's what's happening with your account.
        </p>
      </motion.div>

      {/* Sign Up CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-primary-900/20 dark:via-gray-900 dark:to-secondary-900/20 border-primary-200 dark:border-primary-800 shadow-soft">
          <CardContent className="p-8">
            <div className="flex flex-col lg:flex-row items-center justify-between space-y-6 lg:space-y-0">
              <div className="flex-1 text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start mb-4">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                    Trusted by 10,000+ users
                  </span>
                </div>
                <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-3">
                  Ready to grow your network?
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 max-w-2xl">
                  Join thousands of successful investors and entrepreneurs. Create your account today and start discovering your next big opportunity.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-3 sm:space-y-0 sm:space-x-4">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-gradient-primary hover:shadow-colored text-white px-8 py-3 transition-all duration-300"
                    onClick={() => router.push('/auth/register')}
                  >
                    <UserPlus className="w-5 h-5 mr-2" />
                    Create Free Account
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto border-primary-300 text-primary-700 hover:bg-primary-50 dark:border-primary-700 dark:text-primary-300 dark:hover:bg-primary-900/20"
                    onClick={() => router.push('/help')}
                  >
                    Learn More
                  </Button>
                </div>
              </div>

              <div className="flex-shrink-0 lg:ml-8">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
                    <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                      10K+
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Active Users
                    </div>
                  </div>
                  <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
                    <div className="text-2xl font-bold text-secondary-600 dark:text-secondary-400">
                      $2B+
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Deals Closed
                    </div>
                  </div>
                  <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
                    <div className="text-2xl font-bold text-success-600 dark:text-success-400">
                      95%
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Success Rate
                    </div>
                  </div>
                  <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
                    <div className="text-2xl font-bold text-warning-600 dark:text-warning-400">
                      24/7
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Support
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="hover:shadow-medium transition-all duration-300 border-0 shadow-soft">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {stat.title}
                </CardTitle>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stat.value}
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  {stat.change}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Get started with these common tasks
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link href="/matches">
                <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2 w-full">
                  <Users className="h-6 w-6" />
                  <span>Browse Matches</span>
                </Button>
              </Link>
              <Link href="/messages">
                <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2 w-full">
                  <MessageSquare className="h-6 w-6" />
                  <span>Check Messages</span>
                </Button>
              </Link>
              <Link href="/deals">
                <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2 w-full">
                  <Briefcase className="h-6 w-6" />
                  <span>View Deals</span>
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Your latest interactions and updates
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                "New match with TechCorp Industries",
                "Message received from buyer John Smith",
                "Deal stage updated: Due Diligence",
                "Profile viewed by 3 potential buyers"
              ].map((activity, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="h-2 w-2 bg-primary-600 rounded-full"></div>
                  <span className="text-sm text-gray-700 dark:text-gray-300">{activity}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
