'use client'

import React from "react"
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Briefcase,
  Edit,
  Camera,
  Building,
  Star,
  Badge,
  TrendingUp,
  Target,
  DollarSign
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export default function ProfilePage() {
  // Mock user data
  const user = {
    name: 'John Smith',
    title: 'Senior Investment Manager',
    company: 'Growth Capital Partners',
    email: 'john.smith@growthcapital.com',
    phone: '+1 (555) 123-4567',
    location: 'New York, NY',
    joinedDate: '2023-01-15',
    verified: true,
    rating: 4.8,
    reviewCount: 24,
    bio: 'Experienced investment professional with 10+ years in M&A and growth capital. Focused on technology and healthcare sectors.'
  }

  const stats = [
    {
      label: 'Deals Completed',
      value: '47',
      change: '+12%',
      icon: Briefcase,
      color: 'text-primary-600'
    },
    {
      label: 'Total Deal Value',
      value: '$2.4B',
      change: '+28%',
      icon: DollarSign,
      color: 'text-success-600'
    },
    {
      label: 'Success Rate',
      value: '94%',
      change: '+5%',
      icon: Target,
      color: 'text-secondary-600'
    },
    {
      label: 'Profile Views',
      value: '1,247',
      change: '+18%',
      icon: TrendingUp,
      color: 'text-warning-600'
    }
  ]

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="space-y-8">
      {/* Profile Header */}
      <div className="relative">
        {/* Cover Image */}
        <div className="h-48 md:h-64 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-xl overflow-hidden relative">
          <div className="absolute inset-0 bg-black/20"></div>
          <Button
            variant="ghost"
            size="sm"
            className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 text-white"
          >
            <Camera className="w-4 h-4 mr-2" />
            Change Cover
          </Button>
        </div>

        {/* Profile Info */}
        <div className="relative px-6 pb-6">
          <div className="flex flex-col md:flex-row md:items-end md:space-x-6 -mt-16 md:-mt-20">
            {/* Avatar */}
            <div className="relative">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white dark:border-gray-900 overflow-hidden bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                <User className="w-16 h-16 text-gray-400" />
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="absolute bottom-2 right-2 w-8 h-8 p-0 bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl"
              >
                <Camera className="w-4 h-4" />
              </Button>
            </div>

            {/* User Info */}
            <div className="flex-1 mt-4 md:mt-0 md:mb-4">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="flex items-center space-x-3">
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                      {user.name}
                    </h1>
                    {user.verified && (
                      <Badge className="w-6 h-6 text-primary-600" />
                    )}
                  </div>
                  <p className="text-lg text-gray-600 dark:text-gray-300 mt-1">
                    {user.title}
                  </p>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex items-center">
                      <Building className="w-4 h-4 mr-1" />
                      {user.company}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {user.location}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      Joined {formatDate(user.joinedDate)}
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-3 mt-4 md:mt-0">
                  <div className="flex items-center space-x-1">
                    <Star className="w-5 h-5 text-yellow-400 fill-current" />
                    <span className="font-semibold">{user.rating}</span>
                    <span className="text-gray-500">({user.reviewCount} reviews)</span>
                  </div>
                  <Button variant="outline">
                    <Edit className="w-4 h-4 mr-2" />
                    Edit Profile
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-8">
          {/* About Section */}
          <Card>
            <CardHeader>
              <CardTitle>About</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {user.bio}
              </p>
            </CardContent>
          </Card>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <Card key={stat.label} className="hover:shadow-md transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                        {stat.label}
                      </p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                        {stat.value}
                      </p>
                      <p className="text-sm text-success-600 mt-1">
                        {stat.change} from last month
                      </p>
                    </div>
                    <div className={cn("p-3 rounded-lg bg-gray-100 dark:bg-gray-800")}>
                      <stat.icon className={cn("w-6 h-6", stat.color)} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-8">
          {/* Contact Info */}
          <Card>
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Email</p>
                  <p className="font-medium">{user.email}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Phone</p>
                  <p className="font-medium">{user.phone}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Location</p>
                  <p className="font-medium">{user.location}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

// Full implementation below - will be restored once basic version works
/*
import { useState } from "react"
import { motion } from "framer-motion"
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Briefcase,
  TrendingUp,
  Award,
  Star,
  Edit,
  Camera,
  Building,
  Globe,
  LinkedIn,
  Twitter,
  ExternalLink,
  Badge,
  Target,
  DollarSign
} from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

function ProfilePageFull() {
*/
