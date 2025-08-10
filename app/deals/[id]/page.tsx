'use client'

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import {
  ArrowLeft,
  MessageSquare,
  FileText,
  Calendar,
  Users,
  Settings,
  Download,
  Upload,
  Clock,
  CheckCircle
} from "lucide-react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DealProgress } from "@/components/deals/deal-progress"
import { MeetingScheduler } from "@/components/meetings/meeting-scheduler"
import { MessageThread } from "@/components/messaging/message-thread"
import { DocumentUpload } from "@/components/documents/document-upload"
import { DocumentAnalysis } from "@/components/documents/document-analysis"
import { useMessagesStore } from "@/store/messages-store"
import { useDocumentsStore } from "@/store/documents-store"
import { useDealsStore } from "@/store/deals-store"
import { formatCurrency } from "@/lib/utils"
import Image from "next/image"
import { Avatar } from "@/components/ui/avatar"

interface DealRoomPageProps {
  params: { id: string }
}

export default function DealRoomPage({ params }: DealRoomPageProps) {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('overview')
  const [isMeetingSchedulerOpen, setIsMeetingSchedulerOpen] = useState(false)

  const { messages, sendMessage, loadMessages } = useMessagesStore()
  const { documents: storeDocuments, loadDocuments } = useDocumentsStore()
  const { selectedDeal, loadDeal, isLoading } = useDealsStore()

  useEffect(() => {
    loadDocuments(params.id)
    loadDeal(params.id)
  }, [loadDocuments, loadDeal, params.id])

  // If deal is not found or still loading
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading deal details...</p>
        </div>
      </div>
    )
  }

  if (!selectedDeal) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Deal Not Found</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">The deal you're looking for doesn't exist.</p>
          <Button onClick={() => router.push('/deals')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Deals
          </Button>
        </div>
      </div>
    )
  }

  // Use the actual deal data from the store
  const deal = {
    id: selectedDeal.id,
    businessName: selectedDeal.businessName,
    buyerName: 'Sarah Chen', // This would come from match data in a real app
    buyerTitle: 'Serial Entrepreneur',
    buyerAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face&auto=format',
    askingPrice: selectedDeal.askingPrice,
    currentStage: selectedDeal.stage,
    progress: selectedDeal.progress,
    location: selectedDeal.location,
    industry: selectedDeal.industry,
    employees: selectedDeal.employees,
    revenue: selectedDeal.revenue,
    matchScore: selectedDeal.matchScore || 92,
    createdAt: selectedDeal.createdAt,
    lastActivity: selectedDeal.lastActivity
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: FileText },
    { id: 'documents', label: 'Documents', icon: FileText },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
    { id: 'meetings', label: 'Meetings', icon: Calendar },
    { id: 'team', label: 'Team', icon: Users },
    { id: 'settings', label: 'Settings', icon: Settings }
  ]

  const recentActivity = [
    {
      id: '1',
      type: 'document',
      title: 'Financial statements uploaded',
      description: 'Q4 2023 financial statements added to documents',
      timestamp: new Date('2024-02-05T10:30:00'),
      user: 'You'
    },
    {
      id: '2',
      type: 'message',
      title: 'New message from Sarah',
      description: 'Questions about revenue recognition model',
      timestamp: new Date('2024-02-05T09:15:00'),
      user: 'Sarah Chen'
    },
    {
      id: '3',
      type: 'stage',
      title: 'Stage updated to Financial Review',
      description: 'Deal progressed from NDA to Financial Review',
      timestamp: new Date('2024-02-04T16:45:00'),
      user: 'System'
    }
  ]

  const mockDocuments = [
    { name: 'Financial Statements Q4 2023', type: 'PDF', size: '2.4 MB', uploaded: '2 hours ago' },
    { name: 'Tax Returns 2023', type: 'PDF', size: '1.8 MB', uploaded: '1 day ago' },
    { name: 'Customer List', type: 'Excel', size: '456 KB', uploaded: '3 days ago' },
    { name: 'Legal Documents', type: 'ZIP', size: '5.2 MB', uploaded: '1 week ago' }
  ]

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            {/* Deal Progress */}
            <Card>
              <CardHeader>
                <CardTitle>Deal Progress</CardTitle>
                <CardDescription>
                  Track the current stage and progress of your acquisition
                </CardDescription>
              </CardHeader>
              <CardContent>
                <DealProgress currentStage={deal.currentStage} />
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>
                  Latest updates and actions in this deal
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="w-2 h-2 bg-primary-600 rounded-full mt-2"></div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 dark:text-white">{activity.title}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{activity.description}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                          {activity.user} • {activity.timestamp.toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case 'documents':
        const dealDocuments = storeDocuments.filter(doc => doc.dealId === params.id)

        return (
          <div className="space-y-6">
            {/* Document Upload */}
            <Card>
              <CardHeader>
                <CardTitle>Upload Documents</CardTitle>
                <CardDescription>
                  Upload and analyze documents for this deal
                </CardDescription>
              </CardHeader>
              <CardContent>
                <DocumentUpload
                  dealId={params.id}
                  onUploadComplete={() => loadDocuments(params.id)}
                />
              </CardContent>
            </Card>

            {/* Document List */}
            <Card>
              <CardHeader>
                <CardTitle>Deal Documents ({dealDocuments.length})</CardTitle>
                <CardDescription>
                  All documents uploaded for this deal with AI analysis
                </CardDescription>
              </CardHeader>
              <CardContent>
                {storeDocuments.length === 0 ? (
                  <div className="text-center py-8">
                    <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                      No documents yet
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Upload documents to get started with AI-powered analysis
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {storeDocuments.map((doc) => (
                      <div key={doc.id} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <FileText className="w-5 h-5 text-gray-400" />
                            <div>
                              <p className="font-medium text-gray-900 dark:text-white">{doc.name}</p>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                {doc.type} • {(doc.size / 1024 / 1024).toFixed(1)} MB •
                                {doc.uploadedAt.toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              doc.status === 'analyzed'
                                ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                                : doc.status === 'processing'
                                ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300'
                                : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300'
                            }`}>
                              {doc.status === 'analyzed' ? 'Analyzed' :
                               doc.status === 'processing' ? 'Processing' : 'Error'}
                            </span>
                            <Button variant="ghost" size="sm">
                              <Download className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>

                        {doc.aiAnalysis && (
                          <DocumentAnalysis
                            analysis={doc.aiAnalysis}
                            className="mt-4"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )

      case 'messages':
        const conversationId = `conv-${params.id}`
        const conversationMessages = messages[conversationId] || []

        return (
          <Card className="h-96">
            <CardHeader>
              <CardTitle>Messages</CardTitle>
              <CardDescription>
                Communicate with {deal.buyerName} about this deal
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0 h-full">
              <MessageThread
                messages={conversationMessages}
                currentUserId="seller-1"
                otherParticipant={{
                  id: 'buyer-1',
                  name: deal.buyerName,
                  avatar: deal.buyerAvatar
                }}
                onSendMessage={(content) => sendMessage(conversationId, content)}
                className="h-full"
              />
            </CardContent>
          </Card>
        )

      default:
        return (
          <Card>
            <CardContent className="text-center py-12">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                {tabs.find(tab => tab.id === activeTab)?.label} Coming Soon
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                This feature will be available in a future update.
              </p>
            </CardContent>
          </Card>
        )
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" onClick={() => router.back()}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Deals
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              {deal.businessName}
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              Deal with {deal.buyerName}
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="text-right">
            <p className="text-sm text-gray-600 dark:text-gray-400">Asking Price</p>
            <p className="text-xl font-bold text-gray-900 dark:text-white">
              {formatCurrency(deal.askingPrice)}
            </p>
          </div>
        </div>
      </div>

      {/* Buyer Info Card */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Avatar
                src={deal.buyerAvatar}
                alt={deal.buyerName}
                size={60}
              />
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">{deal.buyerName}</h3>
                <p className="text-gray-600 dark:text-gray-300">{deal.buyerTitle}</p>
                <div className="flex items-center space-x-4 mt-1">
                  <span className="text-sm text-green-600 font-medium">{deal.matchScore}% Match</span>
                  <span className="text-sm text-gray-500">•</span>
                  <span className="text-sm text-gray-500">Last active 2 hours ago</span>
                </div>
              </div>
            </div>
            
            <div className="flex space-x-2">
              <Button variant="outline">
                <MessageSquare className="w-4 h-4 mr-2" />
                Message
              </Button>
              <Button
                variant="outline"
                onClick={() => setIsMeetingSchedulerOpen(true)}
              >
                <Calendar className="w-4 h-4 mr-2" />
                Schedule Meeting
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Navigation Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <nav className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.id
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {renderTabContent()}
      </motion.div>

      {/* Meeting Scheduler Modal */}
      <MeetingScheduler
        isOpen={isMeetingSchedulerOpen}
        onClose={() => setIsMeetingSchedulerOpen(false)}
        dealId={params.id}
        buyerName={deal.buyerName}
        onScheduleMeeting={(meeting) => {
          console.log('Meeting scheduled:', meeting)
          // In a real app, this would save to the backend
        }}
      />
    </div>
  )
}
